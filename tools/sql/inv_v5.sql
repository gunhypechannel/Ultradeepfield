-- inv_v5 (v1148): the owner's hold can be brought back in line with the device that holds the newest copy.
-- Why: with the server-inventory test switched off, the owner retuned four pieces to Void Hunter and found a Frostfall engine; switching the
-- test back on pulled the old server copy over them. inv_resync(items, mats, key) is owner-only: pieces this device knows by server id are
-- updated in place (tier, set, faction, level, history, loot details, lock, hold/vault), pieces the server lacks are added, pieces the device
-- no longer has are marked gone ('resync', kept for history), and materials are set to the device's counts. Everything is logged.
create or replace function public.inv_resync(p_items jsonb, p_mats jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it jsonb; keep bigint[] := '{}'; map jsonb := '{}'; t int; st text; id_ bigint; sid bigint; r record; n int := 0; prev jsonb; nu int := 0; up int := 0; gone int := 0; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if not public.is_owner() then return jsonb_build_object('err', 'owner'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'invr:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_typeof(p_mats) <> 'object' then return jsonb_build_object('err', 'shape'); end if;
  perform 1 from public.inv_state where uid = u for update;
  if jsonb_array_length(p_items) = 0 and exists (select 1 from public.inv_item where uid = u and place in ('hold', 'vault')) then return jsonb_build_object('err', 'empty'); end if;
  for it in select * from jsonb_array_elements(p_items) loop n := n + 1; exit when n > 300;
    if coalesce(it ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then continue; end if;
    t := least(greatest(coalesce((it ->> 't')::int, 1), 1), 8); st := it ->> 'set'; if t >= 7 and not public.inv_boss(st) then t := 6; end if;
    sid := case when coalesce(it ->> 'sid', '') ~ '^\d{1,15}$' then (it ->> 'sid')::bigint end;
    if sid is not null and exists (select 1 from public.inv_item where id = sid and uid = u and place in ('hold', 'vault')) then
      update public.inv_item set iset = st, f = coalesce(it ->> 'f', f), lv = least(greatest(coalesce((it ->> 'lv')::int, 0), 0), 10), pv = coalesce(it -> 'pv', pv),
        lt = public.inv_lt(it), lk = coalesce((it ->> 'lk')::boolean, false), place = case when it ->> 'place' = 'vault' then 'vault' else 'hold' end where id = sid;
      id_ := sid; up := up + 1;
      update public.inv_item set t = least(greatest(coalesce((it ->> 't')::int, 1), 1), 8) where id = sid and (it ->> 't') is not null and (least(greatest(coalesce((it ->> 't')::int, 1), 1), 8) < 7 or public.inv_boss(st));
    else
      id_ := public.inv_new(u, it ->> 's', t, st, it ->> 'f', coalesce((it ->> 'lv')::int, 0), coalesce(it -> 'pv', '[]'::jsonb), 'import');
      update public.inv_item set lt = public.inv_lt(it), lk = coalesce((it ->> 'lk')::boolean, false), place = case when it ->> 'place' = 'vault' then 'vault' else 'hold' end where id = id_; nu := nu + 1; end if;
    keep := keep || id_; map := map || jsonb_build_object(coalesce(it ->> 'id', 'x' || n), id_); end loop;
  for r in select id from public.inv_item where uid = u and place in ('hold', 'vault') and not (id = any (keep)) loop perform public.inv_gone(r.id, 'resync'); gone := gone + 1; end loop;
  update public.inv_mat set n = 0 where uid = u;
  for r in select key, value from jsonb_each_text(p_mats) loop
    if r.key ~ '^([a-z]{2,10}[1-8]|echo:[a-z]{2,10})$' and r.value ~ '^\d+$' and r.value::bigint > 0 then insert into public.inv_mat (uid, k, n) values (u, r.key, least(r.value::bigint, 100000)) on conflict (uid, k) do update set n = excluded.n; end if; end loop;
  update public.inv_state set ver = ver + 1 where uid = u;
  insert into public.inv_log (uid, kind, detail) values (u, 'resync', jsonb_build_object('updated', up, 'added', nu, 'gone', gone));
  prev := jsonb_build_object('ok', true, 'map', map, 'updated', up, 'added', nu, 'gone', gone); insert into public.xc_idem (uid, k, result) values (u, 'invr:' || p_key, prev);
  return prev || jsonb_build_object('v', public.inv_view(u)); end $$;
revoke all on function public.inv_resync(jsonb, jsonb, text) from public, anon;
grant execute on function public.inv_resync(jsonb, jsonb, text) to authenticated;
