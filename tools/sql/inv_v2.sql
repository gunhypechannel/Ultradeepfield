-- inv_v2: the loot details live on the server too (quality, Anomaly, trait, star mark, relic kills, Awakened), so the server inventory keeps
-- what v1127/v1128 roll. New pieces made on the server roll quality, Anomaly and trait there; imports and Exchange deliveries keep theirs.
alter table public.inv_item add column if not exists lt jsonb not null default '{}'::jsonb;
create or replace function public.inv_lt(j jsonb) returns jsonb language sql immutable set search_path to 'public' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'q', coalesce(case when (j ->> 'q') ~ '^\d{1,3}$' and (j ->> 'q')::int between 90 and 110 then (j ->> 'q')::int end, 100), -- v2b: out of range means 100
    'an', case when (j ->> 'an') in ('1', 'true') then 1 end,
    'ax', case when j ->> 'ax' in ('storm', 'grave', 'sun') then j ->> 'ax' end,
    'sm', case when (j ->> 'sm') ~ '^\d{1,2}$' and (j ->> 'sm')::int between 0 and 11 then (j ->> 'sm')::int end,
    'kc', case when (j ->> 'kc') ~ '^\d{1,2}$' then least((j ->> 'kc')::int, 25) end,
    'aw', case when (j ->> 'aw') in ('1', 'true') then 1 end)) $$;
create or replace function public.inv_item_roll() returns trigger language plpgsql set search_path to 'public' as $$
declare q int; begin
  if new.src = 'import' or new.src like 'x:%' then new.lt := '{"q":100}'::jsonb; return new; end if;
  q := case when random() < .04 then 110 else least(109, greatest(90, round(90 + 19.99 * (random() + random()) / 2)::int)) end;
  new.lt := jsonb_strip_nulls(jsonb_build_object('q', q, 'an', case when new.t >= 3 and random() < 1.0 / 4000 then 1 end,
    'ax', case when new.t >= 5 and random() < .22 then (array['storm', 'grave', 'sun'])[1 + floor(random() * 3)::int] end));
  return new; end $$;
create or replace trigger inv_item_roll before insert on public.inv_item for each row execute function public.inv_item_roll();
create or replace function public.inv_view(u uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('ver', (select ver from public.inv_state where uid = u), 'bn', (select case when bday = current_date then bn else 0 end from public.inv_state where uid = u), 'res', (select res from public.inv_state where uid = u),
    'roll', (select roll_d = current_date from public.inv_state where uid = u), 'hot', public.inv_hot(),
    'items', coalesce((select jsonb_agg(jsonb_build_object('id', id, 's', s, 't', t, 'set', iset, 'f', f, 'lv', lv, 'pv', pv, 'lk', lk, 'place', place) || coalesce(lt, '{}'::jsonb) order by id) from public.inv_item where uid = u and place in ('hold', 'vault')), '[]'::jsonb),
    'mats', coalesce((select jsonb_object_agg(k, n) from public.inv_mat where uid = u and n > 0), '{}'::jsonb),
    'jobs', coalesce((select jsonb_agg(jsonb_build_object('job', job, 'ready', ready_at)) from public.inv_job where uid = u and status = 'open'), '[]'::jsonb)) $$;
create or replace function public.inv_init(p_items jsonb, p_mats jsonb) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); it jsonb; map jsonb := '{}'; t int; st text; id_ bigint; r record; n int := 0; begin if u is null then return jsonb_build_object('err', 'auth'); end if;
  if exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('ok', true, 'already', true, 'v', public.inv_view(u), 'map', '{}'::jsonb); end if;
  insert into public.inv_state (uid) values (u);
  for it in select * from jsonb_array_elements(case when jsonb_typeof(p_items) = 'array' then p_items else '[]'::jsonb end) loop n := n + 1; exit when n > 300;
    if coalesce(it ->> 's', '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' then continue; end if;
    t := least(greatest(coalesce((it ->> 't')::int, 1), 1), 8); st := it ->> 'set'; if t >= 7 and not public.inv_boss(st) then t := 6; end if;
    id_ := public.inv_new(u, it ->> 's', t, st, it ->> 'f', coalesce((it ->> 'lv')::int, 0), coalesce(it -> 'pv', '[]'::jsonb), 'import');
    update public.inv_item set lt = public.inv_lt(it), lk = coalesce((it ->> 'lk')::boolean, false), place = case when it ->> 'place' = 'vault' then 'vault' else 'hold' end where id = id_;
    map := map || jsonb_build_object(coalesce(it ->> 'id', 'x' || n), id_); end loop;
  for r in select key, value from jsonb_each_text(case when jsonb_typeof(p_mats) = 'object' then p_mats else '{}'::jsonb end) loop
    if r.key ~ '^([a-z]{2,10}[1-8]|echo:[a-z]{2,10})$' and r.value ~ '^\d+$' and r.value::bigint > 0 then insert into public.inv_mat (uid, k, n) values (u, r.key, least(r.value::bigint, 100000)); end if; end loop;
  insert into public.inv_log (uid, kind, detail) values (u, 'init', jsonb_build_object('items', n, 'mats', (select count(*) from public.inv_mat where uid = u)));
  return jsonb_build_object('ok', true, 'v', public.inv_view(u), 'map', map); end $$;
create or replace function public.inv_claim() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); r record; L jsonb := '[]'; id_ bigint; begin if u is null then return null; end if; if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  for r in select * from public.xc_inbox where uid = u and claimed_at is null order by id for update skip locked loop
    if r.item ->> 'kind' = 'gear' then id_ := public.inv_new(u, r.item ->> 's', least(greatest(coalesce((r.item ->> 't')::int, 1), 1), 8), r.item ->> 'set', r.item ->> 'f', coalesce((r.item ->> 'lv')::int, 0), coalesce(r.item -> 'pv', '[]'::jsonb), 'x:' || r.reason); update public.inv_item set lt = public.inv_lt(r.item) where id = id_;
      L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'gear', 'id', id_, 'name', r.item ->> 'name'));
    elsif r.item ->> 'kind' = 'mat' and coalesce(r.item ->> 'k', '') ~ '^[a-z]{2,10}[1-8]$' then perform public.inv_give(u, jsonb_build_object(r.item ->> 'k', least(greatest(coalesce((r.item ->> 'n')::int, 0), 0), 9999)));
      L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'mat', 'k', r.item ->> 'k', 'n', (r.item ->> 'n')::int));
    else L := L || jsonb_build_array(jsonb_build_object('reason', r.reason, 'kind', 'note', 'name', r.item ->> 'name', 'price', r.item ->> 'price', 'cr', r.cr)); end if;
    update public.xc_inbox set claimed_at = now() where id = r.id; end loop;
  if jsonb_array_length(L) > 0 then update public.inv_state set ver = ver + 1 where uid = u; end if;
  return jsonb_build_object('ok', true, 'got', L, 'v', public.inv_view(u)); end $$;
create or replace function public.inv_item_json(it public.inv_item, p_name text) returns jsonb language sql stable as $$
  select jsonb_build_object('kind', 'gear', 's', it.s, 't', it.t, 'set', it.iset, 'f', it.f, 'lv', it.lv, 'pv', it.pv, 'name', left(regexp_replace(coalesce(p_name, 'Gear'), '[<>]', '', 'g'), 60), 'uid', 'inv:' || it.id) || coalesce(it.lt, '{}'::jsonb) $$;
revoke all on function public.inv_view(uuid), public.inv_item_json(public.inv_item, text), public.inv_lt(jsonb), public.inv_item_roll() from public, anon, authenticated;
grant execute on function public.inv_init(jsonb, jsonb), public.inv_claim() to authenticated;
revoke execute on function public.inv_init(jsonb, jsonb), public.inv_claim() from public, anon;
