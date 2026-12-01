/* ---------- v933 Anima's fleet remastered: the five Condemned ships ----------
   Owner: "refine and remaster all of animas fleet support models ... brilliant gold accents and eternal blue elemental glow effects
   with electricity ... make them all look unique and significant on the map and in the battle reports". The sculpts were rebuilt
   (an_ships.py: brilliant gold, crystal lit from within, gold rails and studs, great hooked wing blades, the Destroyer's and the
   Dreadnought's wheels baked apart so they can turn). On the map each ship now carries its own live effects (electric arcs along the
   hull, engine trails, rising motes of spirit light, a gold glyph ring beneath it, the wheel turning and the core pulsing); in battle
   each class is bigger and has a signature attack drawn over its volleys, its name flashing over the squad when it fires. */
const AN_WHEEL = { ancdest: ["ancdest_w", [-.2, 0, 0]], ancdrea: ["ancdrea_w", [-.6, .25, 0]] };
const AN_SHIPS = { ancfrig: 1, ancdest: 1, anccrui: 1, anccarr: 1, ancdrea: 1 };
Object.assign(AN_FXD, {
  ancfrig: { glow: [[-3.65, .05, 0, .8, "#7ab8ff"], [2.3, .12, 0, .4, "#ffd27a"]], arcs: [[1.8, .45, 0], [.6, .5, 0], [-.8, .5, 0], [-2.2, .5, 0], [.2, -.3, .4], [-1.4, -.3, -.4]], trail: [[-3.7, .05, 0, 1.6]], mote: [[-.5, .5, 0, 2.6]], halo: [-.5, -1.2, 0, 2.6], col: "#7ab8ff" },
  ancdest: { glow: [[-3.45, 0, 0, .9, "#7ab8ff"], [-.2, 0, 0, .7, "#9fd4ff"]], arcs: [[-.2, 1.4, 0], [-.2, -1.4, 0], [-.2, 0, 1.4], [-.2, 0, -1.4], [1.5, .5, 0], [-2.5, .5, 0]], trail: [[-3.5, .3, .3, 1.6], [-3.5, -.3, -.3, 1.6]], mote: [[-.6, .6, 0, 3]], halo: [-.6, -1.5, 0, 3.0], col: "#7ab8ff" },
  anccrui: { glow: [[-3.3, 0, 0, .8, "#7ab8ff"], [2.15, .2, .3, .5, "#ffd27a"], [2.15, .2, -.3, .5, "#ffd27a"]], arcs: [[2.0, .5, 0], [.6, .55, 0], [-.8, .55, 0], [-2.2, .5, 0], [-.3, 1.7, 0]], trail: [[-3.35, 0, 0, 1.8]], mote: [[-.4, .6, 0, 3]], halo: [-.4, -1.3, 0, 2.9], col: "#7ab8ff" },
  anccarr: { glow: [[-3.4, .1, 0, 1.0, "#7ab8ff"]], fall: [[1.0, -1.0, 0, 1.0, .25, "#7ab8ff"], [-1.0, -1.0, 0, 1.0, .25, "#7ab8ff"]], ghost: [[-1.5, 1.2, 0, 3.4]], trail: [[-3.45, -.2, 0, 1.8]], arcs: [[1.8, 1.6, 0], [0, 1.9, 0], [-1.8, 1.7, 0], [-.6, .6, 0]], halo: [-.4, -1.7, 0, 3.4], col: "#7ab8ff" },
  ancdrea: { glow: [[-4.45, -.05, 0, 1.1, "#7ab8ff"], [-.4, .25, 0, 1.2, "#b46aff"]], fall: [[.2, -1.0, 0, 1.0, .25, "#7ab8ff"], [-1.8, -1.0, 0, 1.0, .25, "#7ab8ff"]], arcs: [[-.6, 1.75, 0], [-.6, -1.25, 0], [-.6, .25, 1.5], [-.6, .25, -1.5], [1.4, .9, 0], [-3.0, 1.4, 0]], trail: [[-4.5, .3, .3, 2.0], [-4.5, -.4, -.3, 2.0]], mote: [[-1, 1, 0, 3.5]], halo: [-1, -2.0, 0, 4.2], col: "#7ab8ff" }
});
/* the glyph ring beneath a ship: gold rings and runes on a transparent disc */
function anHaloTex() { if (AN_FXT.halo) return AN_FXT.halo; const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = c.height = 256; x.translate(128, 128);
  x.strokeStyle = "rgba(255,210,122,.9)"; for (const [r, w] of [[122, 3], [104, 2], [70, 1.5]]) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); }
  x.fillStyle = "rgba(255,226,160,.95)"; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; x.save(); x.rotate(a); x.fillRect(110, -2, i % 3 ? 7 : 11, i % 3 ? 2 : 4); if (i % 4 === 0) { x.beginPath(); x.arc(86, 0, 4, 0, TAU); x.fill(); } x.restore(); }
  for (let i = 0; i < 6; i++) { x.save(); x.rotate(i / 6 * TAU); x.beginPath(); x.moveTo(70, 0); x.lineTo(104, 0); x.stroke(); x.restore(); }
  return AN_FXT.halo = new TH.CanvasTexture(c); }
{ const b0 = anFxBuild; anFxBuild = (k, inner) => { b0(k, inner); const D = AN_FXD[k]; if (!D || !inner || !AN_SHIPS[k]) return;
    const add = (o, F) => { o.userData.anfx = F; o.userData.fx = 1; inner.add(o); return o; }, spr = (col, s, o) => { const sp = new TH.Sprite(anAdd(null, new TH.SpriteMaterial({ map: glowTex(hexRgb(col), .9), color: 0xffffff, opacity: o }))); sp.scale.setScalar(s); return sp; };
    (D.trail || []).forEach(([x, y, z, L], i) => { for (let j = 0; j < 5; j++) { const sp = spr(D.col, .5, .5); sp.position.set(x - j * L / 5, y, z); add(sp, { kind: "trail", p0: [x, y, z], L, j, ph: i * .3 }); } });
    (D.mote || []).forEach(([x, y, z, L]) => { for (let j = 0; j < 9; j++) { const sp = spr("#bfe4ff", .22, .6); add(sp, { kind: "mote", p0: [x, y, z], L, ph: j / 9, j }); } });
    (D.ghost || []).forEach(([x, y, z, L]) => { for (let j = 0; j < 6; j++) { const sp = spr("#cfe8ff", .55, .5); add(sp, { kind: "ghost", p0: [x, y, z], L, ph: j / 6, j }); } });
    if (D.halo) { const [x, y, z, R] = D.halo, m = new TH.Mesh(new TH.PlaneGeometry(R * 2, R * 2), anAdd(null, new TH.MeshBasicMaterial({ map: anHaloTex(), side: TH.DoubleSide, opacity: .55 }))); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); add(m, { kind: "halo" }); }
    const W0 = AN_WHEEL[k]; if (W0) { const G0 = anWheelGeo(W0[0], k); if (G0) { const piv = new TH.Group(), m = new TH.Mesh(G0, pnSculptMat()); m.userData.sculpt = 1; m.position.set(-W0[1][0], -W0[1][1], -W0[1][2]); piv.position.set(W0[1][0], W0[1][1], W0[1][2]); piv.add(m); piv.userData.anfx = { kind: "spin" }; inner.add(piv); } } }; }
function anWheelGeo(f, k) { const L = anWheelGeo.L || (anWheelGeo.L = {}); if (L[f] && L[f].g) return L[f].g; if (L[f] || !TH || typeof fetch !== "function") return null; L[f] = {};
  sculptFetch("art/an/m/", f, 0, a => { L[f].g = a; try { pnSwap(k); } catch (e) {} }); return null; }
{ const t0 = anFxTick; anFxTick = (root, t) => { t0(root, t); const L = []; root.traverse(o => { const F = o.userData.anfx; if (F && (F.kind === "trail" || F.kind === "mote" || F.kind === "ghost" || F.kind === "halo" || F.kind === "spin")) L.push(o); });
  for (const o of L) { const F = o.userData.anfx;
    if (F.kind === "trail") { const u = ((t * .0009) + F.j / 5 + F.ph) % 1; o.position.set(F.p0[0] - u * F.L, F.p0[1], F.p0[2]); o.scale.setScalar(.75 * (1 - u * .7)); o.material.opacity = (1 - u) * .7; }
    else if (F.kind === "mote") { const u = ((t * .00018) + F.ph) % 1, a = F.j * 2.4; o.position.set(F.p0[0] + Math.cos(a) * F.L * .5 * (1 - u * .3), F.p0[1] + u * 1.6, F.p0[2] + Math.sin(a) * .6); o.material.opacity = Math.sin(u * Math.PI) * .75; }
    else if (F.kind === "ghost") { const u = ((t * .00012) + F.ph) % 1; o.position.set(F.p0[0] + (F.j - 2.5) * F.L * .2, F.p0[1] + u * 2.2, F.p0[2] + Math.sin(u * 6 + F.j) * .4); o.material.opacity = Math.sin(u * Math.PI) * .5; }
    else if (F.kind === "halo") o.rotation.z = t * .00008;
    else if (F.kind === "spin") o.rotation.x = t * .00012; } }; }
/* in battle: bigger, and each class's signature attack drawn over its volleys */
setTimeout(() => Object.assign(MIM_HULL, { ancfrig: 1.5, ancdest: 1.9, anccrui: 2.3, anccarr: 2.7, ancdrea: 3.7 }), 0); /* MIM_HULL is declared further down */
const AN_SIG = { ancfrig: ["⚡ Lightning Darts", "darts", 1.1], ancdest: ["⚡ Chain Lash", "chain", 1.4], anccrui: ["✦ Prow Lance", "beam", 1.8], anccarr: ["☽ Spirit Swarm", "wisps", 2.4], ancdrea: ["✹ Judgment Nova", "nova", 2.6] };
{ const d0 = anFxDraw; anFxDraw = (ctx, b, scr, T, W, d, lo, t) => { d0(ctx, b, scr, T, W, d, lo, t); if (!b || !b.Q || !b.R || !b.R.vols) return; const vols = b.R.vols; let drawn = 0;
  const bi = b.anSigI || 0; /* the volleys are in time order: start from where the last frame left off */ let i = bi; while (i > 0 && vols[i - 1] && vols[i - 1].t > T - 3) i--; while (i < vols.length && vols[i].t < T - 3) i++; b.anSigI = i;
  ctx.save(); ctx.globalCompositeOperation = "lighter"; const B = b.anSigB || (b.anSigB = {});
  for (; i < vols.length && vols[i].t <= T + .05 && drawn < (lo ? 4 : 10); i++) { const v = vols[i], q = b.Q[v.s], S0 = q && AN_SIG[q.k], A = scr[v.s], E = scr[v.e]; if (!S0 || !A || !E || v.e == null || v.e < 0) continue; const u = (T - v.t) / S0[2]; if (u < 0 || u > 1) continue; drawn++;
    const col = a => `rgba(122,184,255,${a})`, gold = a => `rgba(255,210,122,${a})`, gl = (x, y, R, a, c) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - R, y - R, R * 2, R * 2); }, fade = Math.min(1, (1 - u) / .3);
    if (S0[1] === "darts") { for (let j = 0; j < 3; j++) { const k = clamp(u * 1.6 - j * .15, 0, 1), x = A.x + (E.x - A.x) * k, y = A.y + (E.y - A.y) * k + Math.sin(k * 9 + j) * 6 * d; ctx.globalAlpha = .9 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(x - (E.x - A.x) * .06, y - (E.y - A.y) * .06); ctx.lineTo(x, y); ctx.stroke(); gl(x, y, 7 * d, .9 * fade, "rgba(255,255,255,1)"); } }
    else if (S0[1] === "chain") { const pts = [A, E]; for (let j = 0; j < b.Q.length && pts.length < 4; j++) if (j !== v.e && b.Q[j] && b.Q[j].side === b.Q[v.e].side && b.n[j] > 0 && scr[j]) pts.push(scr[j]);
      ctx.globalAlpha = .85 * fade; ctx.strokeStyle = (t / 70 | 0) % 2 ? "rgba(255,255,255,1)" : col(1); ctx.lineWidth = 1.8 * d; for (let j = 0; j + 1 < pts.length && j < 3; j++) { const a = pts[j], c = pts[j + 1]; ctx.beginPath(); ctx.moveTo(a.x, a.y); for (let s = 1; s <= 8; s++) { const k = s / 8, jx = s < 8 ? (Math.sin(t * .05 + s * 7 + j) * 12 * d) : 0; ctx.lineTo(a.x + (c.x - a.x) * k + jx, a.y + (c.y - a.y) * k - jx * .6); } ctx.stroke(); gl(c.x, c.y, 16 * d, .7 * fade, col(1)); } }
    else if (S0[1] === "beam") { const k = Math.min(1, u * 3); ctx.globalAlpha = .9 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = 7 * d * fade; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x + (E.x - A.x) * k, A.y + (E.y - A.y) * k); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.2 * d * fade; ctx.stroke(); gl(A.x, A.y, 18 * d, .8 * fade, gold(1)); if (k >= 1) gl(E.x, E.y, 22 * d, .8 * fade, col(1)); }
    else if (S0[1] === "wisps") { for (let j = 0; j < 6; j++) { const k = clamp(u * 1.3 - j * .06, 0, 1), sw = Math.sin(k * Math.PI) * (j % 2 ? 1 : -1) * 40 * d, x = A.x + (E.x - A.x) * k + sw * .6, y = A.y + (E.y - A.y) * k - sw; gl(x, y, 8 * d, .8 * fade * (k < 1 ? 1 : .4), "rgba(207,232,255,1)"); } }
    else if (S0[1] === "nova") { const k = Math.min(1, u * 1.4); gl(A.x, A.y, 26 * d * (1 + k), (1 - k) * .9, "rgba(180,106,255,1)"); ctx.globalAlpha = (1 - k) * .8; ctx.strokeStyle = gold(1); ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.ellipse(A.x, A.y, W * .45 * k, W * .28 * k, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = col(1); ctx.lineWidth = 1.5 * d; ctx.beginPath(); ctx.ellipse(A.x, A.y, W * .4 * k, W * .24 * k, 0, 0, TAU); ctx.stroke(); }
    if (!B[v.s] || T - B[v.s] > 7) B[v.s] = T; }
  /* the name over the squad, for a moment after it opens fire */
  ctx.globalCompositeOperation = "source-over"; ctx.textAlign = "center"; ctx.font = `700 ${Math.round(11 * d)}px system-ui,sans-serif`;
  for (const s in B) { const e = T - B[s], p = scr[s], q = b.Q[s]; if (e < 0 || e > 1.8 || !p || !q || !(b.n[s] > 0)) continue; ctx.globalAlpha = Math.min(1, e / .2, (1.8 - e) / .5); ctx.shadowColor = "rgba(122,184,255,1)"; ctx.shadowBlur = 8 * d; ctx.fillStyle = "#ffe9b0"; ctx.fillText(AN_SIG[q.k][0], p.x, p.y - 30 * d); }
  ctx.restore(); }; }
