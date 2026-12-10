"""v1082 (owner: "when you view a battle on the map it looks insignificant and boring" -> "Battle camera + HUD", "Full-spectacle effects")
Map battles you want to watch:
* Spectacle: every bolt is a glowing tube with a hot core (WebGL lines were 1 px), heavy capital-ship beams with flak bursts where they
  land, missile volleys on smoke trails, blue shield-hex flashes on hits, chained explosions when ships die, twice the explosion sprites.
  A big kill (a fifth of a side in one round, or a boss losing a chunk) drops a watched battle into slow motion for about a second
  (every effect slows with it; no white flash).
* Battle camera: Watch starts an Auto director that cuts between five slow, eased shots (establishing orbit, behind the attackers,
  low side, close on the defender or monster, high), each held ~6 s; Chase / Side / Head-on / Overhead / Orbit pick one of them.
* HUD while watching: both sides' names and strength bars, the round counter, a kill feed ("1,240 Destroyers destroyed"), damage numbers
  rising off each side as rounds land, and a VICTORY / DEFEAT banner with the loot when it ends.
* GAME_V 1082."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1082;", s); assert k == 1

# watched battles draw both squadrons larger so the ships read on screen
rep('for (const [g, sz] of [[o.ga, o.ga.userData.size], [o.gd, o.gd.userData.size]]) { g.scale.setScalar(fsC * sz);',
    'c.wk = (c.wk || 1) + ((G3 && G3.cam.cine && G3.cam.cineBattle === c ? 6 : 1) - (c.wk || 1)) * .05; /* v1082 */ for (const [g, sz] of [[o.ga, o.ga.userData.size], [o.gd, o.gd.userData.size]]) { g.scale.setScalar(fsC * sz * c.wk);')
# more explosion sprites per battle
rep('for (let i = 0; i < 14; i++) { const sp = new TH.Sprite(W.additive(boomT, 0xffffff, 0)); sp.renderOrder = 15; W.scene.add(sp); booms.push({ sp, t0: -1e9 }); }',
    'for (let i = 0; i < 28; i++) { const sp = new TH.Sprite(W.additive(boomT, 0xffffff, 0)); sp.renderOrder = 15; W.scene.add(sp); booms.push({ sp, t0: -1e9 }); } /* v1082 14 -> 28 */')
# the spectacle layer, each frame
rep('fx590Tick(W, c, o, tn, fsC, e, k, q); /* v590 */',
    'fx590Tick(W, c, o, tn, fsC, e, k, q); /* v590 */ if (!reduced) try { f82Tick(W, c, o, tn, fsC, e, k, q, aliveA, aliveD, wpos); } catch (er) {} /* v1082 */')
# slow motion: a watched battle's clock (and every effect on it) runs slower for a moment after a big kill
rep('for (const c of G.clashes.slice()) { const e = tn - c.t0, k = e / c.dur;',
    'f82HudSync(); for (const c of G.clashes.slice()) { f82Warp(c, tn); const e = tn - c.t0, k = e / c.dur;')
rep('function clashDispose(W, c) { const o = c.o; if (!o) return; fx590Free(W, o);',
    'function clashDispose(W, c) { const o = c.o; if (!o) return; fx590Free(W, o); if (o.f82) { W.scene.remove(o.f82.g); o.f82.g.traverse(m => { if (m.material) m.material.dispose(); if (m.geometry && !m.isSprite) m.geometry.dispose(); }); o.f82 = null; }')
# camera director
rep('cineBar(); } } // v188: far enough back to frame both battle lines',
    'cineBar(); } { const sh = cam.cine.m !== "free" && !cam.cdWant ? bdirShot(cam, c, a, b) : null; cam.bdW = sh ? sh.want : null; if (sh) goal = Object.assign({}, goal, sh.goal); } } // v188: far enough back to frame both battle lines')
rep('const want = cineAngle((cam.cineBattle || cam.cineGather) && cam.cine.m !== "free" ? "orbit" : cam.cine.m, cam.head || 0, cam);',
    'const want = cam.cineBattle && cam.bdW && !cam.cdWant ? cam.bdW : cineAngle((cam.cineBattle || cam.cineGather) && cam.cine.m !== "free" ? "orbit" : cam.cine.m, cam.head || 0, cam); /* v1082 the battle director */')
rep('c.lastTgt = cl.loc; c.cineHold = 1; c.cine = { m: "orbit" }; c.cineBattle = null;',
    'c.lastTgt = cl.loc; c.cineHold = 1; c.cine = { m: "auto" }; c.cineBattle = null;')
rep('${CINE_M.map(([k, l]) => `<button class="${k === m ? "on" : ""}" data-act="cineMode" data-m="${k}">${l}</button>`).join("")}',
    '${G3.cam.cineBattle || m === "auto" ? `<button class="${m === "auto" ? "on" : ""}" data-act="cineMode" data-m="auto">Auto</button>` : ""}${CINE_M.map(([k, l]) => `<button class="${k === m ? "on" : ""}" data-act="cineMode" data-m="${k}">${l}</button>`).join("")}')
# damage numbers rising off each side (2D overlay)
rep('if (k < .88 && !(G3.cam.cine && G3.cam.cineBattle === c)) label("▶ TAP TO WATCH", s[0], y0 + 18, "#bff4ff", 10);',
    'if (k < .88 && !(G3.cam.cine && G3.cam.cineBattle === c)) label("▶ TAP TO WATCH", s[0], y0 + 18, "#bff4ff", 10);\n'
    '    if (c.o.f82 && G3.cam.cine && G3.cam.cineBattle === c) { const tq = c.tw || performance.now(); ctx.save(); for (const nm of c.o.f82.nums) { const a = (tq - nm.t0) / 1600; if (a < 0 || a > 1) continue; const sp = proj(nm.p); if (!sp) continue; ctx.globalAlpha = Math.min(1, (1 - a) * 1.6); label(nm.txt, sp[0] + nm.dx, sp[1] - 18 - a * 46, nm.col, nm.big ? 20 : 15); } ctx.restore(); } /* v1082 */')

JS = r"""
/* ---------- v1082 map battles worth watching (owner: "a battle on the map looks insignificant and boring") ----------
   Spectacle on top of the v94/v590 battle: thick glowing bolts, capital-ship beams, missile volleys, shield hexes, chained explosions;
   a slow-motion beat on a big kill while you watch; an Auto camera director; and a battle HUD (names, strength, round, kill feed,
   damage numbers, the result banner with the loot). */
const F82_N = 180; const watched0 = c => !!(G3 && G3.cam.cine && G3.cam.cineBattle === c);
function f82HexTex() { if (f82HexTex.t) return f82HexTex.t; const S = 128, cv = document.createElement("canvas"); cv.width = cv.height = S; const x = cv.getContext("2d"), r = 13;
  const g = x.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2); g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(.6, "rgba(255,255,255,.25)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.strokeStyle = g; x.lineWidth = 2.2; for (let row = -1; row < 7; row++) for (let col = -1; col < 6; col++) { const cx = col * r * 1.75 + (row % 2 ? r * .87 : 0) + 8, cy = row * r * 1.5 + 8; x.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; x[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.stroke(); }
  x.globalCompositeOperation = "destination-in"; const m = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2); m.addColorStop(0, "#fff"); m.addColorStop(.75, "rgba(255,255,255,.8)"); m.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = m; x.fillRect(0, 0, S, S);
  return (f82HexTex.t = new TH.CanvasTexture(cv)); }
function f82Init(W, c) { const g = new TH.Group(); W.scene.add(g);
  const tubeM = new TH.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .85, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false });
  const tubes = new TH.InstancedMesh(new TH.CylinderGeometry(1, 1, 1, 6, 1, true), tubeM, F82_N); tubes.instanceMatrix.setUsage(TH.DynamicDrawUsage); tubes.instanceColor = new TH.InstancedBufferAttribute(new Float32Array(F82_N * 3), 3); tubes.count = 0; tubes.frustumCulled = false; tubes.renderOrder = 14; g.add(tubes);
  const gt = W.glow.trc || (W.glow.trc = glowTex("255,255,255", 1)), ht = f82HexTex(), sp = (tex, col) => { const s0 = new TH.Sprite(W.additive(tex, col, 0)); s0.renderOrder = 15; g.add(s0); return s0; };
  const mis = []; for (let i = 0; i < 18; i++) mis.push({ hd: sp(gt, 0xfff0d0), tr: [sp(gt, 0xffa050), sp(gt, 0xff7a30), sp(gt, 0xff5a20), sp(gt, 0xcc4a20)], t0: -1e9, a: new TH.Vector3(), b: new TH.Vector3(), m: new TH.Vector3(), hit: 1 });
  const hx = []; for (let i = 0; i < 12; i++) hx.push({ sp: sp(ht, 0x6fd0ff), t0: -1e9, p: new TH.Vector3(), s: 1 });
  const fl = []; for (let i = 0; i < 24; i++) fl.push({ sp: sp(gt, 0xffe2a8), t0: -1e9, p: new TH.Vector3(), s: 1 });
  return { g, tubes, mis, hx, fl, beams: [], mi: 0, hi: 0, fi: 0, nB: 0, nM: 0, chain: [], nums: [], feed: [], ri: -2, fa: 1, fd: 1 }; }
function f82Flak(f, p, s, tn) { for (let i = 0; i < 3; i++) { const q = f.fl[(f.fi++) % f.fl.length]; q.t0 = tn + i * 70; q.p.copy(p).add(new TH.Vector3((Math.random() - .5) * s, (Math.random() - .5) * s, (Math.random() - .5) * s)); q.s = s * (.5 + Math.random() * .6); } }
function f82Hex(f, p, s, tn, col) { const h = f.hx[(f.hi++) % f.hx.length]; h.t0 = tn; h.p.copy(p); h.s = s; h.sp.material.color.setHex(col || 0x6fd0ff); }
/* slow motion: move this battle's clock (and every effect's start time) forward by the time we hold back */
function f82Warp(c, tn) { const last = c.tl == null ? tn : c.tl; c.tl = tn; const want = c.slowT && tn < c.slowT ? .32 : 1; c.ts = c.ts == null ? 1 : c.ts + (want - c.ts) * (want < c.ts ? .35 : .06);
  const d = (tn - last) * (1 - c.ts); c.tw = tn; if (!(d > 0) || !c.o) return; c.t0 += d; const o = c.o, sh = a => { if (a) for (const x of a) if (x && x.t0 != null) x.t0 += d; };
  sh(o.bl); sh(o.booms); if (o.f5) { sh(o.f5.rings); sh(o.f5.sparks); } if (o.f82) { sh(o.f82.mis); sh(o.f82.hx); sh(o.f82.fl); sh(o.f82.beams); sh(o.f82.chain); sh(o.f82.nums); o.f82.nB += d; o.f82.nM += d; } }
const F82_T = {}; const f82V = () => F82_T.v || (F82_T.v = { a: new TH.Vector3(), b: new TH.Vector3(), m: new TH.Vector3(), d: new TH.Vector3(), q: new TH.Quaternion(), s: new TH.Vector3(), x: new TH.Matrix4(), up: new TH.Vector3(0, 1, 0), c: new TH.Color() });
function f82Tick(W, c, o, tn, fsC, e, k, q, aliveA, aliveD, wpos) {
  c.q82 = (c.q82 || new TH.Vector3()).set(q.x, q.y, q.z); const f = o.f82 || (o.f82 = f82Init(W, c)), V = f82V(), live = k < .86, cam = W.camera, big = !!(o.boss || o.bx), watched = !!(G3 && G3.cam.cine && G3.cam.cineBattle === c);
  const tgtPt = (out) => { if (aliveD.length && !big) return wpos(o.gd, aliveD[(Math.random() * aliveD.length) | 0], out); const r = big ? (o.boss ? bossR(c.loc) * .35 : fsC * 2.2) : fsC; return out.set(q.x + (Math.random() - .5) * r, q.y + (Math.random() - .3) * r * .6, q.z + (Math.random() - .5) * r); };
  // 1) heavy beams from the capital ships, every ~1.1 s (both sides when the defender is a fleet)
  if (live && tn > f.nB && aliveA.length) { f.nB = tn + 900 + Math.random() * 500; const fromA = big || !aliveD.length || Math.random() < .6, ss = fromA ? aliveA : aliveD;
    if (ss.length) { const a = wpos(fromA ? o.ga : o.gd, ss[(Math.random() * ss.length) | 0], new TH.Vector3()), b = new TH.Vector3(); if (fromA) tgtPt(b); else wpos(o.ga, aliveA[(Math.random() * aliveA.length) | 0], b);
      f.beams.push({ a, b, t0: tn, life: 760, col: fromA ? (c.you === "a" ? [.35, .95, 1] : [1, .3, .25]) : (c.you === "a" ? [1, .5, .2] : [.35, .95, 1]), w: fsC * (big ? .11 : .065) }); } }
  f.beams = f.beams.filter(bm => tn - bm.t0 < bm.life);
  // 2) missile volleys on smoke trails, arcing up and over
  if (live && tn > f.nM && aliveA.length) { f.nM = tn + 700 + Math.random() * 600; for (let j = 0; j < 2 + (Math.random() * 2 | 0); j++) { const m = f.mis[(f.mi++) % f.mis.length]; wpos(o.ga, aliveA[(Math.random() * aliveA.length) | 0], m.a); tgtPt(m.b); m.m.copy(m.a).add(m.b).multiplyScalar(.5); m.m.y += m.a.distanceTo(m.b) * (.25 + Math.random() * .2); m.m.x += (Math.random() - .5) * fsC * 3; m.m.z += (Math.random() - .5) * fsC * 3; m.t0 = tn + j * 90; m.hit = 0; m.life = 850 + Math.random() * 300; } }
  const bez = (m, u, out) => { const v = 1 - u; return out.set(v * v * m.a.x + 2 * v * u * m.m.x + u * u * m.b.x, v * v * m.a.y + 2 * v * u * m.m.y + u * u * m.b.y, v * v * m.a.z + 2 * v * u * m.m.z + u * u * m.b.z); };
  for (const m of f.mis) { const u = (tn - m.t0) / (m.life || 900); if (u < 0 || u > 1) { m.hd.material.opacity = 0; m.tr.forEach(t => t.material.opacity = 0); if (u > 1 && !m.hit) { m.hit = 1; if (o.boom) { const b0 = o.booms.find(x => tn - x.t0 > 700); if (b0) { b0.t0 = tn; b0.sp.position.copy(m.b); b0.big = 0; b0.hs = fsC * (big ? 1.4 : .9); } } f82Flak(f, m.b, fsC * .8, tn); if (big && Math.random() < .6) f82Hex(f, m.b, fsC * (o.boss ? 3 : 2.2), tn); } continue; }
    bez(m, u, m.hd.position); m.hd.material.opacity = 1; m.hd.scale.setScalar(fsC * .32); m.tr.forEach((t, i) => { const ut = u - (i + 1) * .045; if (ut < 0) { t.material.opacity = 0; return; } bez(m, ut, t.position); t.material.opacity = .55 * (1 - i / 4); t.scale.setScalar(fsC * (.28 + i * .07)); }); }
  // 3) thick glowing tubes: every bolt and beam
  let n = 0; const put = (a, b, w, col) => { if (n >= F82_N) return; V.d.subVectors(b, a); const L = V.d.length(); if (L < 1e-4) return; V.q.setFromUnitVectors(V.up, V.d.multiplyScalar(1 / L)); V.m.copy(a).add(b).multiplyScalar(.5); V.s.set(w, L, w); V.x.compose(V.m, V.q, V.s); f.tubes.setMatrixAt(n, V.x); V.c.setRGB(col[0], col[1], col[2]); f.tubes.setColorAt(n, V.c); n++; };
  const bw = fsC * (o.boss ? .05 : .03);
  for (const b of o.bl) { const s0 = (tn - b.t0) / 320, s1 = Math.min(1, s0 + (b.L ? Math.min(.22, (o.boss ? 11 : 3.5) / b.L) : .22)); if (s0 < 0 || s0 > 1) continue; V.a.copy(b.a).lerp(b.b, s0); V.b.copy(b.a).lerp(b.b, s1); put(V.a, V.b, bw, [b.col[0] * .8, b.col[1] * .8, b.col[2] * .8]);
    if (!b.f82 && tn - b.t0 > 290) { b.f82 = 1; if (Math.random() < (big ? .45 : .22)) f82Hex(f, b.b, fsC * (big ? (o.boss ? 2.6 : 1.8) : .9), tn); } }
  for (const bm of f.beams) { const a = (tn - bm.t0) / bm.life, grow = Math.min(1, a / .12), fade = a > .75 ? 1 - (a - .75) / .25 : 1, w = bm.w * (.75 + .25 * Math.sin(tn * .05)) * fade; V.b.copy(bm.a).lerp(bm.b, grow); put(bm.a, V.b, w, bm.col); put(bm.a, V.b, w * .35, [1, 1, 1]);
    if (grow >= 1 && !bm.f82) { bm.f82 = 1; f82Flak(f, bm.b, fsC * (big ? 1.3 : .8), tn); f82Hex(f, bm.b, fsC * (big ? (o.boss ? 3.2 : 2.2) : 1.1), tn, big ? 0x6fd0ff : 0x9fe6ff); } }
  f.tubes.count = n; f.tubes.instanceMatrix.needsUpdate = true; if (f.tubes.instanceColor) f.tubes.instanceColor.needsUpdate = true;
  // 4) shield hexes and flak puffs
  for (const h of f.hx) { const a = (tn - h.t0) / 420; if (a < 0 || a > 1) { h.sp.material.opacity = 0; continue; } h.sp.position.copy(h.p); h.sp.scale.setScalar(h.s * (.7 + a * .5)); h.sp.material.opacity = (1 - a) * .9; }
  for (const p0 of f.fl) { const a = (tn - p0.t0) / 380; if (a < 0 || a > 1) { p0.sp.material.opacity = 0; continue; } p0.sp.position.copy(p0.p); p0.sp.scale.setScalar(p0.s * (.4 + a * 1.2)); p0.sp.material.opacity = (1 - a) * .9; }
  // 5) the round lands: chained explosions, damage numbers, the kill feed, and a slow-motion beat on a big kill
  if (c.ri !== f.ri && c.ri >= 0) { const rs = c.rounds, pa = c.ri > 0 ? rs[c.ri - 1] : { a: c.a, d: c.d }, nw = rs[c.ri], N0 = { a: c.nA, d: c.nD }; f.ri = c.ri; let bigKill = false;
    for (const sd of ["a", "d"]) { let lost = 0; const per = []; for (const u in pa[sd] || {}) { const l = Math.max(0, (+pa[sd][u] || 0) - (+((nw[sd] || {})[u]) || 0)); if (l > 0) { lost += l; per.push([u, l]); } }
      if (!lost) continue; const ref = sd === "a" ? o.ga.position : (o.boss || o.bx ? new TH.Vector3(q.x, q.y, q.z) : o.gd.position), mine = sd === c.you;
      f.nums.push({ p: ref.clone().add(new TH.Vector3(0, fsC * (big && sd === "d" ? 3 : 1.4), 0)), t0: tn, txt: "−" + fmt(Math.round(lost)), col: mine ? "#ff8a7a" : "#ffe08a", dx: (Math.random() - .5) * 30, big: lost / Math.max(1, N0[sd]) > .15 });
      per.sort((x, y) => y[1] - x[1]).slice(0, 2).forEach(([u, l]) => f.feed.unshift({ t: tn, side: sd, txt: `${fmt(Math.round(l))} ${SH[u] ? SH[u].n + (Math.round(l) === 1 ? "" : "s") : u} ${big && sd === "d" ? "hull lost" : "destroyed"}`, mine }));
      if (lost / Math.max(1, N0[sd]) >= .2) bigKill = true;
      for (let j = 0; j < (big && sd === "d" ? 4 : 3); j++) f.chain.push({ t0: tn + 110 + j * 150, p: ref.clone().add(new TH.Vector3((Math.random() - .5) * fsC * (big ? 4 : 2), (Math.random() - .5) * fsC, (Math.random() - .5) * fsC * (big ? 4 : 2))), s: fsC * (big && sd === "d" ? 2.2 : 1.3) }); }
    f.feed = f.feed.slice(0, 4); if (bigKill && watched) c.slowT = tn + 1150; }
  f.chain = f.chain.filter(x => { if (tn < x.t0) return true; const b0 = o.booms.find(y => tn - y.t0 > 700); if (b0) { b0.t0 = tn; b0.sp.position.copy(x.p); b0.big = 1; b0.hs = x.s; } f82Flak(f, x.p, x.s * .6, tn); return false; });
  f.nums = f.nums.filter(x => tn - x.t0 < 1600);
  if (watched) f82Hud(c, tn, k); }
/* the HUD while you watch a battle */
function f82HudSync() { const cb = G3 && G3.cam && G3.cam.cine ? G3.cam.cineBattle : null, el = document.getElementById("bhud"); if (el && (!cb || !cb.o || view !== "galaxy")) el.remove(); }
function f82Hud(c, tn, k) { if (f82Hud.t && tn - f82Hud.t < 140 && !(k > .88 && !f82Hud.end)) return; f82Hud.t = tn; let el = document.getElementById("bhud");
  if (!el) { el = document.createElement("div"); el.id = "bhud"; el.innerHTML = `<div class="bh-top"><div class="bh-s a"><b></b><i><s></s></i><small></small></div><div class="bh-r"></div><div class="bh-s d"><b></b><i><s></s></i><small></small></div></div><div class="bh-feed"></div><div class="bh-ban" hidden><b></b><span></span></div>`; document.getElementById("app").appendChild(el); f82Hud.end = 0; }
  const rp = (S.reports || []).find(x => x.id === c.rep) || null, an = rp ? (c.you === "a" ? S.homeName : rp.aName) : (c.you === "a" ? S.homeName : "Attackers"), dn = rp ? rp.dName : c.loc && c.loc.name ? c.loc.name : "Defenders";
  const ca = "#" + new TH.Color(c.aCol).getHexString(), cd = "#" + new TH.Color(c.dCol).getHexString(), N = c.rounds.length, ri = Math.max(1, (c.ri || 0) + 1), fa = clamp(c.fa == null ? 1 : c.fa, 0, 1), fd = clamp(c.fd == null ? 1 : c.fd, 0, 1);
  const sides = el.querySelectorAll(".bh-s"); [[sides[0], an, fa, ca, c.nA], [sides[1], dn, fd, cd, c.nD]].forEach(([d, nm, fr, col, n0]) => { d.querySelector("b").textContent = nm; const s0 = d.querySelector("s"); s0.style.width = Math.round(fr * 100) + "%"; s0.style.background = col; d.querySelector("small").textContent = c.o && (c.o.boss || c.o.bx) && d === sides[1] ? `${Math.round(fr * 100)}% hull` : `${fmt(Math.round(n0 * fr))} ships`; });
  el.querySelector(".bh-r").textContent = k > .88 ? "FINAL" : N ? `ROUND ${ri}/${N}` : "⚔";
  const fe = c.o && c.o.f82 ? c.o.f82.feed : []; el.querySelector(".bh-feed").innerHTML = fe.filter(x => tn - x.t < 6000).map(x => `<div class="${x.mine ? "mine" : "foe"}">${esc(x.txt)}</div>`).join("");
  if (k > .88 && !f82Hud.end) { f82Hud.end = 1; const ban = el.querySelector(".bh-ban"), win = c.winner === c.you, L = rp && rp.loot && Object.values(rp.loot).some(v => v > 0) ? rp.loot : null;
    ban.className = "bh-ban " + (c.winner === "draw" ? "draw" : !c.you ? "over" : win ? "win" : "lose"); ban.querySelector("b").textContent = c.winner === "draw" ? "STALEMATE" : !c.you ? "BATTLE OVER" : win ? "VICTORY" : "DEFEAT";
    ban.querySelector("span").innerHTML = win && L ? `Loot · ${costHTML(L)}` : win ? "The field is ours, Commander." : c.you ? "Fall back and regroup." : ""; ban.hidden = false; } }
/* the battle director: five slow shots, eased; Auto cycles them, the angle buttons pick one */
function bdirShot(cam, c, a, b) { if (c.o && c.o.bx && c.q82) b = c.q82; const m = cam.cine.m, sh = m === "auto" ? Math.floor((performance.now() - (c.t0 || 0)) / 6000) % 5 : { orbit: 0, chase: 1, side: 2, front: 3, top: 4 }[m]; if (sh == null) return null;
  const L = Math.max(4, a.distanceTo(b)), big = !!(c.o && (c.o.boss || c.o.bx)), thAB = Math.atan2(a.z - b.z, a.x - b.x), dr = (performance.now() - (c.t0 || 0)) * .00003;
  const mid = { tx: (a.x + b.x) / 2, ty: (a.y + b.y) / 2, tz: (a.z + b.z) / 2 }, lr = (u) => ({ tx: a.x + (b.x - a.x) * u, ty: a.y + (b.y - a.y) * u, tz: a.z + (b.z - a.z) * u });
  const pa = c.o && c.o.ga ? c.o.ga.position : a, sz = Math.max(1.2, (c.o && c.o.bx && c.o.bx.r) || (c.o && c.o.boss ? bossR(c.loc) * .5 : 0)), at = { tx: pa.x, ty: pa.y, tz: pa.z }, bt = { tx: b.x, ty: b.y, tz: b.z };
  const S0 = [[mid, L * (big ? 2.4 : 1.4), thAB + 1.15 + dr, 1.04], [at, big ? L * .9 : 2.6, thAB + .35, 1.16], [mid, L * (big ? 1.7 : .95), thAB + Math.PI / 2 + dr, 1.15], [bt, big ? sz * 3.2 : 2.8, thAB + .75, 1.08], [mid, L * (big ? 2.1 : 1.5), thAB - .85, .55]][sh];
  return { goal: Object.assign({}, S0[0], { dist: clamp(S0[1], 1.8, big ? 500 : 110) }), want: { th: S0[2], ph: S0[3] } }; }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
#bhud{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:40;pointer-events:none;font-family:Oxanium,sans-serif;padding:0 10px}
#bhud .bh-top{display:flex;align-items:center;gap:8px;background:linear-gradient(180deg,rgba(4,8,18,.78),rgba(4,8,18,.35));border:1px solid rgba(140,180,255,.18);border-radius:12px;padding:7px 10px}
#bhud .bh-s{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}#bhud .bh-s.d{text-align:right}
#bhud .bh-s b{font-size:.78rem;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.02em}
#bhud .bh-s i{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}#bhud .bh-s.d i{transform:scaleX(-1)}
#bhud .bh-s s{display:block;height:100%;text-decoration:none;border-radius:4px;transition:width .5s ease;box-shadow:0 0 10px currentColor}
#bhud .bh-s small{font-size:.66rem;color:#b9c6e0}
#bhud .bh-r{flex:none;font-weight:800;font-size:.72rem;color:#ffd66a;letter-spacing:.08em;padding:3px 8px;border:1px solid rgba(255,214,106,.4);border-radius:8px;background:rgba(40,30,0,.4)}
#bhud .bh-feed{margin-top:8px;display:flex;flex-direction:column;gap:3px;align-items:flex-start}
#bhud .bh-feed div{font-size:.72rem;font-weight:700;padding:3px 8px;border-radius:6px;background:rgba(0,0,0,.55);animation:bhin .35s ease}
#bhud .bh-feed .foe{color:#ffe08a;border-left:3px solid #ffd66a}#bhud .bh-feed .mine{color:#ffb0a6;border-left:3px solid #ff6a5a}
@keyframes bhin{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
#bhud .bh-ban{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);text-align:center;animation:bhban .8s cubic-bezier(.2,.9,.3,1.2)}
#bhud .bh-ban b{display:block;font-size:2.6rem;font-weight:900;letter-spacing:.12em;text-shadow:0 0 24px currentColor,0 3px 0 rgba(0,0,0,.6)}
#bhud .bh-ban span{display:inline-block;margin-top:6px;font-size:.85rem;color:#fff;background:rgba(0,0,0,.6);padding:5px 12px;border-radius:999px}
#bhud .bh-ban.win b{color:#7be39a}#bhud .bh-ban.lose b{color:#ff6b5a}#bhud .bh-ban.draw b,#bhud .bh-ban.over b{color:#ffd66a}
@keyframes bhban{from{opacity:0;transform:translate(-50%,-50%) scale(.6)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@media (prefers-reduced-motion:reduce){#bhud .bh-feed div,#bhud .bh-ban{animation:none}}`; document.head.appendChild(st); } catch (e) {} }, 0);
"""
rep("function drawClashes(W, t, T) {", JS + "\nfunction drawClashes(W, t, T) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1082")
