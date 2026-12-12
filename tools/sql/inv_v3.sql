-- inv_v3: relic kills and star marks on the server inventory. inv_mark(ops, key), idempotent ('invm:' key), at most 30 calls a day.
--  {op:'relic', set, ids:[...]}: each listed piece of that boss set (yours, in the hold) counts one kill; 25 kills Awaken it.
--  {op:'mark', id, sm}: a star mark (0-11) on a piece made in the last day that has none (cosmetic only).
create or replace function public.inv_mark(p_ops jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); op jsonb; prev jsonb; n int; id_ bigint; it public.inv_item; c int; res jsonb := '[]'; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'invm:' || p_key; if prev is not null then return prev; end if;
  select count(*) into n from public.inv_log where uid = u and kind = 'mark' and at > now() - interval '1 day'; if n >= 30 then return jsonb_build_object('err', 'rate'); end if;
  if jsonb_typeof(p_ops) <> 'array' or jsonb_array_length(p_ops) > 10 then return jsonb_build_object('err', 'ops'); end if;
  for op in select * from jsonb_array_elements(p_ops) loop
    if op ->> 'op' = 'relic' and coalesce(op ->> 'set', '') ~ '^[a-z]{2,10}$' and public.inv_boss(op ->> 'set') and jsonb_typeof(op -> 'ids') = 'array' then
      for id_ in select (e #>> '{}')::bigint from jsonb_array_elements(op -> 'ids') e where (e #>> '{}') ~ '^\d{1,15}$' limit 8 loop
        select * into it from public.inv_item where id = id_ and uid = u and place = 'hold' and iset = op ->> 'set' for update; if not found then continue; end if;
        if coalesce((it.lt ->> 'aw')::int, 0) = 1 then continue; end if;
        c := least(25, coalesce((it.lt ->> 'kc')::int, 0) + 1);
        update public.inv_item set lt = lt || jsonb_build_object('kc', c) || case when c >= 25 then '{"aw":1}'::jsonb else '{}'::jsonb end where id = it.id;
        res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'kc', c, 'aw', c >= 25)); end loop;
    elsif op ->> 'op' = 'mark' and coalesce(op ->> 'id', '') ~ '^\d{1,15}$' and coalesce(op ->> 'sm', '') ~ '^\d{1,2}$' and (op ->> 'sm')::int between 0 and 11 then
      update public.inv_item set lt = lt || jsonb_build_object('sm', (op ->> 'sm')::int) where id = (op ->> 'id')::bigint and uid = u and place in ('hold', 'vault') and at > now() - interval '1 day' and src <> 'import' and src not like 'x:%' and not (lt ? 'sm');
    end if; end loop;
  insert into public.inv_log (uid, kind, detail) values (u, 'mark', jsonb_build_object('n', jsonb_array_length(p_ops)));
  update public.inv_state set ver = ver + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'res', res, 'v', public.inv_view(u));
  insert into public.xc_idem (uid, k, result) values (u, 'invm:' || p_key, prev);
  return prev; end $$;
revoke all on function public.inv_mark(jsonb, text) from public, anon;
grant execute on function public.inv_mark(jsonb, text) to authenticated;
