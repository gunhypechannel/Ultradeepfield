-- v1300 CELESTIAL LEGENDS (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial made unique"; client:
-- tools/patches/lt3_celestial.js). Run AFTER lv_v1.sql (it extends lv_v1's inv_item_json). Safe to run again.
--  * Every Celestial piece (inv_item t = 8) found from now on gets a serial number (No. 1, 2, 3 ...), the first finder's name engraved
--    forever, and a provenance log of every owner. The piece that arrives from the Exchange (a new inv_item row) takes over the legend
--    when its inbox row is claimed, and the log gains the new owner.
--  * When one is found the galaxy gets a news story (a row in xc_feed, the feed the banners and Galactic News already read).
--  * cl_hall(): every Celestial ever found (number, set, slot, finder, season date, current owner, state) for the Celestial Hall page.
--    cl_get(sn): one legend with its whole provenance log. Both are public reads (signed-in commanders).
--  * Celestial pieces already in holds when this runs get their numbers in the order they were made.
create table if not exists public.cl_item (sn int generated always as identity primary key, root bigint not null unique, cur bigint unique, iset text, s text, f text,
  finder uuid, fname text, src text, found_at timestamptz not null default now(), owner uuid, oname text, state text not null default 'held');
create table if not exists public.cl_prov (id bigint generated always as identity primary key, sn int not null, at timestamptz not null default now(), uid uuid, name text, how text);
create index if not exists cl_prov_sn on public.cl_prov (sn, id);
alter table public.cl_item enable row level security; alter table public.cl_prov enable row level security;

-- a legend begins: the serial, the engraving, the first line of the log and the galaxy's news story
create or replace function public.cl_begin(it public.inv_item, p_news boolean) returns int language plpgsql security definer set search_path to 'public' as $$
declare n int; nm text; src text; begin
  select sn into n from public.cl_item where root = it.id or cur = it.id; if n is not null then return n; end if;
  nm := public.xc_name(it.uid); src := left(regexp_replace(coalesce(it.pv -> 0 ->> 'src', ''), '[<>]', '', 'g'), 60);
  insert into public.cl_item (root, cur, iset, s, f, finder, fname, src, found_at, owner, oname) values (it.id, it.id, it.iset, it.s, it.f, it.uid, nm, nullif(src, ''), it.at, it.uid, nm)
    on conflict do nothing returning sn into n;
  if n is null then select sn into n from public.cl_item where root = it.id; return n; end if;
  insert into public.cl_prov (sn, at, uid, name, how) values (n, it.at, it.uid, nm, 'found');
  if p_news then insert into public.xc_feed (uid, kind, rar, txt) values (it.uid, 'find', 8, nm || ' found Celestial No. ' || n || case when src <> '' then ' · ' || src else '' end); end if;
  return n; end $$;
create or replace function public.cl_item_new() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin if new.t = 8 and coalesce(new.src, '') <> 'import' and coalesce(new.src, '') not like 'x:%' then perform public.cl_begin(new, true); end if; return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'cl_item_new') then
  create trigger cl_item_new after insert on public.inv_item for each row execute function public.cl_item_new(); end if; end $t$;

-- a Celestial claimed from the Exchange inbox carries its legend on; a new owner joins the log
create or replace function public.cl_inbox_link() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare o bigint; nid bigint; c public.cl_item; nm text; begin
  if old.claimed_at is not null or new.claimed_at is null or coalesce(new.item ->> 'kind', '') <> 'gear' or coalesce(new.item ->> 'uid', '') !~ '^inv:\d{1,15}$' then return null; end if;
  o := substr(new.item ->> 'uid', 5)::bigint; select * into c from public.cl_item where cur = o; if not found then return null; end if;
  select i.id into nid from public.inv_item i where i.uid = new.uid and i.src = left('x:' || new.reason, 20) and i.s = new.item ->> 's' and i.t = 8
    and not exists (select 1 from public.cl_item k where k.cur = i.id) order by i.id desc limit 1;
  if nid is null then return null; end if; nm := public.xc_name(new.uid);
  update public.cl_item set cur = nid, owner = new.uid, oname = nm, state = 'held' where sn = c.sn;
  if c.owner is distinct from new.uid then insert into public.cl_prov (sn, uid, name, how) values (c.sn, new.uid, nm, case when new.reason in ('bought', 'sold') then 'bought' else left(new.reason, 20) end); end if;
  return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'cl_inbox_link') then
  create trigger cl_inbox_link after update of claimed_at on public.xc_inbox for each row execute function public.cl_inbox_link(); end if; end $t$;

-- where a legend is: held, on the market (listed or in a trade), or lost (salvaged, dismantled, used up)
create or replace function public.cl_item_gone() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare st text; begin if new.t <> 8 or old.place = new.place then return null; end if;
  st := case when new.place in ('hold', 'vault') then 'held' when new.gone_why in ('listed', 'trade') then 'market' when new.gone_why in ('salv', 'dis', 'tradeup', 'asc') then 'lost' else 'away' end;
  update public.cl_item set state = st where cur = new.id;
  if st = 'lost' then insert into public.cl_prov (sn, uid, name, how) select sn, new.uid, public.xc_name(new.uid), case when new.gone_why = 'tradeup' then 'used' else 'salvaged' end from public.cl_item where cur = new.id; end if;
  return null; end $$;
do $t$ begin if not exists (select 1 from pg_trigger where tgname = 'cl_item_gone') then
  create trigger cl_item_gone after update of place on public.inv_item for each row execute function public.cl_item_gone(); end if; end $t$;

-- what a piece's legend shows on the piece, in listings and in trades: sn, the finder (fby) and when (fat, ms)
create or replace function public.cl_json(p_id bigint) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('sn', c.sn, 'fby', c.fname, 'fat', (extract(epoch from c.found_at) * 1000)::bigint) from public.cl_item c where c.cur = p_id), '{}'::jsonb) $$;
create or replace function public.inv_item_json(it public.inv_item, p_name text) returns jsonb language sql stable set search_path to 'public' as $$
  select jsonb_build_object('kind', 'gear', 's', it.s, 't', it.t, 'set', it.iset, 'f', it.f, 'lv', it.lv, 'pv', it.pv, 'name', left(regexp_replace(coalesce(p_name, 'Gear'), '[<>]', '', 'g'), 60), 'uid', 'inv:' || it.id)
    || coalesce(it.lt, '{}'::jsonb) || public.lv_json(it.id) || public.cl_json(it.id) $$;

-- the Hall: every Celestial ever found, newest first (at most 500), and mine: my held ones' legends
create or replace function public.cl_hall() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('ok', true, 'n', (select count(*) from public.cl_item),
    'items', coalesce((select jsonb_agg(x order by (x ->> 'sn')::int desc) from (select jsonb_build_object('sn', c.sn, 'set', c.iset, 's', c.s, 'f', c.f, 'fby', c.fname, 'src', c.src,
      'fat', (extract(epoch from c.found_at) * 1000)::bigint, 'own', case when c.state = 'lost' then null else c.oname end, 'st', c.state, 'mine', c.owner = auth.uid(),
      'hands', (select count(*) from public.cl_prov p where p.sn = c.sn and p.how in ('found', 'bought'))) x from public.cl_item c order by c.sn desc limit 500) z), '[]'::jsonb)) $$;
create or replace function public.cl_get(p_sn int) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('ok', true, 'sn', c.sn, 'set', c.iset, 's', c.s, 'f', c.f, 'fby', c.fname, 'src', c.src, 'fat', (extract(epoch from c.found_at) * 1000)::bigint,
    'own', case when c.state = 'lost' then null else c.oname end, 'st', c.state, 'mine', c.owner = auth.uid(),
    'log', coalesce((select jsonb_agg(jsonb_build_object('at', (extract(epoch from p.at) * 1000)::bigint, 'name', p.name, 'how', p.how) order by p.id) from public.cl_prov p where p.sn = c.sn), '[]'::jsonb))
    from public.cl_item c where c.sn = p_sn), jsonb_build_object('err', 'none')) $$;
create or replace function public.cl_mine() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('id', i.id) || public.cl_json(i.id)) from public.inv_item i
    where i.uid = auth.uid() and i.place in ('hold', 'vault') and i.t = 8 and exists (select 1 from public.cl_item c where c.cur = i.id)), '[]'::jsonb)) $$;

-- the Celestials already found before this update, in the order they were made (no news story for these)
do $b$ declare it public.inv_item; begin
  for it in select * from public.inv_item where t = 8 and place in ('hold', 'vault') and not exists (select 1 from public.cl_item c where c.cur = inv_item.id) order by at, id loop
    perform public.cl_begin(it, false); end loop; end $b$;

revoke all on function public.cl_begin(public.inv_item, boolean), public.cl_item_new(), public.cl_inbox_link(), public.cl_item_gone(), public.cl_json(bigint), public.inv_item_json(public.inv_item, text) from public, anon, authenticated;
revoke all on function public.cl_hall(), public.cl_get(int), public.cl_mine() from public, anon;
grant execute on function public.cl_hall(), public.cl_get(int), public.cl_mine() to authenticated;
