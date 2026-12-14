-- dep_v2 (v1165): the Depths get rooms, blessings and weekly curses.
-- Rooms (fixed per commander, week and floor, so they show ahead on the stair): every 5th floor a Warden; floors 12, 37, 62, 87 (and every
-- 25 floors on) the Keeper Merchant; otherwise mostly fights, with elite floors (harder, double materials, a chance of a piece), treasure
-- vaults (no fight, triple materials), shrines (no fight, a free blessing) and trap halls (brave it: 55% double rewards, else the run loses a
-- floor; or go round for half rewards). Veiled Doors weeks shift the odds toward vaults and shrines.
-- Blessings: after each won floor, three to choose from, up to four a run (a shrine's is extra).
-- Curses: two each week, one hard and one kind.
alter table public.dep_state add column if not exists kills jsonb not null default '{}';
create or replace function public.dep_curses(p_wk date) returns text[] language sql immutable as $$
  select array[(array['sand','hunger','swarm'])[1 + abs(hashtext('c1' || p_wk::text)) % 3], (array['gold','gilt','veil'])[1 + abs(hashtext('c2' || p_wk::text)) % 3]] $$;

create or replace function public.dep_room(u uuid, p_wk date, f int) returns text language sql immutable as $$
  select case when f % 5 = 0 then 'warden' when f % 25 = 12 then 'merchant' else (
    select case when h < 62 - v then 'fight' when h < 72 - v then 'elite' when h < 80 then 'vault' when h < 88 then 'shrine' when h < 95 then 'trap' else 'fight' end
    from (select abs(hashtext(u::text || p_wk::text || f::text)) % 100 as h, case when 'veil' = any(public.dep_curses(p_wk)) then 10 else 0 end as v) z) end $$;

create or replace function public.dep_offer(bl jsonb) returns jsonb language sql volatile as $$
  select coalesce(jsonb_agg(k), '[]'::jsonb) from (select k from unnest(array['lance','aegis','wind','plunder','tithe','keen','swift','omen']) k
    where not coalesce(bl, '[]'::jsonb) ? k order by random() limit 3) z $$;

create or replace function public.dep_json(r public.dep_state) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('floor', r.floor, 'wbest', r.wbest, 'best', r.best, 'free', greatest(0, 3 - r.free_used), 'keys', r.keys, 'kleft', greatest(0, 5 - r.kbought),
    'run', r.run, 'dry', r.sig_dry, 'sigs', r.sigs, 'eleft', greatest(0, 6 - r.en), 'wk', r.wk, 'reseal', (r.wk + 7)::timestamp at time zone 'utc',
    'cr', (select cr from public.xc_wallet where uid = r.uid), 'curse', to_jsonb(public.dep_curses(r.wk)),
    'kills', r.kills, 'rooms', (select jsonb_agg(public.dep_room(r.uid, r.wk, f) order by f) from generate_series(r.floor + 1, r.floor + 8) f)) $$;

create or replace function public.dep_bless(p_k text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depb:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  r := public.dep_row(u);
  if r.run is null or coalesce((r.run ->> 'left')::int, 0) <= 0 then return jsonb_build_object('err', 'norun'); end if;
  if not coalesce(r.run -> 'offer', '[]'::jsonb) ? coalesce(p_k, '') then return jsonb_build_object('err', 'offer', 'd', public.dep_json(r)); end if;
  update public.dep_state set run = (run - 'offer') || jsonb_build_object('bl', coalesce(run -> 'bl', '[]'::jsonb) || to_jsonb(p_k),
    'left', coalesce((run ->> 'left')::int, 0) + case when p_k = 'swift' then 2 else 0 end) where uid = u;
  prev := jsonb_build_object('ok', true, 'k', p_k); insert into public.xc_idem (uid, k, result) values (u, 'depb:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end $$;

-- the Keeper Merchant: a cheaper Depth Key, an elixir, a Legendary Vaultkeeper piece; one of each per visit
create or replace function public.dep_shop(p_item text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; w public.xc_wallet; pr bigint; prev jsonb; id_ bigint; f_ text; sl text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depm:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u);
  if r.run is null or coalesce((r.run ->> 'left')::int, 0) <= 0 then return jsonb_build_object('err', 'norun'); end if;
  if public.dep_room(u, r.wk, r.floor + 1) <> 'merchant' then return jsonb_build_object('err', 'nomerchant'); end if;
  pr := case when p_item = 'key' then 2000 when p_item in ('might','ward','fortune') then 900 when p_item = 'piece' then 6000 end;
  if pr is null then return jsonb_build_object('err', 'item'); end if;
  if coalesce(r.run -> 'shop', '[]'::jsonb) ? (case when p_item in ('might','ward','fortune') then 'el' else p_item end) then return jsonb_build_object('err', 'sold', 'd', public.dep_json(r)); end if;
  if p_item in ('might','ward','fortune') and r.run ? 'el' then return jsonb_build_object('err', 'has', 'd', public.dep_json(r)); end if;
  if p_item = 'piece' and not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  w := public.xc_w(u); select * into w from public.xc_wallet where uid = u for update;
  if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr, 'price', pr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('dep', 'shop:' || p_item));
  if p_item = 'key' then update public.dep_state set keys = keys + 1 where uid = u;
  elsif p_item in ('might','ward','fortune') then update public.dep_state set run = run || jsonb_build_object('el', p_item) where uid = u;
  else perform 1 from public.inv_state where uid = u for update;
    f_ := coalesce((select data ->> 'fac' from public.docs where path = 'players/' || u::text), 'terran'); if f_ !~ '^(terran|solar|nyx|verdant)$' then f_ := 'terran'; end if;
    sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int];
    id_ := public.inv_new(u, sl, 5, 'vkp', f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u), 'src', 'the Keeper Merchant')), 'depths');
    insert into public.inv_log (uid, kind, detail) values (u, 'depshop', jsonb_build_object('id', id_)); update public.inv_state set ver = ver + 1 where uid = u; end if;
  update public.dep_state set run = run || jsonb_build_object('shop', coalesce(run -> 'shop', '[]'::jsonb) || to_jsonb(case when p_item in ('might','ward','fortune') then 'el' else p_item end)) where uid = u;
  prev := jsonb_build_object('ok', true, 'item', p_item, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'depm:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end $$;

-- one floor's result, with rooms, blessings and curses. p_choice is 'brave' or 'around' in a trap hall.
create or replace function public.dep_clear2(p_floor int, p_won boolean, p_choice text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r public.dep_state; prev jsonb; lft int; got jsonb := '{}'; mats jsonb := '{}'; mt int; mk text; mn int; e jsonb; id_ bigint := null; sg int := null;
  t int; sl text; rr numeric; f_ text; p numeric; rm text; cur text[]; bl jsonb; mm numeric := 1; mc numeric := 1; pc numeric := 0; trap text := null; extra int := 0; ofr jsonb := null; dry_step int := 1; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'depc:' || p_key; if prev is not null then return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.dep_row(u); lft := coalesce((r.run ->> 'left')::int, 0);
  if r.run is null or lft <= 0 then return jsonb_build_object('err', 'norun', 'd', public.dep_json(r)); end if;
  if p_floor is distinct from r.floor + 1 then return jsonb_build_object('err', 'floor', 'd', public.dep_json(r)); end if;
  if r.last_at is not null and r.last_at > now() - interval '3 seconds' then return jsonb_build_object('err', 'fast'); end if;
  rm := public.dep_room(u, r.wk, p_floor); cur := public.dep_curses(r.wk); bl := coalesce(r.run -> 'bl', '[]'::jsonb);
  if rm in ('vault', 'shrine', 'merchant', 'trap') then p_won := true; end if;
  if not coalesce(p_won, false) then
    if bl ? 'wind' and not r.run ? 'windused' then
      update public.dep_state set run = (run - 'offer') || jsonb_build_object('left', lft - 1, 'windused', true), last_at = now() where uid = u;
      prev := jsonb_build_object('ok', true, 'won', false, 'wind', true);
    else
      update public.dep_state set run = (run - 'offer') || jsonb_build_object('left', 0, 'lost', p_floor), last_at = now() where uid = u;
      prev := jsonb_build_object('ok', true, 'won', false); end if;
    insert into public.xc_idem (uid, k, result) values (u, 'depc:' || p_key, prev);
    return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u))); end if;
  if r.run ->> 'el' = 'fortune' then mm := mm * 1.5; end if;
  if bl ? 'plunder' then mm := mm * 1.5; end if;
  if 'gold' = any(cur) then mm := mm * 2; end if;
  if bl ? 'tithe' then mc := mc * 1.3; end if;
  if 'gilt' = any(cur) then mc := mc * 1.5; end if;
  if bl ? 'omen' then dry_step := 2; end if;
  if rm = 'elite' then mm := mm * 2; mc := mc * 1.5; pc := .25;
  elsif rm = 'vault' then mm := mm * 3; mc := mc * 1.5; pc := .1;
  elsif rm = 'shrine' then mm := mm * .5; mc := mc * .5;
  elsif rm = 'merchant' then mm := 0; mc := 0;
  elsif rm = 'trap' then
    if p_choice = 'brave' then if random() < .55 then trap := 'won'; mm := mm * 2; mc := mc * 2; pc := .15; else trap := 'hurt'; mm := 0; mc := 0; extra := 1; end if;
    else trap := 'around'; mm := mm * .5; mc := mc * .5; end if; end if;
  if mc > 0 then e := public.xc_earn(round((80 + p_floor * 12 + case when p_floor % 5 = 0 then 300 + p_floor * 10 else 0 end) * mc)::bigint, 'depths'); end if;
  if mm > 0 then
    mt := least(8, 1 + p_floor / 14); mk := (array['alloy','circuit','crystal','bio','cube'])[1 + floor(random() * 5)::int];
    mn := ceil((2 + p_floor / 12.0) * mm * case when p_floor % 5 = 0 then 2 else 1 end)::int; mats := jsonb_build_object(mk || mt, mn);
    if p_floor % 10 = 0 then mats := mats || jsonb_build_object('void' || least(8, mt), ceil((1 + p_floor / 25.0) * least(mm, 3))::int); end if;
    if exists (select 1 from public.inv_state where uid = u) then perform public.inv_give(u, mats); end if; end if;
  got := jsonb_build_object('cr', coalesce((e ->> 'got')::bigint, 0), 'mats', mats, 'room', rm, 'trap', trap);
  if (rm = 'warden' or random() < pc) and exists (select 1 from public.inv_state where uid = u) then
    perform 1 from public.inv_state where uid = u for update;
    f_ := coalesce((select data ->> 'fac' from public.docs where path = 'players/' || u::text), 'terran'); if f_ !~ '^(terran|solar|nyx|verdant)$' then f_ := 'terran'; end if;
    sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int];
    rr := random();
    if rm = 'warden' then t := case when p_floor < 25 then case when rr < .15 then 5 else 4 end when p_floor < 60 then case when rr < .2 then 6 else 5 end else case when rr < .45 then 6 else 5 end end;
    else t := case when p_floor < 50 then 4 else 5 end; end if;
    if bl ? 'keen' and random() < .25 then t := least(6, t + 1); end if;
    if rm = 'warden' and p_floor >= 50 then
      p := case when r.sig_dry + dry_step >= 150 then 1 else 1.0 / 300 + greatest(0, r.sig_dry + dry_step - 75) * .004 end;
      if random() < p then sg := nextval('public.dep_sig_seq')::int; t := 6; end if; end if;
    id_ := public.inv_new(u, sl, t, 'vkp', f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u),
      'src', case when sg is not null then 'Signature · Floor ' || p_floor || ' of the Depths' when rm = 'warden' then 'the Warden of Floor ' || p_floor else 'Floor ' || p_floor || ' of the Depths' end)), 'depths');
    if sg is not null then update public.inv_item set lt = coalesce(lt, '{}') || jsonb_build_object('sg', sg, 'sgf', p_floor) where id = id_;
      insert into public.dep_sig (n, uid, floor, item) values (sg, u, p_floor, id_);
      insert into public.xc_feed (uid, kind, rar, txt) values (u, 'find', 8, public.xc_name(u) || ' found Signature #' || sg || ' · the Warden of Floor ' || p_floor || ' of the Pyramid Depths');
      update public.dep_state set sig_dry = 0, sigs = sigs + 1 where uid = u;
    elsif rm = 'warden' and p_floor >= 50 then update public.dep_state set sig_dry = sig_dry + dry_step where uid = u; end if;
    insert into public.inv_log (uid, kind, detail) values (u, 'depths', jsonb_build_object('id', id_, 'floor', p_floor, 'sg', sg, 'room', rm));
    update public.inv_state set ver = ver + 1 where uid = u;
    got := got || jsonb_build_object('id', id_, 't', t, 's', sl, 'sg', sg); end if;
  if lft - 1 - extra > 0 and (jsonb_array_length(bl) < 4 or rm = 'shrine') and rm <> 'merchant' then ofr := public.dep_offer(bl); end if;
  update public.dep_state set floor = p_floor, wbest = greatest(wbest, p_floor), best = greatest(best, p_floor), last_at = now(),
    run = (run - 'offer') || jsonb_build_object('left', greatest(0, lft - 1 - extra), 'won', coalesce((run ->> 'won')::int, 0) + 1) || case when ofr is not null and jsonb_array_length(ofr) > 0 then jsonb_build_object('offer', ofr) else '{}'::jsonb end,
    kills = case when rm = 'warden' then jsonb_set(coalesce(kills, '{}'::jsonb), array[p_floor::text], to_jsonb(coalesce((kills ->> p_floor::text)::int, 0) + 1)) else kills end where uid = u;
  prev := jsonb_build_object('ok', true, 'won', true, 'got', got); insert into public.xc_idem (uid, k, result) values (u, 'depc:' || p_key, prev);
  return prev || jsonb_build_object('d', public.dep_json(public.dep_row(u)), 'v', public.inv_view(u)); end $$;

revoke all on function public.dep_offer(jsonb) from public, anon, authenticated;
revoke all on function public.dep_bless(text, text), public.dep_shop(text, text), public.dep_clear2(int, boolean, text, text) from public, anon;
grant execute on function public.dep_bless(text, text), public.dep_shop(text, text), public.dep_clear2(int, boolean, text, text) to authenticated;
