/* ---------- v940 Solarion's rings in gold, each set with a great gem (owner: "maybe make the rings more like the art but gold with what
   looks like infinity stones on each ring, each stone having its own brilliant glow and aura") ----------
   The bands are antique gold plate (light running through it) with polished gold rims, closer to the painting's golden megastructure;
   every ring carries one faceted gem in a gold bezel and collar, each its own colour (blue, gold, red, violet, green, orange). Each gem
   burns with its own glow: a white-hot heart, a coloured halo and a wide soft aura, breathing to its own rhythm, flaring together
   when Solarion winds up and blazing on the strike. */
const SOL_G = new WeakMap();
const solRX = (k, i) => { const x = pnPX(k, "ring" + i); return x && !Array.isArray(x) ? x : x ? { n: x } : null; };
PN_ANIM.sol = (J, s, a, k) => { const wu = a.wu || 0, st = a.st || 0, SP = [.11, -.08, .065, -.05, .09, .035];
  for (let i = 0; i < 6; i++) { const j = J["ring" + i], x = solRX(k, i); if (!j || !x) continue; pnAx(j, x.n, s * SP[i] * (1 + st * 2.5) + (st - wu) * .4 * (i % 2 ? -1 : 1)); pnQ.setFromAxisAngle(pnV.set(1, 0, 0), .04 * Math.sin(s * .6 + i * 2)); j.quaternion.premultiply(pnQ);
    j.scale.setScalar(1 + st * .09 - wu * .045 + .008 * Math.sin(s * .75 + i)); } if (J.star) J.star.scale.setScalar(1); };
function solGems(o, J, s, a, k) { let G = SOL_G.get(o); const wu = a.wu || 0, st = a.st || 0;
  if (!G) { G = []; for (let i = 0; i < 6; i++) { const j = J["ring" + i], x = solRX(k, i); if (!j || !x || !x.g) continue; const rgb = hexRgb(x.c), g = new TH.Group(); g.position.fromArray(x.g); j.add(g);
      const live = !!(PNR.sc && o.parent === PNR.sc), sp = (c, sc, op, nb) => { const m = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(c, 1), transparent: true, opacity: op, blending: nb ? TH.NormalBlending : TH.AdditiveBlending, depthWrite: false, depthTest: !live, toneMapped: false })); m.scale.setScalar(sc); m.renderOrder = 9; g.add(m); return m; };
      G.live = live; const lt = rgb.split(",").map(v => Math.round(+v * .45 + 140)).join(","); G.push({ g, aura: sp(rgb, 3.4, .5), halo: sp(rgb, 1.4, 1, 1), core: sp(lt, .45, 1), ph: i * 1.7, f: .9 + i * .23 }); } SOL_G.set(o, G); }
  /* in battle the glows are drawn over the rings (so the band never cuts them), and fade as a gem turns behind the star */
  let cp = null, sc = null; if (G.live && PNR.cam && J.star) { cp = PNR.cam.position; sc = J.star.getWorldPosition(new TH.Vector3()); }
  for (const e of G) { let vis = 1; if (cp) { const gp = e.g.getWorldPosition(new TH.Vector3()), d1 = gp.clone().sub(sc).normalize(), d2 = cp.clone().sub(sc).normalize(); vis = pnSm((d1.dot(d2) + .3) / .5); } e.g.visible = vis > .02;
    const br = .5 + .5 * Math.sin(s * e.f + e.ph), k2 = 1 + wu * .6 + st * 1.4; e.core.scale.setScalar((.38 + .1 * br) * k2); e.halo.scale.setScalar((1.15 + .35 * br) * k2); e.aura.scale.setScalar((2.8 + .8 * br) * (1 + wu * .4 + st)); e.halo.material.opacity = .85 + .15 * br; e.aura.material.opacity = Math.min(.9, .38 + .2 * br + st * .35 + wu * .15) * vis; e.halo.material.opacity *= vis; e.core.material.opacity = vis; } }
{ const s0 = solStar; solStar = (o, J, s, a) => { s0(o, J, s, a); try { solGems(o, J, s, a, "pn_sol"); } catch (e) {} }; }
