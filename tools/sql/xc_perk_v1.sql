-- v1190 Void Exchange perks: bought listing slots (max +5), featured listings (24 h, 3 at a time), 14-day listings.
create table if not exists public.xc_perk (uid uuid primary key, slots int not null default 0 check (slots between 0 and 5), updated_at timestamptz not null default now());
alter table public.xc_perk enable row level security;
alter table public.xc_list add column if not exists feat_until timestamptz;
create or replace function public.xc_slots(u uuid) returns integer language sql stable security definer set search_path to 'public' as $f$
  select (public.xc_c('slots') + case when s >= 200 then 5 when s >= 100 then 4 when s >= 50 then 3 when s >= 25 then 2 when s >= 10 then 1 else 0 end
    + coalesce((select p.slots from public.xc_perk p where p.uid = u), 0))::int from (select public.xc_sales(u) s) z $f$;
create or replace function public.xc_perk_get() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); begin if u is null then return null; end if;
  return jsonb_build_object('slots', coalesce((select slots from public.xc_perk where uid = u), 0), 'feat', (select count(*) from public.xc_list where seller = u and status = 'open' and feat_until > now())); end $f$;
create or replace function public.xc_perk_slot(p_to int) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); cur int; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_to is null or p_to < 1 or p_to > 5 then return jsonb_build_object('err', 'max'); end if;
  insert into public.xc_perk (uid) values (u) on conflict (uid) do nothing;
  select slots into cur from public.xc_perk where uid = u for update;
  if p_to <> cur + 1 then return jsonb_build_object('err', 'step', 'slots', cur); end if;
  update public.xc_perk set slots = p_to, updated_at = now() where uid = u;
  insert into public.xc_log (kind, uid, cr, detail) values ('perk', u, 0, jsonb_build_object('slots', p_to));
  return jsonb_build_object('ok', true, 'slots', p_to); end $f$;
create or replace function public.xc_feature(p_id bigint) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); n int; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  perform 1 from public.xc_list where id = p_id and seller = u and status = 'open' and expires_at > now() for update; if not found then return jsonb_build_object('err', 'gone'); end if;
  if exists (select 1 from public.xc_list where id = p_id and feat_until > now()) then return jsonb_build_object('err', 'already'); end if;
  select count(*) into n from public.xc_list where seller = u and status = 'open' and feat_until > now(); if n >= 3 then return jsonb_build_object('err', 'max'); end if;
  update public.xc_list set feat_until = least(now() + interval '24 hours', expires_at) where id = p_id;
  insert into public.xc_log (kind, uid, list_id, cr, detail) values ('feat', u, p_id, 0, '{}'::jsonb);
  return jsonb_build_object('ok', true); end $f$;
create or replace function public.xc_browse(p_cat text, p_rar integer, p_q text, p_sort text, p_off integer, p_lim integer) returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare u uuid := auth.uid(); lim int := least(greatest(coalesce(p_lim, 20), 1), 40); begin
  return (select jsonb_build_object('rows', coalesce(jsonb_agg(r), '[]'::jsonb)) from (
    select jsonb_build_object('id', l.id, 'item', l.item, 'cat', l.cat, 'rar', l.rar, 'qty', l.qty, 'name', l.name, 'price', l.price, 'exp', l.expires_at, 'seller', public.xc_name(l.seller), 'mine', l.seller = u, 'feat', coalesce(l.feat_until > now(), false)) r
    from public.xc_list l where l.status = 'open' and l.expires_at > now()
      and (p_cat is null or p_cat = '' or l.cat = p_cat or (p_cat = 'gear' and l.cat like 'gear:%'))
      and (p_rar is null or p_rar = 0 or l.rar = p_rar)
      and (p_q is null or p_q = '' or l.name ilike '%' || replace(replace(left(p_q, 40), '%', ''), '_', '') || '%')
    order by case when l.feat_until > now() then 0 else 1 end, case when p_sort = 'price_desc' then -l.price end, case when p_sort = 'price_asc' or p_sort is null or p_sort = '' then l.price end, case when p_sort = 'rar' then -l.rar end, case when p_sort = 'new' then -l.id end, l.id
    offset greatest(coalesce(p_off, 0), 0) limit lim) x); end $function$;
grant execute on function public.xc_perk_get(), public.xc_perk_slot(int), public.xc_feature(bigint) to authenticated;
do $$ declare d text; begin select pg_get_functiondef('public.xc_post(jsonb,bigint,integer,text)'::regprocedure) into d;
  if position('(24, 72, 168)' in d) > 0 then execute replace(d, '(24, 72, 168)', '(24, 72, 168, 336)'); end if; end $$;
-- migration xc_perk_v1b_featured: xc_search and xc_mine return 'feat'; xc_search lists featured first (applied by replacing text in the live definitions)
