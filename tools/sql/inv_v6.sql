-- inv_v6 (v1149): the last two places that made pieces only on the device now ask the server.
-- inv_find2(kind, set, slot, tier, src, key):
--   'hol'  a Frostfall piece from a frozen boss: only during Frostfall (Dec 15 to Jan 6) or for the owner; the server rolls the slot and tier
--          (tier 4; 5 at 30%; 6 at 10%), set 'frost', tagged frost26; at most 3 a UTC day.
--   'rift' the weekly Rift Vault piece: a boss set, tier 3 to 5, one a week.
create or replace function public.inv_find2(p_kind text, p_set text, p_s text, p_t int, p_src text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; n int; id_ bigint; t int; sl text; r numeric; f_ text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'invf:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  perform 1 from public.inv_state where uid = u for update;
  f_ := coalesce((select data ->> 'fac' from public.docs where path = 'players/' || u::text), 'terran'); if f_ !~ '^(terran|solar|nyx|verdant)$' then f_ := 'terran'; end if;
  if p_kind = 'hol' then
    if not (now() >= '2026-12-15'::timestamptz and now() < '2027-01-06'::timestamptz) and not public.is_owner() then return jsonb_build_object('err', 'season'); end if;
    select count(*) into n from public.inv_log where uid = u and kind = 'hol' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'; if n >= 3 then return jsonb_build_object('err', 'cap'); end if;
    r := random(); t := case when r < .1 then 6 when r < .4 then 5 else 4 end; sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int];
    id_ := public.inv_new(u, sl, t, 'frost', f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u), 'src', left(regexp_replace(coalesce(p_src, 'a frozen boss'), '[<>]', '', 'g'), 60))), 'hol');
    update public.inv_item set lt = lt || '{"hol":"frost26"}'::jsonb where id = id_;
  elsif p_kind = 'rift' then
    if not public.inv_boss(p_set) or coalesce(p_s, '') !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or p_t is null or p_t < 3 or p_t > 5 then return jsonb_build_object('err', 'item'); end if;
    select count(*) into n from public.inv_log where uid = u and kind = 'rift' and at > now() - interval '6 days 20 hours'; if n >= 1 then return jsonb_build_object('err', 'cap'); end if;
    id_ := public.inv_new(u, p_s, p_t, p_set, f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u), 'src', 'the Rift Vault')), 'rift');
  else return jsonb_build_object('err', 'kind'); end if;
  insert into public.inv_log (uid, kind, detail) values (u, p_kind, jsonb_build_object('id', id_));
  update public.inv_state set ver = ver + 1 where uid = u;
  prev := jsonb_build_object('ok', true, 'id', id_); insert into public.xc_idem (uid, k, result) values (u, 'invf:' || p_key, prev);
  return prev || jsonb_build_object('v', public.inv_view(u)); end $$;
revoke all on function public.inv_find2(text, text, text, int, text, text) from public, anon;
grant execute on function public.inv_find2(text, text, text, int, text, text) to authenticated;
