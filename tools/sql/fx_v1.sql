-- fx_v1 (v1319) FACTION SIGNATURE SETS (owner: "some sets should be faction locked and unique to each faction, and some sets and equip to
-- any faction what can we come up with", then "Yes build and release it all"). Client: tools/patches/fx1_sets.js, fx2_look.js. Run after
-- rt_v1.sql. Safe to run again.
--  1. Twelve 8-piece faction sets, three per faction, kind 'x' in inv_mset (src 'fx:<set>', never sent by the client):
--       Terran Union      fxtera Ironborn Bulwark (Lv 10)   fxterb Bluewake Vanguard (Lv 30)      fxterc Union Dreadwall (Lv 50)
--       Solar Dominion    fxsola Sunforged Herald (Lv 10)   fxsolb Amber Reactor Regalia (Lv 30)  fxsolc Ascendant Sun Crown (Lv 50)
--       Nyx Syndicate     fxnyxa Bloodveil Stalker (Lv 10)  fxnyxb Whisperknife (Lv 30)           fxnyxc Voidlistener Mantle (Lv 50)
--       Verdant Collective fxvera Rootbound Ward (Lv 10)    fxverb Jadeheart Grove (Lv 30)        fxverc Evergrove Sealbearer (Lv 50)
--     inv_stage: early sets stage 2 (Lv 10), mid stage 5 (Lv 30), late stage 7 (Lv 50); they roll Rare to Celestial by those stages.
--  2. Where they are found: the client sends the find op with wb 'm:fx1' (pirates and hunt creatures, early), 'm:fx2' (season, invasion and
--     Great Star bosses, mid) or 'm:fx3' (world bosses, super bosses and Titans, late), on top of the fight's own find. inv_bset turns
--     that into the set of the finder's OWN faction (fx_fac: the faction in their save), so a commander only ever finds his faction's sets.
--     A find chance of 4% / 1% (early, a win / damage only), 6% / 1.5% (mid, a kill / damage), 8% / 2% (late); the daily cap of 10 finds,
--     resonance and the hot set rules are the same as every boss set. A signature weapon colour wc_<set> per set (cos_sig, unchanged).
--  3. Bound to the faction: fx_bad(uid, set) is true when a faction set goes to a commander of another faction (or one with no save).
--     The Exchange refuses it everywhere a piece can change hands: xc_buy ('faction'), buy orders (xc_ord_post refuses an order for
--     another faction's set, xc_match_ok and xc_list_match never fill one across factions), auctions (xc_auc_bid refuses the bid),
--     direct trades (xc_tr_put refuses the piece when the other side is of another faction), commissions (xc_com_post). Behind all of
--     them a trigger on xc_inbox (fx_inbox_guard) refuses any faction piece bought, ordered, traded or commissioned into another
--     faction's inbox; returns to the owner and auction wins (the bid was already checked) are never stopped there.
--     Wearing is decided in the client (no server function equips gear); the client refuses to equip another faction's set and counts
--     neither its stats nor its set bonuses.
--     The faction is the one in the commander's save (docs data/users/<uid>/save, field "faction"), which the client writes; changing
--     faction in the game costs gems. The server has no other record of it.

-- the faction of a commander, from his save (null when there is none or it can't be read)
create or replace function public.fx_fac(u uuid) returns text language plpgsql stable security definer set search_path to 'public' as $f$
declare j text; f text; begin
  if u is null then return null; end if;
  select d.data ->> 'json' into j from public.docs d where d.path = 'data/users/' || u::text || '/save' limit 1;
  if j is null then return null; end if;
  begin f := (j::jsonb) ->> 'faction'; exception when others then f := substring(j from '"faction":"(terran|solar|nyx|verdant)"'); end;
  return case when f in ('terran', 'solar', 'nyx', 'verdant') then f else null end; end $f$;
revoke all on function public.fx_fac(uuid) from public, anon, authenticated;

-- the faction a set belongs to (null for every shared set)
create or replace function public.fx_set_fac(p_set text) returns text language sql immutable set search_path to 'public' as $f$
  select case substr(coalesce(p_set, ''), 1, 5) when 'fxter' then 'terran' when 'fxsol' then 'solar' when 'fxnyx' then 'nyx' when 'fxver' then 'verdant' end
  where coalesce(p_set, '') ~ '^fx(ter|sol|nyx|ver)[abc]$' $f$;
revoke all on function public.fx_set_fac(text) from public, anon, authenticated;

-- a faction set going to a commander of another faction
create or replace function public.fx_bad(u uuid, p_set text) returns boolean language sql stable security definer set search_path to 'public' as $f$
  select public.fx_set_fac(p_set) is not null and public.fx_fac(u) is distinct from public.fx_set_fac(p_set) $f$;
revoke all on function public.fx_bad(uuid, text) from public, anon, authenticated;

-- the set a faction find gives: tier 1 early, 2 mid, 3 late, of the finder's faction
create or replace function public.fx_pick(n int) returns text language sql stable security definer set search_path to 'public' as $f$
  select 'fx' || case public.fx_fac(auth.uid()) when 'terran' then 'ter' when 'solar' then 'sol' when 'nyx' then 'nyx' when 'verdant' then 'ver' end || (array['a', 'b', 'c'])[n]
  where n between 1 and 3 and public.fx_fac(auth.uid()) is not null $f$;
revoke all on function public.fx_pick(int) from public, anon, authenticated;

insert into public.inv_mset (src, iset, kind) values
('fx:fxtera', 'fxtera', 'x'), ('fx:fxterb', 'fxterb', 'x'), ('fx:fxterc', 'fxterc', 'x'),
('fx:fxsola', 'fxsola', 'x'), ('fx:fxsolb', 'fxsolb', 'x'), ('fx:fxsolc', 'fxsolc', 'x'),
('fx:fxnyxa', 'fxnyxa', 'x'), ('fx:fxnyxb', 'fxnyxb', 'x'), ('fx:fxnyxc', 'fxnyxc', 'x'),
('fx:fxvera', 'fxvera', 'x'), ('fx:fxverb', 'fxverb', 'x'), ('fx:fxverc', 'fxverc', 'x')
on conflict (src) do update set iset = excluded.iset, kind = excluded.kind;

insert into public.inv_stage (iset, stage, lv) values
('fxtera', 2, 10), ('fxterb', 5, 30), ('fxterc', 7, 50), ('fxsola', 2, 10), ('fxsolb', 5, 30), ('fxsolc', 7, 50),
('fxnyxa', 2, 10), ('fxnyxb', 5, 30), ('fxnyxc', 7, 50), ('fxvera', 2, 10), ('fxverb', 5, 30), ('fxverc', 7, 50)
on conflict (iset) do update set stage = excluded.stage, lv = excluded.lv;

-- each set's signature weapon colour (rank 5, as the season-boss sets)
insert into public.cos_def (def, slot, rar, name) values
('wc_fxtera', 'wcol', 5, 'Ironborn Bulwark Weapon Colour'), ('wc_fxterb', 'wcol', 5, 'Bluewake Vanguard Weapon Colour'), ('wc_fxterc', 'wcol', 5, 'Union Dreadwall Weapon Colour'),
('wc_fxsola', 'wcol', 5, 'Sunforged Herald Weapon Colour'), ('wc_fxsolb', 'wcol', 5, 'Amber Reactor Regalia Weapon Colour'), ('wc_fxsolc', 'wcol', 5, 'Ascendant Sun Crown Weapon Colour'),
('wc_fxnyxa', 'wcol', 5, 'Bloodveil Stalker Weapon Colour'), ('wc_fxnyxb', 'wcol', 5, 'Whisperknife Weapon Colour'), ('wc_fxnyxc', 'wcol', 5, 'Voidlistener Mantle Weapon Colour'),
('wc_fxvera', 'wcol', 5, 'Rootbound Ward Weapon Colour'), ('wc_fxverb', 'wcol', 5, 'Jadeheart Grove Weapon Colour'), ('wc_fxverc', 'wcol', 5, 'Evergrove Sealbearer Weapon Colour')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;

-- the faction sources: 'm:fx1..3' give the finder's faction set; the sets' own src rows are never matched from a client
create or replace function public.inv_bset(p_wb text) returns text language sql stable set search_path to 'public' as $function$
  select case when p_wb in ('m:fx1', 'm:fx2', 'm:fx3') then public.fx_pick(right(p_wb, 1)::int) when coalesce(p_wb, '') like 'fx:%' then null else
  coalesce(case when p_wb in ('ovl','c0','c1','c2','c3') then 'bovl' when p_wb = 'dev' then 'bdev' when p_wb = 'war' then 'bwar' when p_wb = 'brd' then 'bbrd' when p_wb = 'tyr' then 'btyr' when p_wb = 'wym' then 'bwym'
    when p_wb = 'col' then 'bcol' when p_wb = 'lev' then 'blev' when p_wb = 'krk' then 'bkrk' when p_wb in ('epx','eic','efi','eli','est','ena') then 'bpen' when p_wb = 'omega' then 'bomg' end,
    (select m.iset from public.inv_mset m where m.src = p_wb)) end $function$;

create or replace function public.inv_mch(p_src text, p_kill boolean, p_el boolean, p_pt boolean) returns numeric language sql stable set search_path to 'public' as $function$
  select case when p_src = 'm:fx1' then case when p_kill then .04 else .01 end when p_src = 'm:fx2' then case when p_kill then .06 else .015 end
    when p_src = 'm:fx3' then case when p_kill then .08 else .02 end else
  (select case k when 'h' then case when p_el then .12 else .05 end when 't' then case when p_pt then .03 else .11 end when 's' then case when p_kill then .25 else .05 end when 'f' then .03
    when 'g' then case when p_kill then .22 else .06 end when 'i' then case when p_kill then .06 else .02 end end
  from (select (select m.kind from public.inv_mset m where m.src = p_src) k) x) end $function$;

-- the rarity: faction sets roll like the boss sets of their stage (rt_v1), Rare to Celestial
create or replace function public.inv_tier(p_kill boolean, p_set text) returns int language plpgsql volatile set search_path to 'public' as $f$
declare r numeric := random(); t int; k text; f numeric; m numeric; pc numeric; pe numeric; pm numeric; pl numeric; ep numeric; begin
  select m0.kind into k from public.inv_mset m0 where m0.iset = p_set and m0.iset not like 'b%' limit 1;
  if coalesce(p_set, '') like 'b%' or k = 't' or p_set = 'xcube' then
    t := case when r < case when p_kill then .012 else .003 end then 8 when r < case when p_kill then .048 else .012 end then 7
      when r < case when p_kill then .156 else .044 end then 6 else 5 end;
  elsif k = 'f' then t := case when r < .3 then 3 when r < .7 then 2 else 1 end;
  elsif k in ('s', 'i', 'g', 'x') then
    f := (public.inv_stage_of(p_set) - 1) / 7.0; m := case when p_kill then 1 else .25 end;
    pc := (.0015 + f * .0085) * m; pe := (.006 + f * .024) * m; pm := (.025 + f * .065) * m; pl := (.10 + f * .18) * m;
    ep := case when p_kill then .5 else .4 end + f * .1;
    t := case when r < pc then 8 when r < pc + pe then 7 when r < pc + pe + pm then 6 when r < pc + pe + pm + pl then 5
      when r < pc + pe + pm + pl + (1 - pc - pe - pm - pl) * ep then 4 else 3 end;
  else t := case when r < case when p_kill then .5 else .4 end then 4 else 3 end; end if;
  return t; end $f$;
revoke all on function public.inv_tier(boolean, text) from public, anon, authenticated;

-- buy orders never fill across factions
create or replace function public.xc_match_ok(o public.xc_order, l public.xc_list) returns boolean language sql stable set search_path to 'public' as $function$
  select l.status = 'open' and l.expires_at > now() and l.seller <> o.uid and l.price <= o.maxp and l.rar >= o.rar_min
    and (l.cat = o.cat or (o.cat = 'gear' and l.cat like 'gear:%')) and (o.iset is null or l.iset = o.iset) and not public.fx_bad(o.uid, l.iset) $function$;

-- the backstop: no faction piece bought, ordered, traded or commissioned into another faction's inbox
create or replace function public.fx_inbox_guard() returns trigger language plpgsql security definer set search_path to 'public' as $f$
declare st text; begin
  if new.item is null or coalesce(new.reason, '') not in ('bought', 'order', 'trade', 'commission') then return new; end if;
  st := case when new.item ->> 'kind' in ('gear', 'bundle') then new.item ->> 'set' end;
  if public.fx_set_fac(st) is not null and public.fx_bad(new.uid, st) then raise exception 'fx:faction'; end if;
  return new; end $f$;
do $d$ begin
  if not exists (select 1 from pg_trigger where tgname = 'fx_inbox_guard' and tgrelid = 'public.xc_inbox'::regclass) then
    create trigger fx_inbox_guard before insert on public.xc_inbox for each row execute function public.fx_inbox_guard(); end if; end $d$;

-- the friendly refusals, each added once into the live function text (the same way rt_v1 adds 'rt' to ec_rules)
do $d$ declare r record; d text; n int; begin
  for r in select * from (values
    ('xc_buy', $q$elsif l.seller = u then res := jsonb_build_object('err', 'own');$q$,
      $q$elsif l.seller = u then res := jsonb_build_object('err', 'own'); elsif public.fx_bad(u, l.iset) then res := jsonb_build_object('err', 'faction', 'fac', public.fx_set_fac(l.iset));$q$),
    ('xc_list_match', $q$and (o.iset is null or o.iset = new.iset) order by$q$, $q$and (o.iset is null or o.iset = new.iset) and not public.fx_bad(o.uid, new.iset) order by$q$),
    ('xc_auc_bid', $q$if a.bidder = u then return jsonb_build_object('err', 'leading'); end if;$q$,
      $q$if a.bidder = u then return jsonb_build_object('err', 'leading'); end if; if public.fx_bad(u, a.item ->> 'set') then return jsonb_build_object('err', 'faction'); end if;$q$),
    ('xc_tr_put', $q$side := case when t.a = u then 'a' else 'b' end;$q$,
      $q$side := case when t.a = u then 'a' else 'b' end; if it ->> 'kind' = 'gear' and public.fx_bad(case when side = 'a' then t.b else t.a end, it ->> 'set') then return jsonb_build_object('err', 'faction'); end if;$q$),
    ('xc_com_post', $q$select count(*) into n from public.xc_com where buyer = u and status = 'open';$q$,
      $q$if public.fx_bad(u, p_set) then return jsonb_build_object('err', 'faction'); end if; select count(*) into n from public.xc_com where buyer = u and status = 'open';$q$),
    ('xc_ord_post', $q$select count(*) into n from public.xc_order where uid = u and status = 'open';$q$,
      $q$if public.fx_bad(u, nullif(p_set, '')) then return jsonb_build_object('err', 'faction'); end if; select count(*) into n from public.xc_order where uid = u and status = 'open';$q$)
  ) v(fn, a, b) loop
    select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = r.fn;
    if d is null then raise exception '%: function not found', r.fn; end if;
    if position('fx_bad' in d) > 0 then raise notice '% already refuses across factions', r.fn; continue; end if;
    n := (length(d) - length(replace(d, r.a, ''))) / length(r.a); if n <> 1 then raise exception '%: text found % times', r.fn, n; end if;
    execute replace(d, r.a, r.b); end loop; end $d$;

-- the client's switch: ec_rules() says the server knows the faction sets
do $d$ declare d text; a text := $q$'rt', 1)$q$; n int; begin
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = 'ec_rules';
  if position($q$'fx', 1$q$ in d) > 0 then raise notice 'ec_rules already says fx'; return; end if;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'ec_rules: text found % times', n; end if;
  execute replace(d, a, $q$'rt', 1, 'fx', 1)$q$); end $d$;
