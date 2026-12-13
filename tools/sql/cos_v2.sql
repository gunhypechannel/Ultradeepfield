-- cos_v2 (v1151, applied as cos_v2_weapon_effects): the second Armory family, weapon effects for your flagship's guns (slot 'wpn'),
-- and the loot pools with them added.
insert into public.cos_def (def, slot, rar, name) values
  ('wp_solar', 'wpn', 5, 'Solar Lance'), ('wp_void', 'wpn', 5, 'Void Needle'), ('wp_cryo', 'wpn', 4, 'Cryo Spear'), ('wp_venom', 'wpn', 4, 'Viridian Bolt'),
  ('wp_prism', 'wpn', 6, 'Prism Array'), ('wp_crimson', 'wpn', 6, 'Bloodstar Beam'), ('wp_omega', 'wpn', 7, 'Omega Ray'), ('wp_aurora', 'wpn', 7, 'Aurora Lash')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;
create or replace function public.cos_pool(p_src text) returns jsonb language sql immutable as $$
  select case p_src
    when 'omega' then '{"p":1.0,"cd":20,"pool":[["th_omega",55],["th_firstborn",15],["wp_omega",22],["wp_aurora",8]]}'
    when 'titan' then '{"p":0.35,"cd":6,"pool":[["th_celestial",30],["th_phoenix",25],["th_firstborn",4],["th_voidfire",11],["wp_solar",14],["wp_prism",10],["wp_aurora",6]]}'
    when 'sb' then '{"p":0.3,"cd":4,"pool":[["th_crimson",32],["th_phoenix",18],["th_voidfire",20],["wp_crimson",16],["wp_void",14]]}'
    when 'wb' then '{"p":0.2,"cd":3,"pool":[["th_voidfire",28],["th_crimson",20],["th_abyssal",20],["wp_void",16],["wp_solar",16]]}'
    when 'cube' then '{"p":0.15,"cd":2,"pool":[["th_quantum",40],["th_mimic",18],["th_omega",2],["th_ghost",12],["wp_venom",16],["wp_cryo",12]]}'
    when 'monster' then '{"p":0.1,"cd":2,"pool":[["th_abyssal",40],["th_ghost",30],["wp_cryo",15],["wp_venom",15]]}'
    else null end::jsonb $$;
revoke all on function public.cos_pool(text) from public, anon, authenticated;
-- cos_v2b (applied as cos_v2b_directive_weapons): the owner's directive names. The first weapon set above (wp_*) is retired before release
-- (pv_ok false, not tradable, out of the pools; none were ever minted). Firing effects wf_* (3.2), weapon colours wc_* (3.1, slot 'wcol'),
-- the ten thrusters renamed to the directive's names, and the pools rebuilt with them. Full text: supabase_migrations (cos_v2b_directive_weapons).
