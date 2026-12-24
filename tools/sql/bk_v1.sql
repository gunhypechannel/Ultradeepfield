-- v1302 BOUNTIES, LOOT KEYS AND COLLECTOR RANK (client: tools/patches/bk1_bounty.js). Safe to run again.
-- Three bounties a day and one a week are built by the game from its own fight records; finishing one is claimed here once per bounty:
-- a daily bounty pays 1 Loot Key (at most 3 a day), the weekly one 2. A key opens the chest at your homeworld: one numbered cosmetic,
-- Rare or better (Rare 55%, Epic 30%, Legendary 12%, Mythic 3%), from the Locker and the Armory's open pool (never a theme-line,
-- signature or cache-only piece). Collector rank: a score the server counts from everything you own (cosmetics and flagship gear),
-- one row a week, with a weekly top ten like Best Dressed.
create table if not exists public.bk_state (uid uuid primary key, keys int not null default 0, opened int not null default 0, at timestamptz not null default now());
create table if not exists public.bk_claim (uid uuid not null, per text not null, i int not null, keys int not null, at timestamptz not null default now(), primary key (uid, per, i));
create table if not exists public.bk_coll (uid uuid not null, wk int not null, score int not null default 0, name text, at timestamptz not null default now(), primary key (uid, wk));
create index if not exists bk_coll_wk on public.bk_coll (wk, score desc);
alter table public.bk_state enable row level security; alter table public.bk_claim enable row level security; alter table public.bk_coll enable row level security;

-- the periods a claim may name: today or yesterday (UTC) for dailies ('d20261223'), this week or last for the weekly ('w2973')
create or replace function public.bk_per_ok(p text) returns boolean language sql stable set search_path to 'public' as $f$
  select p in ('d' || to_char((now() at time zone 'utc')::date, 'YYYYMMDD'), 'd' || to_char((now() at time zone 'utc')::date - 1, 'YYYYMMDD'),
    'w' || public.lk_wk()::text, 'w' || (public.lk_wk() - 1)::text) $f$;

create or replace function public.bk_view_of(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select jsonb_build_object('keys', coalesce((select keys from public.bk_state where uid = u), 0), 'opened', coalesce((select opened from public.bk_state where uid = u), 0),
    'claims', coalesce((select jsonb_agg(per || ':' || i) from public.bk_claim where uid = u and at > now() - interval '9 days'), '[]'::jsonb)) $f$;

create or replace function public.bk_view() returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); begin if u is null then return jsonb_build_object('err', 'auth'); end if; return public.bk_view_of(u); end $f$;

-- a finished bounty: one claim per bounty, ever
create or replace function public.bk_claim(p_per text, p_i int) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); k int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_per is null or not public.bk_per_ok(p_per) then return jsonb_build_object('err', 'per'); end if;
  if left(p_per, 1) = 'd' and (p_i is null or p_i < 0 or p_i > 2) then return jsonb_build_object('err', 'i'); end if;
  if left(p_per, 1) = 'w' and p_i is distinct from 0 then return jsonb_build_object('err', 'i'); end if;
  k := case when left(p_per, 1) = 'w' then 2 else 1 end;
  insert into public.bk_claim (uid, per, i, keys) values (u, p_per, p_i, k) on conflict do nothing;
  if not found then return jsonb_build_object('ok', true, 'again', true) || public.bk_view_of(u); end if;
  insert into public.bk_state (uid, keys) values (u, k) on conflict (uid) do update set keys = public.bk_state.keys + k, at = now();
  return jsonb_build_object('ok', true, 'got', k) || public.bk_view_of(u); end $f$;

-- a key opens the homeworld chest: Rare or better, numbered, tradeable
create or replace function public.bk_open(p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); st public.bk_state; r numeric; want int; pick text; sn int; c public.cos_item; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'bk:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.cos_view(u)) || public.bk_view_of(u); end if;
  select * into st from public.bk_state where uid = u for update; if not found or st.keys < 1 then return jsonb_build_object('err', 'keys'); end if;
  r := random(); want := case when r < .03 then 6 when r < .15 then 5 when r < .45 then 4 else 3 end;
  while pick is null and want >= 3 loop
    select def into pick from public.cos_def d where d.rar = want and d.pv_ok and d.tradable and (
      (d.slot like 'lk\_%' and d.def !~ '^lk:[a-z]+F[0-9]') or d.def ~ '^(th|wf|wa)_[a-z]+$'
      or d.def in ('wc_red', 'wc_blue', 'wc_green', 'wc_purple', 'wc_gold', 'wc_white', 'wc_cyan', 'wc_orange', 'wc_pink', 'wc_voidviolet', 'wc_dual', 'wc_spectral'))
      order by random() limit 1;
    if pick is null then want := want - 1; end if; end loop;
  if pick is null then return jsonb_build_object('err', 'pool'); end if;
  update public.bk_state set keys = keys - 1, opened = opened + 1, at = now() where uid = u;
  update public.cos_def set minted = minted + 1 where def = pick returning minted into sn;
  insert into public.cos_item (uid, def, serial, pv, src) values (u, pick, sn, jsonb_build_array(jsonb_build_object('k', 'found', 'src', 'chest', 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u))), 'chest') returning * into c;
  prev := jsonb_build_object('ok', true, 'got', public.cos_json(c)); insert into public.xc_idem (uid, k, result) values (u, 'bk:' || p_key, prev);
  return prev || jsonb_build_object('v', public.cos_view(u)) || public.bk_view_of(u); end $f$;

-- Collector score, counted here from what the account holds: cosmetics (owned or listed) and flagship gear still held
create or replace function public.bk_coll_score(u uuid) returns int language sql stable security definer set search_path to 'public' as $f$
  select (coalesce((select sum((array[1, 2, 4, 8, 16, 32, 64, 128])[greatest(1, least(8, d.rar))]) from public.cos_item c join public.cos_def d on d.def = c.def where c.uid = u and c.status in ('owned', 'escrow')), 0)
    + coalesce((select sum((array[0, 1, 2, 4, 8, 16, 32, 64])[greatest(1, least(8, i.t))]) from public.inv_item i where i.uid = u and i.gone_at is null), 0))::int $f$;

create or replace function public.bk_coll_put(p_name text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); w int := public.lk_wk(); sc int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  sc := public.bk_coll_score(u);
  insert into public.bk_coll (uid, wk, score, name, at) values (u, w, sc, left(coalesce(nullif(p_name, ''), public.xc_name(u)), 40), now())
    on conflict (uid, wk) do update set score = excluded.score, name = excluded.name, at = now();
  return jsonb_build_object('ok', true, 'score', sc, 'wk', w); end $f$;

create or replace function public.bk_coll_top() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select jsonb_build_object('wk', public.lk_wk(),
    'now', coalesce((select jsonb_agg(jsonb_build_object('u', uid, 'n', name, 's', score) order by score desc, at) from (select * from public.bk_coll where wk = public.lk_wk() order by score desc, at limit 10) a), '[]'::jsonb),
    'last', coalesce((select jsonb_agg(jsonb_build_object('u', uid, 'n', name, 's', score) order by score desc, at) from (select * from public.bk_coll where wk = public.lk_wk() - 1 order by score desc, at limit 3) b), '[]'::jsonb)) $f$;

-- another commander's latest score (for the badge on their profile)
create or replace function public.bk_coll_of(p_uid uuid) returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select coalesce((select jsonb_build_object('s', score, 'wk', wk) from public.bk_coll where uid = p_uid order by wk desc limit 1), jsonb_build_object('s', null)) $f$;

revoke all on function public.bk_per_ok(text), public.bk_view_of(uuid), public.bk_coll_score(uuid) from public, anon, authenticated;
revoke all on function public.bk_view(), public.bk_claim(text, int), public.bk_open(text), public.bk_coll_put(text), public.bk_coll_top(), public.bk_coll_of(uuid) from public, anon;
grant execute on function public.bk_view(), public.bk_claim(text, int), public.bk_open(text), public.bk_coll_put(text), public.bk_coll_top(), public.bk_coll_of(uuid) to authenticated;
