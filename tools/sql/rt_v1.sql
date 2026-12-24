-- rt_v1 (v1318) EVERY BOSS SET HAS ITS LEGENDARY AND CELESTIAL PIECES, AND LATER SETS ARE BETTER (owner: "every boss set should have
-- a legendary and celestial version, some sets should be progressively better for later game sets"). Run after ib_v1.sql. Safe to run again.
--  1. inv_stage: every boss, Great Star and invasion set (inv_mset kinds s, i, g; world-boss b* sets excluded) has a stage, 1 (early game)
--     to 8 (endgame), from the game's own strength data (boss level, hull, sections, the week it comes, a realm's recommended power).
--     The client carries the same table (RT_STAGE in tools/patches/rt1_tier.js).
--  2. inv_tier: those sets roll every tier from Rare to Celestial. On a kill, stage 1: Legendary 10%, Mythic 2.5%, Exotic 0.6%,
--     Celestial 0.15%; stage 8: Legendary 28%, Mythic 9%, Exotic 3%, Celestial 1%; straight steps between. Damage only: a quarter of
--     each of those. The rest is Epic or Rare; the Epic share of the rest rises with the stage (kill 50% to 60%, damage 40% to 50%).
--     World bosses (b*), Titans (t) and Cubes (xcube) stay Legendary or better and are raised so a piece from them is still at least as
--     likely to be Mythic, Exotic or Celestial as a stage-8 boss piece (kill: Celestial 0.4% -> 1.2%, Exotic 2% -> 3.6%, Mythic 7.6% ->
--     10.8%; damage only: Celestial 0.1% -> 0.3%, Exotic 0.7% -> 0.9%, Mythic 3.2% kept). Patrols and pirates (f) and hunt creatures (h)
--     are unchanged.
--     Every economy rule already covers the new pieces: ec_inbox_bind binds Mythic and above after one sale (it reads the tier), ec_band
--     floors set pieces by tier, Workshop ascension stops at Exotic (it.t > 6 is refused), the daily cap of 10 finds and the find chances
--     (inv_mch) are unchanged, and the Depth-forged mark stays the Depths' own (only dep_clear2 sets inv_item.df).
--  3. ec_rules() also returns 'rt': 1 so the client knows the server rolls these odds (until then it shows the old ones).
--  4. (owner: "Fully assembled sets should be the goal and some sets should only work for commander levels, 5,10,15, 20, etc")
--     inv_stage.lv: the commander level a set's bonuses need. Tiers I-VIII: Lv 5, 10, 15, 20, 30, 40, 50, 60; world-boss sets 35-55,
--     Titans 45-60, the Collective's Cubes 15 (rows with no stage). The bonuses are worked out only in the client; no server function
--     counts worn sets (the Hall of completed sets, xc_hall_claim, records collecting a full set, which stays open below the level), so
--     nothing else changes here. inv_set_lv(set) reads it.

create table if not exists public.inv_stage (iset text primary key, stage int check (stage between 1 and 8));
alter table public.inv_stage add column if not exists lv int check (lv between 0 and 100);
alter table public.inv_stage enable row level security;
insert into public.inv_stage (iset, stage) values
-- stage 1: the first Mimic Alphas (level 10, hull 28-30k), the regional Neural Nexus, the Red Claw Marshal, the level 8 Great Stars
('mhive', 1), ('mnexus', 1), ('mal1', 1), ('mal2', 1), ('malpha', 1), ('cmarsh', 1), ('gsaur', 1), ('gskesh', 1),
-- stage 2: Alpha Sovereign III and IV, the Central Neural Nexus, the week-2/3 Claw Admirals, the eight Continuum commanders (level 12),
-- the Mimic Protocol and Carcinid invasion sets, the level 14 Great Stars
('mal3', 2), ('mal4', 2), ('mcnx', 2), ('mproto', 2), ('cmatron', 2), ('coracle', 2), ('ctyrant', 2), ('ctide', 2),
('ncmd', 2), ('nsarn', 2), ('nkade', 2), ('nmirex', 2), ('ncalyx', 2), ('nhollow', 2), ('nnull', 2), ('nvire', 2), ('nixion', 2), ('gsoru', 2), ('gscald', 2),
-- stage 3: Omega, the Deep Guardians (150 sections), Dread Admiral Korvax, the four Arks (level 14, 160 sections), the Continuum set, level 20 stars
('momega', 3), ('cpale', 3), ('ckbreak', 3), ('cbehem', 3), ('ckorvax', 3), ('nark', 3), ('nkmer', 3), ('nksol', 3), ('nkreq', 3), ('nkthr', 3), ('ncont', 3),
('gsveil', 3), ('gshalc', 3),
-- stage 4: the Abyssal Crown (400 sections), the Eternal Commander (200 sections), the level 26 stars
('ccrown', 4), ('neterm', 4), ('gswarden', 4), ('gsnadir', 4),
-- stage 5: the Prime Ark, the Hollow Choir's Oblivion Ark and Pale Cantor (level 32-38), the Fractured Beasts and the Condemned (level 26-40),
-- the five Elementals (170-185k HP), the Hollow Choir set, the level 32 stars
('nprime', 5), ('qark', 5), ('qcantor', 5), ('qchoir', 5), ('afrac', 5), ('acond', 5), ('wgrav', 5), ('wign', 5), ('wauri', 5), ('wvolt', 5), ('wvir', 5),
('gsshroud', 5), ('gsloom', 5),
-- stage 6: the Star Eater, the Eclipse Gate, the First Silence (level 40), the Interstice (recommended power 2.5M), the Condemned Dreadnought,
-- the Celestial Sentinel, the Aetherion set, the level 38 stars
('qeater', 6), ('qgate', 6), ('qfirst', 6), ('ecnex', 6), ('eintel', 6), ('eaeth', 6), ('andrea', 6), ('asent', 6), ('gsouro', 6), ('gscrown', 6),
-- stage 7: the Choir Sovereign (620k hull), the Dominion Colossus and the Primordial Tyrant (5-6M), the Executioners (level 44), the Conduits
-- of Punishment (level 50), the Anima and Neverending Punishment sets
('qsov', 7), ('ecolos', 7), ('etyrant', 7), ('aexec', 7), ('aanima', 7), ('aultc', 7), ('apunish', 7),
-- stage 8: the Eternity Wyrm (level 48, 420k hull), Anima's two Manifestations (level 50), the super bosses (1.4-1.7M HP)
('awyrm', 8), ('aupx', 8), ('ainfx', 8), ('uvae', 8), ('uaex', 8), ('ukhz', 8), ('umed', 8)
on conflict (iset) do update set stage = excluded.stage;

-- the commander level of every tier, and the world-boss, Titan and Cube sets (no tier)
update public.inv_stage set lv = (array[5, 10, 15, 20, 30, 40, 50, 60])[stage] where stage is not null and lv is distinct from (array[5, 10, 15, 20, 30, 40, 50, 60])[stage];
insert into public.inv_stage (iset, stage, lv) values
('bwar', null, 35), ('bcol', null, 35), ('bbrd', null, 35), ('bovl', null, 35), ('btyr', null, 40), ('bdev', null, 40), ('bomg', null, 40), ('bwym', null, 45),
('bkrk', null, 45), ('blev', null, 45), ('bpen', null, 55), ('tsol', null, 45), ('tves', null, 45), ('tnex', null, 45), ('txer', null, 45), ('taur', null, 50),
('tshv', null, 50), ('tqtz', null, 50), ('ttha', null, 50), ('tifx', null, 55), ('tniv', null, 55), ('tvor', null, 55), ('tcq', null, 60), ('xcube', null, 15)
on conflict (iset) do update set stage = excluded.stage, lv = excluded.lv;
create or replace function public.inv_set_lv(p_set text) returns int language sql stable set search_path to 'public' as $f$
  select coalesce((select s.lv from public.inv_stage s where s.iset = p_set), 0) $f$;
revoke all on function public.inv_set_lv(text) from public, anon, authenticated;

create or replace function public.inv_stage_of(p_set text) returns int language sql stable set search_path to 'public' as $f$
  select least(greatest(coalesce((select s.stage from public.inv_stage s where s.iset = p_set), 1), 1), 8) $f$;
revoke all on function public.inv_stage_of(text) from public, anon, authenticated;

create or replace function public.inv_tier(p_kill boolean, p_set text) returns int language plpgsql volatile set search_path to 'public' as $f$
declare r numeric := random(); t int; k text; f numeric; m numeric; pc numeric; pe numeric; pm numeric; pl numeric; ep numeric; begin
  select m0.kind into k from public.inv_mset m0 where m0.iset = p_set and m0.iset not like 'b%' limit 1;
  if coalesce(p_set, '') like 'b%' or k = 't' or p_set = 'xcube' then
    t := case when r < case when p_kill then .012 else .003 end then 8 when r < case when p_kill then .048 else .012 end then 7
      when r < case when p_kill then .156 else .044 end then 6 else 5 end;
  elsif k = 'f' then t := case when r < .3 then 3 when r < .7 then 2 else 1 end;
  elsif k in ('s', 'i', 'g') then
    f := (public.inv_stage_of(p_set) - 1) / 7.0; m := case when p_kill then 1 else .25 end;
    pc := (.0015 + f * .0085) * m; pe := (.006 + f * .024) * m; pm := (.025 + f * .065) * m; pl := (.10 + f * .18) * m;
    ep := case when p_kill then .5 else .4 end + f * .1;
    t := case when r < pc then 8 when r < pc + pe then 7 when r < pc + pe + pm then 6 when r < pc + pe + pm + pl then 5
      when r < pc + pe + pm + pl + (1 - pc - pe - pm - pl) * ep then 4 else 3 end;
  else t := case when r < case when p_kill then .5 else .4 end then 4 else 3 end; end if;
  return t; end $f$;
revoke all on function public.inv_tier(boolean, text) from public, anon, authenticated;

-- the client's switch: ec_rules() says the server rolls these odds
do $d$ declare d text; a text := $q$'boost', 1.5)$q$; n int; begin
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = 'ec_rules';
  if position($q$'rt', 1$q$ in d) > 0 then raise notice 'ec_rules already says rt'; return; end if;
  n := (length(d) - length(replace(d, a, ''))) / length(a); if n <> 1 then raise exception 'ec_rules: text found % times', n; end if;
  execute replace(d, a, $q$'boost', 1.5, 'rt', 1)$q$); end $d$;
