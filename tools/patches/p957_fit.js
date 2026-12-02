/* ---------- v957 Titans drawn whole and edge to edge, never through a window (owner, with screenshots of Solarion and Vespera on a phone:
   "why does their models look cut off like we are looking at them through a window they should be complete moving models like the void
   warden", then "Where is the rest of their model? ... It should show them edge to edge") ----------
   A Titan's live picture (twice as wide as tall) was sized by the battle's radius, not by the Titan in it: on a narrow phone it came out
   wider than the screen, so the screen's edges sliced its wings, and the soft fade at the picture's edges reached into the model. Now
   the Titan's own surface is measured through its camera as it is drawn (the camera pulled back whenever a pose or a cinematic move
   would carry any of it out of the picture), and the picture is sized
   so the Titan itself spans the battlefield's width edge to edge, as tall as the top of the field allows; the fade only touches the
   picture's outer rim, beyond the Titan; and Vespera's vortex ends inside her picture. */
const PN_FILL = {};
/* the Titan's own pieces (its meshes, not its glows, dust or backdrop) projected through the live camera: how far they reach */
function pnExtent(o, cam) { let fx = 0, fy = 0; const v = new TH.Vector3();
  o.traverse(m => { if (!m.isMesh || !m.geometry || m === PNR.vtx || (m.userData && m.userData.fx) || m.material && m.material.blending === TH.AdditiveBlending) return; const g = m.geometry, P = g.attributes && g.attributes.position; if (!P) return;
    if (!g.userData.smp) { const n = P.count, st = Math.max(1, Math.floor(n / 240)), S = []; for (let i = 0; i < n; i += st) S.push(P.getX(i), P.getY(i), P.getZ(i)); g.userData.smp = S; }   /* about 240 of its own surface points */
    const S = g.userData.smp; for (let i = 0; i < S.length; i += 3) { v.set(S[i], S[i + 1], S[i + 2]).applyMatrix4(m.matrixWorld).project(cam); if (v.z < 1 && v.z > -1) { fx = Math.max(fx, Math.abs(v.x)); fy = Math.max(fy, Math.abs(v.y)); } } });
  return { fx, fy }; }
/* at the moment the Titan is drawn (after its pose and every cinematic camera move), pull the camera back just enough that the whole Titan
   stays inside its picture; and follow, smoothly, how much of the picture it fills (it grows as Vespera unfolds) */
function pnFit(k, o, cam) { o.updateMatrixWorld(true); cam.updateMatrixWorld(true); const lim = .9; let ctr = new TH.Box3().setFromObject(o).getCenter(new TH.Vector3());
  /* a camera aimed well off the Titan (Vespera's looks up from below) would keep it off centre however far it backed away: turn it to face it */
  const c0 = ctr.clone().project(cam); if (Math.abs(c0.x) > .15 || Math.abs(c0.y) > .15) { const q0 = cam.quaternion.clone(); cam.lookAt(ctr); cam.quaternion.copy(q0.slerp(cam.quaternion, Math.min(1, (Math.max(Math.abs(c0.x), Math.abs(c0.y)) - .15) * 3))); cam.updateMatrixWorld(true); }
  let E = pnExtent(o, cam);
  for (let n = 0; n < 8; n++) { const f = Math.max(E.fx, E.fy) / lim; if (f <= 1.001) break; cam.position.sub(ctr).multiplyScalar(Math.max(1.03, f * 1.02)).add(ctr); cam.updateMatrixWorld(true); E = pnExtent(o, cam); }
  const F = PN_FILL[k]; PN_FILL[k] = F ? { fx: F.fx + (E.fx - F.fx) * .12, fy: F.fy + (E.fy - F.fy) * .12 } : E; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = PNR.r; if (!r) return l0(k, t, T, b); const R0 = r.render;
    r.render = function (sc, cam) { if (sc === PNR.sc && PNR.o && cam) { try { pnFit(k, PNR.o, cam); } catch (e) {} } return R0.call(r, sc, cam); };
    try { return l0(k, t, T, b); } finally { r.render = R0; } }; }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const F = q && PN_FILL[q.k]; if (!F || !(F.fx > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    try { const m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1, Wd = ctx.canvas.width / sx, Hd = ctx.canvas.height / sx, z = typeof MBF_Z !== "undefined" ? MBF_Z : 1, k = q.k === "pn_ves" ? .84 : 1;
      /* the picture is 2L wide and L tall; the Titan fills fx of its half-width and fy of its half-height */
      const Lw = Wd * .92 / (2 * F.fx), Lh = Hd * .42 / F.fy; Lr = Math.min(Lw, Lh) / (z * k); if (q.k === "pn_ves") cx -= Lr * .1; /* her v944 sideways shift is no longer needed: she is centred and whole */ } catch (e) {}
    return s0(ctx, b, q, i, cx, cy, Lr, T, real); }; }
