-- v1119 THE VOID EXCHANGE 2.0, server part 1: direct trades (both sides in escrow, confirmations tied to a version, one atomic swap),
-- material buy orders with quantities and partial fills (and instant selling into them), full market search, receipts, merchant records,
-- listing slots earned by selling, a rate limit on listing, and a Credits spend for upgrade fees.

-- ---------- listing slots earned by selling; a listing rate limit ----------
insert into public.xc_cfg (k, v) values ('post_hour', 40), ('trade_open', 3), ('trade_idle_min', 30) on conflict (k) do nothing;
create or replace function public.xc_sales(u uuid) returns int language sql stable security definer set search_path to 'public' as $$
  select count(*)::int from public.xc_list where seller = u and status = 'sold' $$;
create or replace function public.xc_slots(u uuid) returns int language sql stable security definer set search_path to 'public' as $$
  select (public.xc_c('slots') + case when s >= 200 then 5 when s >= 100 then 4 when s >= 50 then 3 when s >= 25 then 2 when s >= 10 then 1 else 0 end)::int from (select public.xc_sales(u) s) z $$;

create or replace function public.xc_bal() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; begin if u is null then return null; end if; w := public.xc_w(u);
  return jsonb_build_object('cr', w.cr, 'earned', case when w.earn_day = current_date then w.earned else 0 end, 'cap', public.xc_c('earn_day'), 'fee', public.xc_c('fee_pct'), 'slots', public.xc_slots(u),
    'open', (select count(*) from public.xc_list where seller = u and status = 'open'), 'inbox', (select count(*) from public.xc_inbox where uid = u and claimed_at is null), 'sales', public.xc_sales(u)); end $$;

create or replace function public.xc_post(p_item jsonb, p_price bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); kind_ text; cat text; rar int; nm text; q int := 1; n int; id_ bigint; prev jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'post:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_sweep(); perform public.xc_w(u);
  if p_hours not in (24, 72, 168) then return jsonb_build_object('err', 'hours'); end if;
  if p_price < public.xc_c('price_min') or p_price > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select count(*) into n from public.xc_list where seller = u and status = 'open'; if n >= public.xc_slots(u) then return jsonb_build_object('err', 'slots'); end if;
  select count(*) into n from public.xc_log where uid = u and kind = 'post' and at > now() - interval '1 hour'; if n >= public.xc_c('post_hour') then return jsonb_build_object('err', 'rate'); end if;
  kind_ := p_item ->> 'kind'; if kind_ = 'gear' then
    if coalesce(p_item ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then return jsonb_build_object('err', 'item'); end if;
    rar := (p_item ->> 't')::int; if rar is null or rar < 1 or rar > 8 then return jsonb_build_object('err', 'item'); end if;
    if coalesce((p_item ->> 'bind'), '') <> '' then return jsonb_build_object('err', 'bound'); end if;
    cat := 'gear:' || (p_item ->> 's');
  elsif kind_ = 'mat' then
    if coalesce(p_item ->> 'k', '') !~ '^[a-z]{2,10}[1-8]$' then return jsonb_build_object('err', 'item'); end if;
    q := (p_item ->> 'n')::int; if q is null or q < 1 or q > 9999 then return jsonb_build_object('err', 'qty'); end if;
    rar := right(p_item ->> 'k', 1)::int; cat := 'mat';
  else return jsonb_build_object('err', 'item'); end if;
  nm := left(coalesce(p_item ->> 'name', 'Item'), 60);
  insert into public.xc_list (seller, item, cat, rar, slot, qty, name, price, expires_at, item_key) values (u, p_item, cat, rar, p_item ->> 's', q, nm, p_price, now() + make_interval(hours => p_hours), left(p_item ->> 'uid', 60)) returning id into id_;
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('post', u, id_, p_price, jsonb_build_object('name', nm));
  prev := jsonb_build_object('ok', true, 'id', id_, 'sold', (select status = 'sold' from public.xc_list where id = id_)); insert into public.xc_idem (uid, k, result) values (u, 'post:' || p_key, prev); return prev;
exception when unique_violation then return jsonb_build_object('err', 'dupe'); end $$;

-- ---------- material buy orders: quantity, unit price, partial fills ----------
alter table public.xc_order add column if not exists mkey text;
alter table public.xc_order add column if not exists qty int not null default 1;
alter table public.xc_order add column if not exists done int not null default 0;
create index if not exists xc_order_mat on public.xc_order (status, mkey, maxp desc, id) where status = 'open' and mkey is not null;

-- an order for materials holds unit × qty; it fills from listings of the same material at or under its unit price, and from instant sales
create or replace function public.xc_ord_mat(p_mkey text, p_unit bigint, p_qty int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; n int; o public.xc_order; res jsonb; tot bigint; r record; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'ordm:' || p_key; if res is not null then return res; end if;
  perform public.xc_sweep(); perform public.xc_osweep();
  if coalesce(p_mkey, '') !~ '^[a-z]{2,10}[1-8]$' then return jsonb_build_object('err', 'item'); end if;
  if p_qty is null or p_qty < 1 or p_qty > 9999 then return jsonb_build_object('err', 'qty'); end if;
  if p_unit is null or p_unit < 1 then return jsonb_build_object('err', 'price'); end if;
  tot := p_unit * p_qty; if tot < public.xc_c('price_min') or tot > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select count(*) into n from public.xc_order where uid = u and status = 'open'; if n >= public.xc_c('orders') then return jsonb_build_object('err', 'orders'); end if;
  w := public.xc_w(u); if w.cr < tot then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - tot, updated_at = now() where uid = u;
  insert into public.xc_order (uid, cat, rar_min, iset, maxp, expires_at, mkey, qty) values (u, 'mat', right(p_mkey, 1)::int, null, p_unit, now() + make_interval(days => public.xc_c('order_days')::int), p_mkey, p_qty) returning * into o;
  insert into public.xc_log (kind, uid, cr, detail) values ('order', u, tot, jsonb_build_object('order', o.id, 'mkey', p_mkey, 'qty', p_qty, 'unit', p_unit));
  -- listings already on the market at or under the unit price fill it, cheapest first, while they fit what is left
  for r in select l.id from public.xc_list l where l.status = 'open' and l.expires_at > now() and l.cat = 'mat' and l.item ->> 'k' = p_mkey and l.seller <> u and l.price <= p_unit * l.qty order by (l.price::numeric / l.qty), l.id for update skip locked loop
    perform public.xc_fillm(o.id, r.id); select * into o from public.xc_order where id = o.id; exit when o.status <> 'open'; end loop;
  res := jsonb_build_object('ok', true, 'id', o.id, 'done', o.done, 'cr', (select cr from public.xc_wallet where uid = u)); insert into public.xc_idem (uid, k, result) values (u, 'ordm:' || p_key, res); return res; end $$;

-- one material listing fills (part of) one material order, at the listing's own price; the order keeps the rest
create or replace function public.xc_fillm(p_order bigint, p_list bigint) returns boolean language plpgsql security definer set search_path to 'public' as $$
declare o public.xc_order; l public.xc_list; fee_ bigint; left_ int; begin
  select * into o from public.xc_order where id = p_order for update; select * into l from public.xc_list where id = p_list for update;
  if o.status <> 'open' or o.mkey is null or l.status <> 'open' or l.cat <> 'mat' or l.item ->> 'k' <> o.mkey or l.seller = o.uid then return false; end if;
  left_ := o.qty - o.done; if l.qty > left_ or l.price > o.maxp * l.qty then return false; end if;
  fee_ := ceil(l.price * public.xc_c('fee_pct') / 100.0)::bigint;
  perform public.xc_w(l.seller); update public.xc_wallet set cr = cr + (l.price - fee_), updated_at = now() where uid = l.seller;
  perform public.xc_w(o.uid); if o.maxp * l.qty > l.price then update public.xc_wallet set cr = cr + (o.maxp * l.qty - l.price), updated_at = now() where uid = o.uid; end if;
  update public.xc_list set status = 'sold', buyer = o.uid, fee = fee_, closed_at = now() where id = l.id;
  update public.xc_order set done = done + l.qty, status = case when done + l.qty >= qty then 'filled' else 'open' end, paid = coalesce(paid, 0) + l.price, list_id = l.id, closed_at = case when done + l.qty >= qty then now() else null end where id = o.id;
  insert into public.xc_inbox (uid, item, reason, list_id) values (o.uid, l.item, 'order', l.id);
  insert into public.xc_inbox (uid, cr, reason, list_id, item) values (l.seller, l.price - fee_, 'sold', l.id, jsonb_build_object('name', l.name, 'price', l.price, 'fee', fee_));
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('fillm', o.uid, l.id, l.price, jsonb_build_object('order', o.id, 'seller', l.seller, 'fee', fee_, 'qty', l.qty)); return true; end $$;

-- instant sell into a material order: the seller hands over part of the order's quantity and is paid at once (the game takes the materials out first)
create or replace function public.xc_ord_sell(p_order bigint, p_n int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); o public.xc_order; fee_ bigint; pay bigint; res jsonb; lid bigint; nm text; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'osell:' || p_key; if res is not null then return res; end if;
  perform public.xc_osweep();
  select * into o from public.xc_order where id = p_order for update;
  if not found or o.status <> 'open' or o.mkey is null then return jsonb_build_object('err', 'gone'); end if;
  if o.uid = u then return jsonb_build_object('err', 'own'); end if;
  if p_n is null or p_n < 1 or p_n > o.qty - o.done then return jsonb_build_object('err', 'qty', 'left', o.qty - o.done); end if;
  pay := o.maxp * p_n; fee_ := ceil(pay * public.xc_c('fee_pct') / 100.0)::bigint; nm := o.mkey || ' x' || p_n;
  perform public.xc_w(u); update public.xc_wallet set cr = cr + (pay - fee_), updated_at = now() where uid = u;
  update public.xc_order set done = done + p_n, paid = coalesce(paid, 0) + pay, status = case when done + p_n >= qty then 'filled' else 'open' end, closed_at = case when done + p_n >= qty then now() else null end where id = o.id;
  -- the sale is recorded like a listing that sold, so it counts in price history, receipts and merchant records
  insert into public.xc_list (seller, item, cat, rar, qty, name, price, fee, status, expires_at, buyer, closed_at) values (u, jsonb_build_object('kind', 'mat', 'k', o.mkey, 'n', p_n, 'name', nm), 'mat', right(o.mkey, 1)::int, p_n, nm, pay, fee_, 'sold', now(), o.uid, now()) returning id into lid;
  insert into public.xc_inbox (uid, item, reason, list_id) values (o.uid, jsonb_build_object('kind', 'mat', 'k', o.mkey, 'n', p_n, 'name', nm), 'order', lid);
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('osell', u, lid, pay, jsonb_build_object('order', o.id, 'buyer', o.uid, 'fee', fee_, 'qty', p_n));
  res := jsonb_build_object('ok', true, 'paid', pay - fee_, 'fee', fee_, 'cr', (select cr from public.xc_wallet where uid = u)); insert into public.xc_idem (uid, k, result) values (u, 'osell:' || p_key, res); return res; end $$;

-- the material list trigger: a new material listing meets the best material order that it fits
create or replace function public.xc_list_match() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare oid_ bigint; begin
  if new.cat = 'mat' then
    if new.status <> 'open' then return null; end if;
    select o.id into oid_ from public.xc_order o where o.status = 'open' and o.expires_at > now() and o.mkey = new.item ->> 'k' and o.uid <> new.seller and o.maxp * new.qty >= new.price and o.qty - o.done >= new.qty order by o.maxp desc, o.id limit 1 for update skip locked;
    if oid_ is not null then perform public.xc_fillm(oid_, new.id); end if; return null; end if;
  if new.status <> 'open' then return null; end if;
  select o.id into oid_ from public.xc_order o where o.status = 'open' and o.mkey is null and o.expires_at > now() and o.uid <> new.seller and o.maxp >= new.price and new.rar >= o.rar_min
    and (o.cat = new.cat or (o.cat = 'gear' and new.cat like 'gear:%')) and (o.iset is null or o.iset = new.iset) order by o.maxp desc, o.id limit 1 for update skip locked;
  if oid_ is not null then perform public.xc_fill(oid_, new.id); end if; return null; end $$;

-- orders that run out give back what they still hold (materials: unit × what is left)
create or replace function public.xc_osweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare r record; n int := 0; back bigint; begin
  for r in select * from public.xc_order where status = 'open' and expires_at <= now() order by id limit 200 for update skip locked loop
    back := case when r.mkey is not null then r.maxp * (r.qty - r.done) else r.maxp end;
    update public.xc_order set status = 'expired', closed_at = now() where id = r.id; perform public.xc_w(r.uid);
    update public.xc_wallet set cr = cr + back, updated_at = now() where uid = r.uid; insert into public.xc_log (kind, uid, cr, detail) values ('oexpire', r.uid, back, jsonb_build_object('order', r.id)); n := n + 1; end loop; return n; end $$;
create or replace function public.xc_ord_cancel(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); o public.xc_order; back bigint; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into o from public.xc_order where id = p_id for update; if not found or o.uid <> u or o.status <> 'open' then return jsonb_build_object('err', 'gone'); end if;
  back := case when o.mkey is not null then o.maxp * (o.qty - o.done) else o.maxp end;
  update public.xc_order set status = 'cancelled', closed_at = now() where id = o.id; perform public.xc_w(u);
  update public.xc_wallet set cr = cr + back, updated_at = now() where uid = u; insert into public.xc_log (kind, uid, cr, detail) values ('ocancel', u, back, jsonb_build_object('order', o.id));
  return jsonb_build_object('ok', true, 'back', back, 'cr', (select cr from public.xc_wallet where uid = u)); end $$;
create or replace function public.xc_ord_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_osweep();
  return jsonb_build_object('open', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'cat', cat, 'rar', rar_min, 'set', iset, 'max', maxp, 'exp', expires_at, 'mkey', mkey, 'qty', qty, 'done', done) order by id desc) from public.xc_order where uid = u and status = 'open'), '[]'::jsonb),
    'done', coalesce((select jsonb_agg(z order by (z ->> 'at') desc) from (select jsonb_build_object('id', id, 'cat', cat, 'rar', rar_min, 'set', iset, 'max', maxp, 'paid', paid, 'status', status, 'at', closed_at, 'mkey', mkey, 'qty', qty, 'done', done) z
      from public.xc_order where uid = u and status <> 'open' order by closed_at desc limit 20) q), '[]'::jsonb)); end $$;
-- the book for one material: what's for sale (cheapest per unit) and who's buying (best unit price), and the open orders to sell into
create or replace function public.xc_book(p_mkey text) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('ask', (select min(price::numeric / qty) from public.xc_list where status = 'open' and expires_at > now() and cat = 'mat' and item ->> 'k' = p_mkey),
    'supply', (select coalesce(sum(qty), 0) from public.xc_list where status = 'open' and expires_at > now() and cat = 'mat' and item ->> 'k' = p_mkey),
    'bid', (select max(maxp) from public.xc_order where status = 'open' and expires_at > now() and mkey = p_mkey),
    'demand', (select coalesce(sum(qty - done), 0) from public.xc_order where status = 'open' and expires_at > now() and mkey = p_mkey),
    'orders', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'unit', maxp, 'left', qty - done, 'mine', uid = auth.uid()) order by maxp desc, id) from (select * from public.xc_order where status = 'open' and expires_at > now() and mkey = p_mkey order by maxp desc, id limit 10) z), '[]'::jsonb),
    'last', (select jsonb_build_object('unit', round(price::numeric / qty), 'at', closed_at) from public.xc_list where status = 'sold' and cat = 'mat' and item ->> 'k' = p_mkey order by closed_at desc limit 1),
    'med', (select percentile_cont(.5) within group (order by price::numeric / qty) from (select price, qty from public.xc_list where status = 'sold' and cat = 'mat' and item ->> 'k' = p_mkey and closed_at > now() - interval '7 days') z),
    'n7', (select count(*) from public.xc_list where status = 'sold' and cat = 'mat' and item ->> 'k' = p_mkey and closed_at > now() - interval '7 days')) $$;

-- ---------- full market search ----------
create or replace function public.xc_search(p jsonb) returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); v_lim int := least(greatest(coalesce((p ->> 'lim')::int, 20), 1), 40); v_off_ int := greatest(coalesce((p ->> 'off')::int, 0), 0);
  v_cat text := coalesce(p ->> 'cat', ''); v_rmin int := coalesce((p ->> 'rmin')::int, 0); v_rar int := coalesce((p ->> 'rar')::int, 0); v_q text := left(coalesce(p ->> 'q', ''), 40); v_st text := coalesce(p ->> 'set', '');
  v_pmin bigint := coalesce((p ->> 'pmin')::bigint, 0); v_pmax bigint := coalesce((p ->> 'pmax')::bigint, 0); v_lvmin int := coalesce((p ->> 'lvmin')::int, 0); v_fac text := coalesce(p ->> 'fac', ''); v_sel uuid := nullif(p ->> 'seller', '')::uuid; v_srt text := coalesce(p ->> 'sort', 'price_asc'); v_mk text := coalesce(p ->> 'mkey', ''); begin
  return (select jsonb_build_object('rows', coalesce(jsonb_agg(r), '[]'::jsonb)) from (
    select jsonb_build_object('id', l.id, 'item', l.item, 'cat', l.cat, 'rar', l.rar, 'qty', l.qty, 'name', l.name, 'price', l.price, 'exp', l.expires_at, 'at', l.created_at, 'seller', public.xc_name(l.seller), 'sid', l.seller, 'mine', l.seller = u, 'set', l.iset) r
    from public.xc_list l where l.status = 'open' and l.expires_at > now()
      and (v_cat = '' or l.cat = v_cat or (v_cat = 'gear' and l.cat like 'gear:%')) and (v_rar = 0 or l.rar = v_rar) and (v_rmin = 0 or l.rar >= v_rmin) and (v_st = '' or (v_st = '*' and l.iset is not null) or l.iset = v_st)
      and (v_pmin = 0 or l.price >= v_pmin) and (v_pmax = 0 or l.price <= v_pmax) and (v_lvmin = 0 or coalesce((l.item ->> 'lv')::int, 0) >= v_lvmin) and (v_fac = '' or l.item ->> 'f' = v_fac) and (v_sel is null or l.seller = v_sel)
      and (v_mk = '' or l.item ->> 'k' = v_mk) and (v_q = '' or l.name ilike '%' || replace(replace(v_q, '%', ''), '_', '') || '%')
    order by case when v_srt = 'price_desc' then -l.price end, case when v_srt = 'price_asc' then l.price end, case when v_srt = 'unit' then l.price::numeric / l.qty end, case when v_srt = 'rar' then -l.rar end,
      case when v_srt = 'new' then -l.id end, case when v_srt = 'ending' then extract(epoch from l.expires_at) end, case when v_srt = 'lv' then -coalesce((l.item ->> 'lv')::int, 0) end, l.id
    offset v_off_ limit v_lim) x); end $$;

-- ---------- receipts (sales are paid into the wallet when they happen; this is the record) ----------
create or replace function public.xc_receipts(p_off int) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(r), '[]'::jsonb) from (select jsonb_build_object('ref', 'XC-' || id, 'name', name, 'qty', qty, 'price', price, 'fee', case when seller = auth.uid() then fee else 0 end, 'role', case when seller = auth.uid() then 'sold' else 'bought' end,
      'at', closed_at, 'who', public.xc_name(case when seller = auth.uid() then buyer else seller end)) r from public.xc_list where status = 'sold' and (seller = auth.uid() or buyer = auth.uid()) order by closed_at desc offset greatest(coalesce(p_off, 0), 0) limit 30) z $$;
create or replace function public.xc_ended() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('ref', 'XC-' || id, 'name', name, 'status', status, 'at', closed_at, 'price', price) order by closed_at desc), '[]'::jsonb) from (select * from public.xc_list where seller = auth.uid() and status in ('expired', 'cancelled') order by closed_at desc limit 30) z $$;

-- ---------- merchants: verified activity only (counts of completed trades), storefronts ----------
create table if not exists public.xc_trade (id bigint generated always as identity primary key, a uuid not null, b uuid not null, status text not null default 'invite', a_items jsonb not null default '[]', b_items jsonb not null default '[]',
  a_cr bigint not null default 0, b_cr bigint not null default 0, a_ok boolean not null default false, b_ok boolean not null default false, ver int not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), closed_at timestamptz);
create index if not exists xc_trade_a on public.xc_trade (a, status); create index if not exists xc_trade_b on public.xc_trade (b, status);
alter table public.xc_trade enable row level security;
create or replace function public.xc_merch(p_uid uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('uid', p_uid, 'name', public.xc_name(p_uid), 'sales', (select count(*) from public.xc_list where seller = p_uid and status = 'sold'), 'buys', (select count(*) from public.xc_list where buyer = p_uid and status = 'sold'),
    'trades', (select count(*) from public.xc_trade where (a = p_uid or b = p_uid) and status = 'done'), 'open', (select count(*) from public.xc_list where seller = p_uid and status = 'open' and expires_at > now()),
    'since', (select min(at) from public.xc_log where uid = p_uid), 'volume', (select coalesce(sum(price), 0) from public.xc_list where seller = p_uid and status = 'sold'),
    'sets', (select count(distinct iset) from public.xc_list where seller = p_uid and status = 'sold' and iset is not null), 'top', (select max(rar) from public.xc_list where seller = p_uid and status = 'sold')) $$;
create or replace function public.xc_merch_top() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('uid', seller, 'name', public.xc_name(seller), 'sales', n, 'open', (select count(*) from public.xc_list o where o.seller = z.seller and o.status = 'open' and o.expires_at > now())) order by n desc), '[]'::jsonb)
  from (select seller, count(*) n from public.xc_list where status = 'sold' and closed_at > now() - interval '30 days' group by seller order by n desc limit 30) z $$;

-- ---------- direct trades: both sides in escrow; any change clears both confirmations; a confirmation names the version it saw ----------
create or replace function public.xc_tr_back(t public.xc_trade) returns void language plpgsql security definer set search_path to 'public' as $$
declare it jsonb; begin
  for it in select * from jsonb_array_elements(t.a_items) loop insert into public.xc_inbox (uid, item, reason) values (t.a, it, 'trade-back'); end loop;
  for it in select * from jsonb_array_elements(t.b_items) loop insert into public.xc_inbox (uid, item, reason) values (t.b, it, 'trade-back'); end loop;
  if t.a_cr > 0 then perform public.xc_w(t.a); update public.xc_wallet set cr = cr + t.a_cr, updated_at = now() where uid = t.a; end if;
  if t.b_cr > 0 then perform public.xc_w(t.b); update public.xc_wallet set cr = cr + t.b_cr, updated_at = now() where uid = t.b; end if; end $$;
create or replace function public.xc_tr_sweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare t public.xc_trade; n int := 0; begin
  for t in select * from public.xc_trade where status in ('invite', 'open') and updated_at < now() - make_interval(mins => public.xc_c('trade_idle_min')::int) order by id limit 100 for update skip locked loop
    perform public.xc_tr_back(t); update public.xc_trade set status = 'expired', closed_at = now() where id = t.id; insert into public.xc_log (kind, uid, detail) values ('texpire', t.a, jsonb_build_object('trade', t.id)); n := n + 1; end loop; return n; end $$;
create or replace function public.xc_tr_view(t public.xc_trade, u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('id', t.id, 'status', t.status, 'me', case when t.a = u then 'a' else 'b' end, 'other', public.xc_name(case when t.a = u then t.b else t.a end), 'oid', case when t.a = u then t.b else t.a end,
    'mine', case when t.a = u then t.a_items else t.b_items end, 'theirs', case when t.a = u then t.b_items else t.a_items end, 'my_cr', case when t.a = u then t.a_cr else t.b_cr end, 'their_cr', case when t.a = u then t.b_cr else t.a_cr end,
    'my_ok', case when t.a = u then t.a_ok else t.b_ok end, 'their_ok', case when t.a = u then t.b_ok else t.a_ok end, 'ver', t.ver, 'at', t.updated_at, 'invited', t.a = u) $$;
create or replace function public.xc_tr_invite(p_to uuid) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; t public.xc_trade; begin if u is null then return jsonb_build_object('err', 'auth'); end if; perform public.xc_tr_sweep();
  if p_to is null or p_to = u then return jsonb_build_object('err', 'who'); end if;
  if not exists (select 1 from public.docs where path = 'profiles/' || p_to::text) then return jsonb_build_object('err', 'who'); end if;
  select count(*) into n from public.xc_trade where (a = u or b = u) and status in ('invite', 'open'); if n >= public.xc_c('trade_open') then return jsonb_build_object('err', 'trades'); end if;
  select count(*) into n from public.xc_trade where a = u and created_at > now() - interval '1 hour'; if n >= 20 then return jsonb_build_object('err', 'rate'); end if;
  select * into t from public.xc_trade where status in ('invite', 'open') and ((a = u and b = p_to) or (a = p_to and b = u)) limit 1; if found then return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end if;
  insert into public.xc_trade (a, b) values (u, p_to) returning * into t; insert into public.xc_log (kind, uid, detail) values ('tinvite', u, jsonb_build_object('trade', t.id, 'to', p_to));
  return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end $$;
create or replace function public.xc_tr_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_tr_sweep();
  return coalesce((select jsonb_agg(public.xc_tr_view(t, u) order by t.id desc) from public.xc_trade t where (t.a = u or t.b = u) and (t.status in ('invite', 'open') or (t.closed_at > now() - interval '1 day'))), '[]'::jsonb); end $$;
create or replace function public.xc_tr_accept(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; begin select * into t from public.xc_trade where id = p_id for update;
  if not found or t.b <> u or t.status <> 'invite' then return jsonb_build_object('err', 'gone'); end if;
  update public.xc_trade set status = 'open', updated_at = now(), ver = ver + 1 where id = p_id returning * into t; return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end $$;
-- put an item on my side (the game has already taken it out of the save; same key, same answer)
create or replace function public.xc_tr_put(p_id bigint, p_item jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; res jsonb; side text; it jsonb := p_item; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'tput:' || p_key; if res is not null then return res; end if;
  select * into t from public.xc_trade where id = p_id for update; if not found or t.status <> 'open' or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if;
  if coalesce(it ->> 'bind', '') <> '' then return jsonb_build_object('err', 'bound'); end if;
  if it ->> 'kind' = 'gear' then if coalesce(it ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or coalesce((it ->> 't')::int, 0) not between 1 and 8 then return jsonb_build_object('err', 'item'); end if;
  elsif it ->> 'kind' = 'mat' then if coalesce(it ->> 'k', '') !~ '^[a-z]{2,10}[1-8]$' or coalesce((it ->> 'n')::int, 0) not between 1 and 9999 then return jsonb_build_object('err', 'item'); end if;
  else return jsonb_build_object('err', 'item'); end if;
  side := case when t.a = u then 'a' else 'b' end; if jsonb_array_length(case when side = 'a' then t.a_items else t.b_items end) >= 8 then return jsonb_build_object('err', 'full'); end if;
  if side = 'a' then update public.xc_trade set a_items = a_items || jsonb_build_array(it), a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t;
  else update public.xc_trade set b_items = b_items || jsonb_build_array(it), a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t; end if;
  res := jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); insert into public.xc_idem (uid, k, result) values (u, 'tput:' || p_key, jsonb_build_object('ok', true, 'id', p_id)); return res; end $$;
-- take an item back off my side: it goes home through the inbox
create or replace function public.xc_tr_take(p_id bigint, p_idx int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; arr jsonb; it jsonb; begin select * into t from public.xc_trade where id = p_id for update;
  if not found or t.status <> 'open' or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if;
  arr := case when t.a = u then t.a_items else t.b_items end; if p_idx is null or p_idx < 0 or p_idx >= jsonb_array_length(arr) then return jsonb_build_object('err', 'item'); end if;
  it := arr -> p_idx; insert into public.xc_inbox (uid, item, reason) values (u, it, 'trade-back');
  if t.a = u then update public.xc_trade set a_items = a_items - p_idx, a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t;
  else update public.xc_trade set b_items = b_items - p_idx, a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t; end if;
  return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end $$;
-- set my Credits offer: the difference moves between my wallet and the trade at once, so offered Credits can't be spent elsewhere
create or replace function public.xc_tr_cr(p_id bigint, p_cr bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; w public.xc_wallet; cur bigint; d bigint; begin select * into t from public.xc_trade where id = p_id for update;
  if not found or t.status <> 'open' or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if;
  if p_cr is null or p_cr < 0 or p_cr > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  cur := case when t.a = u then t.a_cr else t.b_cr end; d := p_cr - cur; w := public.xc_w(u); if d > 0 and w.cr < d then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - d, updated_at = now() where uid = u;
  if t.a = u then update public.xc_trade set a_cr = p_cr, a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t;
  else update public.xc_trade set b_cr = p_cr, a_ok = false, b_ok = false, ver = ver + 1, updated_at = now() where id = p_id returning * into t; end if;
  return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u), 'cr', (select cr from public.xc_wallet where uid = u)); end $$;
-- confirm what I see (version p_ver); when both have confirmed the same version, one atomic swap
create or replace function public.xc_tr_ok(p_id bigint, p_ver int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; it jsonb; at_ bigint := extract(epoch from now())::bigint * 1000; na text; nb text; begin select * into t from public.xc_trade where id = p_id for update;
  if not found or t.status <> 'open' or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if;
  if p_ver is distinct from t.ver then return jsonb_build_object('err', 'changed', 't', public.xc_tr_view(t, u)); end if;
  if jsonb_array_length(t.a_items) = 0 and jsonb_array_length(t.b_items) = 0 and t.a_cr = 0 and t.b_cr = 0 then return jsonb_build_object('err', 'empty'); end if;
  if t.a = u then update public.xc_trade set a_ok = true, updated_at = now() where id = p_id returning * into t; else update public.xc_trade set b_ok = true, updated_at = now() where id = p_id returning * into t; end if;
  if t.a_ok and t.b_ok then na := public.xc_name(t.a); nb := public.xc_name(t.b);
    for it in select * from jsonb_array_elements(t.a_items) loop insert into public.xc_inbox (uid, item, reason) values (t.b, case when it ->> 'kind' = 'gear' then jsonb_set(it, '{pv}', coalesce(it -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'trade', 'at', at_, 'from', na, 'to', nb, 'cr', 0))) else it end, 'trade'); end loop;
    for it in select * from jsonb_array_elements(t.b_items) loop insert into public.xc_inbox (uid, item, reason) values (t.a, case when it ->> 'kind' = 'gear' then jsonb_set(it, '{pv}', coalesce(it -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'trade', 'at', at_, 'from', nb, 'to', na, 'cr', 0))) else it end, 'trade'); end loop;
    if t.a_cr > 0 then perform public.xc_w(t.b); update public.xc_wallet set cr = cr + t.a_cr, updated_at = now() where uid = t.b; end if;
    if t.b_cr > 0 then perform public.xc_w(t.a); update public.xc_wallet set cr = cr + t.b_cr, updated_at = now() where uid = t.a; end if;
    update public.xc_trade set status = 'done', closed_at = now() where id = p_id returning * into t;
    insert into public.xc_log (kind, uid, cr, detail) values ('trade', t.a, t.a_cr + t.b_cr, jsonb_build_object('trade', t.id, 'b', t.b, 'a_n', jsonb_array_length(t.a_items), 'b_n', jsonb_array_length(t.b_items), 'a_cr', t.a_cr, 'b_cr', t.b_cr)); end if;
  return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end $$;
create or replace function public.xc_tr_cancel(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; begin select * into t from public.xc_trade where id = p_id for update;
  if not found or t.status not in ('invite', 'open') or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if;
  perform public.xc_tr_back(t); update public.xc_trade set status = 'cancelled', closed_at = now() where id = p_id returning * into t; insert into public.xc_log (kind, uid, detail) values ('tcancel', u, jsonb_build_object('trade', t.id));
  return jsonb_build_object('ok', true, 'cr', (select cr from public.xc_wallet where uid = u)); end $$;
create or replace function public.xc_tr_get(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); t public.xc_trade; begin perform public.xc_tr_sweep(); select * into t from public.xc_trade where id = p_id; if not found or (t.a <> u and t.b <> u) then return jsonb_build_object('err', 'gone'); end if; return jsonb_build_object('ok', true, 't', public.xc_tr_view(t, u)); end $$;

-- ---------- a Credits sink for upgrade fees (the game applies the upgrade only after this says ok; same key, same answer) ----------
create or replace function public.xc_spend(p_amt bigint, p_why text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'spend:' || p_key; if res is not null then return res; end if;
  if p_amt is null or p_amt < 1 or p_amt > 10000000 then return jsonb_build_object('err', 'price'); end if;
  w := public.xc_w(u); if w.cr < p_amt then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - p_amt, updated_at = now() where uid = u; insert into public.xc_log (kind, uid, cr, detail) values ('sink', u, p_amt, jsonb_build_object('why', left(coalesce(p_why, ''), 40)));
  res := jsonb_build_object('ok', true, 'cr', (select cr from public.xc_wallet where uid = u)); insert into public.xc_idem (uid, k, result) values (u, 'spend:' || p_key, res); return res; end $$;

revoke all on function public.xc_sales(uuid), public.xc_slots(uuid), public.xc_fillm(bigint, bigint), public.xc_tr_back(public.xc_trade), public.xc_tr_sweep(), public.xc_tr_view(public.xc_trade, uuid) from public, anon, authenticated;
grant execute on function public.xc_ord_mat(text, bigint, int, text), public.xc_ord_sell(bigint, int, text), public.xc_book(text), public.xc_search(jsonb), public.xc_receipts(int), public.xc_ended(), public.xc_merch(uuid), public.xc_merch_top(),
  public.xc_tr_invite(uuid), public.xc_tr_mine(), public.xc_tr_accept(bigint), public.xc_tr_put(bigint, jsonb, text), public.xc_tr_take(bigint, int), public.xc_tr_cr(bigint, bigint), public.xc_tr_ok(bigint, int), public.xc_tr_cancel(bigint), public.xc_tr_get(bigint), public.xc_spend(bigint, text, text) to authenticated;
revoke execute on function public.xc_ord_mat(text, bigint, int, text), public.xc_ord_sell(bigint, int, text), public.xc_book(text), public.xc_search(jsonb), public.xc_receipts(int), public.xc_ended(), public.xc_merch(uuid), public.xc_merch_top(),
  public.xc_tr_invite(uuid), public.xc_tr_mine(), public.xc_tr_accept(bigint), public.xc_tr_put(bigint, jsonb, text), public.xc_tr_take(bigint, int), public.xc_tr_cr(bigint, bigint), public.xc_tr_ok(bigint, int), public.xc_tr_cancel(bigint), public.xc_tr_get(bigint), public.xc_spend(bigint, text, text) from public, anon;
