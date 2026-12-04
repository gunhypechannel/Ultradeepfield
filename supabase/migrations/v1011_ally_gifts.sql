-- v1011 alliance gifts from purchases (owner: "when player buys void shards their alliance gets gifts like in game of war", "build it all").
-- Every paid pack the server grants makes one gift for each member of the buyer's alliance (the buyer too). Only the server makes them:
-- a trigger on pack_grants, so a gift can never be forged from a phone. A refund cancels the gifts nobody has opened yet.
-- Fixed contents per tier (no randomness bought with money); the client turns tier + gift level into the reward table it shows.
-- Rules: members who joined the alliance less than 24 h before the purchase get nothing from it; one player gets at most 40 purchase gifts
-- in 24 h; a gift lasts 48 h. Every gift adds points to the alliance's Gift Level (1-10), which makes every later gift bigger.
-- The buyer is anonymous unless they turn on "show my name on my gifts".
-- While real purchases are off, tester packs make gifts too (gift_cfg 'tester_gifts'; set it to false when the store goes live).
create table if not exists public.gift_cfg (k text primary key, v jsonb not null);
alter table public.gift_cfg enable row level security;
insert into public.gift_cfg (k, v) values ('tester_gifts', 'true'::jsonb) on conflict (k) do nothing;

create table if not exists public.ally_gifts (
  id uuid primary key default gen_random_uuid(), ally text not null, grant_id uuid not null references public.pack_grants(id), by_uid uuid not null,
  tier int not null check (tier between 0 and 3), lvl int not null default 1, pts int not null, anon boolean not null default true,
  status text not null default 'live' check (status in ('live', 'cancelled')), created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '48 hours');
create unique index if not exists ally_gifts_grant on public.ally_gifts (grant_id);
create index if not exists ally_gifts_ally on public.ally_gifts (ally, created_at desc);
alter table public.ally_gifts enable row level security;

create table if not exists public.ally_gift_rcpt (gift_id uuid not null references public.ally_gifts(id), uid uuid not null, opened_at timestamptz,
  thanked_at timestamptz, created_at timestamptz not null default now(), primary key (gift_id, uid));
create index if not exists ally_gift_rcpt_uid on public.ally_gift_rcpt (uid, created_at desc);
alter table public.ally_gift_rcpt enable row level security;

create table if not exists public.ally_glv (ally text primary key, pts int not null default 0, updated_at timestamptz not null default now());
alter table public.ally_glv enable row level security;
create table if not exists public.gift_prefs (uid uuid primary key, show_name boolean not null default false, thanks_seen timestamptz not null default now());
alter table public.gift_prefs enable row level security;
-- no policies on any of these: only the security-definer functions below read or write them

-- the Gift Level from the alliance's points: 1..10
create or replace function public.gift_lvl(p int) returns int language sql immutable as $$
  select 1 + (case when p >= 9000 then 9 when p >= 6000 then 8 when p >= 4000 then 7 when p >= 2500 then 6 when p >= 1600 then 5 when p >= 1000 then 4
    when p >= 600 then 3 when p >= 300 then 2 when p >= 100 then 1 else 0 end) $$;
create or replace function public.gift_next(p int) returns int language sql immutable as $$
  select (array[100, 300, 600, 1000, 1600, 2500, 4000, 6000, 9000, null])[public.gift_lvl(p)] $$;
-- the tier from the pack's price: up to $0.99 Common, up to $9.99 Rare, up to $19.99 Epic, above that Legendary
create or replace function public.gift_tier(usd numeric) returns int language sql immutable as $$
  select case when usd is null or usd <= 0 then null when usd < 1 then 0 when usd < 10 then 1 when usd < 20 then 2 else 3 end $$;

create or replace function public.ally_gifts_on_grant() returns trigger language plpgsql security definer set search_path = public as $$
declare usd numeric; t int; al record; p int; g public.ally_gifts; gp int; anon boolean;
begin
  if new.source = 'purchase' then null;
  elsif new.source = 'tester' and coalesce((select v = 'true'::jsonb from public.gift_cfg where k = 'tester_gifts'), false) then null;
  else return new; end if;
  select nullif(data ->> 'priceUsd', '')::numeric into usd from public.shop_packs where id = new.pack_id; t := public.gift_tier(usd);
  if t is null then return new; end if;
  select split_part(path, '/', 2) as id, data -> 'members' as m into al from public.docs where path like 'alliances/%' and (data -> 'members') ? new.uid::text limit 1;
  if al.id is null then return new; end if;
  gp := (array[10, 40, 100, 300])[t + 1];
  insert into public.ally_glv (ally, pts) values (al.id, 0) on conflict (ally) do nothing;
  select ally_glv.pts into p from public.ally_glv where ally = al.id for update;
  anon := not coalesce((select show_name from public.gift_prefs where uid = new.uid), false);
  insert into public.ally_gifts (ally, grant_id, by_uid, tier, lvl, pts, anon) values (al.id, new.id, new.uid, t, public.gift_lvl(p), gp, anon)
    on conflict (grant_id) do nothing returning * into g;
  if g.id is null then return new; end if;
  update public.ally_glv set pts = ally_glv.pts + gp, updated_at = now() where ally = al.id;
  -- every member who has been in the alliance for 24 h (join time is the member map's value, in ms), the buyer always, under the daily cap
  insert into public.ally_gift_rcpt (gift_id, uid)
    select g.id, m.key::uuid from jsonb_each(al.m) m
    where m.key ~ '^[0-9a-f-]{36}$' and (m.key = new.uid::text or coalesce((m.value #>> '{}')::numeric, 0) <= extract(epoch from now() - interval '24 hours') * 1000)
      and (select count(*) from public.ally_gift_rcpt r where r.uid = m.key::uuid and r.created_at > now() - interval '24 hours') < 40
    on conflict do nothing;
  return new;
end $$;
create or replace function public.ally_gifts_on_revoke() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'revoked' and old.status <> 'revoked' then
    with c as (update public.ally_gifts set status = 'cancelled' where grant_id = new.id and status = 'live' returning ally, pts)
    update public.ally_glv v set pts = greatest(0, v.pts - c.pts), updated_at = now() from c where v.ally = c.ally;
  end if;
  return new;
end $$;
create or replace trigger z_ally_gifts_grant after insert on public.pack_grants for each row execute function public.ally_gifts_on_grant();
create or replace trigger z_ally_gifts_revoke after update of status on public.pack_grants for each row execute function public.ally_gifts_on_revoke();

-- my gifts still to open, my alliance's Gift Level, my name setting and the thanks my own gifts have earned since I last looked
create or replace function public.gift_mine() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare u uuid := auth.uid(); al text; p int := 0; pr public.gift_prefs;
begin
  if u is null then return null; end if;
  select split_part(path, '/', 2) into al from public.docs where path like 'alliances/%' and (data -> 'members') ? u::text limit 1;
  if al is not null then select pts into p from public.ally_glv where ally = al; p := coalesce(p, 0); end if;
  select * into pr from public.gift_prefs where uid = u;
  return jsonb_build_object('ally', al, 'pts', p, 'lvl', public.gift_lvl(p), 'next', public.gift_next(p), 'show', coalesce(pr.show_name, false),
    'gifts', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'tier', g.tier, 'lvl', g.lvl, 'at', g.created_at, 'exp', g.expires_at,
        'by', case when g.anon then null else coalesce((select data ->> 'name' from public.docs where path = 'profiles/' || g.by_uid), 'A commander') end,
        'mine', g.by_uid = u, 'thanked', r.thanked_at is not null) order by g.created_at desc)
      from public.ally_gift_rcpt r join public.ally_gifts g on g.id = r.gift_id
      where r.uid = u and r.opened_at is null and g.status = 'live' and g.expires_at > now()), '[]'::jsonb),
    'thanks', (select count(*) from public.ally_gift_rcpt r join public.ally_gifts g on g.id = r.gift_id where g.by_uid = u and r.uid <> u and r.thanked_at > coalesce(pr.thanks_seen, 'epoch')),
    'given', (select count(*) from public.ally_gifts g where g.by_uid = u and g.status = 'live'));
end $$;
-- open gifts: each is marked opened once; returns what was opened (tier and level), so a double tap or a second phone gets nothing twice
create or replace function public.gift_open(p_ids uuid[]) returns jsonb language sql volatile security definer set search_path = public as $$
  with x as (update public.ally_gift_rcpt r set opened_at = now() from public.ally_gifts g
    where r.gift_id = g.id and r.uid = auth.uid() and r.gift_id = any (p_ids) and r.opened_at is null and g.status = 'live' and g.expires_at > now()
    returning g.id, g.tier, g.lvl)
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'tier', tier, 'lvl', lvl)), '[]'::jsonb) from x $$;
create or replace function public.gift_thank(p_id uuid) returns boolean language sql volatile security definer set search_path = public as $$
  with x as (update public.ally_gift_rcpt set thanked_at = now() where gift_id = p_id and uid = auth.uid() and thanked_at is null returning 1) select exists (select 1 from x) $$;
create or replace function public.gift_pref(p_show boolean) returns boolean language sql volatile security definer set search_path = public as $$
  insert into public.gift_prefs (uid, show_name) values (auth.uid(), p_show) on conflict (uid) do update set show_name = excluded.show_name returning true $$;
create or replace function public.gift_thanks_seen() returns boolean language sql volatile security definer set search_path = public as $$
  insert into public.gift_prefs (uid, thanks_seen) values (auth.uid(), now()) on conflict (uid) do update set thanks_seen = now() returning true $$;

revoke all on function public.gift_mine(), public.gift_open(uuid[]), public.gift_thank(uuid), public.gift_pref(boolean), public.gift_thanks_seen() from public, anon;
grant execute on function public.gift_mine(), public.gift_open(uuid[]), public.gift_thank(uuid), public.gift_pref(boolean), public.gift_thanks_seen() to authenticated;
revoke all on function public.ally_gifts_on_grant(), public.ally_gifts_on_revoke() from public, anon, authenticated;
