-- v1222 the portfolio: recent market prices for a list of kinds in one call (at most 60). Each key is {id, cat, rar, set};
-- av is the average unit price of sales in the last 30 days, last is the most recent unit price ever sold, n is the 30-day count.
create or replace function public.xc_prices(p_keys jsonb) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_object_agg(q.id, q.v), '{}'::jsonb) from (
    select k ->> 'id' as id, jsonb_build_object(
      'av', (select round(avg(l.price / greatest(l.qty, 1))) from public.xc_list l where l.status = 'sold' and l.cat = k ->> 'cat'
               and (coalesce((k ->> 'rar')::int, 0) = 0 or l.rar = (k ->> 'rar')::int) and (coalesce(k ->> 'set', '') = '' or l.iset = k ->> 'set') and l.closed_at > now() - interval '30 days'),
      'n', (select count(*) from public.xc_list l where l.status = 'sold' and l.cat = k ->> 'cat'
               and (coalesce((k ->> 'rar')::int, 0) = 0 or l.rar = (k ->> 'rar')::int) and (coalesce(k ->> 'set', '') = '' or l.iset = k ->> 'set') and l.closed_at > now() - interval '30 days'),
      'last', (select l.price / greatest(l.qty, 1) from public.xc_list l where l.status = 'sold' and l.cat = k ->> 'cat'
               and (coalesce((k ->> 'rar')::int, 0) = 0 or l.rar = (k ->> 'rar')::int) and (coalesce(k ->> 'set', '') = '' or l.iset = k ->> 'set') order by l.closed_at desc limit 1)) as v
    from (select value as k from jsonb_array_elements(case when jsonb_typeof(p_keys) = 'array' then p_keys else '[]'::jsonb end) limit 60) e
    where coalesce(k ->> 'id', '') <> '' and coalesce(k ->> 'cat', '') <> '') q $$;
revoke execute on function public.xc_prices(jsonb) from public, anon;
grant execute on function public.xc_prices(jsonb) to authenticated;
