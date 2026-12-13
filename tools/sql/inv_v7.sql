-- inv_v7 (v1150): the forge's extras on the server inventory.
-- inv_tune(ops, key): loot details changed by the forge, checked here. At most 300 tune calls a UTC day.
--   {op:'q', id, q}      quality up (refine, temper, mastery, forge heat, catalysts): only up, never past 110; a piece older than a day
--                        rises at most 4 at a time.
--   {op:'ax', id, ax}    attune (storm, grave, sun), Legendary and up.
--   {op:'pr', id}        Prismatic, Mythic and up, on a piece made in the last day.
--   {op:'tp', id, tp}    tempered (2 or 4), once.
--   {op:'nm', id, nm}    a Named Legendary's name, on an Exotic forged in the last day.
--   {op:'nmjob', job, s, set, f}  a Named Legendary forge job: the Mythic recipe's materials now, an Exotic piece of that boss set when it's done
--                        (finished with the usual 'forged' op). One a day.
-- inv_lt keeps nm and tp too (imports and resyncs).
create or replace function public.inv_lt(j jsonb) returns jsonb language sql immutable set search_path to 'public' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'q', coalesce(case when (j ->> 'q') ~ '^\d{1,3}$' and (j ->> 'q')::int between 90 and 110 then (j ->> 'q')::int end, 100),
    'an', case when (j ->> 'an') in ('1', 'true') then 1 end,
    'ax', case when j ->> 'ax' in ('storm', 'grave', 'sun') then j ->> 'ax' end,
    'sm', case when (j ->> 'sm') ~ '^\d{1,2}$' and (j ->> 'sm')::int between 0 and 11 then (j ->> 'sm')::int end,
    'kc', case when (j ->> 'kc') ~ '^\d{1,2}$' then least((j ->> 'kc')::int, 25) end,
    'aw', case when (j ->> 'aw') in ('1', 'true') then 1 end,
    'pr', case when (j ->> 'pr') in ('1', 'true') then 1 end,
    'hol', case when coalesce(j ->> 'hol', '') ~ '^[a-z]{3,8}\d{2}$' then j ->> 'hol' end,
    'nm', case when coalesce(j ->> 'nm', '') ~ '^[a-z0-9]{2,12}$' then j ->> 'nm' end,
    'tp', case when (j ->> 'tp') in ('2', '4') then (j ->> 'tp')::int end)) $$;

create or replace function public.inv_tune(p_ops jsonb, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); op jsonb; prev jsonb; n int; it public.inv_item; res jsonb := '[]'; q int; cq int; fresh boolean; mm jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'invt:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  select count(*) into n from public.inv_log where uid = u and kind = 'tune' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'; if n >= 300 then return jsonb_build_object('err', 'rate'); end if;
  if jsonb_typeof(p_ops) <> 'array' or jsonb_array_length(p_ops) = 0 or jsonb_array_length(p_ops) > 20 then return jsonb_build_object('err', 'ops'); end if;
  perform 1 from public.inv_state where uid = u for update;
  for op in select * from jsonb_array_elements(p_ops) loop
    if op ->> 'op' = 'nmjob' then
      if coalesce(op ->> 'job', '') !~ '^[A-Za-z0-9_-]{2,60}$' or coalesce(op ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or coalesce(op ->> 'set', '') !~ '^[a-z]{2,10}$' then res := res || jsonb_build_array(jsonb_build_object('op', 'nmjob', 'job', op ->> 'job', 'err', 'item')); continue; end if;
      select count(*) into n from public.inv_job where uid = u and t = 7 and at > now() - interval '20 hours'; if n >= 1 then res := res || jsonb_build_array(jsonb_build_object('op', 'nmjob', 'job', op ->> 'job', 'err', 'cap')); continue; end if;
      mm := public.inv_recipe(op ->> 's', 6);
      begin perform public.inv_take(u, mm); exception when raise_exception then res := res || jsonb_build_array(jsonb_build_object('op', 'nmjob', 'job', op ->> 'job', 'err', 'mats')); continue; end;
      insert into public.inv_job (uid, job, s, t, iset, f, m, ready_at) values (u, op ->> 'job', op ->> 's', 7, op ->> 'set', coalesce(nullif(op ->> 'f', ''), 'terran'), mm, now() + make_interval(secs => (900 * power(2.2, 5) * .25)::int)) on conflict do nothing;
      res := res || jsonb_build_array(jsonb_build_object('op', 'nmjob', 'job', op ->> 'job')); continue; end if;
    if coalesce(op ->> 'id', '') !~ '^\d{1,15}$' then continue; end if;
    select * into it from public.inv_item where id = (op ->> 'id')::bigint and uid = u and place in ('hold', 'vault') for update; if not found then continue; end if;
    fresh := it.at > now() - interval '1 day' and it.src not in ('import') and it.src not like 'x:%';
    cq := coalesce((it.lt ->> 'q')::int, 100);
    if op ->> 'op' = 'q' and coalesce(op ->> 'q', '') ~ '^\d{2,3}$' then q := least(110, (op ->> 'q')::int);
      if q > cq and (fresh or q - cq <= 4) then update public.inv_item set lt = lt || jsonb_build_object('q', q) where id = it.id; res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'q', q)); end if;
    elsif op ->> 'op' = 'ax' and op ->> 'ax' in ('storm', 'grave', 'sun') and it.t >= 5 then update public.inv_item set lt = lt || jsonb_build_object('ax', op ->> 'ax') where id = it.id; res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'ax', op ->> 'ax'));
    elsif op ->> 'op' = 'pr' and it.t >= 6 and fresh then update public.inv_item set lt = lt || '{"pr":1}'::jsonb where id = it.id; res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'pr', 1));
    elsif op ->> 'op' = 'tp' and op ->> 'tp' in ('2', '4') and not (it.lt ? 'tp') then update public.inv_item set lt = lt || jsonb_build_object('tp', (op ->> 'tp')::int) where id = it.id; res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'tp', (op ->> 'tp')::int));
    elsif op ->> 'op' = 'nm' and coalesce(op ->> 'nm', '') ~ '^[a-z0-9]{2,12}$' and it.t = 7 and it.src = 'forge' and fresh and not (it.lt ? 'nm') then update public.inv_item set lt = lt || jsonb_build_object('nm', op ->> 'nm') where id = it.id; res := res || jsonb_build_array(jsonb_build_object('id', it.id, 'nm', op ->> 'nm'));
    end if; end loop;
  insert into public.inv_log (uid, kind, detail) values (u, 'tune', jsonb_build_object('n', jsonb_array_length(p_ops)));
  update public.inv_state set ver = ver + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'res', res); insert into public.xc_idem (uid, k, result) values (u, 'invt:' || p_key, prev);
  return prev || jsonb_build_object('v', public.inv_view(u)); end $$;
revoke all on function public.inv_tune(jsonb, text) from public, anon;
grant execute on function public.inv_tune(jsonb, text) to authenticated;
