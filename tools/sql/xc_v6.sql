-- xc_v6: auctions and storefront showcases.
create table if not exists public.xc_auc (id bigserial primary key, seller uuid not null, item jsonb not null, name text not null, rar int not null, cat text not null,
  start_cr bigint not null, bid bigint, bidder uuid, bids int not null default 0, ends_at timestamptz not null, status text not null default 'open',
  created_at timestamptz not null default now(), closed_at timestamptz, fee bigint, item_key text);
create unique index if not exists xc_auc_key on public.xc_auc (item_key) where status = 'open' and item_key is not null;
create index if not exists xc_auc_open on public.xc_auc (ends_at) where status = 'open';
alter table public.xc_auc enable row level security;
create table if not exists public.xc_shop (uid uuid primary key, banner text, show bigint[] not null default '{}', at timestamptz not null default now());
alter table public.xc_shop enable row level security;

create or replace function public.xc_auc_sweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare r record; n int := 0; fee_ bigint; begin
  for r in select * from public.xc_auc where status = 'open' and ends_at <= now() order by id limit 100 for update skip locked loop
    if r.bidder is not null then fee_ := ceil(r.bid * public.xc_c('fee_pct') / 100.0)::bigint;
      update public.xc_auc set status = 'sold', closed_at = now(), fee = fee_ where id = r.id;
      insert into public.xc_inbox (uid, item, reason) values (r.bidder, jsonb_set(r.item, '{pv}', coalesce(r.item -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'auction', 'at', (extract(epoch from now()) * 1000)::bigint, 'from', public.xc_name(r.seller), 'to', public.xc_name(r.bidder), 'cr', r.bid))), 'won');
      insert into public.xc_wallet (uid, cr) values (r.seller, public.xc_c('start_cr')::bigint) on conflict (uid) do nothing; update public.xc_wallet set cr = cr + (r.bid - fee_), updated_at = now() where uid = r.seller;
      insert into public.xc_inbox (uid, cr, reason, item) values (r.seller, r.bid - fee_, 'auction', jsonb_build_object('name', r.name, 'price', r.bid, 'fee', fee_));
      insert into public.xc_log (kind, uid, cr, detail) values ('auc_sold', r.bidder, r.bid, jsonb_build_object('seller', r.seller, 'auc', r.id, 'fee', fee_));
    else update public.xc_auc set status = 'unsold', closed_at = now() where id = r.id;
      insert into public.xc_inbox (uid, item, reason) values (r.seller, r.item, 'auction-ended'); end if;
    n := n + 1; end loop; return n; end $$;

create or replace function public.xc_auc_post(p_item jsonb, p_start bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); rar int; n int; id_ bigint; prev jsonb; nm text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'auc:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_auc_sweep(); perform public.xc_w(u);
  if p_hours not in (2, 12, 24) then return jsonb_build_object('err', 'hours'); end if;
  if p_start < public.xc_c('price_min') or p_start > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  if p_item ->> 'kind' <> 'gear' or coalesce(p_item ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then return jsonb_build_object('err', 'item'); end if;
  rar := (p_item ->> 't')::int; if rar is null or rar < 5 or rar > 8 then return jsonb_build_object('err', 'rare'); end if;
  if coalesce(p_item ->> 'bind', '') <> '' then return jsonb_build_object('err', 'bound'); end if;
  select count(*) into n from public.xc_auc where seller = u and status = 'open'; if n >= 3 then return jsonb_build_object('err', 'slots'); end if;
  select count(*) into n from public.xc_log where uid = u and kind = 'auc_post' and at > now() - interval '1 day'; if n >= 10 then return jsonb_build_object('err', 'rate'); end if;
  nm := left(regexp_replace(coalesce(p_item ->> 'name', 'Gear'), '[<>]', '', 'g'), 60);
  insert into public.xc_auc (seller, item, name, rar, cat, start_cr, ends_at, item_key) values (u, p_item, nm, rar, 'gear:' || (p_item ->> 's'), p_start, now() + make_interval(hours => p_hours), left(p_item ->> 'uid', 60)) returning id into id_;
  insert into public.xc_log (kind, uid, cr, detail) values ('auc_post', u, p_start, jsonb_build_object('auc', id_, 'name', nm));
  prev := jsonb_build_object('ok', true, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'auc:' || p_key, prev); return prev;
exception when unique_violation then return jsonb_build_object('err', 'dupe'); end $$;

create or replace function public.xc_auc_bid(p_id bigint, p_amt bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); a public.xc_auc; w public.xc_wallet; mn bigint; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'bid:' || p_key; if prev is not null then return prev; end if;
  select * into a from public.xc_auc where id = p_id for update;
  if not found or a.status <> 'open' or a.ends_at <= now() then return jsonb_build_object('err', 'gone'); end if;
  if a.seller = u then return jsonb_build_object('err', 'own'); end if;
  if a.bidder = u then return jsonb_build_object('err', 'leading'); end if;
  mn := case when a.bid is null then a.start_cr else greatest(a.bid + 10, ceil(a.bid * 1.05)::bigint) end;
  if p_amt is null or p_amt < mn then return jsonb_build_object('err', 'low', 'min', mn); end if;
  if p_amt > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  w := public.xc_w(u); if w.cr < p_amt then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - p_amt, updated_at = now() where uid = u;
  if a.bidder is not null then perform public.xc_w(a.bidder); update public.xc_wallet set cr = cr + a.bid, updated_at = now() where uid = a.bidder;
    insert into public.xc_inbox (uid, cr, reason, item) values (a.bidder, a.bid, 'outbid', jsonb_build_object('name', a.name, 'price', p_amt)); end if;
  update public.xc_auc set bid = p_amt, bidder = u, bids = bids + 1, ends_at = greatest(ends_at, now() + interval '2 minutes') where id = a.id;
  insert into public.xc_log (kind, uid, cr, detail) values ('auc_bid', u, p_amt, jsonb_build_object('auc', a.id));
  prev := jsonb_build_object('ok', true, 'id', a.id, 'bid', p_amt, 'cr', (select cr from public.xc_wallet where uid = u), 'ends', (select ends_at from public.xc_auc where id = a.id));
  insert into public.xc_idem (uid, k, result) values (u, 'bid:' || p_key, prev); return prev; end $$;

create or replace function public.xc_auc_list() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_auc_sweep();
  return coalesce((select jsonb_agg(x order by x.ends) from (select id, item, name, rar, start_cr as start, bid, bids, ends_at as ends, seller = u as mine, bidder = u as lead, public.xc_name(seller) as seller_name, case when bidder is not null then public.xc_name(bidder) end as bidder_name
    from public.xc_auc where status = 'open' and ends_at > now() order by ends_at limit 60) x), '[]'::jsonb); end $$;

create or replace function public.xc_shop_set(p_banner text, p_show bigint[]) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); s bigint[]; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_banner is not null and p_banner !~ '^#[0-9a-fA-F]{6}$' then return jsonb_build_object('err', 'banner'); end if;
  select coalesce(array_agg(id), '{}') into s from (select id from public.xc_list where seller = u and status = 'open' and id = any(coalesce(p_show, '{}')) limit 3) z;
  insert into public.xc_shop (uid, banner, show, at) values (u, p_banner, s, now()) on conflict (uid) do update set banner = excluded.banner, show = excluded.show, at = now();
  return jsonb_build_object('ok', true, 'banner', p_banner, 'show', to_jsonb(s)); end $$;

create or replace function public.xc_merch(p_uid uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('uid', p_uid, 'name', public.xc_name(p_uid), 'sales', (select count(*) from public.xc_list where seller = p_uid and status = 'sold'), 'buys', (select count(*) from public.xc_list where buyer = p_uid and status = 'sold'),
    'trades', (select count(*) from public.xc_trade where (a = p_uid or b = p_uid) and status = 'done'), 'open', (select count(*) from public.xc_list where seller = p_uid and status = 'open' and expires_at > now()),
    'since', (select min(at) from public.xc_log where uid = p_uid), 'volume', (select coalesce(sum(price), 0) from public.xc_list where seller = p_uid and status = 'sold'),
    'sets', (select count(distinct iset) from public.xc_list where seller = p_uid and status = 'sold' and iset is not null), 'top', (select max(rar) from public.xc_list where seller = p_uid and status = 'sold'),
    'banner', (select banner from public.xc_shop where uid = p_uid), 'show', coalesce((select to_jsonb(show) from public.xc_shop where uid = p_uid), '[]'::jsonb)) $$;

revoke all on function public.xc_auc_sweep() from public, anon, authenticated;
revoke all on function public.xc_auc_post(jsonb, bigint, int, text), public.xc_auc_bid(bigint, bigint, text), public.xc_auc_list(), public.xc_shop_set(text, bigint[]), public.xc_merch(uuid) from public, anon;
grant execute on function public.xc_auc_post(jsonb, bigint, int, text), public.xc_auc_bid(bigint, bigint, text), public.xc_auc_list(), public.xc_shop_set(text, bigint[]), public.xc_merch(uuid) to authenticated;
-- auctions close on the minute even when nobody opens the Exchange
select cron.schedule('xc_auc_sweep', '* * * * *', 'select public.xc_auc_sweep()');

-- v6b the museum: up to six trophies shown on a commander's storefront (display only; the pieces stay in the owner's hold)
alter table public.xc_shop add column if not exists museum jsonb not null default '[]'::jsonb;
create or replace function public.xc_museum_set(p jsonb) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); m jsonb := '[]'::jsonb; x jsonb; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if jsonb_typeof(p) <> 'array' or length(p::text) > 6000 then return jsonb_build_object('err', 'item'); end if;
  for x in select value from jsonb_array_elements(p) limit 6 loop
    if coalesce(x ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then continue; end if;
    m := m || jsonb_build_array(jsonb_build_object('n', left(regexp_replace(coalesce(x ->> 'n', ''), '[<>]', '', 'g'), 60), 's', x ->> 's', 't', least(8, greatest(1, coalesce((x ->> 't')::int, 1))),
      'set', left(coalesce(x ->> 'set', ''), 20), 'lv', least(30, greatest(0, coalesce((x ->> 'lv')::int, 0))), 'f', left(coalesce(x ->> 'f', ''), 20), 'q', least(110, greatest(0, coalesce((x ->> 'q')::int, 0))),
      'an', case when (x ->> 'an') ~ '^[0-9]$' then (x ->> 'an')::int else 0 end, 'pr', coalesce((x ->> 'pr')::int, 0) = 1, 'hol', left(coalesce(x ->> 'hol', ''), 12), 'sm', least(9, greatest(0, coalesce((x ->> 'sm')::int, 0))), 'aw', coalesce((x ->> 'aw')::int, 0) = 1));
  end loop;
  insert into public.xc_shop (uid, museum, at) values (u, m, now()) on conflict (uid) do update set museum = excluded.museum, at = now();
  return jsonb_build_object('ok', true, 'museum', m); end $$;
create or replace function public.xc_merch(p_uid uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('uid', p_uid, 'name', public.xc_name(p_uid), 'sales', (select count(*) from public.xc_list where seller = p_uid and status = 'sold'), 'buys', (select count(*) from public.xc_list where buyer = p_uid and status = 'sold'),
    'trades', (select count(*) from public.xc_trade where (a = p_uid or b = p_uid) and status = 'done'), 'open', (select count(*) from public.xc_list where seller = p_uid and status = 'open' and expires_at > now()),
    'since', (select min(at) from public.xc_log where uid = p_uid), 'volume', (select coalesce(sum(price), 0) from public.xc_list where seller = p_uid and status = 'sold'),
    'sets', (select count(distinct iset) from public.xc_list where seller = p_uid and status = 'sold' and iset is not null), 'top', (select max(rar) from public.xc_list where seller = p_uid and status = 'sold'),
    'banner', (select banner from public.xc_shop where uid = p_uid), 'show', coalesce((select to_jsonb(show) from public.xc_shop where uid = p_uid), '[]'::jsonb),
    'museum', coalesce((select museum from public.xc_shop where uid = p_uid), '[]'::jsonb), 'auc', (select count(*) from public.xc_auc where seller = p_uid and status = 'sold')) $$;
revoke all on function public.xc_museum_set(jsonb) from public, anon; grant execute on function public.xc_museum_set(jsonb) to authenticated;
