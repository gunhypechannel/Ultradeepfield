-- v1303 THEME LINES (client: tools/patches/th1_lines.js). Safe to run again.
-- Seven theme lines, each a full look: thruster, weapon colour, firing effect, arrival (Armory pieces, slots thruster / wcol / wpn / warp) and
-- warp trail, banner, frame (Locker pieces "lk:<kind>T<n>", slots tl_<kind>: never claimable through cos_lk_claim, which takes only lk_ slots).
-- Omen Sigils: twelve sigil thrusters (one per omen) and six shared pieces, from fights in the week of an omen. Sealbreaker: seal chapter
-- finales. Eclipse: the Eclipse. Lattice: the Cube Queen and her Lattice Anchors. Great Star Crowns: one crown aura per Great Star (slot tl_aura)
-- and seven shared pieces, from that star's guardians. Holiday lines (Lunar Lanterns, Spring Bloom, Hollow Night, Launch Anniversary): only in
-- that holiday's window, checked here, and each find is stamped with its year. Bestiary echoes (slot escort): 1 in 500 kills of that monster.
-- None of them can be crafted (cos_craft refuses ts_ and tl_), all of them can be traded.
insert into public.cos_def (def, slot, rar, name) values
('ts_om_wc', 'wcol', 5, 'Omen Sigil Weapon Colour'),
('ts_om_wf', 'wpn', 5, 'Omen Sigil Firing Effect'),
('ts_om_wa', 'warp', 5, 'Omen Sigil Arrival'),
('lk:trailT0', 'tl_trail', 5, 'Omen Sigil Warp Trail'),
('lk:bannerT0', 'tl_banner', 5, 'Omen Sigil Banner'),
('lk:frameT0', 'tl_frame', 5, 'Omen Sigil Frame'),
('ts_sb_th', 'thruster', 6, 'Sealbreaker Thruster'),
('ts_sb_wc', 'wcol', 6, 'Sealbreaker Weapon Colour'),
('ts_sb_wf', 'wpn', 6, 'Sealbreaker Firing Effect'),
('ts_sb_wa', 'warp', 6, 'Sealbreaker Arrival'),
('lk:trailT1', 'tl_trail', 6, 'Sealbreaker Warp Trail'),
('lk:bannerT1', 'tl_banner', 6, 'Sealbreaker Banner'),
('lk:frameT1', 'tl_frame', 6, 'Sealbreaker Frame'),
('ts_ecl_th', 'thruster', 7, 'Eclipse Thruster'),
('ts_ecl_wc', 'wcol', 7, 'Eclipse Weapon Colour'),
('ts_ecl_wf', 'wpn', 7, 'Eclipse Firing Effect'),
('ts_ecl_wa', 'warp', 7, 'Eclipse Arrival'),
('lk:trailT2', 'tl_trail', 6, 'Eclipse Warp Trail'),
('lk:bannerT2', 'tl_banner', 6, 'Eclipse Banner'),
('lk:frameT2', 'tl_frame', 6, 'Eclipse Frame'),
('ts_lat_th', 'thruster', 6, 'Lattice Thruster'),
('ts_lat_wc', 'wcol', 6, 'Lattice Weapon Colour'),
('ts_lat_wf', 'wpn', 6, 'Lattice Firing Effect'),
('ts_lat_wa', 'warp', 6, 'Lattice Arrival'),
('lk:trailT3', 'tl_trail', 6, 'Lattice Warp Trail'),
('lk:bannerT3', 'tl_banner', 6, 'Lattice Banner'),
('lk:frameT3', 'tl_frame', 6, 'Lattice Frame'),
('ts_gsc_th', 'thruster', 5, 'Great Star Crown Thruster'),
('ts_gsc_wc', 'wcol', 5, 'Great Star Crown Weapon Colour'),
('ts_gsc_wf', 'wpn', 5, 'Great Star Crown Firing Effect'),
('ts_gsc_wa', 'warp', 5, 'Great Star Crown Arrival'),
('lk:trailT4', 'tl_trail', 5, 'Great Star Crown Warp Trail'),
('lk:bannerT4', 'tl_banner', 5, 'Great Star Crown Banner'),
('lk:frameT4', 'tl_frame', 5, 'Great Star Crown Frame'),
('ts_lun_th', 'thruster', 5, 'Lunar Lanterns Thruster'),
('ts_lun_wc', 'wcol', 5, 'Lunar Lanterns Weapon Colour'),
('ts_lun_wf', 'wpn', 5, 'Lunar Lanterns Firing Effect'),
('ts_lun_wa', 'warp', 5, 'Lunar Lanterns Arrival'),
('lk:trailT5', 'tl_trail', 5, 'Lunar Lanterns Warp Trail'),
('lk:bannerT5', 'tl_banner', 5, 'Lunar Lanterns Banner'),
('lk:frameT5', 'tl_frame', 5, 'Lunar Lanterns Frame'),
('ts_spr_th', 'thruster', 5, 'Spring Bloom Thruster'),
('ts_spr_wc', 'wcol', 5, 'Spring Bloom Weapon Colour'),
('ts_spr_wf', 'wpn', 5, 'Spring Bloom Firing Effect'),
('ts_spr_wa', 'warp', 5, 'Spring Bloom Arrival'),
('lk:trailT6', 'tl_trail', 5, 'Spring Bloom Warp Trail'),
('lk:bannerT6', 'tl_banner', 5, 'Spring Bloom Banner'),
('lk:frameT6', 'tl_frame', 5, 'Spring Bloom Frame'),
('ts_hol_th', 'thruster', 5, 'Hollow Night Thruster'),
('ts_hol_wc', 'wcol', 5, 'Hollow Night Weapon Colour'),
('ts_hol_wf', 'wpn', 5, 'Hollow Night Firing Effect'),
('ts_hol_wa', 'warp', 5, 'Hollow Night Arrival'),
('lk:trailT7', 'tl_trail', 5, 'Hollow Night Warp Trail'),
('lk:bannerT7', 'tl_banner', 5, 'Hollow Night Banner'),
('lk:frameT7', 'tl_frame', 5, 'Hollow Night Frame'),
('ts_ann_th', 'thruster', 5, 'Launch Anniversary Thruster'),
('ts_ann_wc', 'wcol', 5, 'Launch Anniversary Weapon Colour'),
('ts_ann_wf', 'wpn', 5, 'Launch Anniversary Firing Effect'),
('ts_ann_wa', 'warp', 5, 'Launch Anniversary Arrival'),
('lk:trailT8', 'tl_trail', 5, 'Launch Anniversary Warp Trail'),
('lk:bannerT8', 'tl_banner', 5, 'Launch Anniversary Banner'),
('lk:frameT8', 'tl_frame', 5, 'Launch Anniversary Frame'),
('ts_om0_th', 'thruster', 6, 'Omen Sigil · Embers at the Rim'),
('ts_om1_th', 'thruster', 6, 'Omen Sigil · Nests in the Dark'),
('ts_om2_th', 'thruster', 6, 'Omen Sigil · The Deep Stirs'),
('ts_om3_th', 'thruster', 6, 'Omen Sigil · The Count Begins'),
('ts_om4_th', 'thruster', 6, 'Omen Sigil · Voices From the Abyss'),
('ts_om5_th', 'thruster', 6, 'Omen Sigil · Five Lights'),
('ts_om6_th', 'thruster', 6, 'Omen Sigil · A Signal Nobody Sent'),
('ts_om7_th', 'thruster', 6, 'Omen Sigil · A Light Gutters'),
('ts_om8_th', 'thruster', 6, 'Omen Sigil · Frozen Shards'),
('ts_om9_th', 'thruster', 6, 'Omen Sigil · The Drifting Ruins'),
('ts_om10_th', 'thruster', 6, 'Omen Sigil · The Broken Glyphs'),
('ts_om11_th', 'thruster', 6, 'Omen Sigil · The Stone Worlds'),
('lk:auraT10', 'tl_aura', 6, 'Great Star Crown · Aurelis'),
('lk:auraT11', 'tl_aura', 6, 'Great Star Crown · Ember of Kesh'),
('lk:auraT12', 'tl_aura', 6, 'Great Star Crown · Twins of Oru'),
('lk:auraT13', 'tl_aura', 6, 'Great Star Crown · Caldera'),
('lk:auraT14', 'tl_aura', 6, 'Great Star Crown · Thessaly''s Veil'),
('lk:auraT15', 'tl_aura', 6, 'Great Star Crown · Halcyon'),
('lk:auraT16', 'tl_aura', 6, 'Great Star Crown · Pale Warden'),
('lk:auraT17', 'tl_aura', 6, 'Great Star Crown · Nadir''s Eye'),
('lk:auraT18', 'tl_aura', 6, 'Great Star Crown · Shroud'),
('lk:auraT19', 'tl_aura', 6, 'Great Star Crown · Loom'),
('lk:auraT20', 'tl_aura', 6, 'Great Star Crown · Ouroboros'),
('lk:auraT21', 'tl_aura', 6, 'Great Star Crown · Crown of Ash'),
('ts_ech_swhale', 'escort', 7, 'Bestiary Echo · Space Shark'),
('ts_ech_slevi', 'escort', 7, 'Bestiary Echo · Space Leviathan'),
('ts_ech_ssquid', 'escort', 7, 'Bestiary Echo · Space Squid'),
('ts_ech_vmanta', 'escort', 7, 'Bestiary Echo · Void Manta'),
('ts_ech_swasp', 'escort', 7, 'Bestiary Echo · Starhive Wasp'),
('ts_ech_ctort', 'escort', 7, 'Bestiary Echo · Crystal Tortoise'),
('ts_ech_gspider', 'escort', 7, 'Bestiary Echo · Gravity Spider'),
('ts_ech_smoth', 'escort', 7, 'Bestiary Echo · Solar Moth'),
('ts_ech_cram', 'escort', 7, 'Bestiary Echo · Comet Ram'),
('ts_ech_kegg', 'escort', 7, 'Bestiary Echo · Kraken Egg Clutch'),
('ts_ech_gwhale', 'escort', 7, 'Bestiary Echo · Ghost Whale'),
('ts_ech_reat', 'escort', 7, 'Bestiary Echo · Rock Eater'),
('ts_ech_cserp', 'escort', 7, 'Bestiary Echo · Celestial Serpent'),
('ts_ech_sent', 'escort', 7, 'Bestiary Echo · Petrified Sentinel')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;

create table if not exists public.th_state (uid uuid primary key, day date, rolls int not null default 0, finds int not null default 0, echoes int not null default 0);
alter table public.th_state enable row level security;

-- the holiday running now (the same calendar the game dresses the homeworld by), or null
create or replace function public.th_hol() returns text language sql stable set search_path to 'public' as $f$
  select case
    when exists (select 1 from unnest(array['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23']::date[]) l where (now() at time zone 'utc')::date >= l - 7 and (now() at time zone 'utc')::date < l + 15) then 'lun'
    when to_char(now() at time zone 'utc', 'MMDD') between '0320' and '0410' then 'spr'
    when to_char(now() at time zone 'utc', 'MMDD') between '1024' and '1101' then 'hol'
    when extract(year from now() at time zone 'utc') > 2026 and (now() at time zone 'utc')::date between make_date(extract(year from now() at time zone 'utc')::int, 11, 6) and make_date(extract(year from now() at time zone 'utc')::int, 11, 12) then 'ann'
    else null end $f$;

-- which piece a find gives: the line's own piece for that omen or star half the time, otherwise any piece of the line
create or replace function public.th_pick(p_line text, p_arg text) returns text language plpgsql volatile set search_path to 'public' as $f$
declare k text; ti int; pick text; begin
  if p_line = 'ech' then return (select def from public.cos_def where def = 'ts_ech_' || coalesce(p_arg, '')); end if;
  if p_line = 'om' then if coalesce(p_arg, '') !~ '^([0-9]|1[01])$' then return null; end if; if random() < .55 then return 'ts_om' || p_arg || '_th'; end if; k := 'om'; ti := 0;
  elsif p_line = 'gsc' then if coalesce(p_arg, '') !~ '^([0-9]|1[01])$' then return null; end if; if random() < .5 then return 'lk:auraT' || (10 + p_arg::int); end if; k := 'gsc'; ti := 4;
  elsif p_line = 'hday' then k := p_arg; ti := case p_arg when 'lun' then 5 when 'spr' then 6 when 'hol' then 7 when 'ann' then 8 end;
  else k := p_line; ti := case p_line when 'sb' then 1 when 'ecl' then 2 when 'lat' then 3 end; end if;
  if ti is null then return null; end if;
  select def into pick from public.cos_def where def like 'ts\_' || k || '\_%' or def in ('lk:trailT' || ti, 'lk:bannerT' || ti, 'lk:frameT' || ti) order by random() limit 1;
  return pick; end $f$;

-- a find after a fight: the game says which line's fight it was, the server decides (chance, 30 rolls and 2 finds a UTC day, 1 echo a day)
create or replace function public.th_roll(p_line text, p_arg text, p_kill boolean, p_key text) returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare u uuid := auth.uid(); st public.th_state; d date := (now() at time zone 'utc')::date; ch numeric; pick text; sn int; c public.cos_item; prev jsonb; rr int; nm text; pv jsonb; begin
  if u is null then return jsonb_build_object('err', 'auth'); end if;
  if p_key is null or length(p_key) > 80 then return jsonb_build_object('err', 'key'); end if;
  if coalesce(p_line, '') not in ('om', 'sb', 'ecl', 'lat', 'gsc', 'hday', 'ech') then return jsonb_build_object('err', 'line'); end if;
  select result into prev from public.xc_idem where uid = u and k = 'th:' || p_key; if prev is not null then return prev; end if;
  if p_line = 'hday' and (p_arg is null or public.th_hol() is distinct from p_arg) then return jsonb_build_object('none', true, 'why', 'season'); end if;
  insert into public.th_state (uid, day) values (u, d) on conflict (uid) do nothing;
  select * into st from public.th_state where uid = u for update;
  if st.day is distinct from d then update public.th_state set day = d, rolls = 0, finds = 0, echoes = 0 where uid = u; st.rolls := 0; st.finds := 0; st.echoes := 0; end if;
  if st.rolls >= 30 then return jsonb_build_object('none', true, 'why', 'rolls'); end if;
  update public.th_state set rolls = rolls + 1 where uid = u;
  ch := case p_line when 'om' then case when p_kill then .06 else .02 end when 'sb' then case when p_kill then .10 else .03 end
    when 'ecl' then case when p_kill then .12 else .04 end when 'lat' then case when p_kill then .05 else .02 end when 'gsc' then case when p_kill then .03 else .01 end
    when 'hday' then case when p_kill then .05 else .02 end when 'ech' then case when p_kill then .002 else 0 end end;
  if p_line = 'ech' and st.echoes >= 1 then prev := jsonb_build_object('none', true, 'why', 'cap');
  elsif p_line <> 'ech' and st.finds >= 2 then prev := jsonb_build_object('none', true, 'why', 'cap');
  elsif random() >= ch then prev := jsonb_build_object('none', true, 'why', 'luck');
  else pick := public.th_pick(p_line, p_arg);
    if pick is null then return jsonb_build_object('err', 'arg'); end if;
    update public.cos_def set minted = minted + 1 where def = pick returning minted, rar into sn, rr;
    if sn is null then return jsonb_build_object('err', 'def'); end if;
    pv := jsonb_build_object('k', 'found', 'src', 'th:' || p_line, 'at', (extract(epoch from now()) * 1000)::bigint, 'to', public.xc_name(u));
    if p_line = 'hday' then pv := pv || jsonb_build_object('yr', extract(year from now() at time zone 'utc')::int); end if;
    insert into public.cos_item (uid, def, serial, pv, src) values (u, pick, sn, jsonb_build_array(pv), 'theme') returning * into c;
    if p_line = 'ech' then update public.th_state set echoes = echoes + 1 where uid = u; else update public.th_state set finds = finds + 1 where uid = u; end if;
    select name into nm from public.cos_def where def = pick;
    if rr >= 7 then perform public.xc_announce(left(nm, 40) || ' #' || sn, 'a theme line', rr); end if;
    prev := jsonb_build_object('ok', true, 'got', public.cos_json(c)); end if;
  insert into public.xc_idem (uid, k, result) values (u, 'th:' || p_key, prev);
  return prev || jsonb_build_object('v', public.cos_view(u)); end $f$;
revoke all on function public.th_hol(), public.th_pick(text, text) from public, anon, authenticated;
revoke all on function public.th_roll(text, text, boolean, text) from public, anon;
grant execute on function public.th_roll(text, text, boolean, text) to authenticated;

-- theme pieces are found, never crafted
do $d$ declare d text; a1 text := 'or d.slot like ''lk\_%'' then'; n int; begin
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = 'cos_craft';
  if position('tl\_' in d) > 0 then raise notice 'cos_craft already refuses theme pieces'; return; end if;
  n := (length(d) - length(replace(d, a1, ''))) / length(a1); if n <> 1 then raise exception 'a1 found % times', n; end if;
  d := replace(d, a1, 'or d.slot like ''lk\_%'' or d.slot like ''tl\_%'' or d.def like ''ts\_%'' then');
  execute d; end $d$;
