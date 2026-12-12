-- sec_v1: hardening. Exchange and inventory calls only for signed-in players; helpers keep a fixed search path.
do $$ declare r record; begin
  for r in select p.oid, p.proname, pg_get_function_identity_arguments(p.oid) a, has_function_privilege('authenticated', p.oid, 'EXECUTE') au
           from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and (p.proname like 'inv\_%' or p.proname like 'xc\_%') loop
    if r.au then execute format('grant execute on function public.%I(%s) to authenticated', r.proname, r.a); end if;
    execute format('revoke execute on function public.%I(%s) from public, anon', r.proname, r.a);
  end loop;
  for r in select p.proname, pg_get_function_identity_arguments(p.oid) a from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('xc_match_ok','inv_item_json','inv_sm','inv_recipe','inv_boss','inv_bset','inv_hot') loop
    execute format('alter function public.%I(%s) set search_path to %L', r.proname, r.a, 'public');
  end loop;
end $$;
