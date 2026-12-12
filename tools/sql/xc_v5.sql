-- xc_v5: the owner's tools. A freeze (xc_ban): a frozen commander can't trade, list, buy, earn credits or change the server inventory
-- (their own calls are refused; others can still pay them). xc_ban_set (owner only, days 0 lifts it) and xc_econ, the economy report.
create table if not exists public.xc_ban (uid uuid primary key, until timestamptz not null, why text, by_uid uuid, at timestamptz not null default now());
alter table public.xc_ban enable row level security;
create or replace function public.xc_banned(u uuid) returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (select 1 from public.xc_ban where uid = u and until > now()) $$;
create or replace function public.xc_w(u uuid) returns public.xc_wallet language plpgsql security definer set search_path to 'public' as $$
declare w public.xc_wallet; begin
  if u = auth.uid() and public.xc_banned(u) then raise exception 'frozen' using errcode = '42501'; end if;
  insert into public.xc_wallet (uid, cr) values (u, public.xc_c('start_cr')::bigint) on conflict (uid) do nothing;
  select * into w from public.xc_wallet where uid = u for update; return w; end $$;
create or replace function public.inv_give(u uuid, p_m jsonb) returns void language plpgsql security definer set search_path to 'public' as $$
declare r record; begin if u = auth.uid() and public.xc_banned(u) then raise exception 'opfail:frozen'; end if;
  for r in select key, value from jsonb_each_text(coalesce(p_m, '{}')) loop
  if r.key !~ '^([a-z]{2,10}[1-8]|echo:[a-z]{2,10})$' or r.value::bigint < 0 then raise exception 'opfail:bad material'; end if; if r.value::bigint = 0 then continue; end if;
  insert into public.inv_mat (uid, k, n) values (u, r.key, r.value::bigint) on conflict (uid, k) do update set n = public.inv_mat.n + excluded.n; end loop; end $$;
create or replace function public.inv_take(u uuid, p_m jsonb) returns void language plpgsql security definer set search_path to 'public' as $$
declare r record; have bigint; begin if u = auth.uid() and public.xc_banned(u) then raise exception 'opfail:frozen'; end if;
  for r in select key, value from jsonb_each_text(coalesce(p_m, '{}')) loop
  if r.value::bigint < 0 then raise exception 'opfail:bad amount'; end if; if r.value::bigint = 0 then continue; end if;
  select n into have from public.inv_mat where uid = u and k = r.key for update; if coalesce(have, 0) < r.value::bigint then raise exception 'opfail:not enough %', r.key; end if;
  update public.inv_mat set n = n - r.value::bigint where uid = u and k = r.key; end loop; end $$;
create or replace function public.inv_new(u uuid, p_s text, p_t int, p_set text, p_f text, p_lv int, p_pv jsonb, p_src text) returns bigint language plpgsql security definer set search_path to 'public' as $$
declare id_ bigint; begin
  if u = auth.uid() and public.xc_banned(u) then raise exception 'opfail:frozen'; end if;
  if p_s !~ '^(weapon|shield|armor|reactor|bridge|engine|computer|artifact)$' or p_t not between 1 and 8 then raise exception 'opfail:bad item'; end if;
  insert into public.inv_item (uid, s, t, iset, f, lv, pv, src) values (u, p_s, p_t, case when coalesce(p_set, '') ~ '^[a-z]{2,10}$' then p_set end, case when coalesce(p_f, '') in ('terran','solar','nyx','verdant') then p_f else 'terran' end,
    least(greatest(coalesce(p_lv, 0), 0), 10), case when jsonb_typeof(p_pv) = 'array' then (select coalesce(jsonb_agg(e), '[]'::jsonb) from (select e from jsonb_array_elements(p_pv) e limit 12) z) else '[]'::jsonb end, left(p_src, 20)) returning id into id_; return id_; end $$;
create or replace function public.xc_ban_set(p_uid uuid, p_days int, p_why text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin if not public.is_owner() then raise exception 'owner only' using errcode = '42501'; end if;
  if p_uid is null then return jsonb_build_object('err', 'who'); end if;
  if coalesce(p_days, 0) <= 0 then update public.xc_ban set until = now() where uid = p_uid; return jsonb_build_object('ok', true, 'lifted', true); end if;
  insert into public.xc_ban (uid, until, why, by_uid) values (p_uid, now() + make_interval(days => least(p_days, 3650)), left(coalesce(p_why, ''), 200), auth.uid())
    on conflict (uid) do update set until = excluded.until, why = excluded.why, by_uid = excluded.by_uid, at = now();
  return jsonb_build_object('ok', true, 'until', now() + make_interval(days => least(p_days, 3650))); end $$;
create or replace function public.xc_econ() returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare cap bigint := public.xc_c('earn_day')::bigint; begin if not public.is_owner() then raise exception 'owner only' using errcode = '42501'; end if;
  return jsonb_build_object('at', now(),
    'wallets', (select count(*) from public.xc_wallet), 'credits', (select coalesce(sum(cr), 0) from public.xc_wallet),
    'earned7', (select coalesce(sum(cr), 0) from public.xc_log where kind = 'earn' and at > now() - interval '7 days'),
    'spent7', (select coalesce(sum(cr), 0) from public.xc_log where kind = 'spend' and at > now() - interval '7 days'),
    'listed7', (select count(*) from public.xc_list where created_at > now() - interval '7 days' and status <> 'test'),
    'sold7', (select count(*) from public.xc_list where status = 'sold' and closed_at > now() - interval '7 days'),
    'volume7', (select coalesce(sum(price), 0) from public.xc_list where status = 'sold' and closed_at > now() - interval '7 days'),
    'fees7', (select coalesce(sum(fee), 0) from public.xc_list where status = 'sold' and closed_at > now() - interval '7 days'),
    'open', (select count(*) from public.xc_list where status = 'open'),
    'inv_users', (select count(*) from public.inv_state),
    'rich', coalesce((select jsonb_agg(x) from (select w.uid, public.xc_name(w.uid) as name, w.cr from public.xc_wallet w order by w.cr desc limit 10) x), '[]'),
    'flags', coalesce((select jsonb_agg(f) from (
       select l.uid, public.xc_name(l.uid) as name, 'hit the daily credit cap ' || count(*) || ' of the last 7 days' as why from (select uid, date_trunc('day', at) d, sum(cr) s from public.xc_log where kind = 'earn' and at > now() - interval '7 days' group by 1, 2) l where l.s >= cap * .95 group by l.uid having count(*) >= 5
       union all
       select seller, public.xc_name(seller), 'sold to the same buyer (' || public.xc_name(buyer) || ') ' || count(*) || ' times this week' from public.xc_list where status = 'sold' and closed_at > now() - interval '7 days' and buyer is not null group by seller, buyer having count(*) >= 5
       union all
       select seller, public.xc_name(seller), 'sold far above the going price (' || name || ' for ' || price || ')' from public.xc_list l where status = 'sold' and closed_at > now() - interval '7 days' and price > 20 * coalesce((select percentile_cont(.5) within group (order by price) from public.xc_list m where m.status = 'sold' and m.cat = l.cat and m.rar = l.rar), price)
       union all
       select uid, public.xc_name(uid), 'frozen until ' || to_char(until, 'Mon DD') || coalesce(': ' || nullif(why, ''), '') from public.xc_ban where until > now()) f), '[]')); end $$;
revoke all on function public.xc_banned(uuid), public.xc_ban_set(uuid, int, text), public.xc_econ() from public, anon;
grant execute on function public.xc_ban_set(uuid, int, text), public.xc_econ() to authenticated;
revoke execute on function public.xc_banned(uuid) from authenticated;
revoke all on function public.xc_w(uuid), public.inv_give(uuid, jsonb), public.inv_take(uuid, jsonb), public.inv_new(uuid, text, int, text, text, int, jsonb, text) from public, anon, authenticated;
