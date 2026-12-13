-- inv_v8 (v1161): holiday sets for every holiday. inv_find2 'hol' takes the set (frost, lunar, bloom, hollow, anniv); hol_on(set) is the
-- server's own calendar (UTC): Frostfall Dec 15 - Jan 5, Lunar New Year a week before to two weeks after the new year, Spring Mar 20 - Apr 10,
-- Hollow Night Oct 24 - Nov 1, the Anniversary Nov 6 - Nov 12 from 2027 (launch day Nov 9). Tags: set + two-digit year (frost26, lunar27, ...).
create or replace function public.hol_on(p_set text) returns boolean language sql stable set search_path to 'public' as $$
  select case p_set
    when 'frost' then (extract(month from now() at time zone 'utc') = 12 and extract(day from now() at time zone 'utc') >= 15) or (extract(month from now() at time zone 'utc') = 1 and extract(day from now() at time zone 'utc') <= 5)
    when 'lunar' then exists (select 1 from unnest(array['2027-02-06','2028-01-26','2029-02-13','2030-02-03','2031-01-23']::date[]) d where (now() at time zone 'utc')::date between d - 7 and d + 14)
    when 'bloom' then to_char(now() at time zone 'utc', 'MMDD') between '0320' and '0410'
    when 'hollow' then to_char(now() at time zone 'utc', 'MMDD') between '1024' and '1101'
    when 'anniv' then extract(year from now() at time zone 'utc') >= 2027 and to_char(now() at time zone 'utc', 'MMDD') between '1106' and '1112'
    else false end $$;
create or replace function public.inv_find2(p_kind text, p_set text, p_s text, p_t int, p_src text, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; n int; id_ bigint; t int; sl text; r numeric; f_ text; hs text; tag text; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'invf:' || p_key; if prev is not null then return prev || jsonb_build_object('v', public.inv_view(u)); end if;
  if not exists (select 1 from public.inv_state where uid = u) then return jsonb_build_object('err', 'init'); end if;
  perform 1 from public.inv_state where uid = u for update;
  f_ := coalesce((select data ->> 'fac' from public.docs where path = 'players/' || u::text), 'terran'); if f_ !~ '^(terran|solar|nyx|verdant)$' then f_ := 'terran'; end if;
  if p_kind = 'hol' then
    hs := coalesce(nullif(p_set, ''), 'frost'); if hs !~ '^(frost|lunar|bloom|hollow|anniv)$' then return jsonb_build_object('err', 'item'); end if;
    if not public.hol_on(hs) and not public.is_owner() then return jsonb_build_object('err', 'season'); end if;
    select count(*) into n from public.inv_log where uid = u and kind = 'hol' and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'; if n >= 3 then return jsonb_build_object('err', 'cap'); end if;
    r := random(); t := case when r < .1 then 6 when r < .4 then 5 else 4 end; sl := (array['weapon','shield','armor','reactor','bridge','engine','computer','artifact'])[1 + floor(random() * 8)::int];
    id_ := public.inv_new(u, sl, t, hs, f_, 0, jsonb_build_array(jsonb_build_object('k', 'find', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u), 'src', left(regexp_replace(coalesce(p_src, 'a holiday boss'), '[<>]', '', 'g'), 60))), 'hol');
    tag := hs || to_char((now() at time zone 'utc') - case when hs = 'frost' and extract(month from now() at time zone 'utc') = 1 then interval '40 days' else interval '0' end, 'YY');
    update public.inv_item set lt = lt || jsonb_build_object('hol', tag) where id = id_;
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
