-- ec_v2 (v1306) HUNT OF THE WEEK (owner approved). Run after ec_v1.sql. Safe to run again.
-- Each UTC week (Monday 00:00) three monster or Titan sets are chosen, the same for everyone and fixed by the week's date; a fight against
-- their foes finds a piece 50% more often (inv_ops 'find': the chance x1.5, at most 95%). ec_rules() now also returns the week's three sets.

create or replace function pg_temp.ec_rep(p_fn text, p_a text, p_b text, p_mark text) returns void language plpgsql as $f$
declare d text; n int; begin
  select count(*) into n from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = p_fn;
  if n <> 1 then raise exception '% has % definitions', p_fn, n; end if;
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = p_fn;
  if position(p_mark in d) > 0 then raise notice '% already patched (%)', p_fn, left(p_mark, 40); return; end if;
  n := (length(d) - length(replace(d, p_a, ''))) / length(p_a); if n <> 1 then raise exception '%: text found % times: %', p_fn, n, left(p_a, 80); end if;
  execute replace(d, p_a, p_b); end $f$;

create or replace function public.ec_wk() returns date language sql stable as $f$ select date_trunc('week', now() at time zone 'utc')::date $f$;
-- the week's three sets: every monster (h, s, g, i) and Titan (t) set, ordered by a hash of the week and the set, first three
create or replace function public.ec_hunt_of(w date) returns text[] language sql stable set search_path to 'public' as $f$
  select coalesce(array_agg(iset order by o), '{}'::text[]) from (select iset, md5(w::text || ':' || iset) o from (select distinct iset from public.inv_mset where kind in ('h', 's', 'g', 'i', 't') and iset not like 'b%') z
    order by md5(w::text || ':' || iset) limit 3) y $f$;
create or replace function public.ec_hunt() returns text[] language sql stable set search_path to 'public' as $f$ select public.ec_hunt_of(public.ec_wk()) $f$;
revoke all on function public.ec_hunt_of(date), public.ec_hunt() from public, anon, authenticated;

select pg_temp.ec_rep('inv_ops', $$if coalesce((op ->> 'fin')::boolean, false) then ch := least(.95, ch * 1.5); end if;$$,
  $$if coalesce((op ->> 'fin')::boolean, false) then ch := least(.95, ch * 1.5); end if; if set_ = any (public.ec_hunt()) then ch := least(.95, ch * 1.5); end if;$$, 'public.ec_hunt()');

create or replace function public.ec_rules() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select jsonb_build_object('v', 2, 'min', public.xc_c('price_min'), 'max', public.xc_c('price_max'),
    'show', jsonb_build_array(200, 400, 800, 1500, 3000, 6000, 12000, 25000), 'hull', jsonb_build_array(20, 50, 150, 500, 1500, 5000, 15000, 40000),
    'fa', jsonb_build_array(0, 0, 0, 1, 2, 3, 4, 5), 'disp', jsonb_build_array('lk_banner', 'lk_frame', 'lk_wheel', 'lk_clip', 'lk_adv', 'tl_banner', 'tl_frame'),
    'fuse', jsonb_build_object('cap', 10, 'today', (select count(*) from public.cos_item where uid = auth.uid() and src = 'fuse' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc')),
    'wk', public.ec_wk(), 'ends', (extract(epoch from (public.ec_wk() + 7)::timestamp at time zone 'utc') * 1000)::bigint, 'hunt', to_jsonb(public.ec_hunt()), 'boost', 1.5) $f$;
revoke all on function public.ec_rules() from public, anon;
grant execute on function public.ec_rules() to authenticated;
