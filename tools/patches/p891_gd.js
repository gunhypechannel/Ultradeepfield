/* ---------- v891 the dark galaxy (owner: the stars should go out with the Choir, not just the Great Stars). While the Choir is here the
   background sky goes out star by star, spreading from the Eclipse Gate's side of the sky: a little each week, more for every Great Star
   the Harvesters put out, more for every Oblivion Ark that lands; the light the players gather holds some of it back. The nebulae fade
   and the binary suns beyond the rim die one by one. At the Last Light it all comes back, slowly, as a sweep across the sky. ---------- */
const GD_DIR = (() => { const a = AW_GA + Math.PI / 2, v = [Math.cos(a), .15, Math.sin(a)], l = Math.hypot(...v); return v.map(x => x / l); })();
let GDC = { s: -1, v: 0 };
function galDarkT(T) { const sec = Math.floor(T / 1000); if (GDC.s === sec) return GDC.v; let v = 0;
  try { if (hcOn(T) && !awLit(T)) { const w = hcWeek(T), wk = clamp(hcClock(T).e / HC_WK, 0, 4); let dk = 0; if (w >= 3) for (let i = 0; i < 12; i++) if (hvDark(i, T)) dk++;
      const ark = w >= 4 ? clamp((awStrength(T) - 1) / .04 / 18, 0, 1) : 0; v = clamp(.1 * wk + .32 * dk / 12 + .14 * ark, 0, .84) * (1 - .3 * hcLight()); } } catch (e) {}
  GDC = { s: sec, v }; return v; }
function galSkyPrep(p, a, r) { const n = a.length / 3, C = new Float32Array(n * 3).fill(1), th = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = a[i * 3], y = a[i * 3 + 1], z = a[i * 3 + 2], l = Math.hypot(x, y, z) || 1, d = (x * GD_DIR[0] + y * GD_DIR[1] + z * GD_DIR[2]) / l; th[i] = .52 * r() + .5 * (1 - d) / 2; }
  p.geometry.setAttribute("color", new TH.BufferAttribute(C, 3)); p.userData.th = th; }
function galDarkTick(W, T) { try { if (!W || !W.scene) return; const sky = W.scene.userData.sky; if (!sky || !sky.userData.th) return; const tgt = galDarkT(T), pn = performance.now();
  const Z = W.gd || (W.gd = { v: tgt, t: pn, at: -1 }), dt = Math.min(1, (pn - Z.t) / 1000); Z.t = pn; Z.v += clamp(tgt - Z.v, -.035 * dt, .035 * dt); /* slow: a full relight takes about 25 seconds */
  if (Math.abs(Z.v - Z.at) < .0015) return; Z.at = Z.v; const D = Z.v, C = sky.geometry.attributes.color, th = sky.userData.th;
  for (let i = 0; i < th.length; i++) { const b = clamp((th[i] - D) / .035, 0, 1); C.array[i * 3] = C.array[i * 3 + 1] = C.array[i * 3 + 2] = b; } C.needsUpdate = true;
  const X = W.vfx || {}, dim = (m, k) => { if (m.userData.o0 == null) m.userData.o0 = m.opacity; m.opacity = m.userData.o0 * k; }; /* the spiral arms and the layers' dust fade too */
  if (X.arms) dim(X.arms.material, 1 - .7 * D); for (const [pts] of X.dust || []) dim(pts.material, 1 - .6 * D);
  for (const s of W.scene.userData.neb || []) { const m = s.material; if (m.userData.o0 == null) m.userData.o0 = m.opacity; m.opacity = m.userData.o0 * (1 - .75 * D); }
  (W.binaries || []).forEach((b, i) => { const k = clamp((.3 + i * .11 - D) / .06, 0, 1); b.grp.visible = k > .01; b.grp.traverse(o => { const m = o.material; if (!m) return; const u = m.userData; if (u.o0 == null) { u.o0 = m.opacity; u.c0 = m.color ? m.color.clone() : null; } m.opacity = u.o0 * k; if (u.c0) m.color.copy(u.c0).multiplyScalar(k); }); }); } catch (e) {} }
