/* ---------- v938 Solarion burns like a real star (owner: "whats up with solarion he looks super rough and pixelated, he should look like
   one of the stars on the map, coronal mass ejections solar flare loops and arches, heat and firey elemental energy with a build up
   pulsing kinda swelling animation, how can we get him to look better than void warden?") ----------
   The sculpted star (a lumpy mesh of baked noise) is gone; Solarion's heart is now one of the galaxy's burning stars (gsBody, v883): a
   churning surface of granulation and sunspots with a hot limb, layered coronas and light rays, prominence loops arching off the
   surface with plasma running along them and falling back, and coronal mass ejections that burst out and rain back down. Its bronze
   rings still turn round it. It breathes (a slow swell, with a quicker heartbeat of light), and before it attacks it swells and
   brightens as the power builds, the rings tightening on it; when it strikes the loops storm, ejections burst from it at once and
   it flares white. */
const SOL_C = ["#ff4a0a", "#ffa63a", "#fff2c8"], SOL_B = new WeakMap(), SOL_W = { additive: (map, color, opacity) => new TH.SpriteMaterial({ map, color: color || 0xffffff, transparent: true, opacity: opacity == null ? 1 : opacity, depthWrite: false, blending: TH.AdditiveBlending }) };
function solStar(o, J, s, a) { if (!J.star) return; let B = SOL_B.get(o); if (!B) { const U = { value: 0 }; B = gsBody(SOL_W, U, 1.5, SOL_C, { loops: 10, f: 3.4, i: 1.35, spot: .6, sd: 7 }); B.U = U; B.lt = s; B.stOn = 0; J.star.add(B.g); SOL_B.set(o, B); }
  const wu = a.wu || 0, st = a.st || 0, dt = Math.max(0, Math.min(.1, s - B.lt)) * 1000; B.lt = s; B.U.value = s;
  const beat = Math.pow(Math.max(0, Math.sin(s * 1.9)), 6) * .035, sw = 1 + .045 * Math.sin(s * .75) + beat + wu * .22 + st * .1; B.g.scale.setScalar(sw);
  try { B.core.material.uniforms.uI.value = 1.35 + .15 * Math.sin(s * .75) + beat * 4 + wu * .9 + st * .7; } catch (e) {}
  if (st > .5 && !B.stOn) { B.stOn = 1; const n = performance.now(); B.cme.forEach((E, i) => { E.nx = n + i * 120; }); } if (st < .2) B.stOn = 0;
  gsBodyTick(B, s * 1000, dt, true, st > .3 || wu > .6, null);
  /* its glow kept to the Titan's size (the map's stars are far bigger) */
  const R = B.R, k = 1 + wu * .5 + st * .6; B.cor[0].scale.setScalar(R * 3.2 * k); B.cor[1].scale.setScalar(R * 5 * k); B.cor[2].scale.setScalar(R * 7.5 * k); B.cor[3].scale.setScalar(R * 9 * k); B.cor[2].material.opacity = .35 + st * .3; B.cor[3].material.opacity = .08 + st * .1;
  B.rays.scale.setScalar(R * 7 * (.92 + .08 * Math.sin(s * 2.1)) * k); for (const E of B.cme) E.fl.scale.multiplyScalar(.7); }
{ const p0 = pnPupPose; pnPupPose = (o, k, s, a) => { p0(o, k, s, a); if (PN_PUP[k] === "sol") try { solStar(o, pnPupJ(o), s, a || {}); } catch (e) {} }; }
/* the rings tighten on the swelling star, then fly out on the strike */
{ const f0 = PN_ANIM.sol; PN_ANIM.sol = (J, s, a, k) => { f0(J, s, a, k); for (let i = 0; i < 3; i++) { const j = J["ring" + i]; if (j) j.scale.setScalar(1 + (a.st || 0) * .1 - (a.wu || 0) * .06 + .01 * Math.sin(s * .75)); } if (J.star) J.star.scale.setScalar(1); }; }
