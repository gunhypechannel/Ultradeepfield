/* ---------- v1203 cosmetics that each look their own: trail shapes, frame styles, aura styles ---------- */
/* Every warp trail used to be the same 16 dots in two colours, and items of one set shared those colours, so "Omens warp trail"
   and "Pathfinder warp trail · Omens" were the same picture. Each season now has its own trail shape, frame style and aura style
   (matched to its name), the Pathfinder versions have their own (a tapered streak, a segmented frame), and the preview card plays
   the same trail drawing the map uses. No size pulsing: particles drift, turn and fade. */
const COSV_TR = ["bubble", "block", "helix", "petal", "chev", "ember", "star", "glyph", "ring", "shard", "ribbon", "shard", "bubble", "glyph", "block", "petal", "ribbon", "ember", "ring", "void", "glyph", "ribbon", "star", "shard", "petal", "helix", "chev"];
const COSV_FR = ["double", "circuit", "crystal", "thorn", "flame", "halo", "ring"], COSV_AU = ["veil", "twin", "rune", "storm", "crown", "orbit"];
const COSV_TRS = { ribbon: { n: 28, sp: .55, sz: [1.9, .35], sh: "orb", om: .38 }, helix: { n: 26, sp: .7, sz: [1.3, .3], sh: "orb", hel: .9, om: .7 }, ember: { n: 20, sp: .9, sz: [1.6, .3], sh: "ember", drift: 1.4, flick: 1 },
  bubble: { n: 12, sp: 1.4, sz: [1.8, .6], sh: "bubble", rise: .5 }, block: { n: 16, sp: 1, sz: [1.5, .4], sh: "block", jit: .35 }, petal: { n: 16, sp: 1, sz: [1.6, .4], sh: "petal", sway: .8, spin: .0006 },
  shard: { n: 14, sp: 1.1, sz: [1.7, .4], sh: "shard", spin: .0004 }, star: { n: 14, sp: 1.15, sz: [1.8, .45], sh: "star", tw: 1 }, glyph: { n: 9, sp: 1.9, sz: [2.6, .9], sh: "glyph", spin: .0005 },
  ring: { n: 10, sp: 1.6, sz: [2.4, .7], sh: "ring" }, chev: { n: 12, sp: 1.2, sz: [1.8, .5], sh: "chev", orient: 1 }, void: { n: 18, sp: .8, sz: [2.6, .5], sh: "void", dark: 1 }, streak: { n: 14, sp: 1.1, sz: [2.8, .8], sh: "streak", orient: 1 } };
const COSV_NM = { ribbon: "comet ribbon", helix: "twin helix", ember: "ember wake", bubble: "rising bubbles", block: "data blocks", petal: "drifting spores", shard: "crystal shards", star: "star sparks", glyph: "glyph rings", ring: "halo rings", chev: "chevron wake", void: "void wake", streak: "pathfinder streak" };
function cosDef(id) { const C = cosDef.c || (cosDef.c = {}); if (id in C) return C[id]; const d = cosDef0(id); if (d) { const si = d.si | 0;
    d.tr = d.free ? "streak" : COSV_TR[si % COSV_TR.length]; if (d.free) d.tr2 = COSV_TR[si % COSV_TR.length]; d.fr = d.free ? "dash" : COSV_FR[si % COSV_FR.length]; d.au = COSV_AU[si % COSV_AU.length]; }
  return (C[id] = d); }
const cosvHash = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/* one shape, painted once per colour pair (white-hot core, coloured body) */
function cosvShape(sh, c1, c2, N = 96) { const C = cosvShape.c || (cosvShape.c = {}), key = sh + c1 + c2 + N; if (C[key]) return C[key];
  const c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), R = N / 2; x.translate(R, R); x.lineJoin = "round";
  const glow = (col, b) => { x.shadowColor = col; x.shadowBlur = b; };
  if (sh === "orb" || sh === "ember") { const g = x.createRadialGradient(0, 0, 0, 0, 0, R * (sh === "ember" ? .6 : .9)); g.addColorStop(0, "#fff"); g.addColorStop(.25, c2); g.addColorStop(.55, c1); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, TAU); x.fill();
    if (sh === "ember") { x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, R * .08, 0, TAU); x.fill(); } }
  else if (sh === "bubble" || sh === "ring") { glow(c1, R * .3); x.strokeStyle = c1; x.lineWidth = R * (sh === "ring" ? .1 : .08); x.beginPath(); x.arc(0, 0, R * .62, 0, TAU); x.stroke(); x.strokeStyle = c2; x.lineWidth = R * .05; x.globalAlpha = .9;
    if (sh === "bubble") { x.beginPath(); x.arc(-R * .2, -R * .22, R * .2, Math.PI * 1.05, Math.PI * 1.6); x.stroke(); x.globalAlpha = .28; x.fillStyle = c2; x.beginPath(); x.arc(0, 0, R * .58, 0, TAU); x.fill(); } else { x.beginPath(); x.arc(0, 0, R * .46, 0, TAU); x.stroke(); } }
  else if (sh === "block") { glow(c1, R * .35); x.rotate(Math.PI / 4); x.fillStyle = c1; x.fillRect(-R * .34, -R * .34, R * .68, R * .68); x.fillStyle = c2; x.fillRect(-R * .18, -R * .18, R * .36, R * .36); x.fillStyle = "#fff"; x.fillRect(-R * .06, -R * .06, R * .12, R * .12); }
  else if (sh === "petal") { glow(c1, R * .3); const g = x.createLinearGradient(0, -R * .7, 0, R * .7); g.addColorStop(0, c2); g.addColorStop(1, c1); x.fillStyle = g; x.beginPath(); x.moveTo(0, -R * .72); x.quadraticCurveTo(R * .5, 0, 0, R * .72); x.quadraticCurveTo(-R * .5, 0, 0, -R * .72); x.fill();
    x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = R * .04; x.beginPath(); x.moveTo(0, -R * .6); x.lineTo(0, R * .6); x.stroke(); }
  else if (sh === "shard") { glow(c1, R * .3); const g = x.createLinearGradient(-R * .3, -R * .8, R * .3, R * .8); g.addColorStop(0, "#fff"); g.addColorStop(.35, c2); g.addColorStop(1, c1); x.fillStyle = g; x.beginPath(); x.moveTo(0, -R * .8); x.lineTo(R * .28, -R * .1); x.lineTo(0, R * .8); x.lineTo(-R * .28, -R * .1); x.closePath(); x.fill();
    x.strokeStyle = "rgba(255,255,255,.6)"; x.lineWidth = R * .03; x.beginPath(); x.moveTo(0, -R * .8); x.lineTo(0, R * .8); x.stroke(); }
  else if (sh === "star") { glow(c1, R * .4); x.fillStyle = c2; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? R * .16 : R * .78; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, R * .13, 0, TAU); x.fill(); }
  else if (sh === "glyph") { glow(c1, R * .25); x.strokeStyle = c1; x.lineWidth = R * .05; x.beginPath(); x.arc(0, 0, R * .74, 0, TAU); x.stroke(); x.beginPath(); x.arc(0, 0, R * .5, 0, TAU); x.stroke(); x.strokeStyle = c2; x.lineWidth = R * .045;
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r0 = R * .54, r1 = R * .7, k = i % 3; x.beginPath(); if (k === 0) { x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); } else if (k === 1) { x.arc(Math.cos(a) * (r0 + r1) / 2, Math.sin(a) * (r0 + r1) / 2, R * .045, 0, TAU); } else { const m = (r0 + r1) / 2; x.moveTo(Math.cos(a - .1) * m, Math.sin(a - .1) * m); x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); x.lineTo(Math.cos(a + .1) * m, Math.sin(a + .1) * m); } x.stroke(); } }
  else if (sh === "chev") { glow(c1, R * .3); x.strokeStyle = c2; x.lineWidth = R * .16; x.lineCap = "round"; x.beginPath(); x.moveTo(-R * .35, -R * .45); x.lineTo(R * .25, 0); x.lineTo(-R * .35, R * .45); x.stroke(); x.strokeStyle = "#fff"; x.lineWidth = R * .05; x.stroke(); }
  else if (sh === "streak") { const g = x.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.6, c1); g.addColorStop(.92, "#fff"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.beginPath(); x.moveTo(-R, 0); x.quadraticCurveTo(0, -R * .14, R * .95, 0); x.quadraticCurveTo(0, R * .14, -R, 0); x.fill(); }
  else if (sh === "void") { const g = x.createRadialGradient(0, 0, 0, 0, 0, R * .9); g.addColorStop(0, "rgba(0,0,0,.95)"); g.addColorStop(.55, "rgba(4,2,10,.75)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, TAU); x.fill();
    x.strokeStyle = c1; glow(c1, R * .2); x.lineWidth = R * .035; x.globalAlpha = .9; x.beginPath(); x.arc(0, 0, R * .5, .4, 2.4); x.stroke(); x.strokeStyle = c2; x.beginPath(); x.arc(0, 0, R * .5, 3.5, 5.4); x.stroke(); }
  return (C[key] = c); }
/* where particle i sits behind the fleet: along the path (u, in "spacings"), sideways (s) and up (h), in fleet sizes; and its look */
function cosvPart(st, i, t) { const S = COSV_TRS[st] || COSV_TRS.ribbon, n = S.n, k = 1 - i / n, sd = cosvHash(i + 1, 3); let s = 0, h = 0, op = .62 * k * (S.om || 1), rot = 0;
  if (S.hel) { const ph = i * .55 + t * .0012, sg = i % 2 ? 1 : -1; s = Math.sin(ph) * S.hel * sg; h = Math.cos(ph) * S.hel * sg * .6; }
  if (S.drift) { const f = Math.pow(i / n, 1.3); h += S.drift * f; s += Math.sin(sd * 9) * S.drift * .5 * f; }
  if (S.rise) h += S.rise * (i / n) + Math.sin(t * .0011 + sd * 7) * .12;
  if (S.sway) s += Math.sin(t * .001 + sd * 6) * S.sway * (i / n);
  if (S.jit) { const q = Math.floor(t / 900 + sd * 5); s += (cosvHash(i, q) - .5) * S.jit * 2; h += (cosvHash(i + 50, q) - .5) * S.jit; }
  if (S.flick) op *= .7 + .3 * Math.sin(t * .003 + sd * 9);
  if (S.tw) op *= .5 + .5 * Math.max(0, Math.sin(t * .002 + sd * 11));
  if (S.spin) rot = t * S.spin * (sd > .5 ? 1 : -1) + sd * 6; else if (S.sh === "block") rot = sd > .5 ? 0 : .3;
  return { u: (i + 1) * S.sp, s, h, sz: S.sz[0] * k + S.sz[1], op: S.dark ? op * .9 : op, rot, alt: i % 2 }; }
/* the Pathfinder trails: a tapered streak with its season's own shape between the streaks */
const cosvSh = (st, tr2, i) => st === "streak" && tr2 && i % 2 ? [(COSV_TRS[tr2] || COSV_TRS.ribbon).sh, .5, 0] : [(COSV_TRS[st] || COSV_TRS.ribbon).sh, 1, (COSV_TRS[st] || {}).orient ? 1 : 0];
/* the map: the fleet's trail */
function cosTrailMap(W, o, cu, path, pt, fs, t) { const d = cu.d, st = d.tr || "ribbon", S = COSV_TRS[st] || COSV_TRS.ribbon, c1 = d.col, c2 = d.col2;
  if (!o.ct || o.ctId !== cu.id + st) { cosTrailFree(W, o); o.ctId = cu.id + st; o.ct = [];
    for (let i = 0; i < S.n; i++) { const [sh] = cosvSh(st, d.tr2, i), tkS = (a, b) => { const key = "cv" + sh + a + b; return W.glow[key] || (W.glow[key] = (() => { const tx = new TH.CanvasTexture(cosvShape(sh, a, b)); tx.encoding = TH.sRGBEncoding; return tx; })()); };
      const m = new TH.SpriteMaterial({ map: sh === "orb" && i % 2 ? tkS(c2, c1) : tkS(c1, c2), transparent: true, opacity: 0, depthWrite: false, blending: S.dark ? TH.NormalBlending : TH.AdditiveBlending }); const sp = new TH.Sprite(m); sp.renderOrder = 12; W.scene.add(sp); o.ct.push(sp); } }
  const L = Math.max(1, Math.hypot(path.b.x - path.a.x, (path.b.y || 0) - (path.a.y || 0), path.b.z - path.a.z)), stp = fs * 1.1 / L, q0 = ARC(path.a, path.b, path.k), ox = pt.x - q0.x, oy = pt.y - q0.y, oz = pt.z - q0.z;
  const cam = W.camera, V = cosTrailMap.v || (cosTrailMap.v = [new TH.Vector3(), new TH.Vector3()]);
  for (let i = 0; i < o.ct.length; i++) { const sp = o.ct[i], P = cosvPart(st, i, t), kk = path.k - P.u * stp; if (kk <= 0) { sp.visible = false; continue; }
    const q = ARC(path.a, path.b, kk), q2 = ARC(path.a, path.b, Math.min(1, kk + .002)); let dx = q2.x - q.x, dz = q2.z - q.z; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
    sp.visible = true; sp.position.set(q.x + ox - dz * P.s * fs, q.y + oy + P.h * fs, q.z + oz + dx * P.s * fs); const SH = cosvSh(st, d.tr2, i); sp.scale.setScalar(fs * P.sz * SH[1] * (SH[0] === "orb" || SH[0] === "ember" || SH[0] === "void" ? 1 : .5)); sp.material.opacity = P.op;
    let rot = P.rot; if (SH[2] && cam) { V[0].set(q.x + ox, q.y + oy, q.z + oz).project(cam); V[1].set(q2.x + ox, q2.y + oy, q2.z + oz).project(cam); rot = Math.atan2((V[1].y - V[0].y) * (W.size ? W.size[1] : 1), (V[1].x - V[0].x) * (W.size ? W.size[0] : 1)); }
    sp.material.rotation = rot; } }
/* the card preview: the same particles, drawn in 2D behind a little ship crossing a starfield */
function cosvPrevHTML(d) { return `<div class="cpv ptr2"><canvas class="ptrc" data-c1="${d.col}" data-c2="${d.col2}" data-tr="${d.tr || "ribbon"}" data-tr2="${d.tr2 || ""}"></canvas><small class="ptrn">${COSV_NM[d.tr] || ""}${d.tr2 ? " · " + (COSV_NM[d.tr2] || "") : ""}</small></div>`; }
function cosvTick() { const L = document.querySelectorAll("canvas.ptrc"); if (!L.length) { cosvTick.on = false; return; } const t = performance.now();
  for (const cv of L) { const r = cv.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue; const dpr = Math.min(2, devicePixelRatio || 1), Wd = Math.round(r.width * dpr), Hd = Math.round(r.height * dpr); if (cv.width !== Wd || cv.height !== Hd) { cv.width = Wd; cv.height = Hd; }
    const x = cv.getContext("2d"), st = cv.dataset.tr, S = COSV_TRS[st] || COSV_TRS.ribbon, c1 = cv.dataset.c1, c2 = cv.dataset.c2; x.clearRect(0, 0, Wd, Hd);
    x.fillStyle = "rgba(200,220,255,.5)"; for (let i = 0; i < 26; i++) { const sx = ((cosvHash(i, 1) * Wd - t * .02 * dpr * (1 + cosvHash(i, 2))) % Wd + Wd) % Wd, sy = cosvHash(i, 4) * Hd; x.fillRect(sx, sy, dpr, dpr); }
    const fsz = Math.min(Hd * .085, Wd * .05), sx0 = Wd * .74, sy0 = Hd * .5 + Math.sin(t * .0012) * Hd * .02, gap = fsz * 1.1;
    for (let i = S.n - 1; i >= 0; i--) { const P = cosvPart(st, i, t), SH = cosvSh(st, cv.dataset.tr2, i), img = cosvShape(SH[0], SH[0] === "orb" && P.alt ? c2 : c1, SH[0] === "orb" && P.alt ? c1 : c2), w = fsz * P.sz * SH[1], px = sx0 - P.u * gap, py = sy0 - P.h * fsz + P.s * fsz * .5; if (px < -w) continue;
      x.save(); x.globalAlpha = Math.max(0, Math.min(1, P.op * 1.15)); x.globalCompositeOperation = S.dark ? "source-over" : "lighter"; x.translate(px, py); x.rotate(SH[2] ? 0 : -P.rot); x.drawImage(img, -w / 2, -w / 2, w, w); x.restore(); }
    x.save(); x.translate(sx0 + fsz * .9, sy0); x.shadowColor = c1; x.shadowBlur = fsz; x.fillStyle = "#fff"; x.beginPath(); x.moveTo(fsz * 1.1, 0); x.lineTo(-fsz * .7, -fsz * .6); x.lineTo(-fsz * .3, 0); x.lineTo(-fsz * .7, fsz * .6); x.closePath(); x.fill(); x.restore(); }
  requestAnimationFrame(cosvTick); }
function cosvStart() { if (cosvTick.on) return; cosvTick.on = true; requestAnimationFrame(cosvTick); }
new MutationObserver(() => { if (!cosvTick.on && document.querySelector("canvas.ptrc")) cosvStart(); }).observe(document.documentElement, { childList: true, subtree: true });
document.head.insertAdjacentHTML("beforeend", `<style>
.cpv.ptr2{position:relative;overflow:hidden}.cpv.ptr2 canvas{position:absolute;inset:0;width:100%;height:100%}.cpv.ptr2 .ptrn{position:absolute;left:8px;bottom:6px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(220,235,255,.72)}
.cfr.fs-dash{background:repeating-conic-gradient(from var(--fa,0deg),var(--c1) 0 16deg,transparent 16deg 22deg,var(--c2) 22deg 38deg,transparent 38deg 44deg);padding:4px}
.cfr.fs-double{background:radial-gradient(closest-side,transparent 86%,var(--c1) 87% 92%,transparent 93%),conic-gradient(from var(--fa,0deg),var(--c2),var(--c1),var(--c2));padding:6px;box-shadow:0 0 0 2px color-mix(in srgb,var(--c1) 80%,transparent),0 0 14px color-mix(in srgb,var(--c1) 55%,transparent)}
.cfr.fs-circuit{background:repeating-conic-gradient(from var(--fa,0deg),var(--c1) 0 2deg,transparent 2deg 9deg),conic-gradient(var(--c2),var(--c1),var(--c2));padding:5px;box-shadow:0 0 0 1px var(--c1),0 0 10px color-mix(in srgb,var(--c1) 50%,transparent)}
.cfr.fs-crystal{background:conic-gradient(from var(--fa,0deg),var(--c1) 0 30deg,var(--c2) 30deg 60deg,#fff 60deg 66deg,var(--c1) 66deg 120deg,var(--c2) 120deg 180deg,#fff 180deg 186deg,var(--c1) 186deg 240deg,var(--c2) 240deg 300deg,#fff 300deg 306deg,var(--c1) 306deg 360deg);padding:5px;box-shadow:0 0 16px color-mix(in srgb,var(--c2) 55%,transparent)}
.cfr.fs-thorn{background:repeating-conic-gradient(from var(--fa,0deg),var(--c1) 0 4deg,color-mix(in srgb,var(--c1) 35%,#000) 4deg 15deg);padding:5px;box-shadow:0 0 0 2px var(--c2),0 0 12px color-mix(in srgb,var(--c1) 55%,transparent)}
.cfr.fs-flame{background:conic-gradient(from var(--fa,0deg),var(--c1),#fff3 ,var(--c2),var(--c1),#fff3,var(--c2),var(--c1));padding:5px;box-shadow:0 0 18px 2px color-mix(in srgb,var(--c1) 70%,transparent),0 -4px 14px color-mix(in srgb,var(--c2) 60%,transparent)}
.cfr.fs-halo{background:conic-gradient(var(--c2),var(--c1),var(--c2));padding:3px;box-shadow:0 0 0 4px #0b1626,0 0 0 6px var(--c1),0 0 20px 4px color-mix(in srgb,var(--c1) 50%,transparent)}
.pau.as-veil .r1{border-width:6px;border-color:color-mix(in srgb,var(--c1) 55%,transparent);filter:blur(2px)}.pau.as-twin .r2{border-style:solid;transform:translate(-50%,-50%) rotateX(62deg)}
.pau.as-rune .r1{border-style:dotted;border-width:4px;border-color:var(--c1) var(--c2)}.pau.as-storm .r1{border-style:dashed;border-width:3px}.pau.as-storm .mo{display:none}
.pau.as-crown .r1{border-style:double;border-width:6px}.pau.as-orbit .r2{border-style:dotted}
</style>`);
