  else if (k === "hcweave") { /* the Gravity Weaver: three black-glass rings turning on three axes round a gold core, bone crescents hung outside */
    add(new TH.Mesh(new TH.SphereGeometry(.26, 16, 12), C.gold), 0, 0, 0); add(new TH.Mesh(new TH.SphereGeometry(.55, 12, 8), C.goldS), 0, 0, 0); add(new TH.Mesh(new TH.SphereGeometry(1.2, 12, 8), C.uv), 0, 0, 0);
    [[.75, 0, 0], [.95, Math.PI / 2, .4], [1.15, .5, Math.PI / 2]].forEach(([R, rx, ry], i) => { const m = add(new TH.Mesh(new TH.TorusGeometry(R, .06, 8, 56), i === 1 ? C.silver : C.glass)); m.rotation.set(rx, ry, 0); const e = add(new TH.Mesh(new TH.TorusGeometry(R, .012, 6, 56), C.gold)); e.rotation.copy(m.rotation); });
    for (const s of [1, -1]) crescent(1.45, .14, Math.PI * .55, C.glass, 0, 0, 0, Math.PI / 2, 0, s > 0 ? Math.PI * .22 : Math.PI * 1.22, 1);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4, p = add(new TH.Mesh(new TH.ConeGeometry(.07, .7, 4), C.bone), Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0); p.rotation.z = a - Math.PI / 2; }
    eng(-.7, 0, 0, .08); }
  else if (k === "hcharv") { /* the Star Harvester: an open gold-rimmed maw at the front, a tank of stolen light glowing between black-glass
       ribs behind it, two great crescent claws reaching forward round the maw, a crescent frame over the spine, canisters dripping beneath */
    const sp = add(new TH.Mesh(new TH.CylinderGeometry(.16, .34, 2.2, 10), C.glass), -1.7, 0, 0); sp.rotation.z = -Math.PI / 2;
    const maw = add(new TH.Mesh(new TH.CylinderGeometry(1.05, .42, 1.1, 20, 1, true), C.glass), 2.0, 0, 0); maw.rotation.z = -Math.PI / 2; maw.material = C.glass.clone(); maw.material.side = TH.DoubleSide;
    add(new TH.Mesh(new TH.TorusGeometry(1.05, .07, 8, 40), C.gold), 2.55, 0, 0).rotation.y = Math.PI / 2; add(new TH.Mesh(new TH.CircleGeometry(.95, 28), C.goldS), 2.3, 0, 0).rotation.y = Math.PI / 2;
    const tank = add(new TH.Mesh(new TH.CylinderGeometry(.34, .34, 2.0, 16), C.gold), .3, 0, 0); tank.rotation.z = -Math.PI / 2; const tg = add(new TH.Mesh(new TH.CylinderGeometry(.62, .62, 2.3, 14), C.goldS), .3, 0, 0); tg.rotation.z = -Math.PI / 2;
    for (let i = 0; i < 5; i++) add(new TH.Mesh(new TH.TorusGeometry(.48, .07, 8, 28), i % 2 ? C.silver : C.glass), -.7 + i * .5, 0, 0).rotation.y = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + Math.PI / 4, rib = add(new TH.Mesh(new TH.BoxGeometry(2.4, .06, .06), C.glass), .3, Math.cos(a) * .48, Math.sin(a) * .48); }
    for (const s of [1, -1]) { crescent(1.7, .24, Math.PI * .8, C.glass, 1.0, 0, s * .15, 0, 0, s > 0 ? -Math.PI * .1 : Math.PI * .1 - Math.PI * .8, 1); }
    for (const s of [1, -1]) { const c = crescent(1.6, .2, Math.PI * .75, C.glass, 1.0, 0, 0, Math.PI / 2, 0, s > 0 ? -Math.PI * .08 : Math.PI * .08 - Math.PI * .75, 1); }
    crescent(2.2, .2, Math.PI * .8, C.glass, -.4, .35, 0, 0, 0, Math.PI * .1, 1); crescent(1.8, .1, Math.PI * .7, C.bone, -.5, .45, 0, 0, 0, Math.PI * .15);
    for (let i = 0; i < 5; i++) { const x = -1.3 + i * .55, h = .5 + r() * .9; add(new TH.Mesh(new TH.CylinderGeometry(.025, .025, h, 5), C.silver), x, -.55 - h / 2, (r() - .5) * .3); add(new TH.Mesh(new TH.SphereGeometry(.1, 8, 6), C.gold), x, -.6 - h, 0).scale.set(.7, 1.6, .7); }
    eng(-2.8, 0, 0, .14); }
  else if (k === "hcconv") { /* an extraction convoy on the map: three canisters of stolen light behind a Gravity Weaver */
    const w = buildChoir("hcweave"); w.scale.setScalar(.7); w.position.set(1.4, .2, 0); g.add(w);
    for (let i = 0; i < 3; i++) { const z = (i - 1) * .9, x = -.4 - Math.abs(i - 1) * .6, gl = add(new TH.Mesh(new TH.CylinderGeometry(.2, .2, .8, 12), C.gold), x, 0, z); gl.rotation.z = Math.PI / 2;
      for (const e of [-.45, .45]) add(new TH.Mesh(new TH.TorusGeometry(.22, .06, 6, 20), C.glass), x + e, 0, z).rotation.y = Math.PI / 2; add(new TH.Mesh(new TH.SphereGeometry(.5, 10, 8), C.goldS), x, 0, z); eng(x - .55, 0, z, .05); } }
  else if (k === "hccantor") { /* the Pale Cantor: a pale crown of blades, a gold heart, long curved blade-legs sweeping down, two tilted halos */
    const body = add(new TH.Mesh(new TH.ConeGeometry(.38, 2.6, 6), C.bone), 0, .6, 0); body.rotation.y = .3; add(new TH.Mesh(new TH.ConeGeometry(.3, 1.4, 6), C.silver), 0, -1.1, 0).rotation.x = Math.PI;
    add(new TH.Mesh(new TH.SphereGeometry(.3, 16, 12), C.gold), 0, .3, 0); add(new TH.Mesh(new TH.SphereGeometry(.7, 12, 8), C.goldS), 0, .3, 0); add(new TH.Mesh(new TH.SphereGeometry(2.4, 14, 10), C.uv), 0, .3, 0);
    for (let i = 0; i < 7; i++) { const a = (i - 3) * .28, c = add(new TH.Mesh(new TH.ConeGeometry(.08, 1.1 - Math.abs(i - 3) * .18, 4), i % 2 ? C.bone : C.gold), Math.sin(a) * .5, 2.1 - Math.abs(i - 3) * .12, 0); c.rotation.z = -a; }
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; crescent(2.6, .13, Math.PI * .62, i % 2 ? C.bone : C.glass, Math.cos(a) * .3, .2, Math.sin(a) * .3, 0, -a, Math.PI * 1.02, i % 2 ? 0 : 1); }
    halo(1.6, 0, .9, 0, Math.PI / 2 - .25, .3); halo(2.2, 0, .7, 0, Math.PI / 2 + .2, -.4); }
  else if (k === "hceater") { /* the Star Eater: a long barrel of black-glass rings round a captured star, gold-edged, orbit halos and hull plates */
    add(new TH.Mesh(new TH.SphereGeometry(.95, 22, 16), C.gold), .3, 0, 0); add(new TH.Mesh(new TH.SphereGeometry(1.5, 16, 12), C.goldS), .3, 0, 0); add(new TH.Mesh(new TH.SphereGeometry(2.6, 14, 10), C.goldS), .3, 0, 0);
    for (let i = 0; i < 6; i++) { const x = -2.6 + i * 1.05, R = 1.55 + Math.sin(i / 5 * Math.PI) * .45, m = add(new TH.Mesh(new TH.TorusGeometry(R, .22 + (i % 2) * .08, 10, 48), i === 5 ? C.silver : C.glass), x, 0, 0); m.rotation.y = Math.PI / 2;
      const e = add(new TH.Mesh(new TH.TorusGeometry(R * .9, .03, 6, 48), C.gold), x, 0, 0); e.rotation.y = Math.PI / 2; }
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = add(new TH.Mesh(new TH.BoxGeometry(5.6, .12, .32), C.glass), -.2, Math.cos(a) * 1.85, Math.sin(a) * 1.85); b.rotation.x = a; }
    halo(3.1, .3, 0, 0, .5, .2); halo(3.6, .3, 0, 0, -.7, .5); for (const s of [1, -1]) crescent(3.2, .3, Math.PI * .5, C.glass, -.8, 0, 0, 0, 0, s > 0 ? Math.PI * .25 : Math.PI * 1.25, 1);
    eng(-3.4, 0, .8, .14); eng(-3.4, 0, -.8, .14); }
