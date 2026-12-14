-- v1185 friend requests: a friendship needs both commanders. a = asked by, b = asked; st: p pending, f friends, x declined/ended.
create table if not exists public.fr_req (a uuid not null, b uuid not null, st text not null default 'p', at timestamptz not null default now(), primary key (a, b));
alter table public.fr_req enable row level security;
create index if not exists fr_req_b on public.fr_req (b, st);
create or replace function public.fr_list() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object(
    'f', coalesce((select jsonb_agg(distinct case when a = auth.uid() then b else a end) from public.fr_req where st = 'f' and (a = auth.uid() or b = auth.uid())), '[]'::jsonb),
    'in', coalesce((select jsonb_agg(a) from public.fr_req r where b = auth.uid() and st = 'p' and not exists (select 1 from public.fr_req z where ((z.a = r.a and z.b = r.b) or (z.a = r.b and z.b = r.a)) and z.st = 'f')), '[]'::jsonb),
    'out', coalesce((select jsonb_agg(b) from public.fr_req r where a = auth.uid() and st = 'p' and not exists (select 1 from public.fr_req z where ((z.a = r.a and z.b = r.b) or (z.a = r.b and z.b = r.a)) and z.st = 'f')), '[]'::jsonb)) $$;
create or replace function public.fr_send(p_to uuid) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if; if p_to is null or p_to = u then return jsonb_build_object('err', 'to'); end if;
  if exists (select 1 from public.fr_req where ((a = u and b = p_to) or (a = p_to and b = u)) and st = 'f') then return jsonb_build_object('ok', true, 'st', 'f'); end if;
  if exists (select 1 from public.fr_req where a = p_to and b = u and st = 'p') then update public.fr_req set st = 'f', at = now() where a = p_to and b = u; return jsonb_build_object('ok', true, 'st', 'f'); end if;
  select count(*) into n from public.fr_req where (a = u or b = u) and st = 'f'; if n >= 100 then return jsonb_build_object('err', 'full'); end if;
  select count(*) into n from public.fr_req where a = u and st = 'p'; if n >= 50 then return jsonb_build_object('err', 'many'); end if;
  insert into public.fr_req (a, b, st, at) values (u, p_to, 'p', now()) on conflict (a, b) do update set st = 'p', at = now();
  return jsonb_build_object('ok', true, 'st', 'p'); end $$;
create or replace function public.fr_respond(p_from uuid, p_ok boolean) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if not exists (select 1 from public.fr_req where a = p_from and b = u and st = 'p') then return jsonb_build_object('err', 'none'); end if;
  if p_ok then select count(*) into n from public.fr_req where (a = u or b = u) and st = 'f'; if n >= 100 then return jsonb_build_object('err', 'full'); end if; end if;
  update public.fr_req set st = case when p_ok then 'f' else 'x' end, at = now() where a = p_from and b = u;
  return jsonb_build_object('ok', true, 'st', case when p_ok then 'f' else 'x' end); end $$;
create or replace function public.fr_end(p_u uuid) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  update public.fr_req set st = 'x', at = now() where ((a = u and b = p_u) or (a = p_u and b = u)) and st in ('p', 'f');
  return jsonb_build_object('ok', true); end $$;
revoke all on function public.fr_list() from public, anon; grant execute on function public.fr_list() to authenticated;
revoke all on function public.fr_send(uuid) from public, anon; grant execute on function public.fr_send(uuid) to authenticated;
revoke all on function public.fr_respond(uuid, boolean) from public, anon; grant execute on function public.fr_respond(uuid, boolean) to authenticated;
revoke all on function public.fr_end(uuid) from public, anon; grant execute on function public.fr_end(uuid) to authenticated;
