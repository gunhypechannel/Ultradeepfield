-- v1299 MYTHIC LIVING LOOT AND EXOTIC SIGNATURE TRAITS (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial made
-- unique"; client: tools/patches/lt2_living.js). Safe to run again. Needs inv_v1..v8 (inv_item, inv_state, xc_inbox, xc_idem).
--  * Every Mythic piece (inv_item t = 6) and Exotic piece (t = 7) gets one LINE here, kept across trades: the piece that arrives from the
--    Exchange (a new inv_item row, src 'x:<reason>') takes over its seller's line when the inbox row is claimed.
--  * Mythic: a kill counter. The game reports the enemy units destroyed in a fight with the Mythic pieces worn (lv_kill); the server caps
--    each call (400), each piece's day (4,000) and the calls a day (600). Three awakenings: 100 / 1,000 / 10,000 kills (stage 1-3).
--  * Exotic: a signature trait rolled here when the piece appears (hue shift, glyph pattern, sound, and a name made of the two), never the
--    same as another Exotic's trait while unused combinations remain. Prism Dust (earn-only): 2 for every Exotic salvaged or dismantled;
--    a reroll of the trait costs 3 (lv_reroll).
--  * inv_item_json (the item a listing or trade carries) now also carries the line: lvk (kills), lvs (stage), xt (trait), so the stage and
--    the trait show on the Exchange too. Nothing here is ever removed; listings keep their own copy.
create table if not exists public.lv_line (root bigint primary key, cur bigint not null unique, uid uuid not null, t int not null, iset text, s text,
  kills bigint not null default 0 check (kills >= 0), stage int not null default 0 check (stage between 0 and 3), kday date, kn int not null default 0,
  xt jsonb, rr int not null default 0, woke jsonb not null default '[]', at timestamptz not null default now());
create index if not exists lv_line_uid on public.lv_line (uid);
create table if not exists public.lv_dust (uid uuid primary key, n bigint not null default 0 check (n >= 0), got bigint not null default 0, spent bigint not null default 0);
create table if not exists public.lv_log (id bigint generated always as identity primary key, at timestamptz not null default now(), uid uuid, root bigint, kind text, detail jsonb);
create index if not exists lv_log_uid on public.lv_log (uid, kind, at);
alter table public.lv_line enable row level security; alter table public.lv_dust enable row level security; alter table public.lv_log enable row level security;

-- the stage a kill count reaches
create or replace function public.lv_stage(k bigint) returns int language sql immutable as $$ select case when k >= 10000 then 3 when k >= 1000 then 2 when k >= 100 then 1 else 0 end $$;

-- a trait: hue shift (8 steps), glyph (one of the 24 Elder runes the game already draws), sound (one of the game's four find tones); its
-- name is the hue word and the rune's name. A combination no other Exotic wears is preferred (768 exist).
create or replace function public.lv_roll(p_not jsonb) returns jsonb language plpgsql volatile set search_path to 'public' as $$
declare hw text[] := array['Umbral','Dusk','Tide','Drift','Glint','Ember','Flare','Nova']; hs int[] := array[-60,-45,-30,-18,18,30,45,60];
  rn text[] := array['Fehu','Uruz','Thurisaz','Ansuz','Raidho','Kaunan','Gebo','Wunjo','Hagalaz','Naudiz','Isa','Jera','Eihwaz','Perthro','Algiz','Sowilo','Tiwaz','Berkanan','Ehwaz','Mannaz','Laguz','Ingwaz','Dagaz','Othala'];
  sn text[] := array['chime','rise','horn','impact']; hi int; g int; sd int; x jsonb; tries int := 0; begin
  loop tries := tries + 1; hi := floor(random() * 8)::int; g := floor(random() * 24)::int; sd := floor(random() * 4)::int;
    x := jsonb_build_object('h', hs[hi + 1], 'g', g, 'snd', sd, 'sn', sn[sd + 1], 'n', hw[hi + 1] || ' ' || rn[g + 1]);
    exit when tries >= 12 or ((p_not is null or not (x @> jsonb_build_object('h', p_not -> 'h', 'g', p_not -> 'g', 'snd', p_not -> 'snd')))
      and not exists (select 1 from public.lv_line l where l.xt ->> 'h' = x ->> 'h' and l.xt ->> 'g' = x ->> 'g' and l.xt ->> 'snd' = x ->> 'snd')); end loop;
  return x; end $$;

-- the line of a piece, made when first needed (pieces from before this update get theirs then)
create or replace function public.lv_ensure(it public.inv_item) returns public.lv_line language plpgsql security definer set search_path to 'public' as $$
declare l public.lv_line; begin
  select * into l from public.lv_line where cur = it.id; if found then return l; end if;
  if it.t not in (6, 7) then return null; end if;
  insert into public.lv_line (root, cur, uid, t, iset, s, xt) values (it.id, it.id, it.uid, it.t, it.iset, it.s, case when it.t = 7 then public.lv_roll(null) end)
    on conflict do nothing returning * into l;
  if l.root is null then select * into l from public.lv_line where cur = it.id; end if; return l; end $$;

-- a new Mythic or Exotic piece (a find, the Workshop, a forge): its line now, so an Exotic's trait is rolled the moment it is found
create or replace function public.lv_item_new() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin if new.t in (6, 7) and coalesce(new.src, '') <> 'import' and coalesce(new.src, '') not like 'x:%' then perform public.lv_ensure(new); end if; return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'lv_item_new') then
  create trigger lv_item_new after insert on public.inv_item for each row execute function public.lv_item_new(); end if; end $t$;

-- a piece claimed from the Exchange inbox takes over the line of the piece that was listed or traded (item.uid = 'inv:<id>')
create or replace function public.lv_inbox_link() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o bigint; nid bigint; begin
  if old.claimed_at is not null or new.claimed_at is null or coalesce(new.item ->> 'kind', '') <> 'gear' or coalesce(new.item ->> 'uid', '') !~ '^inv:\d{1,15}$' then return null; end if;
  o := substr(new.item ->> 'uid', 5)::bigint; if not exists (select 1 from public.lv_line where cur = o) then return null; end if;
  select i.id into nid from public.inv_item i where i.uid = new.uid and i.src = left('x:' || new.reason, 20) and i.s = new.item ->> 's'
    and not exists (select 1 from public.lv_line l where l.cur = i.id) order by i.id desc limit 1;
  if nid is null then return null; end if;
  update public.lv_line set cur = nid, uid = new.uid where cur = o;
  insert into public.lv_log (uid, root, kind, detail) select new.uid, root, 'move', jsonb_build_object('from', o, 'to', nid, 'why', new.reason) from public.lv_line where cur = nid;
  return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'lv_inbox_link') then
  create trigger lv_inbox_link after update of claimed_at on public.xc_inbox for each row execute function public.lv_inbox_link(); end if; end $t$;

-- Prism Dust: an Exotic salvaged or dismantled gives 2
create or replace function public.lv_item_gone() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin if new.t = 7 and old.place <> 'gone' and new.place = 'gone' and new.gone_why in ('salv', 'dis') then
    insert into public.lv_dust (uid, n, got) values (new.uid, 2, 2) on conflict (uid) do update set n = public.lv_dust.n + 2, got = public.lv_dust.got + 2;
    insert into public.lv_log (uid, root, kind, detail) values (new.uid, (select root from public.lv_line where cur = new.id), 'dust', jsonb_build_object('id', new.id, 'n', 2, 'why', new.gone_why)); end if;
  return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'lv_item_gone') then
  create trigger lv_item_gone after update of place on public.inv_item for each row execute function public.lv_item_gone(); end if; end $t$;

-- what a piece's line shows (on the piece, and in listings and trades)
create or replace function public.lv_json(p_id bigint) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_strip_nulls(jsonb_build_object('lvk', case when l.t = 6 then l.kills end, 'lvs', case when l.t = 6 then l.stage end, 'xt', l.xt, 'xr', nullif(l.rr, 0)))
    from public.lv_line l where l.cur = p_id), '{}'::jsonb) $$;
create or replace function public.inv_item_json(it public.inv_item, p_name text) returns jsonb language sql stable set search_path to 'public' as $$
  select jsonb_build_object('kind', 'gear', 's', it.s, 't', it.t, 'set', it.iset, 'f', it.f, 'lv', it.lv, 'pv', it.pv, 'name', left(regexp_replace(coalesce(p_name, 'Gear'), '[<>]', '', 'g'), 60), 'uid', 'inv:' || it.id)
    || coalesce(it.lt, '{}'::jsonb) || public.lv_json(it.id) $$;

-- mine: every held or stored Mythic / Exotic piece's line (made now for older pieces) and the Prism Dust
create or replace function public.lv_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it public.inv_item; out jsonb := '[]'; l public.lv_line; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  for it in select * from public.inv_item where uid = u and place in ('hold', 'vault') and t in (6, 7) order by id limit 400 loop
    l := public.lv_ensure(it); if l.root is null then continue; end if;
    out := out || jsonb_build_array(jsonb_build_object('id', it.id) || public.lv_json(it.id)); end loop;
  return jsonb_build_object('ok', true, 'items', out, 'dust', coalesce((select n from public.lv_dust where uid = u), 0), 'cost', 3); end $$;

-- kills: p_ids are the Mythic pieces worn (the server's ids), p_n the enemy units destroyed in that fight
create or replace function public.lv_kill(p_ids jsonb, p_n int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; n int; id_ bigint; it public.inv_item; l public.lv_line; add int; st int; res jsonb := '[]'; seen bigint[] := '{}'; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'lvk:' || p_key; if prev is not null then return prev; end if;
  if jsonb_typeof(p_ids) <> 'array' then return jsonb_build_object('err', 'ids'); end if;
  select count(*) into n from public.lv_log where uid = u and kind = 'kill' and at > now() - interval '1 day'; if n >= 600 then return jsonb_build_object('err', 'rate'); end if;
  n := least(greatest(coalesce(p_n, 0), 0), 400); if n = 0 then return jsonb_build_object('ok', true, 'res', '[]'::jsonb); end if;
  for id_ in select (e #>> '{}')::bigint from jsonb_array_elements(p_ids) e where (e #>> '{}') ~ '^\d{1,15}$' limit 8 loop
    if id_ = any (seen) then continue; end if; seen := seen || id_;
    select * into it from public.inv_item where id = id_ and uid = u and place = 'hold' and t = 6; if not found then continue; end if;
    l := public.lv_ensure(it); select * into l from public.lv_line where root = l.root for update;
    if l.kday is distinct from current_date then l.kday := current_date; l.kn := 0; end if;
    add := least(n, 4000 - l.kn); if add <= 0 then res := res || jsonb_build_array(jsonb_build_object('id', id_, 'lvk', l.kills, 'lvs', l.stage, 'capped', true)); continue; end if;
    st := public.lv_stage(l.kills + add);
    update public.lv_line set kills = kills + add, kn = l.kn + add, kday = l.kday, stage = st,
      woke = case when st > l.stage then woke || jsonb_build_array(jsonb_build_object('st', st, 'at', (extract(epoch from now()) * 1000)::bigint)) else woke end where root = l.root;
    res := res || jsonb_build_array(jsonb_build_object('id', id_, 'lvk', l.kills + add, 'lvs', st, 'up', st > l.stage)); end loop;
  insert into public.lv_log (uid, kind, detail) values (u, 'kill', jsonb_build_object('n', n, 'ids', to_jsonb(seen)));
  prev := jsonb_build_object('ok', true, 'res', res); insert into public.xc_idem (uid, k, result) values (u, 'lvk:' || p_key, prev);
  return prev; end $$;

-- an Exotic's trait rerolled for 3 Prism Dust (never the same trait again)
create or replace function public.lv_reroll(p_id bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; it public.inv_item; l public.lv_line; d bigint; x jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'lvr:' || p_key; if prev is not null then return prev; end if;
  select * into it from public.inv_item where id = p_id and uid = u and place in ('hold', 'vault') and t = 7; if not found then return jsonb_build_object('err', 'own'); end if;
  l := public.lv_ensure(it); select * into l from public.lv_line where root = l.root for update;
  select n into d from public.lv_dust where uid = u for update; if coalesce(d, 0) < 3 then return jsonb_build_object('err', 'dust', 'dust', coalesce(d, 0)); end if;
  x := public.lv_roll(l.xt);
  update public.lv_dust set n = n - 3, spent = spent + 3 where uid = u;
  update public.lv_line set xt = x, rr = rr + 1 where root = l.root;
  insert into public.lv_log (uid, root, kind, detail) values (u, l.root, 'reroll', jsonb_build_object('from', l.xt, 'to', x));
  prev := jsonb_build_object('ok', true, 'id', p_id, 'xt', x, 'dust', d - 3); insert into public.xc_idem (uid, k, result) values (u, 'lvr:' || p_key, prev);
  return prev; end $$;

revoke all on function public.lv_stage(bigint), public.lv_roll(jsonb), public.lv_ensure(public.inv_item), public.lv_item_new(), public.lv_inbox_link(), public.lv_item_gone(), public.lv_json(bigint), public.inv_item_json(public.inv_item, text) from public, anon, authenticated;
revoke all on function public.lv_mine(), public.lv_kill(jsonb, int, text), public.lv_reroll(bigint, text) from public, anon;
grant execute on function public.lv_mine(), public.lv_kill(jsonb, int, text), public.lv_reroll(bigint, text) to authenticated;
