-- v1169 Keeper Binding: bind a second Vaultkeeper piece of the same slot (same tier or higher) into another to give it a Keeper Star.
-- Up to five stars, each +3% to the piece's stats (client). Stars ride in loot details as kst and travel with the piece.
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
    'tp', case when (j ->> 'tp') in ('2', '4') then (j ->> 'tp')::int end,
    'sg', case when coalesce(j ->> 'set', j ->> 'iset', '') = 'vkp' and (j ->> 'sg') ~ '^\d{1,6}$' then (j ->> 'sg')::int end,
    'sgf', case when (j ->> 'sg') ~ '^\d{1,6}$' and (j ->> 'sgf') ~ '^\d{1,4}$' then (j ->> 'sgf')::int end,
    'kst', case when coalesce(j ->> 'set', j ->> 'iset', '') = 'vkp' and (j ->> 'kst') ~ '^[1-5]$' then (j ->> 'kst')::int end)) $$;

create or replace function public.dep_bind(p_target bigint, p_food bigint, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; tg public.inv_item; fd public.inv_item; cur int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'bind:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  perform 1 from public.inv_state where uid = u for update;
  if p_target is null or p_food is null or p_target = p_food then return jsonb_build_object('err', 'items'); end if;
  select * into tg from public.inv_item where id = p_target and uid = u and place in ('hold', 'vault') and iset = 'vkp';
  if tg.id is null then return jsonb_build_object('err', 'items'); end if;
  select * into fd from public.inv_item where id = p_food and uid = u and place = 'hold' and iset = 'vkp' and not lk and not (coalesce(lt, '{}') ? 'sg');
  if fd.id is null then return jsonb_build_object('err', 'items'); end if;
  if fd.s <> tg.s then return jsonb_build_object('err', 'slot'); end if;
  if fd.t < tg.t then return jsonb_build_object('err', 'tier'); end if;
  cur := coalesce((tg.lt ->> 'kst')::int, 0);
  if cur >= 5 then return jsonb_build_object('err', 'max'); end if;
  perform public.inv_gone(fd.id, 'bind');
  update public.inv_item set lt = coalesce(lt, '{}'::jsonb) || jsonb_build_object('kst', cur + 1) where id = tg.id;
  insert into public.inv_log (uid, kind, detail) values (u, 'bind', jsonb_build_object('target', tg.id, 'food', fd.id, 'kst', cur + 1));
  update public.inv_state set ver = ver + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'id', tg.id, 'kst', cur + 1); insert into public.xc_idem (uid, k, result) values (u, 'bind:' || p_key, prev);
  return prev || jsonb_build_object('v', public.inv_view(u)); end $$;
revoke all on function public.dep_bind(bigint, bigint, text) from public, anon;
grant execute on function public.dep_bind(bigint, bigint, text) to authenticated;
