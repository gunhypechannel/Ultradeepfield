-- v1288 Great Star sets and invasion sets (client: tools/patches/ss1_stars.js). Safe to run again.
-- sources: m:#gs0 .. m:#gs11 (each Great Star's guardians, kind g) and m:#i<theme> (any foe of that invasion, kind i);
-- the four faction sets ctide, ncont, qchoir, eaeth become their invasion's set (their own sources move to kind i too)
insert into public.inv_mset (src, iset, kind) values
('m:#gs0', 'gsaur', 'g'),('m:#gs1', 'gskesh', 'g'),('m:#gs2', 'gsoru', 'g'),('m:#gs3', 'gscald', 'g'),('m:#gs4', 'gsveil', 'g'),('m:#gs5', 'gshalc', 'g'),('m:#gs6', 'gswarden', 'g'),('m:#gs7', 'gsnadir', 'g'),('m:#gs8', 'gsshroud', 'g'),('m:#gs9', 'gsloom', 'g'),('m:#gs10', 'gsouro', 'g'),('m:#gs11', 'gscrown', 'g'),('m:#imim', 'mproto', 'i'),('m:#icrc', 'ctide', 'i'),('m:#icn', 'ncont', 'i'),('m:#ihc', 'qchoir', 'i'),('m:#ian', 'apunish', 'i'),('m:#iaet', 'eaeth', 'i')
on conflict (src) do update set iset = excluded.iset, kind = excluded.kind;
update public.inv_mset set kind = 'i' where iset in ('ctide', 'ncont', 'qchoir', 'eaeth') and kind <> 'i';

-- chance of a find: Great Star guardians beaten 22% (worn down 6%), any invasion foe beaten 6% (boss damage only 2%); the rest as v1284
create or replace function public.inv_mch(p_src text, p_kill boolean, p_el boolean, p_pt boolean) returns numeric language sql stable set search_path to 'public' as $f$
  select case k when 'h' then case when p_el then .12 else .05 end when 't' then case when p_pt then .06 else .22 end when 's' then case when p_kill then .25 else .05 end when 'f' then .03
    when 'g' then case when p_kill then .22 else .06 end when 'i' then case when p_kill then .06 else .02 end end
  from (select (select m.kind from public.inv_mset m where m.src = p_src) k) x $f$;
revoke all on function public.inv_mch(text, boolean, boolean, boolean) from public, anon, authenticated;
-- (inv_tier is unchanged: only kinds h and f stop at Mythic, so star and invasion sets can roll Exotic and Celestial)

insert into public.cos_def (def, slot, rar, name) values
('wc_gsaur', 'wcol', 6, 'Aurelis Weapon Colour'),
('wc_gskesh', 'wcol', 6, 'Ember of Kesh Weapon Colour'),
('wc_gsoru', 'wcol', 6, 'Twins of Oru Weapon Colour'),
('wc_gscald', 'wcol', 6, 'Caldera Weapon Colour'),
('wc_gsveil', 'wcol', 6, 'Thessaly''s Veil Weapon Colour'),
('wc_gshalc', 'wcol', 6, 'Halcyon Weapon Colour'),
('wc_gswarden', 'wcol', 6, 'Pale Warden Weapon Colour'),
('wc_gsnadir', 'wcol', 6, 'Nadir''s Eye Weapon Colour'),
('wc_gsshroud', 'wcol', 6, 'Shroud Weapon Colour'),
('wc_gsloom', 'wcol', 6, 'Loom Weapon Colour'),
('wc_gsouro', 'wcol', 6, 'Ouroboros Weapon Colour'),
('wc_gscrown', 'wcol', 6, 'Crown of Ash Weapon Colour'),
('wc_mproto', 'wcol', 5, 'Mimic Protocol Weapon Colour'),
('wc_ctide', 'wcol', 5, 'Abyssal Carcinid Weapon Colour'),
('wc_ncont', 'wcol', 5, 'Continuum Weapon Colour'),
('wc_qchoir', 'wcol', 5, 'Hollow Choir Weapon Colour'),
('wc_apunish', 'wcol', 5, 'Neverending Punishment Weapon Colour'),
('wc_eaeth', 'wcol', 5, 'Aetherion Weapon Colour')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;

-- signature colours: Great Star guardians 3% (worn down 1%), invasion foes 1.5% (boss damage 0.5%)
do $d$ declare d text; a1 text := 'when ''f'' then .005'; n int; begin
  select pg_get_functiondef(p.oid) into d from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and p.proname = 'cos_sig';
  if position('when ''g'' then' in d) > 0 then raise notice 'cos_sig already has kinds g and i'; return; end if;
  n := (length(d) - length(replace(d, a1, ''))) / length(a1); if n <> 1 then raise exception 'a1 found % times', n; end if;
  d := replace(d, a1, a1 || ' when ''g'' then case when p_kill then .03 else .01 end when ''i'' then case when p_kill then .015 else .005 end');
  execute d; end $d$;
