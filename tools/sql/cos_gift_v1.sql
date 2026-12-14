-- v1180 alliance gifting: give a spare Armory piece (you keep at least one copy) to a member of your own alliance. Earn-only:
-- no shards or money move. Three gifts a UTC day.
create table if not exists public.cos_gift_log (id bigserial primary key, uid uuid not null, to_uid uuid not null, cid bigint not null, def text not null, at timestamptz not null default now());
alter table public.cos_gift_log enable row level security;
create index if not exists cos_gift_log_uid_at on public.cos_gift_log (uid, at);
create or replace function public.cos_gift(p_cid bigint, p_to uuid)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); c public.cos_item; a1 text; a2 text; n int; today int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_to is null or p_to = u then return jsonb_build_object('err', 'to'); end if;
  select id into a1 from public.dep_my_ally(u); select id into a2 from public.dep_my_ally(p_to);
  if a1 is null or a2 is null or a1 <> a2 then return jsonb_build_object('err', 'ally'); end if;
  select * into c from public.cos_item where id = p_cid and uid = u for update; if not found or c.status <> 'owned' then return jsonb_build_object('err', 'own'); end if;
  if c.bound then return jsonb_build_object('err', 'bound'); end if;
  if exists (select 1 from public.cos_equip where uid = u and cid = c.id) then return jsonb_build_object('err', 'equipped'); end if;
  select count(*) into n from public.cos_item where uid = u and def = c.def and status = 'owned'; if n < 2 then return jsonb_build_object('err', 'last'); end if;
  select count(*) into today from public.cos_gift_log where uid = u and at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'; if today >= 3 then return jsonb_build_object('err', 'today'); end if;
  update public.cos_item set uid = p_to, pv = pv || jsonb_build_array(jsonb_build_object('k', 'gift', 'at', (extract(epoch from now()) * 1000)::bigint, 'by', public.xc_name(u))) where id = c.id;
  insert into public.cos_gift_log (uid, to_uid, cid, def) values (u, p_to, c.id, c.def);
  return jsonb_build_object('ok', true, 'left', 2 - today, 'v', public.cos_view(u)); end $$;
revoke all on function public.cos_gift(bigint, uuid) from public, anon; grant execute on function public.cos_gift(bigint, uuid) to authenticated;
