-- v1117 the Hall of Sets (who completed each boss set, at which rarity, first), set-complete announcements, and each set's market trend.
create table if not exists public.xc_hall (uid uuid not null, iset text not null, tier int not null check (tier between 1 and 8), at timestamptz not null default now(), primary key (uid, iset, tier));
create index if not exists xc_hall_set on public.xc_hall (iset, tier, at);
alter table public.xc_hall enable row level security;

-- the game reports a completed set (all 8 worn; tier = the lowest rarity among them); the first time per commander, set and rarity is recorded,
-- and Epic or better is announced to the galaxy (a few a day per commander at most)
create or replace function public.xc_hall_claim(p_set text, p_name text, p_tier int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u uuid := auth.uid(); n int; tn text[] := array['Common','Uncommon','Rare','Epic','Legendary','Mythic','Exotic','Celestial']; first_ boolean; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if coalesce(p_set, '') !~ '^[a-z]{2,10}$' or p_tier is null or p_tier < 1 or p_tier > 8 then return jsonb_build_object('err', 'item'); end if;
  insert into public.xc_hall (uid, iset, tier) values (u, p_set, p_tier) on conflict do nothing; if not found then return jsonb_build_object('ok', true, 'new', false); end if;
  first_ := not exists (select 1 from public.xc_hall where iset = p_set and tier = p_tier and uid <> u);
  if p_tier >= 4 then select count(*) into n from public.xc_feed where uid = u and at > now() - interval '1 day'; if n < public.xc_c('ann_day') + 2 then
    insert into public.xc_feed (uid, kind, rar, txt) values (u, 'set', p_tier, public.xc_name(u) || ' completed the ' || regexp_replace(left(coalesce(p_name, p_set), 30), '[<>]', '', 'g') || ' set in ' || tn[p_tier] || case when first_ then ' · first in the galaxy' else '' end); end if; end if;
  return jsonb_build_object('ok', true, 'new', true, 'first', first_); end $$;

-- the Hall: for each set and rarity, who was first and how many have done it
create or replace function public.xc_hall_list() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('set', iset, 'tier', tier, 'n', n, 'first', public.xc_name(fu), 'at', fat, 'me', mine) order by iset, tier desc), '[]'::jsonb) from (
    select iset, tier, count(*) n, (array_agg(uid order by at))[1] fu, min(at) fat, bool_or(uid = auth.uid()) mine from public.xc_hall group by iset, tier) z $$;

-- each boss set's market: the last 14 days' average sale price per day (any slot, any rarity) and this week against last week
create or replace function public.xc_setmarket() returns jsonb language sql stable security definer set search_path to 'public' as $$
  with s as (select iset, closed_at, price from public.xc_list where status = 'sold' and iset is not null and closed_at > now() - interval '14 days')
  select coalesce(jsonb_object_agg(iset, jsonb_build_object('w', w, 'p', p, 'n', n, 'days', days)), '{}'::jsonb) from (
    select iset, round(avg(price) filter (where closed_at > now() - interval '7 days')) w, round(avg(price) filter (where closed_at <= now() - interval '7 days')) p, count(*) n,
      (select jsonb_agg(jsonb_build_array(d, a) order by d) from (select date_trunc('day', closed_at)::date d, round(avg(price)) a from s s2 where s2.iset = s.iset group by 1) q) days
    from s group by iset) z $$;

revoke all on function public.xc_hall_claim(text, text, int), public.xc_hall_list(), public.xc_setmarket() from public, anon;
grant execute on function public.xc_hall_claim(text, text, int), public.xc_hall_list(), public.xc_setmarket() to authenticated;
