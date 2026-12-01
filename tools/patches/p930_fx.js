/* ---------- v930 Anima's units come alive: spirit fire, lightning, vortices and falls of light ----------
   Owner: "make sure they have all the popping details and elemental effects and glyph symbols". On the map each sculpt carries live
   effects placed in its own frame (AN_FXD): tongues of spirit fire that rise and fade, violet lightning that jumps between points,
   vortices that turn, falls of light that pour, and glows that breathe. All of it slow. In battle the same effects are drawn round
   each squad (anFxDraw). */
const AN_FXD = {
  anexec: { fire: [[-.1, 3.5, 0, .55], [-.3, 3.8, .25, .45], [-.3, 3.8, -.25, .45], [-.5, 3.9, 0, .4]], fall: [[.3, -1.3, 0, 2.4, .5, "#ffd27a"]], glow: [[.7, 1.95, 0, .6, "#9fd4ff"]], col: "#9fd4ff" },
  ansent: { fire: [[-.3, 3.8, 0, .6], [-.5, 4.1, .3, .5], [-.5, 4.1, -.3, .5]], glow: [[1.15, -1.5, 0, .9, "#ffc060"]], col: "#b08aff" },
  anwyrm: { wyrm: 1, glow: [[2.8 + .9, 1.25, .4, .9, "#9fd4ff"]], col: "#7ab8ff" },
  anfrac: { arcs: [[1.3, 1.3, .3], [-.4, 1.15, .6], [-1.9, 1.5, .2], [2.7, 1.9, 0], [.5, 1.25, -.5], [-1.2, 1.1, -.6], [2.0, .3, 1.1], [-1.5, .2, .9]], vort: [[-.4, .3, .9, "z", .55]], col: "#b46aff" },
  anccrui: { glow: [[-3.3, 0, 0, .7, "#7ab8ff"], [2.15, .2, 0, .4, "#ffd27a"]], col: "#7ab8ff" },
  ancdest: { glow: [[-3.45, 0, 0, .8, "#7ab8ff"]], col: "#7ab8ff" },
  anccarr: { glow: [[-3.4, .1, 0, .9, "#7ab8ff"]], fall: [[1.0, -1.0, 0, 1.0, .25, "#7ab8ff"], [-1.0, -1.0, 0, 1.0, .25, "#7ab8ff"]], col: "#7ab8ff" },
  anport: { vort: [[.2, 1.9, 0, "x", 1.85]], fall: [[2.4, -.7, 1.8, 1.8, .35, "#7ab8ff"], [-1.5, -.7, -2.5, 1.8, .35, "#7ab8ff"], [0, -.7, 3.0, 1.8, .35, "#7ab8ff"], [-2.6, -.7, .8, 1.8, .35, "#7ab8ff"]], col: "#b46aff" },
  anobs: { fall: [[0, -1.9, 0, 1.4, .7, "#7ab8ff"], [2.0, -1.0, 1.0, 1.2, .3, "#7ab8ff"], [-1.8, -1.0, -1.2, 1.2, .3, "#7ab8ff"]], glow: [[0, 3.3, 0, 1.6, "#b46aff"]], col: "#9fd4ff" },
  ananc: { glow: [[0, 1.0, 0, 1.5, "#b46aff"]], fall: [[0, -3.0, 0, 1.4, .45, "#7ab8ff"]], col: "#ffc860" },
  andcor: { vort: [[1.12, 0, 0, "x", .6]], glow: [[1.0, 0, 0, 1.0, "#ffd27a"]], arcs: [[0, 2.3, 0], [0, -2.3, 0], [0, 0, 2.6], [0, 0, -2.6]], col: "#b46aff" }
};
AN_FXD.andcore = AN_FXD.andcor;
const AN_FXT = {};
function anFxTex(kind, col) { const key = kind + col; if (AN_FXT[key]) return AN_FXT[key]; const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = c.height = 128; const [r, g, b] = hexRgb(col).split(",");
  if (kind === "spiral") { x.translate(64, 64); for (let k = 0; k < 4; k++) { x.beginPath(); for (let i = 0; i < 90; i++) { const u = i / 89, a = u * 5.5 + k * Math.PI / 2, rr = 4 + u * 58; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.strokeStyle = `rgba(${r},${g},${b},.75)`; x.lineWidth = 7; x.lineCap = "round"; x.stroke(); }
    const gr = x.createRadialGradient(0, 0, 0, 0, 0, 64); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(.2, `rgba(${r},${g},${b},.5)`); gr.addColorStop(1, "rgba(0,0,0,0)"); x.globalCompositeOperation = "destination-in"; x.fillStyle = gr; x.fillRect(-64, -64, 128, 128); }
  else { /* a fall of light: soft vertical streaks fading top and bottom */ for (let i = 0; i < 24; i++) { const px = 10 + Math.random() * 108, w = 2 + Math.random() * 5, y0 = Math.random() * 128; x.fillStyle = `rgba(${r},${g},${b},${.35 + Math.random() * .5})`; x.fillRect(px, y0, w, 40 + Math.random() * 60); x.fillRect(px, y0 - 128, w, 40); }
    x.globalCompositeOperation = "destination-in"; const gr = x.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(.3, "#000"); gr.addColorStop(.7, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); }
  const T0 = new TH.CanvasTexture(c); if (kind !== "spiral") { T0.wrapS = T0.wrapT = TH.RepeatWrapping; } return AN_FXT[key] = T0; }
const anAdd = (o, m) => { m.blending = TH.AdditiveBlending; m.transparent = true; m.depthWrite = false; m.toneMapped = false; return m; };
function anFxBuild(k, inner) { const D = AN_FXD[k]; if (!D || !inner) return; const L = [];
  const spr = (p, s, col, kind, ph) => { const sp = new TH.Sprite(anAdd(null, new TH.SpriteMaterial({ map: glowTex(hexRgb(col), .9), color: 0xffffff, opacity: .5 }))); sp.position.set(p[0], p[1], p[2]); sp.scale.setScalar(s); sp.userData.anfx = { kind, p0: p.slice(0, 3), s, ph }; inner.add(sp); L.push(sp); return sp; };
  (D.fire || []).forEach((f, i) => { for (let j = 0; j < 3; j++) spr(f, f[3] * 2.4, D.col, "fire", i * .37 + j / 3); });
  (D.glow || []).forEach((f, i) => spr(f, f[3] * 2, f[4], "glow", i * .5));
  if (D.wyrm) for (let i = 2; i < 34; i += 3) { const t = i / 39, a = t * 2.6 * Math.PI; spr([2.8 - t * 6.0, 1.6 - t * 3.0 + .9 * Math.sin(a * .8) + .7, 2.3 * Math.sin(a * .75) * (1 - .15 * t)], 2.4 * (1 - t * .5), D.col, "fire", i * .13); }
  (D.vort || []).forEach(([x, y, z, ax, R]) => { const m = new TH.Mesh(new TH.PlaneGeometry(R * 2, R * 2), anAdd(null, new TH.MeshBasicMaterial({ map: anFxTex("spiral", D.col), side: TH.DoubleSide, opacity: .85 })));
    m.position.set(x, y, z); if (ax === "x") m.rotation.y = Math.PI / 2; else if (ax === "y") m.rotation.x = -Math.PI / 2; m.userData.anfx = { kind: "vort", ax }; inner.add(m); L.push(m); });
  (D.fall || []).forEach(([x, y, z, len, w, col], i) => { for (const ry of [0, Math.PI / 2]) { const tex = anFxTex("fall", col), m = new TH.Mesh(new TH.PlaneGeometry(w * 2, len), anAdd(null, new TH.MeshBasicMaterial({ map: tex, side: TH.DoubleSide, opacity: 1 })));
    m.position.set(x, y - len / 2, z); m.rotation.y = ry; m.userData.anfx = { kind: "fall", tex }; inner.add(m); L.push(m); } });
  if (D.arcs) { /* lightning: a jagged run of small bright sparks, re-laid between two points every second or so */ const g = new TH.Group(), m = anAdd(null, new TH.SpriteMaterial({ map: glowTex(hexRgb(D.col), .5), color: 0xffffff, opacity: .9 })); m.depthTest = false;
    for (let i = 0; i < 16; i++) { const sp = new TH.Sprite(m); sp.scale.setScalar(.32); g.add(sp); } g.userData.anfx = { kind: "arcs", pts: D.arcs, next: 0, m }; inner.add(g); L.push(g); }
  inner.userData.anfxL = L; }
/* the tick: slow. Fire rises over 2.4 s, glows breathe over 5 s, vortices turn once in about 40 s, falls pour, lightning jumps every 0.6-1.4 s */
function anFxTick(root, t) { const L = []; root.traverse(o => { if (o.userData.anfx) L.push(o); });
  for (const o of L) { const F = o.userData.anfx;
    if (F.kind === "fire") { const u = ((t * .00042) + F.ph) % 1; o.position.set(F.p0[0] - u * .25, F.p0[1] + u * F.s * .7, F.p0[2] + Math.sin(u * 6 + F.ph * 9) * .05); o.scale.setScalar(F.s * (1 - u * .55)); o.material.opacity = Math.sin(u * Math.PI) * .95; }
    else if (F.kind === "glow") { o.material.opacity = .55 + .25 * Math.sin(t * .0012 + F.ph * 4); }
    else if (F.kind === "vort") { if (F.ax === "x") o.rotation.x = t * .00016; else o.rotation.z = t * .00016; }
    else if (F.kind === "fall") { F.tex.offset.y = (t * .00022) % 1; }
    else if (F.kind === "arcs") { if (t > F.next) { F.next = t + 800 + Math.random() * 900; const P = F.pts, a = P[(Math.random() * P.length) | 0]; let b = P[(Math.random() * P.length) | 0]; if (b === a) b = P[(P.indexOf(a) + 1) % P.length];
        o.children.forEach((sp, i) => { const u = i / (o.children.length - 1), j = i && i < o.children.length - 1 ? .35 : 0; sp.position.set(a[0] + (b[0] - a[0]) * u + (Math.random() - .5) * j, a[1] + (b[1] - a[1]) * u + (Math.random() - .5) * j, a[2] + (b[2] - a[2]) * u + (Math.random() - .5) * j); }); F.t0 = t; }
      F.m.opacity = Math.max(0, .95 - (t - (F.t0 || 0)) / 700); } } }
{ const b = anPose; anPose = (it, o, t) => { b(it, o, t); try { if (o && o.body) anFxTick(o.body, t); } catch (e) {} }; }
/* in battle: the same elements drawn round each squad of these units, on the canvas */
function anFxDraw(ctx, b, scr, T, W, d, lo, t) { if (!b || !b.Q) return; ctx.save(); ctx.globalCompositeOperation = "lighter";
  b.Q.forEach((q, i) => { const D = q && AN_FXD[q.k], p = scr[i]; if (!D || !p || !(b.n[i] > 0)) return; const g = b.geo && b.geo[i], Lg = (g && g.L) || 60 * d, [r, gg, bb] = hexRgb(D.col).split(","), col = a => `rgba(${r},${gg},${bb},${a})`;
    const gl = (x, y, R, a, c) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c || col(1)), x - R, y - R, R * 2, R * 2); };
    gl(p.x, p.y, Lg * .55, .14 + .08 * Math.sin(t * .0012 + i));
    if (D.fire || D.wyrm) for (let j = 0; j < (lo ? 3 : 6); j++) { const u = (t * .00042 + j / 6 + i * .13) % 1; gl(p.x + (j - 2.5) * Lg * .06 - u * Lg * .05, p.y - Lg * .15 - u * Lg * .35, Lg * .09 * (1 - u * .5), Math.sin(u * Math.PI) * .55); }
    if (D.vort) { const R = Lg * .22; ctx.globalAlpha = .55; ctx.strokeStyle = col(1); ctx.lineWidth = 2 * d; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let s = 0; s < 24; s++) { const u = s / 23, a = u * 5 + k * 2.09 + t * .0006; ctx.lineTo(p.x + Math.cos(a) * R * u, p.y + Math.sin(a) * R * u * .7); } ctx.stroke(); } }
    if (D.arcs && !lo) { const ph = Math.floor(t / 700 + i), on = (t % 700) < 260; if (on) { ctx.globalAlpha = .8; ctx.strokeStyle = (ph % 2) ? "rgba(255,255,255,1)" : col(1); ctx.lineWidth = 1.6 * d; ctx.beginPath(); let x = p.x - Lg * .35, y = p.y - Lg * .1; ctx.moveTo(x, y); for (let s = 0; s < 7; s++) { x += Lg * .1; y += (Math.sin(ph * 7.3 + s * 3.1) * .5) * Lg * .12; ctx.lineTo(x, y); } ctx.stroke(); } }
    if (D.fall && !lo) for (const f of D.fall.slice(0, 3)) { const u = (t * .0005) % 1; ctx.globalAlpha = .35; const gr = ctx.createLinearGradient(0, p.y, 0, p.y + Lg * .5); gr.addColorStop(0, col(.6)); gr.addColorStop(1, col(0)); ctx.fillStyle = gr; ctx.fillRect(p.x + f[0] * Lg * .06 - 2 * d, p.y + Lg * .05 + u * 4 * d, 4 * d, Lg * .45); } });
  ctx.restore(); }
