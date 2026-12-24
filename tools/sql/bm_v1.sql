-- bm_v1 (v1297 + v1301): the dynamic Black Market, the Weekend Vault, and two read-only market figures for the remastered Exchange.
-- Approved plan "Exchange and loot remaster", sections 2 and 6 (owner: "Build it all"). Every price is in Galactic Credits (earned by
-- playing), so free players can buy everything.
--
-- The Black Market (xc_bm_get / xc_bm_buy), replacing the 02:00-06:00 dealer of xc_v8 (whose functions stay as they are):
--   * Six pieces a day, the same for everyone, refreshing at 00:00 UTC. Slot 0 is always Legendary or better. The day's six are made
--     once, by the first caller of the day, and kept in xc_bm_day, so the rotation never shifts during the day.
--   * The stall follows the season: up to three of the six (the headliner first) come from the current season's cosmetic set (the
--     same season -> set mapping as the game's seaCos), and from 1 December to 6 January from the Nivalor set (the Frostfall stall).
--   * Limited stock shared by the whole galaxy: Epic 12, Legendary 8, Mythic 4, Exotic 2 ("3 left in the galaxy"); one of each slot per
--     commander per day. When a piece sells out it is gone until it rotates back.
--   * Merchant reputation from purchases in the last 30 days: 3 makes you Trusted (5% off), 6 makes you a Confidant (5% off and a
--     hidden seventh slot, Mythic or better, 3 in stock).
--   * Each sale mints a numbered cosmetic (src 'bm') and writes the galaxy feed line "<name> bought <piece> from the Black Market".
-- The Weekend Vault (xc_bm_get's 'vault', xc_bm_bid): one Mythic up for auction from Saturday 00:00 to Monday 00:00 UTC, the same piece
--   for everyone. Bids are held by the Exchange (taken from the bidder's credits, given back at once when outbid, with the usual
--   'outbid' inbox note); a bid in the last five minutes extends the end to five minutes from then. The first call after the end
--   settles it: the winner gets the piece numbered (src 'vault') and the galaxy feed says "<name> won the Weekend Vault: <piece> for ₵N".
-- xc_trend(keys): the 14-day average sale price per listing key (by piece where it has two sales or more, else by rarity and kind).
-- xc_top_all(): the five best sales of all time (listings and Weekend Vaults), for the quiet-market feed.
-- Tables are reachable only through these security definer functions (RLS on, no policies). Test only inside BEGIN ... ROLLBACK.

create table if not exists public.xc_bm_day (day date primary key, si int, tname text, frost boolean not null default false, offers jsonb not null, at timestamptz not null default now());
create table if not exists public.xc_bm_buy (day date not null, slot int not null, uid uuid not null, cid bigint, price bigint not null, at timestamptz not null default now(), primary key (day, slot, uid));
create index if not exists xc_bm_buy_uid on public.xc_bm_buy (uid, day);
create table if not exists public.xc_bm_vault (wk date primary key, def text not null, name text not null, rar int not null, start_cr bigint not null, bid bigint, bidder uuid, bids int not null default 0,
  opens_at timestamptz not null, ends_at timestamptz not null, status text not null default 'open', cid bigint, at timestamptz not null default now());
alter table public.xc_bm_day enable row level security;
alter table public.xc_bm_buy enable row level security;
alter table public.xc_bm_vault enable row level security;

-- the season's cosmetic set for a date (the game's vpSeason + seaCos: seasons of 56 days from 2026-11-09)
create or replace function public.xc_bm_si(d date) returns int language sql immutable set search_path to 'public' as $$
  select case when s < 0 then 10 when s < 60 then (array[10,13,11,0,1,2,3,4,5,6,7,8,9,19,0,1,2,3,4,5,6,7,8,9,15,16,17,18,20,21,0,1,2,3,4,5,6,7,8,9,22,23,24,25,26,27,28,0,1,2,3,4,5,6,7,8,9,0,1,2])[s + 1] else (s - 47) % 10 end
  from (select floor((d - date '2026-11-09') / 56.0)::int s) z $$;
create or replace function public.xc_bm_sea(si int) returns text language sql immutable set search_path to 'public' as $$
  select (array['Leviathan','Cube','Pentarch','Starhive','Mimic','Wyrm','Aeon','Ruin','Sphinx','Petrified Star','Omens','Countdown','Carcinid','Signal','Continuum','Contamination','Living Station','Awakening','Aperture','Dead Stars','Chains','Eternity','Firstborn','Aurelion','Shivara','Quetzalcoatl','Judgment','Nivalor','Vorakh'])[si + 1] $$;
-- the season number of a Locker piece (lk:aura10, lk:auraS10), null for anything else
create or replace function public.xc_bm_dsi(p_def text) returns int language sql immutable set search_path to 'public' as $$
  select case when p_def ~ '^lk:[a-z]+S?[0-9]+$' then substring(p_def from '([0-9]+)$')::int else null end $$;
create or replace function public.xc_bm_price(r int) returns bigint language sql immutable as $$ select (case when r >= 7 then 20000 when r = 6 then 9000 when r = 5 then 4000 else 2000 end)::bigint $$;
create or replace function public.xc_bm_stock(r int) returns int language sql immutable as $$ select case when r >= 7 then 2 when r = 6 then 4 when r = 5 then 8 else 12 end $$;

-- the day's seven (six on show, one hidden), made once
create or replace function public.xc_bm_make(d date) returns public.xc_bm_day language plpgsql security definer set search_path to 'public' as $$
declare r public.xc_bm_day; frost boolean := (extract(month from d) = 12) or (extract(month from d) = 1 and extract(day from d) <= 6);
  si int; tn text; picked text[] := '{}'; o jsonb := '[]'::jsonb; x record; n int := 0; begin
  select * into r from public.xc_bm_day where day = d; if found then return r; end if;
  si := case when frost then 27 else public.xc_bm_si(d) end; tn := public.xc_bm_sea(si);
  -- slot 0: Legendary or better, from the season's set when it has one
  for x in select c.def, c.name, c.rar, c.slot, (public.xc_bm_dsi(c.def) = si or c.name ilike tn || ' %') th from public.cos_def c where c.pv_ok and c.tradable and c.rar between 5 and 7
      order by (public.xc_bm_dsi(c.def) = si or c.name ilike tn || ' %') desc nulls last, md5(c.def || d::text || 'h') limit 1 loop
    o := o || jsonb_build_array(jsonb_build_object('slot', 0, 'def', x.def, 'name', x.name, 'rar', x.rar, 'fam', x.slot, 'th', coalesce(x.th, false))); picked := picked || x.def; end loop;
  -- slots 1-2: two more from the season's set
  for x in select c.def, c.name, c.rar, c.slot from public.cos_def c where c.pv_ok and c.tradable and c.rar between 4 and 7 and not (c.def = any (picked)) and (public.xc_bm_dsi(c.def) = si or c.name ilike tn || ' %')
      order by md5(c.def || d::text || 't') limit 2 loop
    n := jsonb_array_length(o); o := o || jsonb_build_array(jsonb_build_object('slot', n, 'def', x.def, 'name', x.name, 'rar', x.rar, 'fam', x.slot, 'th', true)); picked := picked || x.def; end loop;
  -- the rest from everything else, one kind of piece each where it can
  for x in select def, name, rar, slot from (select distinct on (c.slot) c.def, c.name, c.rar, c.slot from public.cos_def c where c.pv_ok and c.tradable and c.rar between 4 and 7 and not (c.def = any (picked))
      and not coalesce(public.xc_bm_dsi(c.def) = si or c.name ilike tn || ' %', false) order by c.slot, md5(c.def || d::text || 'f')) z order by md5(def || d::text || 'g') limit greatest(0, 6 - jsonb_array_length(o)) loop
    n := jsonb_array_length(o); o := o || jsonb_build_array(jsonb_build_object('slot', n, 'def', x.def, 'name', x.name, 'rar', x.rar, 'fam', x.slot, 'th', false)); picked := picked || x.def; end loop;
  -- the hidden seventh, for Confidants: Mythic or better
  for x in select c.def, c.name, c.rar, c.slot from public.cos_def c where c.pv_ok and c.tradable and c.rar between 6 and 7 and not (c.def = any (picked)) order by md5(c.def || d::text || 's') limit 1 loop
    o := o || jsonb_build_array(jsonb_build_object('slot', 6, 'def', x.def, 'name', x.name, 'rar', x.rar, 'fam', x.slot, 'th', false, 'hid', true)); end loop;
  select jsonb_agg(e || jsonb_build_object('price', public.xc_bm_price((e ->> 'rar')::int), 'stock', case when (e ->> 'hid')::boolean then 3 else public.xc_bm_stock((e ->> 'rar')::int) end)) into o from jsonb_array_elements(o) e;
  insert into public.xc_bm_day (day, si, tname, frost, offers) values (d, si, case when frost then 'Frostfall' else tn end, frost, coalesce(o, '[]'::jsonb)) on conflict (day) do nothing;
  select * into r from public.xc_bm_day where day = d; return r; end $$;

-- reputation: purchases in the last 30 days
create or replace function public.xc_bm_rep(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('n', n, 'lvl', case when n >= 6 then 2 when n >= 3 then 1 else 0 end, 'next', case when n >= 6 then null when n >= 3 then 6 else 3 end, 'disc', case when n >= 3 then 5 else 0 end)
  from (select count(*)::int n from public.xc_bm_buy where uid = u and day > (now() at time zone 'utc')::date - 30) z $$;

-- the Weekend Vault: the weekend's row (made on first sight), settled lazily after it ends
create or replace function public.xc_bm_wk(t timestamptz) returns date language sql immutable as $$
  select case extract(dow from (t at time zone 'utc')) when 6 then (t at time zone 'utc')::date when 0 then (t at time zone 'utc')::date - 1 else (t at time zone 'utc')::date + (6 - extract(dow from (t at time zone 'utc'))::int) end $$;
create or replace function public.xc_bm_vrow(w date) returns public.xc_bm_vault language plpgsql security definer set search_path to 'public' as $$
declare v public.xc_bm_vault; x record; begin
  select * into v from public.xc_bm_vault where wk = w; if found then return v; end if;
  select c.def, c.name, c.rar into x from public.cos_def c where c.pv_ok and c.tradable and c.rar = 6 order by md5(c.def || w::text || 'vault') limit 1;
  if x.def is null then return null; end if;
  insert into public.xc_bm_vault (wk, def, name, rar, start_cr, opens_at, ends_at) values (w, x.def, x.name, x.rar, 15000, (w::timestamp) at time zone 'utc', ((w + 2)::timestamp) at time zone 'utc') on conflict (wk) do nothing;
  select * into v from public.xc_bm_vault where wk = w; return v; end $$;
create or replace function public.xc_bm_settle() returns void language plpgsql security definer set search_path to 'public' as $$
declare v public.xc_bm_vault; sn int; c public.cos_item; begin
  for v in select * from public.xc_bm_vault where status = 'open' and ends_at <= now() for update skip locked loop
    if v.bidder is null then update public.xc_bm_vault set status = 'unsold' where wk = v.wk; continue; end if;
    update public.cos_def set minted = minted + 1 where def = v.def returning minted into sn;
    insert into public.cos_item (uid, def, serial, pv, src) values (v.bidder, v.def, sn, jsonb_build_array(jsonb_build_object('k', 'vault', 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(v.bidder), 'cr', v.bid)), 'vault') returning * into c;
    update public.xc_bm_vault set status = 'won', cid = c.id where wk = v.wk;
    insert into public.xc_log (kind, uid, cr, detail) values ('vault_won', v.bidder, v.bid, jsonb_build_object('vault', v.wk, 'cos', c.id));
    insert into public.xc_feed (uid, kind, rar, txt) values (v.bidder, 'vault', v.rar, left(public.xc_name(v.bidder) || ' won the Weekend Vault: ' || v.name || ' for ₵' || to_char(v.bid, 'FM999,999,999'), 140));
  end loop; end $$;
create or replace function public.xc_bm_vjson(v public.xc_bm_vault, u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select case when v.wk is null then null else jsonb_build_object('wk', v.wk, 'def', v.def, 'name', v.name, 'rar', v.rar, 'start', v.start_cr, 'bid', v.bid, 'bids', v.bids, 'opens', v.opens_at, 'ends', v.ends_at,
    'open', v.status = 'open' and now() >= v.opens_at and now() < v.ends_at, 'status', v.status, 'lead', v.bidder is not null and v.bidder = u, 'leader', case when v.bidder is null then null else public.xc_name(v.bidder) end,
    'min', case when v.bid is null then v.start_cr else greatest(v.bid + 10, ceil(v.bid * 1.05)::bigint) end, 'won', v.status = 'won' and v.bidder = u) end $$;

create or replace function public.xc_bm_get() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); d date := (now() at time zone 'utc')::date; r public.xc_bm_day; rep jsonb; lvl int; disc int; o jsonb; v public.xc_bm_vault; last public.xc_bm_vault; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  perform public.xc_bm_settle(); r := public.xc_bm_make(d); rep := public.xc_bm_rep(u); lvl := (rep ->> 'lvl')::int; disc := (rep ->> 'disc')::int;
  select coalesce(jsonb_agg(e || jsonb_build_object('left', greatest(0, (e ->> 'stock')::int - (select count(*) from public.xc_bm_buy b where b.day = d and b.slot = (e ->> 'slot')::int))::int,
      'mine', exists (select 1 from public.xc_bm_buy b where b.day = d and b.slot = (e ->> 'slot')::int and b.uid = u), 'pay', (e ->> 'price')::bigint * (100 - disc) / 100) order by (e ->> 'slot')::int), '[]'::jsonb)
    into o from jsonb_array_elements(r.offers) e where coalesce((e ->> 'hid')::boolean, false) = false or lvl >= 2;
  v := public.xc_bm_vrow(public.xc_bm_wk(now()));
  select * into last from public.xc_bm_vault where status <> 'open' order by wk desc limit 1;
  return jsonb_build_object('v', 1, 'day', d, 'ends', ((d + 1)::timestamp) at time zone 'utc', 'si', r.si, 'theme', r.tname, 'frost', r.frost, 'rep', rep, 'offers', o, 'hidden', lvl < 2,
    'vault', public.xc_bm_vjson(v, u), 'last', case when last.wk is null then null else jsonb_build_object('name', last.name, 'rar', last.rar, 'bid', last.bid, 'status', last.status, 'winner', case when last.bidder is null then null else public.xc_name(last.bidder) end) end); end $$;

create or replace function public.xc_bm_buy(p_slot int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); d date := (now() at time zone 'utc')::date; r public.xc_bm_day; o jsonb; w public.xc_wallet; n int; sn int; c public.cos_item; prev jsonb; pr bigint; rep jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'bm:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  r := public.xc_bm_make(d); select e into o from jsonb_array_elements(r.offers) e where (e ->> 'slot')::int = p_slot; if o is null then return jsonb_build_object('err', 'slot'); end if;
  rep := public.xc_bm_rep(u); if coalesce((o ->> 'hid')::boolean, false) and (rep ->> 'lvl')::int < 2 then return jsonb_build_object('err', 'slot'); end if;
  perform pg_advisory_xact_lock(hashtext('xcbm' || d::text || p_slot::text));
  if exists (select 1 from public.xc_bm_buy where day = d and slot = p_slot and uid = u) then return jsonb_build_object('err', 'mine'); end if;
  select count(*) into n from public.xc_bm_buy where day = d and slot = p_slot; if n >= (o ->> 'stock')::int then return jsonb_build_object('err', 'gone'); end if;
  pr := (o ->> 'price')::bigint * (100 - (rep ->> 'disc')::int) / 100; w := public.xc_w(u);
  select * into w from public.xc_wallet where uid = u for update; if w.cr < pr then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - pr, updated_at = now() where uid = u;
  update public.cos_def set minted = minted + 1 where def = o ->> 'def' returning minted into sn;
  insert into public.cos_item (uid, def, serial, pv, src) values (u, o ->> 'def', sn, jsonb_build_array(jsonb_build_object('k', 'black', 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u), 'cr', pr)), 'bm') returning * into c;
  insert into public.xc_bm_buy (day, slot, uid, cid, price) values (d, p_slot, u, c.id, pr);
  insert into public.xc_log (kind, uid, cr, detail) values ('spend', u, pr, jsonb_build_object('bm', o ->> 'def', 'cos', c.id));
  insert into public.xc_feed (uid, kind, rar, txt) values (u, 'black', (o ->> 'rar')::int, left(public.xc_name(u) || ' bought ' || (o ->> 'name') || ' from the Black Market', 140));
  prev := jsonb_build_object('ok', true, 'got', public.cos_json(c), 'cr', w.cr - pr, 'paid', pr, 'left', (o ->> 'stock')::int - n - 1, 'rep', public.xc_bm_rep(u));
  insert into public.xc_idem (uid, k, result) values (u, 'bm:' || p_key, prev); return prev; end $$;

create or replace function public.xc_bm_bid(p_amt bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); v public.xc_bm_vault; w public.xc_wallet; mn bigint; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'vbid:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  perform public.xc_bm_settle(); v := public.xc_bm_vrow(public.xc_bm_wk(now()));
  select * into v from public.xc_bm_vault where wk = v.wk for update;
  if not found or v.status <> 'open' or now() < v.opens_at or now() >= v.ends_at then return jsonb_build_object('err', 'closed'); end if;
  if v.bidder = u then return jsonb_build_object('err', 'leading'); end if;
  mn := case when v.bid is null then v.start_cr else greatest(v.bid + 10, ceil(v.bid * 1.05)::bigint) end;
  if p_amt is null or p_amt < mn then return jsonb_build_object('err', 'low', 'min', mn); end if;
  if p_amt > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  w := public.xc_w(u); if w.cr < p_amt then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - p_amt, updated_at = now() where uid = u;
  if v.bidder is not null then perform public.xc_w(v.bidder); update public.xc_wallet set cr = cr + v.bid, updated_at = now() where uid = v.bidder;
    insert into public.xc_inbox (uid, cr, reason, item) values (v.bidder, v.bid, 'outbid', jsonb_build_object('name', 'the Weekend Vault: ' || v.name, 'price', p_amt)); end if;
  update public.xc_bm_vault set bid = p_amt, bidder = u, bids = bids + 1, ends_at = greatest(ends_at, now() + interval '5 minutes') where wk = v.wk returning * into v;
  insert into public.xc_log (kind, uid, cr, detail) values ('vault_bid', u, p_amt, jsonb_build_object('vault', v.wk));
  prev := jsonb_build_object('ok', true, 'bid', p_amt, 'cr', w.cr - p_amt, 'vault', public.xc_bm_vjson(v, u)); insert into public.xc_idem (uid, k, result) values (u, 'vbid:' || p_key, prev); return prev; end $$;

-- the 14-day average per listing key: {id, cat, rar, set, def, mkey}; by piece when it has two sales, else by kind and rarity
create or replace function public.xc_trend(p_keys jsonb) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_object_agg(q.id, q.v), '{}'::jsonb) from (
    select k ->> 'id' id, case when a.n >= 2 then jsonb_build_object('av', a.av, 'n', a.n, 'by', 'piece') else jsonb_build_object('av', b.av, 'n', b.n, 'by', 'kind') end v
    from (select value k from jsonb_array_elements(case when jsonb_typeof(p_keys) = 'array' then p_keys else '[]'::jsonb end) limit 60) e
    cross join lateral (select round(avg(l.price / greatest(l.qty, 1))) av, count(*)::int n from public.xc_list l where l.status = 'sold' and l.closed_at > now() - interval '14 days' and l.cat = k ->> 'cat'
      and (coalesce((k ->> 'rar')::int, 0) = 0 or l.rar = (k ->> 'rar')::int) and (coalesce(k ->> 'set', '') = '' or l.iset = k ->> 'set')
      and (coalesce(k ->> 'def', '') <> '' or coalesce(k ->> 'mkey', '') <> '') and (coalesce(k ->> 'def', '') = '' or l.item ->> 'def' = k ->> 'def') and (coalesce(k ->> 'mkey', '') = '' or l.item ->> 'k' = k ->> 'mkey')) a
    cross join lateral (select round(avg(l.price / greatest(l.qty, 1))) av, count(*)::int n from public.xc_list l where l.status = 'sold' and l.closed_at > now() - interval '14 days' and l.cat = k ->> 'cat'
      and (coalesce((k ->> 'rar')::int, 0) = 0 or l.rar = (k ->> 'rar')::int) and (coalesce(k ->> 'set', '') = '' or l.iset = k ->> 'set')) b
    where coalesce(k ->> 'id', '') <> '' and coalesce(k ->> 'cat', '') <> '') q $$;

-- the best five sales ever
create or replace function public.xc_top_all() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('top', coalesce(jsonb_agg(t order by (t ->> 'price')::bigint desc), '[]'::jsonb)) from (
    select t from (select jsonb_build_object('name', l.name, 'price', l.price, 'rar', l.rar, 'at', l.closed_at, 'by', public.xc_name(l.buyer)) t, l.price from public.xc_list l where l.status = 'sold'
      union all select jsonb_build_object('name', v.name, 'price', v.bid, 'rar', v.rar, 'at', v.ends_at, 'by', public.xc_name(v.bidder)), v.bid from public.xc_bm_vault v where v.status = 'won') z order by price desc limit 5) y $$;

revoke all on function public.xc_bm_make(date), public.xc_bm_rep(uuid), public.xc_bm_vrow(date), public.xc_bm_settle(), public.xc_bm_vjson(public.xc_bm_vault, uuid) from public, anon, authenticated;
revoke all on function public.xc_bm_get(), public.xc_bm_buy(int, text), public.xc_bm_bid(bigint, text), public.xc_trend(jsonb), public.xc_top_all() from public, anon;
grant execute on function public.xc_bm_get(), public.xc_bm_buy(int, text), public.xc_bm_bid(bigint, text), public.xc_trend(jsonb), public.xc_top_all() to authenticated;
