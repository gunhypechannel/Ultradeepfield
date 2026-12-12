-- v1113 THE VOID EXCHANGE, phase 1: Galactic Credits and the Consignment Exchange (server-authoritative trades).
-- Credits live here, never in the save. Listed items live here (escrow) until sold, cancelled or expired. Every change of credits or items
-- is one transaction; purchases are idempotent per buyer key; deliveries go to an inbox the game claims exactly once.
create table if not exists public.xc_cfg (k text primary key, v numeric not null);
insert into public.xc_cfg (k, v) values ('fee_pct', 5), ('slots', 5), ('earn_day', 25000), ('earn_once', 4000), ('price_min', 10), ('price_max', 50000000), ('start_cr', 500)
  on conflict (k) do nothing;
create table if not exists public.xc_wallet (uid uuid primary key, cr bigint not null default 0 check (cr >= 0), earn_day date, earned bigint not null default 0, updated_at timestamptz not null default now());
create table if not exists public.xc_list (id bigint generated always as identity primary key, seller uuid not null, item jsonb not null, cat text not null, rar int not null, slot text, qty int not null default 1,
  name text not null, price bigint not null check (price > 0), fee bigint not null default 0, status text not null default 'open', created_at timestamptz not null default now(), expires_at timestamptz not null,
  buyer uuid, closed_at timestamptz, item_key text);
create index if not exists xc_list_open on public.xc_list (status, cat, rar, price) where status = 'open';
create index if not exists xc_list_seller on public.xc_list (seller, status);
create unique index if not exists xc_list_item_open on public.xc_list (seller, item_key) where status = 'open' and item_key is not null;
create table if not exists public.xc_inbox (id bigint generated always as identity primary key, uid uuid not null, item jsonb, cr bigint not null default 0, reason text not null, list_id bigint, created_at timestamptz not null default now(), claimed_at timestamptz);
create index if not exists xc_inbox_mine on public.xc_inbox (uid) where claimed_at is null;
create table if not exists public.xc_log (id bigint generated always as identity primary key, at timestamptz not null default now(), kind text not null, uid uuid, list_id bigint, cr bigint, detail jsonb);
create table if not exists public.xc_idem (uid uuid not null, k text not null, result jsonb, at timestamptz not null default now(), primary key (uid, k));
alter table public.xc_cfg enable row level security; alter table public.xc_wallet enable row level security; alter table public.xc_list enable row level security;
alter table public.xc_inbox enable row level security; alter table public.xc_log enable row level security; alter table public.xc_idem enable row level security;
-- no table policies: everything goes through the functions below

create or replace function public.xc_c(p text) returns numeric language sql stable security definer set search_path to 'public' as $$ select v from public.xc_cfg where k = p $$;
create or replace function public.xc_name(u uuid) returns text language sql stable security definer set search_path to 'public' as $$ select coalesce((select data ->> 'name' from public.docs where path = 'profiles/' || u::text), 'A commander') $$;
create or replace function public.xc_w(u uuid) returns public.xc_wallet language plpgsql security definer set search_path to 'public' as $$
declare w public.xc_wallet; begin
  insert into public.xc_wallet (uid, cr) values (u, public.xc_c('start_cr')::bigint) on conflict (uid) do nothing;
  select * into w from public.xc_wallet where uid = u for update; return w; end $$;
-- expire my own (and any) overdue listings lazily: the item goes home through the inbox
create or replace function public.xc_sweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare r record; n int := 0; begin
  for r in select * from public.xc_list where status = 'open' and expires_at <= now() order by id limit 200 for update skip locked loop
    update public.xc_list set status = 'expired', closed_at = now() where id = r.id;
    insert into public.xc_inbox (uid, item, reason, list_id) values (r.seller, r.item, 'expired', r.id);
    insert into public.xc_log (kind, uid, list_id) values ('expire', r.seller, r.id); n := n + 1; end loop; return n; end $$;

create or replace function public.xc_bal() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; begin if u is null then return null; end if; w := public.xc_w(u);
  return jsonb_build_object('cr', w.cr, 'earned', case when w.earn_day = current_date then w.earned else 0 end, 'cap', public.xc_c('earn_day'), 'fee', public.xc_c('fee_pct'), 'slots', public.xc_c('slots'),
    'open', (select count(*) from public.xc_list where seller = u and status = 'open'), 'inbox', (select count(*) from public.xc_inbox where uid = u and claimed_at is null)); end $$;

-- credits earned in play: one grant at most earn_once, at most earn_day a day (the game reports its battles; the caps bound what any client can mint)
create or replace function public.xc_earn(p_amt bigint, p_src text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; a bigint; left_ bigint; begin if u is null then return null; end if;
  a := greatest(0, least(coalesce(p_amt, 0), public.xc_c('earn_once')::bigint)); w := public.xc_w(u);
  if w.earn_day is distinct from current_date then update public.xc_wallet set earn_day = current_date, earned = 0 where uid = u; w.earned := 0; end if;
  left_ := greatest(0, public.xc_c('earn_day')::bigint - w.earned); a := least(a, left_);
  if a > 0 then update public.xc_wallet set cr = cr + a, earned = earned + a, earn_day = current_date, updated_at = now() where uid = u returning * into w;
    insert into public.xc_log (kind, uid, cr, detail) values ('earn', u, a, jsonb_build_object('src', left(coalesce(p_src, ''), 40))); end if;
  return jsonb_build_object('got', a, 'cr', (select cr from public.xc_wallet where uid = u)); end $$;

-- list an item: the game removes it from the save as this returns ok; the server keeps it until it sells, is cancelled or expires
create or replace function public.xc_post(p_item jsonb, p_price bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); kind_ text; cat text; rar int; nm text; q int := 1; n int; id_ bigint; prev jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'post:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_sweep(); perform public.xc_w(u);
  if p_hours not in (24, 72, 168) then return jsonb_build_object('err', 'hours'); end if;
  if p_price < public.xc_c('price_min') or p_price > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select count(*) into n from public.xc_list where seller = u and status = 'open'; if n >= public.xc_c('slots') then return jsonb_build_object('err', 'slots'); end if;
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
  prev := jsonb_build_object('ok', true, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'post:' || p_key, prev); return prev;
exception when unique_violation then return jsonb_build_object('err', 'dupe'); end $$;

-- buy: one transaction; a repeated request with the same key returns the first answer; the listing row is locked so two buyers can't both win
create or replace function public.xc_buy(p_id bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); l public.xc_list; w public.xc_wallet; fee_ bigint; res jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into res from public.xc_idem where uid = u and k = 'buy:' || p_key; if res is not null then return res; end if;
  select * into l from public.xc_list where id = p_id for update;
  if not found or l.status <> 'open' then res := jsonb_build_object('err', 'gone');
  elsif l.expires_at <= now() then res := jsonb_build_object('err', 'gone');
  elsif l.seller = u then res := jsonb_build_object('err', 'own');
  else w := public.xc_w(u);
    if w.cr < l.price then res := jsonb_build_object('err', 'funds', 'cr', w.cr);
    else fee_ := ceil(l.price * public.xc_c('fee_pct') / 100.0)::bigint;
      update public.xc_wallet set cr = cr - l.price, updated_at = now() where uid = u;
      perform public.xc_w(l.seller); update public.xc_wallet set cr = cr + (l.price - fee_), updated_at = now() where uid = l.seller;
      update public.xc_list set status = 'sold', buyer = u, fee = fee_, closed_at = now() where id = l.id;
      insert into public.xc_inbox (uid, item, reason, list_id) values (u, jsonb_set(l.item, '{pv}', coalesce(l.item -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'trade', 'at', extract(epoch from now())::bigint * 1000, 'from', public.xc_name(l.seller), 'to', public.xc_name(u), 'cr', l.price))), 'bought', l.id);
      insert into public.xc_inbox (uid, cr, reason, list_id, item) values (l.seller, l.price - fee_, 'sold', l.id, jsonb_build_object('name', l.name, 'price', l.price, 'fee', fee_));
      insert into public.xc_log (kind, uid, list_id, cr, detail) values ('buy', u, l.id, l.price, jsonb_build_object('seller', l.seller, 'fee', fee_));
      res := jsonb_build_object('ok', true, 'id', l.id, 'paid', l.price, 'cr', (select cr from public.xc_wallet where uid = u)); end if; end if;
  if res ? 'ok' then insert into public.xc_idem (uid, k, result) values (u, 'buy:' || p_key, res); end if; return res; end $$;

create or replace function public.xc_cancel(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); l public.xc_list; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into l from public.xc_list where id = p_id for update; if not found or l.seller <> u then return jsonb_build_object('err', 'gone'); end if;
  if l.status <> 'open' then return jsonb_build_object('err', 'gone'); end if;
  update public.xc_list set status = 'cancelled', closed_at = now() where id = l.id;
  insert into public.xc_inbox (uid, item, reason, list_id) values (u, l.item, 'cancelled', l.id); insert into public.xc_log (kind, uid, list_id) values ('cancel', u, l.id);
  return jsonb_build_object('ok', true); end $$;

-- browse: server-side filters, sorting and pages (never the whole market at once)
create or replace function public.xc_browse(p_cat text, p_rar int, p_q text, p_sort text, p_off int, p_lim int) returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); lim int := least(greatest(coalesce(p_lim, 20), 1), 40); begin
  return (select jsonb_build_object('rows', coalesce(jsonb_agg(r), '[]'::jsonb)) from (
    select jsonb_build_object('id', l.id, 'item', l.item, 'cat', l.cat, 'rar', l.rar, 'qty', l.qty, 'name', l.name, 'price', l.price, 'exp', l.expires_at, 'seller', public.xc_name(l.seller), 'mine', l.seller = u) r
    from public.xc_list l where l.status = 'open' and l.expires_at > now()
      and (p_cat is null or p_cat = '' or l.cat = p_cat or (p_cat = 'gear' and l.cat like 'gear:%'))
      and (p_rar is null or p_rar = 0 or l.rar = p_rar)
      and (p_q is null or p_q = '' or l.name ilike '%' || replace(replace(left(p_q, 40), '%', ''), '_', '') || '%')
    order by case when p_sort = 'price_desc' then -l.price end, case when p_sort = 'price_asc' or p_sort is null or p_sort = '' then l.price end, case when p_sort = 'rar' then -l.rar end, case when p_sort = 'new' then -l.id end, l.id
    offset greatest(coalesce(p_off, 0), 0) limit lim) x); end $$;

create or replace function public.xc_mine() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_sweep();
  return jsonb_build_object('open', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'price', price, 'rar', rar, 'qty', qty, 'exp', expires_at, 'item', item) order by id desc) from public.xc_list where seller = u and status = 'open'), '[]'::jsonb),
    'hist', coalesce((select jsonb_agg(h order by (h ->> 'at') desc) from (
      select jsonb_build_object('at', closed_at, 'kind', case when seller = u then status else 'bought' end, 'name', name, 'price', price, 'fee', case when seller = u then fee else 0 end) h
      from public.xc_list where (seller = u or buyer = u) and status <> 'open' order by closed_at desc limit 40) z), '[]'::jsonb)); end $$;

-- deliveries: the game lists what is waiting, applies each once (it remembers the ids in the save), saves, then acknowledges them
create or replace function public.xc_inbox_list() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'item', item, 'cr', cr, 'reason', reason, 'list', list_id) order by id), '[]'::jsonb) from public.xc_inbox where uid = auth.uid() and claimed_at is null $$;
create or replace function public.xc_ack(p_ids bigint[]) returns int language sql security definer set search_path to 'public' as $$
  with x as (update public.xc_inbox set claimed_at = now() where uid = auth.uid() and claimed_at is null and id = any (p_ids) returning 1) select count(*)::int from x $$;

revoke all on function public.xc_c(text), public.xc_name(uuid), public.xc_w(uuid), public.xc_sweep() from public, anon, authenticated;
grant execute on function public.xc_bal(), public.xc_earn(bigint, text), public.xc_post(jsonb, bigint, int, text), public.xc_buy(bigint, text), public.xc_cancel(bigint), public.xc_browse(text, int, text, text, int, int), public.xc_mine(), public.xc_inbox_list(), public.xc_ack(bigint[]) to authenticated;
revoke execute on function public.xc_bal(), public.xc_earn(bigint, text), public.xc_post(jsonb, bigint, int, text), public.xc_buy(bigint, text), public.xc_cancel(bigint), public.xc_browse(text, int, text, text, int, int), public.xc_mine(), public.xc_inbox_list(), public.xc_ack(bigint[]) from anon;
