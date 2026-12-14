-- v1170 Alliance Descent and the Echo raid.
-- Alliance Descent: every member's deepest floor this week adds to the alliance's total; at 100, 250, 500 and 1000 combined floors each
-- member claims a reward once a week. The Echo raid: one Warden's echo rises for each alliance every week, with a shared hull of
-- 6,000 plus 3,000 per member; each member strikes once a UTC day (damage capped by their deepest floor ever). When it falls, everyone who struck it
-- claims the raid reward.
create table if not exists public.dep_ally_claim (uid uuid not null, wk date not null, m int not null, at timestamptz not null default now(), primary key (uid, wk, m));
alter table public.dep_ally_claim enable row level security;
create table if not exists public.dep_raid (ally text not null, wk date not null, hp bigint not null, maxhp bigint not null, fell_at timestamptz, primary key (ally, wk));
alter table public.dep_raid enable row level security;
create table if not exists public.dep_raid_hit (ally text not null, wk date not null, uid uuid not null, day date not null, dmg bigint not null, at timestamptz not null default now(), primary key (ally, wk, uid, day));
alter table public.dep_raid_hit enable row level security;
create table if not exists public.dep_raid_claim (ally text not null, wk date not null, uid uuid not null, at timestamptz not null default now(), primary key (ally, wk, uid));
alter table public.dep_raid_claim enable row level security;

create or replace function public.dep_my_ally(u uuid) returns table (id text, data jsonb) language sql stable security definer set search_path to 'public' as $$
  select split_part(path, '/', 2), data from public.docs where path like 'alliances/%' and (data -> 'members') ? u::text limit 1 $$;

create or replace function public.dep_ally_ms() returns int[] language sql immutable as $$ select array[100, 250, 500, 1000] $$;

create or replace function public.dep_raid_row(a text, n int) returns public.dep_raid language plpgsql security definer set search_path to 'public' as $$
declare r public.dep_raid; begin
  insert into public.dep_raid (ally, wk, hp, maxhp) values (a, public.dep_wk(), 6000 + 3000 * greatest(n, 1), 6000 + 3000 * greatest(n, 1)) on conflict (ally, wk) do nothing;
  select * into r from public.dep_raid where ally = a and wk = public.dep_wk(); return r; end $$;

create or replace function public.dep_ally() returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); al record; mem uuid[]; tot int; r public.dep_raid; d date := (now() at time zone 'utc')::date; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  select * into al from public.dep_my_ally(u);
  if al.id is null then return jsonb_build_object('none', true); end if;
  select array_agg(k::uuid) into mem from jsonb_object_keys(al.data -> 'members') k where k ~ '^[0-9a-f-]{36}$';
  select coalesce(sum(wbest), 0) into tot from public.dep_state where uid = any(mem) and wk = public.dep_wk();
  r := public.dep_raid_row(al.id, cardinality(mem));
  return jsonb_build_object('ally', al.id, 'name', coalesce(al.data ->> 'name', 'Your alliance'), 'tag', al.data ->> 'tag', 'total', tot, 'ms', to_jsonb(public.dep_ally_ms()),
    'claimed', coalesce((select jsonb_agg(m) from public.dep_ally_claim where uid = u and wk = public.dep_wk()), '[]'::jsonb),
    'members', coalesce((select jsonb_agg(x order by (x ->> 'f')::int desc) from (select jsonb_build_object('n', public.xc_name(m), 'f', coalesce((select wbest from public.dep_state s where s.uid = m and s.wk = public.dep_wk()), 0), 'me', m = u) x from unnest(mem) m) z), '[]'::jsonb),
    'raid', jsonb_build_object('hp', greatest(r.hp, 0), 'max', r.maxhp, 'fell', r.fell_at is not null, 'w', 5 + (((extract(epoch from public.dep_wk()::timestamp) / 604800)::bigint % 20) * 5),
      'hitToday', exists (select 1 from public.dep_raid_hit where ally = al.id and wk = public.dep_wk() and uid = u and day = d),
      'mine', coalesce((select sum(dmg) from public.dep_raid_hit where ally = al.id and wk = public.dep_wk() and uid = u), 0),
      'claimed', exists (select 1 from public.dep_raid_claim where ally = al.id and wk = public.dep_wk() and uid = u),
      'cap', 1500 + 120 * least(coalesce((select best from public.dep_state where uid = u), 0), 150),
      'top', coalesce((select jsonb_agg(x) from (select jsonb_build_object('n', public.xc_name(h.uid), 'd', sum(h.dmg)) x from public.dep_raid_hit h where h.ally = al.id and h.wk = public.dep_wk() group by h.uid order by sum(h.dmg) desc limit 10) z), '[]'::jsonb))); end $$;

create or replace function public.dep_ally_claim(p_m int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; al record; mem uuid[]; tot int; e jsonb; mats jsonb; cr bigint; kk int := 0; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'dal:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  if not (p_m = any(public.dep_ally_ms())) then return jsonb_build_object('err', 'ms'); end if;
  select * into al from public.dep_my_ally(u); if al.id is null then return jsonb_build_object('err', 'noally'); end if;
  select array_agg(k::uuid) into mem from jsonb_object_keys(al.data -> 'members') k where k ~ '^[0-9a-f-]{36}$';
  select coalesce(sum(wbest), 0) into tot from public.dep_state where uid = any(mem) and wk = public.dep_wk();
  if tot < p_m then return jsonb_build_object('err', 'notyet'); end if;
  insert into public.dep_ally_claim (uid, wk, m) values (u, public.dep_wk(), p_m) on conflict do nothing;
  if not found then return jsonb_build_object('err', 'claimed'); end if;
  perform public.dep_row(u);
  if p_m = 100 then cr := 1500; mats := jsonb_build_object('void3', 4);
  elsif p_m = 250 then cr := 0; kk := 1; mats := jsonb_build_object('void4', 6);
  elsif p_m = 500 then cr := 4000; mats := jsonb_build_object('void5', 8);
  else cr := 6000; kk := 1; mats := jsonb_build_object('void6', 10); end if;
  if cr > 0 then e := public.xc_earn(cr, 'depths-ally'); end if;
  if kk > 0 then update public.dep_state set keys = keys + kk where uid = u; end if;
  if exists (select 1 from public.inv_state where uid = u) then perform public.inv_give(u, mats); end if;
  prev := jsonb_build_object('ok', true, 'm', p_m, 'cr', coalesce((e ->> 'got')::bigint, 0), 'keys', kk, 'mats', mats);
  insert into public.xc_idem (uid, k, result) values (u, 'dal:' || p_key, prev); return prev; end $$;

create or replace function public.dep_raid_hit(p_dmg int, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; al record; mem uuid[]; r public.dep_raid; cap int; dm int; d date := (now() at time zone 'utc')::date; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'drh:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  select * into al from public.dep_my_ally(u); if al.id is null then return jsonb_build_object('err', 'noally'); end if;
  select array_agg(k::uuid) into mem from jsonb_object_keys(al.data -> 'members') k where k ~ '^[0-9a-f-]{36}$';
  r := public.dep_raid_row(al.id, cardinality(mem));
  perform 1 from public.dep_raid where ally = al.id and wk = public.dep_wk() for update;
  select * into r from public.dep_raid where ally = al.id and wk = public.dep_wk();
  if r.fell_at is not null then return jsonb_build_object('err', 'fell'); end if;
  cap := 1500 + 120 * least(coalesce((select best from public.dep_state where uid = u), 0), 150);
  dm := least(greatest(coalesce(p_dmg, 0), 0), cap);
  insert into public.dep_raid_hit (ally, wk, uid, day, dmg) values (al.id, public.dep_wk(), u, d, dm) on conflict do nothing;
  if not found then return jsonb_build_object('err', 'today'); end if;
  update public.dep_raid set hp = hp - dm, fell_at = case when hp - dm <= 0 then now() end where ally = al.id and wk = public.dep_wk() returning * into r;
  prev := jsonb_build_object('ok', true, 'dmg', dm, 'hp', greatest(r.hp, 0), 'max', r.maxhp, 'fell', r.fell_at is not null);
  insert into public.xc_idem (uid, k, result) values (u, 'drh:' || p_key, prev); return prev; end $$;

create or replace function public.dep_raid_claim(p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); prev jsonb; al record; e jsonb; mats jsonb := jsonb_build_object('void6', 6, 'cube6', 8); begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'drc:' || p_key; if prev is not null then return prev; end if;
  if public.xc_banned(u) then return jsonb_build_object('err', 'frozen'); end if;
  select * into al from public.dep_my_ally(u); if al.id is null then return jsonb_build_object('err', 'noally'); end if;
  if not exists (select 1 from public.dep_raid where ally = al.id and wk = public.dep_wk() and fell_at is not null) then return jsonb_build_object('err', 'notyet'); end if;
  if not exists (select 1 from public.dep_raid_hit where ally = al.id and wk = public.dep_wk() and uid = u and dmg > 0) then return jsonb_build_object('err', 'nohit'); end if;
  insert into public.dep_raid_claim (ally, wk, uid) values (al.id, public.dep_wk(), u) on conflict do nothing;
  if not found then return jsonb_build_object('err', 'claimed'); end if;
  perform public.dep_row(u);
  e := public.xc_earn(5000, 'depths-raid'); update public.dep_state set keys = keys + 1 where uid = u;
  if exists (select 1 from public.inv_state where uid = u) then perform public.inv_give(u, mats); end if;
  prev := jsonb_build_object('ok', true, 'cr', coalesce((e ->> 'got')::bigint, 0), 'keys', 1, 'mats', mats);
  insert into public.xc_idem (uid, k, result) values (u, 'drc:' || p_key, prev); return prev; end $$;

revoke all on function public.dep_my_ally(uuid), public.dep_raid_row(text, int) from public, anon, authenticated;
revoke all on function public.dep_ally(), public.dep_ally_claim(int, text), public.dep_raid_hit(int, text), public.dep_raid_claim(text) from public, anon;
grant execute on function public.dep_ally(), public.dep_ally_claim(int, text), public.dep_raid_hit(int, text), public.dep_raid_claim(text) to authenticated;
