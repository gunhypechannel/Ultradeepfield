-- v1315 every invasion boss has its own set (client: tools/patches/ib1_sets.js, ib2_look.js). Safe to run again.
-- Sources "m:*<boss>": the boss's own set, found on top of the set it shares (that one keeps its sources). Kind 's' (a boss of an
-- invasion or event): a kill 25%, damage only 5% (inv_mch); the v1305 rarity of a monster boss (inv_tier: Rare and Epic, Legendary
-- and Mythic only Depth-forged); signature colour 4% a kill, 1% damage (cos_sig); daily caps unchanged. inv_bset, inv_boss, inv_mch,
-- inv_tier, cos_sig and ec_deep_set all read inv_mset, so no function changes.
insert into public.inv_mset (src, iset, kind) values
('m:*alpha1', 'mal1', 's'),('m:*alpha2', 'mal2', 's'),('m:*alpha3', 'mal3', 's'),('m:*alpha4', 'mal4', 's'),('m:*mxo', 'mcnx', 's'),
('m:*ka0', 'nkmer', 's'),('m:*ka1', 'nksol', 's'),('m:*ka2', 'nkreq', 's'),('m:*ka3', 'nkthr', 's'),
('m:*kc0', 'nsarn', 's'),('m:*kc1', 'nkade', 's'),('m:*kc2', 'nmirex', 's'),('m:*kc3', 'ncalyx', 's'),('m:*kc4', 'nhollow', 's'),('m:*kc5', 'nnull', 's'),('m:*kc6', 'nvire', 's'),('m:*kc7', 'nixion', 's'),
('m:*anupx', 'aupx', 's'),('m:*aninfx', 'ainfx', 's'),('m:*anultc', 'aultc', 's'),('m:*anfrac', 'afrac', 's'),('m:*ansent', 'asent', 's'),('m:*ancdrea', 'andrea', 's'),
('m:*aetNex', 'ecnex', 's'),
('m:*vae', 'uvae', 's'),('m:*aex', 'uaex', 's'),('m:*khz', 'ukhz', 's'),('m:*med', 'umed', 's'),
('m:*eic', 'wgrav', 's'),('m:*efi', 'wign', 's'),('m:*eli', 'wauri', 's'),('m:*est', 'wvolt', 's'),('m:*ena', 'wvir', 's')
on conflict (src) do update set iset = excluded.iset, kind = excluded.kind;

-- each set's signature weapon colour (rank 5, as the other season-boss sets)
insert into public.cos_def (def, slot, rar, name) values
('wc_mal1', 'wcol', 5, 'Alpha Sovereign I Weapon Colour'),('wc_mal2', 'wcol', 5, 'Alpha Sovereign II Weapon Colour'),('wc_mal3', 'wcol', 5, 'Alpha Sovereign III Weapon Colour'),
('wc_mal4', 'wcol', 5, 'Alpha Sovereign IV Weapon Colour'),('wc_mcnx', 'wcol', 5, 'Central Neural Nexus Weapon Colour'),
('wc_nkmer', 'wcol', 5, 'Ark Meridian Weapon Colour'),('wc_nksol', 'wcol', 5, 'Ark Solace Weapon Colour'),('wc_nkreq', 'wcol', 5, 'Ark Requiem Weapon Colour'),('wc_nkthr', 'wcol', 5, 'Ark Threnody Weapon Colour'),
('wc_nsarn', 'wcol', 5, 'Executor Sarn Weapon Colour'),('wc_nkade', 'wcol', 5, 'Sentinel Kade-7 Weapon Colour'),('wc_nmirex', 'wcol', 5, 'Overseer Mirex Weapon Colour'),('wc_ncalyx', 'wcol', 5, 'Arbiter Calyx Weapon Colour'),
('wc_nhollow', 'wcol', 5, 'Archivist Hollow Weapon Colour'),('wc_nnull', 'wcol', 5, 'Herald Null Weapon Colour'),('wc_nvire', 'wcol', 5, 'Custodian Vire Weapon Colour'),('wc_nixion', 'wcol', 5, 'Marshal Ixion Weapon Colour'),
('wc_aupx', 'wcol', 5, 'Anima, the Upper Manifestation Weapon Colour'),('wc_ainfx', 'wcol', 5, 'Anima, the Infernal Manifestation Weapon Colour'),('wc_aultc', 'wcol', 5, 'Conduit of Punishment Weapon Colour'),
('wc_afrac', 'wcol', 5, 'Fractured Beast Weapon Colour'),('wc_asent', 'wcol', 5, 'Celestial Sentinel Weapon Colour'),('wc_andrea', 'wcol', 5, 'Condemned Dreadnought Weapon Colour'),
('wc_ecnex', 'wcol', 5, 'Central Nexus Weapon Colour'),
('wc_uvae', 'wcol', 5, 'Vaelthar Weapon Colour'),('wc_uaex', 'wcol', 5, 'Aexion Weapon Colour'),('wc_ukhz', 'wcol', 5, 'Khezaroth Weapon Colour'),('wc_umed', 'wcol', 5, 'Medusara Weapon Colour'),
('wc_wgrav', 'wcol', 5, 'Gravemorn Weapon Colour'),('wc_wign', 'wcol', 5, 'Ignaroth Weapon Colour'),('wc_wauri', 'wcol', 5, 'Auricor Weapon Colour'),('wc_wvolt', 'wcol', 5, 'Voltaris Weapon Colour'),
('wc_wvir', 'wcol', 5, 'Viridrax Weapon Colour')
on conflict (def) do update set slot = excluded.slot, rar = excluded.rar, name = excluded.name;
