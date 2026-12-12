-- v1114 THE VOID EXCHANGE, phase 2: buy orders (credits held by the Exchange), price history, the market pulse and galaxy announcements,
-- and the set of each listed item (boss sets), so orders and searches can ask for "any Leviathan piece".
alter table public.xc_list add column if not exists iset text;
create index if not exists xc_list_open_set on public.xc_list (status, cat, iset, rar, price) where status = 'open';
create index if not exists xc_list_closed on public.xc_list (status, closed_at desc);
insert into public.xc_cfg (k, v) values ('orders', 5), ('order_days', 7), ('ann_day', 4) on conflict (k) do nothing;

create table if not exists public.xc_order (id bigint generated always as identity primary key, uid uuid not null, cat text not null, rar_min int not null, iset text, maxp bigint not null check (maxp > 0),
  status text not null default 'open', created_at timestamptz not null default now(), expires_at timestamptz not null, list_id bigint, paid bigint, closed_at timestamptz);
create index if not exists xc_order_open on public.xc_order (status, cat, maxp desc, id) where status = 'open';
create index if not exists xc_order_mine on public.xc_order (uid, status);
create table if not exists public.xc_feed (id bigint generated always as identity primary key, at timestamptz not null default now(), uid uuid, kind text not null, rar int, txt text not null);
create index if not exists xc_feed_at on public.xc_feed (at desc);
alter table public.xc_order enable row level security; alter table public.xc_feed enable row level security;

-- the set of a listed item comes from the item itself; then the listing meets the best waiting order, if any
create or replace function public.xc_list_set() returns trigger language plpgsql security definer set search_path to 'public' as $$ begin
  new.iset := case when coalesce(new.item ->> 'set', '') ~ '^[a-z]{2,10}$' then new.item ->> 'set' else null end; return new; end $$;
create or replace trigger xc_list_set before insert on public.xc_list for each row execute function public.xc_list_set();

-- one order meets one listing, at the listing's price; the buyer gets back what the order held above that price
create or replace function public.xc_fill(p_order bigint, p_list bigint) returns boolean language plpgsql security definer set search_path to 'public' as $$
declare o public.xc_order; l public.xc_list; fee_ bigint; begin
  select * into o from public.xc_order where id = p_order for update; select * into l from public.xc_list where id = p_list for update;
  if o.status <> 'open' or l.status <> 'open' or l.seller = o.uid or l.price > o.maxp then return false; end if;
  fee_ := ceil(l.price * public.xc_c('fee_pct') / 100.0)::bigint;
  perform public.xc_w(l.seller); update public.xc_wallet set cr = cr + (l.price - fee_), updated_at = now() where uid = l.seller;
  perform public.xc_w(o.uid); if o.maxp > l.price then update public.xc_wallet set cr = cr + (o.maxp - l.price), updated_at = now() where uid = o.uid; end if;
  update public.xc_list set status = 'sold', buyer = o.uid, fee = fee_, closed_at = now() where id = l.id;
  update public.xc_order set status = 'filled', list_id = l.id, paid = l.price, closed_at = now() where id = o.id;
  insert into public.xc_inbox (uid, item, reason, list_id) values (o.uid, jsonb_set(l.item, '{pv}', coalesce(l.item -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'trade', 'at', extract(epoch from now())::bigint * 1000, 'from', public.xc_name(l.seller), 'to', public.xc_name(o.uid), 'cr', l.price))), 'order', l.id);
  insert into public.xc_inbox (uid, cr, reason, list_id, item) values (l.seller, l.price - fee_, 'sold', l.id, jsonb_build_object('name', l.name, 'price', l.price, 'fee', fee_));
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('fill', o.uid, l.id, l.price, jsonb_build_object('order', o.id, 'seller', l.seller, 'fee', fee_)); return true; end $$;

create or replace function public.xc_match_ok(o public.xc_order, l public.xc_list) returns boolean language sql stable as $$
  select l.status = 'open' and l.expires_at > now() and l.seller <> o.uid and l.price <= o.maxp and l.rar >= o.rar_min
    and (l.cat = o.cat or (o.cat = 'gear' and l.cat like 'gear:%')) and (o.iset is null or l.iset = o.iset) $$;

create or replace function public.xc_list_match() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare oid_ bigint; begin
  select o.id into oid_ from public.xc_order o where o.status = 'open' and o.expires_at > now() and o.uid <> new.seller and o.maxp >= new.price and new.rar >= o.rar_min
    and (o.cat = new.cat or (o.cat = 'gear' and new.cat like 'gear:%')) and (o.iset is null or o.iset = new.iset) order by o.maxp desc, o.id limit 1 for update skip locked;
  if oid_ is not null then perform public.xc_fill(oid_, new.id); end if; return null; end $$;
create or replace trigger xc_list_match after insert on public.xc_list for each row execute function public.xc_list_match();

-- orders that ran out of time give their credits back
create or replace function public.xc_osweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare r record; n int := 0; begin
  for r in select * from public.xc_order where status = 'open' and expires_at <= now() order by id limit 200 for update skip locked loop
    update public.xc_order set status = 'expired', closed_at = now() where id = r.id; perform public.xc_w(r.uid);
    update public.xc_wallet set cr = cr + r.maxp, updated_at = now() where uid = r.uid; insert into public.xc_log (kind, uid, cr, detail) values ('oexpire', r.uid, r.maxp, jsonb_build_object('order', r.id)); n := n + 1; end loop; return n; end $$;

create or replace function public.xc_ord_post(p_cat text, p_rar int, p_set text, p_max bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; n int; o public.xc_order; lid bigint; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'ord:' || p_key; if res is not null then return res; end if;
  perform public.xc_sweep(); perform public.xc_osweep();
  if coalesce(p_cat, '') !~ '^(gear|gear:(weapon|shield|armor|reactor|bridge|engine|computer|artifact))$' then return jsonb_build_object('err', 'item'); end if;
  if p_rar is null or p_rar < 1 or p_rar > 8 then return jsonb_build_object('err', 'item'); end if;
  if p_set is not null and p_set <> '' and p_set !~ '^[a-z]{2,10}$' then return jsonb_build_object('err', 'item'); end if;
  if p_max < public.xc_c('price_min') or p_max > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select count(*) into n from public.xc_order where uid = u and status = 'open'; if n >= public.xc_c('orders') then return jsonb_build_object('err', 'orders'); end if;
  w := public.xc_w(u); if w.cr < p_max then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - p_max, updated_at = now() where uid = u;
  insert into public.xc_order (uid, cat, rar_min, iset, maxp, expires_at) values (u, p_cat, p_rar, nullif(p_set, ''), p_max, now() + make_interval(days => public.xc_c('order_days')::int)) returning * into o;
  insert into public.xc_log (kind, uid, cr, detail) values ('order', u, p_max, jsonb_build_object('order', o.id, 'cat', p_cat, 'rar', p_rar, 'set', p_set));
  -- an order that a listing already meets fills at once, at the cheapest such price
  select l.id into lid from public.xc_list l where public.xc_match_ok(o, l) order by l.price, l.id limit 1 for update skip locked;
  if lid is not null and public.xc_fill(o.id, lid) then res := jsonb_build_object('ok', true, 'id', o.id, 'filled', true, 'paid', (select paid from public.xc_order where id = o.id));
  else res := jsonb_build_object('ok', true, 'id', o.id, 'filled', false); end if;
  res := res || jsonb_build_object('cr', (select cr from public.xc_wallet where uid = u)); insert into public.xc_idem (uid, k, result) values (u, 'ord:' || p_key, res); return res; end $$;

create or replace function public.xc_ord_cancel(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); o public.xc_order; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into o from public.xc_order where id = p_id for update; if not found or o.uid <> u or o.status <> 'open' then return jsonb_build_object('err', 'gone'); end if;
  update public.xc_order set status = 'cancelled', closed_at = now() where id = o.id; perform public.xc_w(u);
  update public.xc_wallet set cr = cr + o.maxp, updated_at = now() where uid = u; insert into public.xc_log (kind, uid, cr, detail) values ('ocancel', u, o.maxp, jsonb_build_object('order', o.id));
  return jsonb_build_object('ok', true, 'cr', (select cr from public.xc_wallet where uid = u)); end $$;

create or replace function public.xc_ord_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_osweep();
  return jsonb_build_object('open', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'cat', cat, 'rar', rar_min, 'set', iset, 'max', maxp, 'exp', expires_at) order by id desc) from public.xc_order where uid = u and status = 'open'), '[]'::jsonb),
    'done', coalesce((select jsonb_agg(z order by (z ->> 'at') desc) from (select jsonb_build_object('id', id, 'cat', cat, 'rar', rar_min, 'set', iset, 'max', maxp, 'paid', paid, 'status', status, 'at', closed_at) z
      from public.xc_order where uid = u and status <> 'open' order by closed_at desc limit 20) q), '[]'::jsonb)); end $$;

-- price history of what really sold (last 30 sales of this kind) and the 7-day low, average and high
create or replace function public.xc_hist(p_cat text, p_rar int, p_set text) returns jsonb language sql stable security definer set search_path to 'public' as $$
  with s as (select closed_at, price, qty from public.xc_list where status = 'sold' and cat = p_cat and (p_rar is null or p_rar = 0 or rar = p_rar)
    and (p_set is null or p_set = '' or iset = p_set) order by closed_at desc limit 30),
  w as (select min(price / greatest(qty, 1)) lo, round(avg(price / greatest(qty, 1))) av, max(price / greatest(qty, 1)) hi, count(*) n from public.xc_list where status = 'sold' and cat = p_cat
    and (p_rar is null or p_rar = 0 or rar = p_rar) and (p_set is null or p_set = '' or iset = p_set) and closed_at > now() - interval '7 days')
  select jsonb_build_object('pts', coalesce((select jsonb_agg(jsonb_build_array(extract(epoch from closed_at)::bigint * 1000, price / greatest(qty, 1)) order by closed_at) from s), '[]'::jsonb),
    'lo', w.lo, 'av', w.av, 'hi', w.hi, 'n', w.n) from w $$;

-- the market pulse: the last day's trades, its biggest sales and the latest galaxy announcements
create or replace function public.xc_pulse() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('n', (select count(*) from public.xc_list where status = 'sold' and closed_at > now() - interval '1 day'),
    'top', coalesce((select jsonb_agg(t) from (select jsonb_build_object('name', name, 'price', price, 'rar', rar) t from public.xc_list where status = 'sold' and closed_at > now() - interval '1 day' order by price desc limit 5) x), '[]'::jsonb),
    'feed', coalesce((select jsonb_agg(f) from (select jsonb_build_object('id', id, 'at', at, 'txt', txt, 'rar', rar, 'kind', kind, 'mine', uid = auth.uid()) f from public.xc_feed order by id desc limit 12) y), '[]'::jsonb)) $$;

-- a galaxy announcement for an Exotic or Celestial find (the game reports it; a few a day per commander at most; the text is built here)
create or replace function public.xc_announce(p_name text, p_src text, p_rar int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; nm text; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_rar is null or p_rar < 7 or p_rar > 8 then return jsonb_build_object('err', 'rar'); end if;
  select count(*) into n from public.xc_feed where uid = u and at > now() - interval '1 day'; if n >= public.xc_c('ann_day') then return jsonb_build_object('err', 'limit'); end if;
  nm := regexp_replace(left(coalesce(p_name, ''), 60), '[<>]', '', 'g');
  insert into public.xc_feed (uid, kind, rar, txt) values (u, 'find', p_rar, public.xc_name(u) || ' found ' || nm || case when coalesce(p_src, '') <> '' then ' · ' || regexp_replace(left(p_src, 40), '[<>]', '', 'g') else '' end);
  return jsonb_build_object('ok', true); end $$;

-- browsing with a set filter (the phase 1 browse stays for older clients)
create or replace function public.xc_browse2(p_cat text, p_rar int, p_q text, p_sort text, p_off int, p_lim int, p_set text) returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); lim int := least(greatest(coalesce(p_lim, 20), 1), 40); begin
  return (select jsonb_build_object('rows', coalesce(jsonb_agg(r), '[]'::jsonb)) from (
    select jsonb_build_object('id', l.id, 'item', l.item, 'cat', l.cat, 'rar', l.rar, 'qty', l.qty, 'name', l.name, 'price', l.price, 'exp', l.expires_at, 'seller', public.xc_name(l.seller), 'mine', l.seller = u, 'set', l.iset) r
    from public.xc_list l where l.status = 'open' and l.expires_at > now()
      and (p_cat is null or p_cat = '' or l.cat = p_cat or (p_cat = 'gear' and l.cat like 'gear:%'))
      and (p_rar is null or p_rar = 0 or l.rar = p_rar) and (p_set is null or p_set = '' or l.iset = p_set)
      and (p_q is null or p_q = '' or l.name ilike '%' || replace(replace(left(p_q, 40), '%', ''), '_', '') || '%')
    order by case when p_sort = 'price_desc' then -l.price end, case when p_sort = 'price_asc' or p_sort is null or p_sort = '' then l.price end, case when p_sort = 'rar' then -l.rar end, case when p_sort = 'new' then -l.id end, l.id
    offset greatest(coalesce(p_off, 0), 0) limit lim) x); end $$;

revoke all on function public.xc_fill(bigint, bigint), public.xc_osweep(), public.xc_list_set(), public.xc_list_match(), public.xc_match_ok(public.xc_order, public.xc_list) from public, anon, authenticated;
grant execute on function public.xc_ord_post(text, int, text, bigint, text), public.xc_ord_cancel(bigint), public.xc_ord_mine(), public.xc_hist(text, int, text), public.xc_pulse(), public.xc_announce(text, text, int), public.xc_browse2(text, int, text, text, int, int, text) to authenticated;
revoke execute on function public.xc_ord_post(text, int, text, bigint, text), public.xc_ord_cancel(bigint), public.xc_ord_mine(), public.xc_hist(text, int, text), public.xc_pulse(), public.xc_announce(text, text, int), public.xc_browse2(text, int, text, text, int, int, text) from public, anon;
