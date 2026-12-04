/* ---------- v1019 his storm orb and rings fly with him (owner, on a screenshot of the glowing arcs and the spiral at the side of the battle:
   "whatever these are can we remove them or adapt them to his current movement to be more visually amazing because they don't make sense") ----------
   Those were his storm orb (the spiral galaxy he holds; the void eye in his Abyssal form) and the two broken rings round it, sculpted where
   his coils used to sit still. Since he flies now they were left hanging in one place, cut off at the side of the screen. Now they are his
   own pieces and they travel with him: the orb rides in the heart of his coils, following them a moment behind (so it trails his turns
   rather than snapping), and the two broken rings turn round it like a gyroscope, each on its own tilted axis, spinning up as his storm
   builds and whipping round when he strikes. The Abyssal form's bronze gears orbit him and its crystal shards circle slowly with them. */
const QOB = new WeakMap();
function qobPose(J, s, a) { const root = J.s0 && J.s0.parent; if (!root || !J.orb) return; let X = QOB.get(J);
  if (!X) { X = { s: s, ps: null, ph: 0, v: new TH.Vector3(), w: new TH.Vector3() }; QOB.set(J, X); for (const n of ["orb", "rg", "rg2", "gr0", "gr1", "sd"]) if (J[n]) J[n].userData.qp0 = J[n].position.clone(); }
  const dt = clamp(s - X.s, 0, .1); X.s = s; const E = PNR.qzE || 0, st = (a && a.st) || 0;
  /* the heart of his coils, in the puppet's own space */
  root.updateWorldMatrix(true, false); const c = X.w.set(0, 0, 0); let n = 0;
  for (let i = 6; i <= 24; i += 2) { const j = J["s" + i]; if (!j) continue; j.updateWorldMatrix(true, false); c.add(j.getWorldPosition(X.v)); n++; }
  if (!n) return; c.multiplyScalar(1 / n); root.worldToLocal(c); c.y += .35;
  if (!X.ps) X.ps = c.clone(); else X.ps.lerp(c, 1 - Math.exp(-dt / .45));   /* it follows a moment behind */
  const P = X.ps; X.ph += dt * (.3 + .55 * E + 2.2 * st);   /* the rings' spin: faster with the storm, whipping round on a strike */
  J.orb.position.copy(P); J.orb.rotation.set(0, 0, -s * .25); J.orb.scale.setScalar(.85 + .05 * Math.sin(s * 2.1) + .2 * E + .25 * st);
  if (J.rg) { J.rg.position.copy(P); J.rg.rotation.set(1.15 + .18 * Math.sin(s * .23), X.ph * .8, .25 * Math.sin(s * .17)); J.rg.scale.setScalar(.6 + .04 * E); }
  if (J.rg2) { J.rg2.position.copy(P); J.rg2.rotation.set(-.55 + .2 * Math.sin(s * .19 + 1), -X.ph * 1.15, .85 + .2 * Math.sin(s * .13)); J.rg2.scale.setScalar(.72 + .05 * E); }
  /* the Abyssal form: two gears orbiting him, spinning on themselves; the shards circling slowly round the coils */
  for (const [nm, R, sp, ph0] of [["gr0", 2.7, .22, 0], ["gr1", 2.2, -.3, 2.4]]) { const g = J[nm]; if (!g) continue; const an = s * sp + ph0;
    g.position.set(P.x + Math.cos(an) * R, P.y + Math.sin(an) * R * .45, P.z + Math.sin(an) * R * .5); g.rotation.set(.3, .2 * Math.sin(s * .3 + ph0), s * sp * 3); g.scale.setScalar(.7); }
  if (J.sd) { J.sd.position.set(P.x, P.y - .4, P.z); J.sd.rotation.set(.15 * Math.sin(s * .11), s * .12, 0); J.sd.scale.setScalar(.75); } }
for (const k of ["qtz_r", "qtz_f"]) { const f0 = PN_ANIM[k]; if (!f0) continue; PN_ANIM[k] = (J, s, a, kk) => { f0(J, s, a, kk); try { qobPose(J, s, a); } catch (e) {} }; }
if (PN_ANIM.qtz && PN_ANIM.qtz !== PN_ANIM.qtz_r) { const f0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, kk) => { f0(J, s, a, kk); try { qobPose(J, s, a); } catch (e) {} }; }
