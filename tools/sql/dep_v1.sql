-- dep_v1 (v1163): THE PYRAMID DEPTHS. A hundred floors beneath the pyramid stations, resealed every Monday 00:00 UTC.
-- Runs: 3 free a UTC day, more with Depth Keys (2,500 Galactic Credits, 5 a day). A run is up to 5 floors; a lost fight ends it.
-- Every floor pays Galactic Credits (inside the daily earn cap) and Forge materials; every 5th floor is a Warden, which pays a Vaultkeeper
-- set piece. Wardens from floor 50 down have a 1 in 300 chance of a numbered Signature piece (Mythic Vaultkeeper, serial number on the
-- item); after 75 dry Wardens the chance rises 0.4% a Warden, and the 150th is certain. Elixirs (1,200 credits) strengthen one run.
-- dep_tradeup: ten pieces of one tier (Rare to Legendary) become one piece of the next tier, kept in the set when all ten share one.
create table if not exists public.dep_state (uid uuid primary key, wk date, floor int not null default 0, wbest int not null default 0, best int not null default 0,
  day date, free_used int not null default 0, keys int not null default 0, kday date, kbought int not null default 0, run jsonb, last_at timestamptz,
  sig_dry int not null default 0, sigs int not null default 0, eday date, en int not null default 0, at timestamptz not null default now());
alter table public.dep_state enable row level security;
create sequence if not exists public.dep_sig_seq;
create table if not exists public.dep_sig (n int primary key, uid uuid not null, floor int not null, item bigint, at timestamptz not null default now());
alter table public.dep_sig enable row level security;

-- loot details: Signature serial (sg) and the floor it came from (sgf) travel with the piece through trades and resyncs
create or replace function public.inv_lt(j jsonb) returns jsonb language sql immutable set search_path to 'public' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'q', coalesce(case when (j ->> 'q') ~ '^\d{1,3}$' and (j ->> 'q')::int between 90 and 110 then (j ->> 'q')::int end, 100),
    'an', case when (j ->> 'an') in ('1', 'true') then 1 end,
    'ax', case when j ->> 'ax' in ('storm', 'grave', 'sun') then j ->> 'ax' end,
    'sm', case when (j ->> 'sm') ~ '^\d{1,2}$' and (j ->> 'sm')::int between 0 and 11 then (j ->> 'sm')::int end,
    'kc', case when (j ->> 'kc') ~ '^\d{1,2}$' then least((j ->> 'kc')::int, 25) end,
    'aw', case when (j ->> 'aw') in ('1', 'true') then 1 end,
    'pr', case when (j ->> 'pr') in ('1', 'true') then 1 end,
    'hol', case when coalesce(j ->> 'hol', '') ~ '^[a-z]{3,8}\d{2}$' then j ->> 'hol' end,
    'nm', case when coalesce(j ->> 'nm', '') ~ '^[a-z0-9]{2,12}$' then j ->> 'nm' end,
    'tp', case when (j ->> 'tp') in ('2', '4') then (j ->> 'tp')::int end,
    'sg', case when coalesce(j ->> 'set', j ->> 'iset', '') = 'vkp' and (j ->> 'sg') ~ '^\d{1,6}$' then (j ->> 'sg')::int end,
    'sgf', case when (j ->> 'sg') ~ '^\d{1,6}$' and (j ->> 'sgf') ~ '^\d{1,4}$' then (j ->> 'sgf')::int end)) $$;

create or replace function public.dep_wk() returns date language sql stable as $$ select date_trunc('week', now() at time zone 'utc')::date $$;

-- the caller's row, brought to this week and this day
create or replace function public.dep_row(u uuid) returns public.dep_state language plpgsql security definer set search_path to 'public' as $$
declare r public.dep_state; d date := (now() at time zone 'utc')::date; begin
  insert into public.dep_state (uid, wk, day) values (u, public.dep_wk(), d) on conflict (uid) do nothing;
  select * into r from public.dep_state where uid = u for update;
  if r.wk is distinct from public.dep_wk() then update public.dep_state set wk = public.dep_wk(), floor = 0, wbest = 0, run = null where uid = u; end if;
  if r.day is distinct from d then update public.dep_state set day = d, free_used = 0 where uid = u; end if;
  if r.kday is distinct from d then update public.dep_state set kday = d, kbought = 0 where uid = u; end if;
  if r.eday is distinct from d then update public.dep_state set eday = d, en = 0 where uid = u; end if;
  select * into r from public.dep_state where uid = u; return r; end $$;

create or replace function public.dep_json(r public.dep_state) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('floor', r.floor, 'wbest', r.wbest, 'best', r.best, 'free', greatest(0, 3 - r.free_used), 'keys', r.keys, 'kleft', greatest(0, 5 - r.kbought),
    'run', r.run, 'dry', r.sig_dry, 'sigs', r.sigs, 'eleft', greatest(0, 6 - r.en), 'wk', r.wk, 'reseal', (r.wk + 7)::timestamp at time zone 'utc',
    'cr', (select cr from public.xc_wallet where uid = r.uid)) $$;

create or replace function public.dep_view() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  return jsonb_build_object('ok', true, 'd', public.dep_json(public.dep_row(u))); end $$;

create or replace function public.dep_start(p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; prev jsonb; how text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'deps:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u);
  if r.run is not null and coalesce((r.run ->> 'left')::int, 0) > 0 then return jsonb_build_object('ok', true, 'already', true, 'd', public.dep_json(r)); end if;
  if r.free_used < 3 then update public.dep_state set free_used = free_used + 1 where uid = u; how := 'free';
  elsif r.keys > 0 then update public.dep_state set keys = keys - 1 where uid = u; how := 'key';
  else return jsonb_build_object('err', 'nokey', 'd', public.dep_json(r)); end if;
  update public.dep_state set run = jsonb_build_object('from', r.floor + 1, 'left', 5, 'won', 0, 'how', how, 'at', (extract(epoch from now()) * 1000)::bigint) where uid = u;
  prev := jsonb_build_object('ok', true, 'how', how); insert into public.xc_idem (uid, k, result) values (u, 'deps:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end $$;

create or replace function public.dep_buykey(p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; w public.xc_wallet; pr bigint := 2500; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depk:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u); if r.kbought >= 5 then return jsonb_build_object('err', 'cap', 'd', public.dep_json(r)); end if;
  w := public.xc_w(u); select * into w from public.xc_wallet where uid = u for update;
  if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr, 'price', pr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('dep', 'key'));
  update public.dep_state set keys = keys + 1, kbought = kbought + 1 where uid = u;
  prev := jsonb_build_object('ok', true); insert into public.xc_idem (uid, k, result) values (u, 'depk:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end $$;

-- elixirs for the run under way: might (+15% attack), ward (+15% shields and hull), fortune (half again the materials). One per run, 6 a day.
create or replace function public.dep_elixir(p_kind text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; w public.xc_wallet; pr bigint := 1200; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  if coalesce(p_kind, '') not in ('might', 'ward', 'fortune') then return jsonb_build_object('err', 'kind'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depe:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u);
  if r.run is null or coalesce((r.run ->> 'left')::int, 0) <= 0 then return jsonb_build_object('err', 'norun'); end if;
  if r.run ? 'el' then return jsonb_build_object('err', 'has', 'd', public.dep_json(r)); end if;
  if r.en >= 6 then return jsonb_build_object('err', 'cap', 'd', public.dep_json(r)); end if;
  w := public.xc_w(u); select * into w from public.xc_wallet where uid = u for update;
  if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr, 'price', pr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('dep', p_kind));
  update public.dep_state set run = run || jsonb_build_object('el', p_kind), en = en + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'el', p_kind); insert into public.xc_idem (uid, k, result) values (u, 'depe:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end $$;

-- one floor's result. Floors go in order; a loss ends the run.
create or replace function public.dep_clear(p_floor int, p_won boolean, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; prev jsonb; lft int; got jsonb := '{}'; mats jsonb := '{}'; mt int; mk text; mn int; e jsonb; id_ bigint := null; sg int := null;
  t int; sl text; rr numeric; f_ text; p numeric; fort numeric := 1; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depc:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u); lft := coalesce((r.run ->> 'left')::int, 0);
  if r.run is null or lft <= 0 then return jsonb_build_object('err', 'norun', 'd', public.dep_json(r)); end if;
  if p_floor is distinct from r.floor + 1 then return jsonb_build_object('err', 'floor', 'd', public.dep_json(r)); end if;
  if r.last_at is not null and r.last_at > now() - interval '3 seconds' then return jsonb_build_object('err', 'fast'); end if;
  if not coalesce(p_won, false) then
    update public.dep_state set run = run || jsonb_build_object('left', 0, 'lost', p_floor), last_at = now() where uid = u;
    prev := jsonb_build_object('ok', true, 'won', false); insert into public.xc_idem (uid, k, result) values (u, 'depc:' || p_key, prev);
    return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  if r.run ->> 'el' = 'fortune' then fort := 1.5; end if;
  -- credits (inside the daily earn cap) and materials
  e := public.xc_earn(80 + p_floor * 12 + case when p_floor % 5 = 0 then 300 + p_floor * 10 else 0 end, 'depths');
  mt := least(8, 1 + p_floor / 14); mk := (array['alloy','circuit','crystal','bio','cube'])[1 + floor(random() * 5)::int];
  mn := ceil((2 + p_floor / 12.0) * fort * case when p_floor % 5 = 0 then 2 else 1 end)::int; mats := jsonb_build_object(mk || mt, mn);
  if p_floor % 10 = 0 then mats := mats || jsonb_build_object('void' || least(8, mt), ceil((1 + p_floor / 25.0) * fort)::int); end if;
  if exists (select 1 from public.inv_state where uid = u) then perform public.inv_give(u, mats); end if;
  got := jsonb_build_object('cr', coalesce((e ->> 'got')::bigint, 0), 'mats', mats);
  -- a Warden: a Vaultkeeper piece, and from floor 50 the Signature roll
  if p_floor % 5 = 0 and exists (select 1 from public.inv_state where uid = u) then
    perform 1 from public.inv_state where uid = u for update;
    f_ := coalesce((select data ->> 'fac' from public.docs where path = 'players/' || u::text), 'terran'); if f_ !~ '^(terran|solar|nyx|verdant)$' then f_ := 'terran'; end if;
    sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int];
    rr := random(); t := case when p_floor < 25 then case when rr < .15 then 5 else 4 end when p_floor < 60 then case when rr < .2 then 6 else 5 end else case when rr < .45 then 6 else 5 end end;
    if p_floor >= 50 then
      p := case when r.sig_dry + 1 >= 150 then 1 else 1.0 / 300 + greatest(0, r.sig_dry + 1 - 75) * .004 end;
      if random() < p then sg := nextval('public.dep_sig_seq')::int; t := 6; end if; end if;
    id_ := public.inv_new(u, sl, t, 'vkp', f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u),
      'src', case when sg is not null then 'Signature · Floor ' || p_floor || ' of the Depths' else 'the Warden of Floor ' || p_floor end)), 'depths');
    if sg is not null then update public.inv_item set lt = coalesce(lt, '{}') || jsonb_build_object('sg', sg, 'sgf', p_floor) where id = id_;
      insert into public.dep_sig (n, uid, floor, item) values (sg, u, p_floor, id_);
      insert into public.xc_feed (uid, kind, rar, txt) values (u, 'find', 8, public.xc_name(u) || ' found Signature #' || sg || ' · the Warden of Floor ' || p_floor || ' of the Pyramid Depths');
      update public.dep_state set sig_dry = 0, sigs = sigs + 1 where uid = u;
    elsif p_floor >= 50 then update public.dep_state set sig_dry = sig_dry + 1 where uid = u; end if;
    insert into public.inv_log (uid, kind, detail) values (u, 'depths', jsonb_build_object('id', id_, 'floor', p_floor, 'sg', sg));
    update public.inv_state set ver = ver + 1 where uid = u;
    got := got || jsonb_build_object('id', id_, 't', t, 's', sl, 'sg', sg); end if;
  update public.dep_state set floor = p_floor, wbest = greatest(wbest, p_floor), best = greatest(best, p_floor), last_at = now(),
    run = run || jsonb_build_object('left', lft - 1, 'won', coalesce((run ->> 'won')::int, 0) + 1) where uid = u;
  prev := jsonb_build_object('ok', true, 'won', true, 'got', got); insert into public.xc_idem (uid, k, result) values (u, 'depc:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end $$;

-- leaderboard: this week's deepest floors, plus the all-time record holders
create or replace function public.dep_top() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('week', coalesce((select jsonb_agg(x) from (select jsonb_build_object('n', public.xc_name(uid), 'f', wbest, 'me', uid = auth.uid()) x from public.dep_state
      where wk = public.dep_wk() and wbest > 0 order by wbest desc, last_at asc limit 50) z), '[]'::jsonb),
    'ever', coalesce((select jsonb_agg(x) from (select jsonb_build_object('n', public.xc_name(uid), 'f', best, 's', sigs, 'me', uid = auth.uid()) x from public.dep_state where best > 0 order by best desc, sigs desc limit 20) z), '[]'::jsonb),
    'sigs', (select count(*) from public.dep_sig)) $$;

-- ten pieces of one tier (Rare, Epic or Legendary) become one of the next. Locked pieces and Signatures can't go in.
create or replace function public.dep_tradeup(p_ids bigint[], p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; n int; t0 int; sets int; set0 text; sl text; f_ text; id_ bigint; i bigint; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'tu:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  perform 1 from public.inv_state where uid = u for update;
  if p_ids is null or cardinality(p_ids) <> 10 or (select count(distinct x) from unnest(p_ids) x) <> 10 then return jsonb_build_object('err', 'count'); end if;
  select count(*), min(t), count(distinct coalesce(iset, '-')), min(coalesce(iset, '-')) into n, t0, sets, set0 from public.inv_item
    where uid = u and id = any(p_ids) and place = 'hold' and not lk and not (coalesce(lt, '{}') ? 'sg');
  if n <> 10 then return jsonb_build_object('err', 'items'); end if;
  if (select count(distinct t) from public.inv_item where id = any(p_ids)) <> 1 or t0 not between 3 and 5 then return jsonb_build_object('err', 'tier'); end if;
  i := p_ids[1 + floor(random() * 10)::int]; select s, f into sl, f_ from public.inv_item where id = i;
  foreach i in array p_ids loop perform public.inv_gone(i, 'tradeup'); end loop;
  id_ := public.inv_new(u, sl, t0 + 1, case when sets = 1 and set0 <> '-' then set0 end, f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u), 'src', 'a Trade-Up Contract')), 'tradeup');
  insert into public.inv_log (uid, kind, detail) values (u, 'tradeup', jsonb_build_object('in', to_jsonb(p_ids), 'out', id_));
  update public.inv_state set ver = ver + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'id', id_, 't', t0 + 1); insert into public.xc_idem (uid, k, result) values (u, 'tu:' || p_key, prev);
  return prev || jsonb_build_object('v', public.inv_view(u)); end $$;

revoke all on function public.dep_row(uuid), public.dep_json(public.dep_state) from public, anon, authenticated;
revoke all on function public.dep_view(), public.dep_start(text), public.dep_buykey(text), public.dep_elixir(text, text), public.dep_clear(int, boolean, text), public.dep_top(), public.dep_tradeup(bigint[], text) from public, anon;
grant execute on function public.dep_view(), public.dep_start(text), public.dep_buykey(text), public.dep_elixir(text, text), public.dep_clear(int, boolean, text), public.dep_top(), public.dep_tradeup(bigint[], text) to authenticated;
