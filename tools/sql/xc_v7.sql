-- xc_v7: set bundles and crafting commissions ("Forged by").
create or replace function public.xc_post_bundle(p_items jsonb, p_price bigint, p_hours int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; x jsonb; st text; mr int := 0; id_ bigint; prev jsonb; nm text; it jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'bun:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_sweep(); perform public.xc_w(u);
  if p_hours not in (24, 72, 168) then return jsonb_build_object('err', 'hours'); end if;
  if p_price < public.xc_c('price_min') or p_price > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) < 2 or jsonb_array_length(p_items) > 8 or length(p_items::text) > 20000 then return jsonb_build_object('err', 'item'); end if;
  for x in select value from jsonb_array_elements(p_items) loop
    if x ->> 'kind' <> 'gear' or coalesce(x ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then return jsonb_build_object('err', 'item'); end if;
    if coalesce(x ->> 'bind', '') <> '' then return jsonb_build_object('err', 'bound'); end if;
    if (x ->> 't')::int is null or (x ->> 't')::int < 1 or (x ->> 't')::int > 8 then return jsonb_build_object('err', 'item'); end if;
    if st is null then st := coalesce(x ->> 'set', ''); elsif st <> coalesce(x ->> 'set', '') then return jsonb_build_object('err', 'set'); end if;
    mr := greatest(mr, (x ->> 't')::int); end loop;
  if st = '' then return jsonb_build_object('err', 'set'); end if;
  select count(*) into n from public.xc_list where seller = u and status = 'open'; if n >= public.xc_slots(u) then return jsonb_build_object('err', 'slots'); end if;
  select count(*) into n from public.xc_log where uid = u and kind = 'post' and at > now() - interval '1 hour'; if n >= public.xc_c('post_hour') then return jsonb_build_object('err', 'rate'); end if;
  nm := left(regexp_replace(coalesce(p_items -> 0 ->> 'setn', st), '[<>]', '', 'g'), 40) || ' set bundle · ' || jsonb_array_length(p_items) || ' pieces';
  it := jsonb_build_object('kind', 'bundle', 'set', st, 'name', nm, 't', mr, 'items', p_items);
  insert into public.xc_list (seller, item, cat, rar, slot, qty, name, price, expires_at, item_key, iset) values (u, it, 'bundle', mr, null, jsonb_array_length(p_items), nm, p_price, now() + make_interval(hours => p_hours), left('bun:' || (p_items -> 0 ->> 'uid'), 60), st) returning id into id_;
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('post', u, id_, p_price, jsonb_build_object('name', nm, 'bundle', true));
  prev := jsonb_build_object('ok', true, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'bun:' || p_key, prev); return prev;
exception when unique_violation then return jsonb_build_object('err', 'dupe'); end $$;

create table if not exists public.xc_com (id bigserial primary key, buyer uuid not null, s text not null, t int not null, cset text not null, reward bigint not null, status text not null default 'open',
  crafter uuid, created_at timestamptz not null default now(), expires_at timestamptz not null, closed_at timestamptz, fee bigint);
create index if not exists xc_com_open on public.xc_com (expires_at) where status = 'open';
alter table public.xc_com enable row level security;

create or replace function public.xc_com_sweep() returns int language plpgsql security definer set search_path to 'public' as $$
declare r record; n int := 0; begin
  for r in select * from public.xc_com where status = 'open' and expires_at <= now() order by id limit 100 for update skip locked loop
    update public.xc_com set status = 'expired', closed_at = now() where id = r.id;
    insert into public.xc_wallet (uid, cr) values (r.buyer, public.xc_c('start_cr')::bigint) on conflict (uid) do nothing; update public.xc_wallet set cr = cr + r.reward, updated_at = now() where uid = r.buyer;
    insert into public.xc_inbox (uid, cr, reason, item) values (r.buyer, r.reward, 'com-expired', jsonb_build_object('name', 'Commission', 'price', r.reward)); n := n + 1; end loop; return n; end $$;

create or replace function public.xc_com_post(p_s text, p_t int, p_set text, p_reward bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); w public.xc_wallet; n int; id_ bigint; prev jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'com:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_com_sweep(); w := public.xc_w(u);
  if coalesce(p_s, '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or p_t is null or p_t < 3 or p_t > 6 or coalesce(p_set, '') !~ '^[a-z0-9]{2,12}$' then return jsonb_build_object('err', 'item'); end if;
  if p_reward < public.xc_c('price_min') or p_reward > public.xc_c('price_max') then return jsonb_build_object('err', 'price'); end if;
  select count(*) into n from public.xc_com where buyer = u and status = 'open'; if n >= 3 then return jsonb_build_object('err', 'coms'); end if;
  if w.cr < p_reward then return jsonb_build_object('err', 'funds', 'cr', w.cr); end if;
  update public.xc_wallet set cr = cr - p_reward, updated_at = now() where uid = u;
  insert into public.xc_com (buyer, s, t, cset, reward, expires_at) values (u, p_s, p_t, p_set, p_reward, now() + interval '72 hours') returning id into id_;
  insert into public.xc_log (kind, uid, cr, detail) values ('com_post', u, p_reward, jsonb_build_object('com', id_));
  prev := jsonb_build_object('ok', true, 'id', id_, 'cr', w.cr - p_reward); insert into public.xc_idem (uid, k, result) values (u, 'com:' || p_key, prev); return prev; end $$;

create or replace function public.xc_com_list() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin if u is null then return null; end if; perform public.xc_com_sweep();
  return coalesce((select jsonb_agg(x order by x.reward desc) from (select id, s, t, cset as set, reward, expires_at as exp, buyer = u as mine, public.xc_name(buyer) as buyer_name from public.xc_com where status = 'open' and expires_at > now() order by reward desc limit 60) x), '[]'::jsonb); end $$;

create or replace function public.xc_com_fill(p_id bigint, p_item jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); c public.xc_com; fee_ bigint; prev jsonb; it jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'cfl:' || p_key; if prev is not null then return prev; end if;
  perform public.xc_w(u);
  select * into c from public.xc_com where id = p_id for update;
  if not found or c.status <> 'open' or c.expires_at <= now() then return jsonb_build_object('err', 'gone'); end if;
  if c.buyer = u then return jsonb_build_object('err', 'own'); end if;
  if p_item ->> 'kind' <> 'gear' or p_item ->> 's' <> c.s or coalesce(p_item ->> 'set', '') <> c.cset or coalesce((p_item ->> 't')::int, 0) < c.t or coalesce(p_item ->> 'bind', '') <> '' then return jsonb_build_object('err', 'match'); end if;
  fee_ := ceil(c.reward * public.xc_c('fee_pct') / 100.0)::bigint;
  it := jsonb_set(p_item || jsonb_build_object('fb', public.xc_name(u)), '{pv}', coalesce(p_item -> 'pv', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('k', 'forged', 'at', (extract(epoch from now()) * 1000)::bigint, 'from', public.xc_name(u), 'to', public.xc_name(c.buyer), 'cr', c.reward)));
  update public.xc_com set status = 'filled', crafter = u, closed_at = now(), fee = fee_ where id = c.id;
  insert into public.xc_inbox (uid, item, reason) values (c.buyer, it, 'commission');
  update public.xc_wallet set cr = cr + (c.reward - fee_), updated_at = now() where uid = u;
  insert into public.xc_inbox (uid, cr, reason, item) values (u, c.reward - fee_, 'com-paid', jsonb_build_object('name', coalesce(p_item ->> 'name', 'Commission'), 'price', c.reward, 'fee', fee_));
  insert into public.xc_log (kind, uid, cr, detail) values ('com_fill', u, c.reward, jsonb_build_object('com', c.id, 'buyer', c.buyer, 'fee', fee_));
  prev := jsonb_build_object('ok', true, 'paid', c.reward - fee_, 'cr', (select cr from public.xc_wallet where uid = u)); insert into public.xc_idem (uid, k, result) values (u, 'cfl:' || p_key, prev); return prev; end $$;

create or replace function public.xc_com_cancel(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); c public.xc_com; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into c from public.xc_com where id = p_id for update; if not found or c.buyer <> u or c.status <> 'open' then return jsonb_build_object('err', 'gone'); end if;
  update public.xc_com set status = 'cancelled', closed_at = now() where id = c.id; update public.xc_wallet set cr = cr + c.reward, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('com_cancel', u, c.reward, jsonb_build_object('com', c.id));
  return jsonb_build_object('ok', true, 'cr', (select cr from public.xc_wallet where uid = u)); end $$;

revoke all on function public.xc_com_sweep() from public, anon, authenticated;
revoke all on function public.xc_post_bundle(jsonb, bigint, int, text), public.xc_com_post(text, int, text, bigint, text), public.xc_com_list(), public.xc_com_fill(bigint, jsonb, text), public.xc_com_cancel(bigint) from public, anon;
grant execute on function public.xc_post_bundle(jsonb, bigint, int, text), public.xc_com_post(text, int, text, bigint, text), public.xc_com_list(), public.xc_com_fill(bigint, jsonb, text), public.xc_com_cancel(bigint) to authenticated;
select cron.schedule('xc_com_sweep', '*/5 * * * *', 'select public.xc_com_sweep()');
