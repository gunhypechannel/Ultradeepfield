/* ---------- v981 the Anima showdown remastered (owner: "what else can we do to make anima fight scarier and more convincing, align and sync
   his attacks better and his face seems pixelated still, want his chains to look better and more convincing, match and have similar link
   pattern", then "Build it all") ----------
   1. Every painting of him knows its own anatomy (AN_LM): his eyes, his mouth, his crown, his halo, his heart, his hands, and the paths of
      the chains painted round him. The game reads where each painting is actually drawn this frame (through the same sway and breath it is
      drawn with), so everything below sits on the painted features.
   2. His attacks come out of him: each attack starts at its own part of his body (Halo Lance from the halo, Crown Lances and Judgment Rain
      from the crown, Glyph Prison and the eye strikes from his eyes, Chain Crush and Shattered Bonds out of the chains, Dimensional Roar and
      the Scream from his mouth, Ring of Ages from his heart). Light gathers there first, his eyes flare, the painting jolts as it strikes.
   3. The chains are forged links now, shaded like the painted ones: long gold links, alternately face-on with a dark eye and edge-on, lit
      from above, dark in their shadows, a faint rune glowing in every few; they hang with a real sag and tremble under strain. Light runs
      along the painted chains; when the chains strain they glow red-hot and spark; when he breaks free they snap and the links fall.
   4. Scarier: each fight opens in darkness with only his eyes burning, then he fades in; his eyes glow and follow your fleet; a slow
      heartbeat that quickens at each turning point; the view creeps in on his face; the edges of the screen darken; lightning crawls behind
      him once he is enraged; when he breaks free the light goes blood red, the screen cracks and embers fall.
   5. His faces are sharp: a close-up of each face (and the judge's chest) upscaled separately and drawn over the painting in exactly the
      same place, with the same sway, so it stays sharp when the camera is close. */
const AN_LM = {
  /* x, y as fractions of the painting; eyes, mouth, crown, halo [x, y, r], heart, hands, the painted chains (polylines), the hue of his eyes */
  su: { eyes: [[.477, .187]], mouth: [.43, .23], crown: [.52, .11], halo: [.53, .18, .11], heart: [.40, .43], hands: [[.43, .63]], eye: "190,230,255",
    chains: [[[.02, .84], [.25, .71], [.48, .735], [.75, .77], [.99, .87]], [[.40, .99], [.58, .86], [.78, .75], [.99, .73]]] },
  sl: { eyes: [[.407, .286], [.458, .281]], mouth: [.433, .346], crown: [.43, .16], halo: [.43, .3, .2], heart: [.43, .5], hands: [[.12, .58]], eye: "255,120,40",
    chains: [[[.01, .27], [.22, .17], [.5, .0]], [[.46, .0], [.45, .12]], [[.86, .0], [.99, .09]]] },
  up: { eyes: [[.475, .31], [.538, .293]], mouth: [.506, .353], crown: [.5, .14], halo: [.5, .25, .3], heart: [.487, .465], hands: [[.25, .6], [.75, .5]], eye: "200,235,255",
    chains: [[[.22, .68], [.18, .85], [.15, .99]], [[.88, .62], [.86, .8], [.84, .99]]] },
  inf: { eyes: [[.335, .45], [.47, .44]], mouth: [.415, .593], crown: [.374, .33], halo: [.4, .45, .25], heart: [.42, .85], hands: [[.05, .45], [.85, .62]], eye: "255,150,40",
    chains: [[[.12, .0], [.08, .18], [.05, .33]], [[.27, .0], [.24, .12], [.22, .18]], [[.81, .0], [.83, .08]], [[.95, .0], [.99, .06]]] },
  se: { eyes: [[.465, .085]], mouth: [.44, .1], crown: [.5, .045], halo: [.5, .09, .1], heart: [.42, .2], hands: [[.44, .3]], eye: "190,230,255",
    chains: [[[.02, .6], [.3, .48], [.55, .4], [.95, .32]], [[.3, .33], [.5, .42], [.7, .5]]] },
  aw: { eyes: [[.455, .135], [.515, .135]], mouth: [.49, .165], crown: [.48, .05], halo: [.48, .12, .12], heart: [.48, .25], hands: [[.06, .78], [.73, .93]], eye: "200,235,255",
    chains: [[[.0, .47], [.25, .4], [.45, .33]], [[.72, .35], [.85, .5], [1.0, .6]], [[.3, .55], [.27, .7]], [[.75, .55], [.78, .7]]] }
};
/* the sharp close-ups (art/an/d/<k>.webp), each the box of the painting it covers; the edges fade so they sit into the painting unseen */
const AN_DET = { su: [["su_face", .30, .02, .68, .38], ["su_body", .26, .34, .64, .72]], sl: [["sl_face", .20, .08, .70, .58]], up: [["up_face", .30, .06, .68, .50]],
  inf: [["inf_face", .22, .22, .66, .78]], se: [["se_judge", .34, .0, .64, .22]], aw: [["aw_judge", .34, .0, .64, .24]] };
const AN_DETI = {};
function anDetImg(k) { let o = AN_DETI[k]; if (o) return o.ok ? o.im : null; o = AN_DETI[k] = { ok: 0, im: new Image() }; o.im.onload = () => { o.ok = 1; }; o.im.src = "art/an/d/" + k + ".webp"; return null; }
/* which painting an image is, by its size (the two tall ones by the fight's own painting) */
function anPicK(im, b) { const w = im.width, h = im.height; if (w === 1600 && h === 1432) return "su"; if (w === 1600 && h === 1482) return "sl"; if (w === 1410 && h === 1260) return "up"; if (w === 1600 && h === 1160) return "inf";
  if (w === 1600 && h === 2132) return b && b.pnb && b.pnb.F && b.pnb.F[0] === "anima_awakened" ? "aw" : "se"; return null; }
const anIsFight = b => { try { const k = epicKey(b); return k === "anU" || k === "anI" || !!anbInit(b); } catch (e) { return false; } };
/* 1. where the painting is drawn: recorded from inside the painting's own draw, and the sharp close-ups drawn there with it */
{ const a0 = aliveDraw; aliveDraw = function (ctx, D0, im, x, y, w, h, b, t, lo) { const k = anPicK(im, b); if (!k) return a0(ctx, D0, im, x, y, w, h, b, t, lo);
    if (b.anPicT !== t) { b.anPicT = t; b.anPics = []; }
    /* the view creeps in on his face as the fight goes on */
    const L = AN_LM[k], f = L.eyes[0], pr = clamp(b.anT01 || 0, 0, 1), zk = 1 + .06 * pr, fx = x + w * f[0], fy = y + h * f[1];
    ctx.save(); ctx.translate(fx, fy); ctx.scale(zk, zk); ctx.translate(-fx, -fy);
    let rec = null, det = 0; const iw = im.width, ih = im.height;
    const drawDet = c => { if (det) return; det = 1; const gc = c.globalCompositeOperation, ga = c.globalAlpha; c.globalCompositeOperation = "source-over"; c.globalAlpha = rec ? rec.a : ga; for (const [dk, x0, y0, x1, y1] of AN_DET[k] || []) { const di = anDetImg(dk); if (!di) continue; D0.call(c, di, x + x0 * w, y + y0 * h, (x1 - x0) * w, (y1 - y0) * h); } c.globalCompositeOperation = gc; c.globalAlpha = ga; };
    const D1 = function (...A) { if (!rec) { rec = { k, im, x, y, w, h, M: this.getTransform(), a: this.globalAlpha }; b.anPics.push(rec); }
      const lit = this.globalCompositeOperation === "lighter"; if (lit && !det) drawDet(this);
      const r = D0.apply(this, A); if (!lit && (A.length === 5 || (A.length === 9 && A[2] + A[4] >= ih - 1.5))) drawDet(this); return r; };
    try { return a0(ctx, D1, im, x, y, w, h, b, t, lo); } finally { ctx.restore(); } }; }
/* a point of the painting, in the drawing's coordinates now */
function anPt(b, ctx, k, p) { const R = (b.anPics || []).find(r => r.k === k) || (b.anPics || [])[0]; if (!R) return null; const X = R.x + p[0] * R.w, Y = R.y + p[1] * R.h, M = R.M, dx = M.a * X + M.c * Y + M.e, dy = M.b * X + M.d * Y + M.f;
  try { const I = ctx.getTransform().invertSelf(); return { x: I.a * dx + I.c * dy + I.e, y: I.b * dx + I.d * dy + I.f }; } catch (e) { return { x: dx, y: dy }; } }
function anMain(b) { const P = b.anPics || []; let best = null; for (const r of P) if (!best || r.a > best.a) best = r; return best; }
/* 2. the forged chain: link sprites shaded like the painted chains, cached by size */
const AN_LINKS = {};
function anLinkSpr(s, edge, hot) { const q = Math.max(4, Math.round(s)), key = q + (edge ? "e" : "f") + (hot ? "h" : ""); let c = AN_LINKS[key]; if (c) return c;
  const L = q * 1.7, Hh = edge ? q * .36 : q * .82, pad = 3; c = document.createElement("canvas"); c.width = Math.ceil(L + pad * 2); c.height = Math.ceil(Hh + pad * 2); const x = c.getContext("2d"), cx = c.width / 2, cy = c.height / 2;
  const g = x.createLinearGradient(0, cy - Hh / 2, 0, cy + Hh / 2); if (hot) { g.addColorStop(0, "#fff0c0"); g.addColorStop(.35, "#ffb040"); g.addColorStop(.75, "#d2410e"); g.addColorStop(1, "#4a0d04"); } else { g.addColorStop(0, "#fff0b8"); g.addColorStop(.3, "#e8b64e"); g.addColorStop(.7, "#9a6620"); g.addColorStop(1, "#3a2208"); }
  x.fillStyle = g; x.strokeStyle = hot ? "#3a0802" : "#241304"; x.lineWidth = Math.max(1, q * .07);
  const rr = (w, h) => { x.beginPath(); const r = Math.min(h / 2, w / 2); x.moveTo(cx - w / 2 + r, cy - h / 2); x.arcTo(cx + w / 2, cy - h / 2, cx + w / 2, cy + h / 2, r); x.arcTo(cx + w / 2, cy + h / 2, cx - w / 2, cy + h / 2, r); x.arcTo(cx - w / 2, cy + h / 2, cx - w / 2, cy - h / 2, r); x.arcTo(cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2, r); x.closePath(); };
  rr(L, Hh); x.fill(); x.stroke();
  if (!edge) { x.save(); x.globalCompositeOperation = "destination-out"; rr(L * .6, Hh * .36); x.fill(); x.restore(); rr(L * .6, Hh * .36); x.lineWidth = Math.max(1, q * .05); x.strokeStyle = hot ? "#5a1004" : "#2a1606"; x.stroke(); }
  x.globalAlpha = .7; x.strokeStyle = hot ? "#fff6d8" : "#fff3c8"; x.lineWidth = Math.max(1, q * .06); x.beginPath(); x.moveTo(cx - L * .32, cy - Hh * .38); x.lineTo(cx + L * .28, cy - Hh * .38); x.stroke();
  return AN_LINKS[key] = c; }
let AN_CH = { strain: 0, hot: 0, rec: null, t: 0 };   /* set by the Anima fight each frame: how hard the chains pull, how hot they burn; where they were drawn */
function anLinkDraw(ctx, s, edge, hot) { const c = anLinkSpr(s, edge, hot); ctx.drawImage(c, -c.width / 2, -c.height / 2); }
/* the chain between two points: a catenary sag, links alternately face-on and edge-on, trembling under strain */
anLinks = function (ctx, x0, y0, x1, y1, s, a, ph) { if (AN_CH.rec) AN_CH.rec.push([x0, y0, x1, y1, s]); if (AN_CH.gone) return;
  const L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; const sp = s * 1.25, n = Math.max(2, Math.floor(L / sp)), sag = L * (.05 + .03 * (1 - AN_CH.strain)), t = AN_CH.t || 0, st = AN_CH.strain, hot = AN_CH.hot > .5;
  const nx = -(y1 - y0) / L, ny = (x1 - x0) / L, P = u => { const sg = 4 * u * (1 - u) * sag, j = st * s * .12 * Math.sin(t * .045 + u * 19); return [x0 + (x1 - x0) * u + nx * j, y0 + (y1 - y0) * u + sg + ny * j]; };
  ctx.save(); ctx.globalAlpha = a; const sc = s / Math.max(4, Math.round(s));
  for (let j = 0; j < n; j++) { const u = (j + .5 + (ph || 0) % 1) / n, [x, y] = P(u), [xa, ya] = P(Math.max(0, u - .02)), [xb, yb] = P(Math.min(1, u + .02)); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(yb - ya, xb - xa)); ctx.scale(sc, sc); anLinkDraw(ctx, s, j % 2 === 1, hot); ctx.restore(); }
  /* a rune glowing in every fifth link, brighter under strain; the hot chain glows along its length */
  ctx.globalCompositeOperation = "lighter"; for (let j = 2; j < n; j += 5) { const [x, y] = P((j + .5) / n); ctx.globalAlpha = a * (.25 + .35 * st + .15 * Math.sin(t * .004 + j)); ctx.drawImage(glowSprite(hot ? "rgba(255,110,30,1)" : "rgba(255,210,120,1)"), x - s * 1.2, y - s * 1.2, s * 2.4, s * 2.4); }
  if (AN_CH.hot > 0) for (let j = 0; j < n; j += 2) { const [x, y] = P((j + .5) / n); ctx.globalAlpha = a * AN_CH.hot * (.35 + .25 * Math.sin(t * .02 + j * 1.7)); ctx.drawImage(glowSprite("rgba(255,80,20,1)"), x - s * 1.4, y - s * 1.4, s * 2.8, s * 2.8); }
  ctx.restore(); };
/* 3. his heartbeat: two low thumps, slow, quickening at each turning point */
function anBeat() { try { if (!SFX.ok()) return; const c = AU.ctx, out = AU.sfx || AU.master; if (!out) return; const t0 = c.currentTime;
    for (const [dt, f0, pk] of [[0, 62, .55], [.26, 52, .38]]) { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(f0, t0 + dt); o.frequency.exponentialRampToValueAtTime(30, t0 + dt + .2);
      g.gain.setValueAtTime(0, t0 + dt); g.gain.linearRampToValueAtTime(pk * (SFX.att || 1), t0 + dt + .02); g.gain.exponentialRampToValueAtTime(.001, t0 + dt + .32); o.connect(g); g.connect(out); o.start(t0 + dt); o.stop(t0 + dt + .36); } } catch (e) {} }
/* where each attack comes from */
const AN_FROM = { seals: "eyes", halo: "halo", rain: "crown", lances: "crown", throw: "heart", wheel: "halo", crush: "chain", serpents: "chain", shards: "chain", wave: "mouth", nova: "mouth",
  eye: "eyes", judge: "eyes", claw: "hands", sweep: "eyes", pull: "hands", crack: "eyes", arcs: "crown", roots: "hands", wall: "heart" };
function anFrom(b, ctx, part) { const R = anMain(b); if (!R) return null; const L = AN_LM[R.k]; let p;
  if (part === "eyes") { const E = L.eyes; p = [E.reduce((s, e) => s + e[0], 0) / E.length, E.reduce((s, e) => s + e[1], 0) / E.length]; }
  else if (part === "chain") { const C = L.chains[0]; p = C[Math.floor(C.length / 2)]; } else if (part === "hands") p = L.hands[0]; else if (part === "halo") p = L.halo; else p = L[part] || L.eyes[0];
  return anPt(b, ctx, R.k, p); }
/* the epic moves: each drawn from its own part of his body */
{ const d0 = bmvDraw; bmvDraw = function (ctx, b, scr, T, W, H, d, lo, t) { const k = epicKey(b); if ((k !== "anU" && k !== "anI") || !b.anPics || !b.anPics.length) return d0(ctx, b, scr, T, W, H, d, lo, t);
    const all = b.bmA || [], box = b.wbBox; let r;
    try { for (const m of all) { const u = (T - m.t0) / (BMV_DUR[m.a] || 2.5); if (u < -.05 || u > 1.15) continue; const p = anFrom(b, ctx, AN_FROM[m.a] || "eyes"); b.bmA = [m]; b.wbBox = p ? { cx: p.x, cy: p.y, aw: W * .6, ah: W * .3 } : box; r = d0(ctx, b, scr, T, W, H, d, lo, t); }
    } finally { b.bmA = all; b.wbBox = box; } return r; }; }
/* the siege's own attacks (his twelve, the objectives' moves) start at his eyes, hands, mouth or crown as well */
{ const p0 = pnAtkDraw; pnAtkDraw = function (ctx, b, scr, T, W, d, lo, t, H) { const A = b.pnb; if (!A || !A.F || A.F[5] !== "an" || !b.anPics || !b.anPics.length) return p0(ctx, b, scr, T, W, d, lo, t, H);
    let cur = null; for (const m of A.ev || []) { const e = T - m.t0; if (e >= 0 && e <= PN_TEL + PN_HIT && (!cur || m.t0 > cur.t0)) cur = m; }
    const s0 = A.src, p = anFrom(b, ctx, AN_FROM[cur && cur.fx] || "eyes"); if (p) A.src = { x: p.x, y: p.y }; try { return p0(ctx, b, scr, T, W, d, lo, t, H); } finally { A.src = s0; } }; }
{ const q0 = anAtkDraw; anAtkDraw = function (ctx, b, scr, T, W, d, lo, t, H) { const A = b.anb; if (A && b.anPics && b.anPics.length) { const p = anFrom(b, ctx, "eyes"); if (p) A.eye = { x: p.x, y: p.y }; } return q0(ctx, b, scr, T, W, d, lo, t, H); }; }
/* 4. the presence: drawn over his painting, under the fight */
function anPresence(ctx, b, W, H, t, T, d, lo) { const R = anMain(b); if (!R) return; const L = AN_LM[R.k], end = b.end || 20, [tp1, tp2] = tshTP(b), m0 = Math.min(W, H), S = b.anS || (b.anS = { beat: 0, bolts: [], emb: [], snap: null });
  const g = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const free = T >= tp2, angry = T >= tp1, open = clamp(1 - (T - .9) / 1.6, 0, 1);
  /* the moves this moment: anything winding up makes his eyes burn and gathers light at its source */
  let wind = 0; const k = epicKey(b); for (const m of b.bmA || []) { const u = (T - m.t0) / (BMV_DUR[m.a] || 2.5); if (u >= 0 && u < .4) { wind = Math.max(wind, Math.sin(u / .4 * Math.PI * .5));
      const p = anFrom(b, ctx, AN_FROM[m.a] || "eyes"); if (p && !lo) { ctx.globalCompositeOperation = "lighter"; const n = 18; for (let j = 0; j < n; j++) { const q = (u / .4 * 1.3 + j / n) % 1, a = j * 2.39, r2 = m0 * .3 * (1 - q); g(`rgba(${L.eye},1)`, p.x + Math.cos(a) * r2, p.y + Math.sin(a) * r2 * .7, (2 + 3 * q) * d, .7 * q); } g(`rgba(${L.eye},1)`, p.x, p.y, m0 * (.03 + .08 * u / .4), .5); }
      if (u > .3 && !m.anJolt) { m.anJolt = 1; if (b.alive) b.alive.rec = Math.max(b.alive.rec || 0, .7); } } }
  for (const m of (b.pnb && b.pnb.ev) || []) { const e = T - m.t0; if (e >= 0 && e < PN_TEL) wind = Math.max(wind, e / PN_TEL); }
  /* the opening: darkness, and his eyes */
  ctx.save();
  if (open > 0) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .92 * open; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); }
  /* the edges of the field darken; blood red when he is free */
  if (!lo) { const v = ctx.createRadialGradient(W / 2, H * .4, m0 * .35, W / 2, H * .45, Math.hypot(W, H) * .62); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, free ? "rgba(40,0,0,.7)" : "rgba(0,0,0,.55)"); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (free) { const e = clamp((T - tp2) / 2, 0, 1); ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = .45 * e; ctx.fillStyle = "rgb(255,70,50)"; ctx.fillRect(0, 0, W, H); } }
  ctx.globalCompositeOperation = "lighter";
  /* his eyes: always burning, flaring as he strikes, following your fleet */
  let fx = W / 2, fy = H * .8; try { const F = (b.scr || []).filter((p, i) => p && b.Q[i] && b.Q[i].side !== "d" && b.n[i] > 0); if (F.length) { fx = F.reduce((s, p) => s + p.x, 0) / F.length; fy = F.reduce((s, p) => s + p.y, 0) / F.length; } } catch (e) {}
  const fl = .55 + .25 * Math.sin(t * .013) * Math.sin(t * .0071) + .9 * wind + (angry ? .2 : 0) + (free ? .3 : 0) + 1.2 * open;
  for (const e of L.eyes) { const p = anPt(b, ctx, R.k, e); if (!p) continue; const dx = fx - p.x, dy = fy - p.y, dl = Math.hypot(dx, dy) || 1, ox = dx / dl * m0 * .004, oy = dy / dl * m0 * .004;
    const ec = `rgba(${free ? "255,60,30" : L.eye},1)`, er = m0 * (.045 + .03 * wind) * (1 + .5 * open); g(ec, p.x + ox, p.y + oy, er * 1.8, fl * .45); g(ec, p.x + ox, p.y + oy, er, Math.min(1, fl)); g("rgba(255,255,255,1)", p.x + ox, p.y + oy, m0 * .012 * (1 + wind), Math.min(1, fl * 1.2));
    if (wind > .2 && !lo) { ctx.globalAlpha = wind * .5; ctx.strokeStyle = ec; ctx.lineWidth = 1.5 * d; for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + t * .002; ctx.beginPath(); ctx.moveTo(p.x + Math.cos(a) * er * .3, p.y + Math.sin(a) * er * .3); ctx.lineTo(p.x + Math.cos(a) * er * (1.2 + wind), p.y + Math.sin(a) * er * (1.2 + wind)); ctx.stroke(); } } }
  /* the painted chains live: light running along them; red-hot and sparking under strain; snapping when he is free */
  const cs = L.chains.map(C => C.map(q => anPt(b, ctx, R.k, q)).filter(Boolean)).filter(C => C.length > 1), hot = angry && !free ? clamp((T - tp1) / 1.5, 0, 1) : 0;
  if (!free) for (const C of cs) { const segs = []; let tot = 0; for (let i = 1; i < C.length; i++) { const l = Math.hypot(C[i].x - C[i - 1].x, C[i].y - C[i - 1].y); segs.push(l); tot += l; }
    const at = u => { let r = u * tot; for (let i = 0; i < segs.length; i++) { if (r <= segs[i]) { const f = r / segs[i]; return [C[i].x + (C[i + 1].x - C[i].x) * f, C[i].y + (C[i + 1].y - C[i].y) * f]; } r -= segs[i]; } return [C[C.length - 1].x, C[C.length - 1].y]; };
    for (let j = 0; j < (lo ? 3 : 7); j++) { const u = (t * .00012 + j / 7) % 1, [x, y] = at(u); g(hot ? "rgba(255,90,20,1)" : "rgba(255,214,130,1)", x, y, m0 * (.02 + .02 * hot), .35 + .4 * hot); }
    if (hot && !lo) for (let j = 0; j < 4; j++) { const u = (Math.sin(t * .003 + j * 9.1) * .5 + .5), [x, y] = at(u); if (Math.sin(t * .05 + j * 3.3) > .6) g("rgba(255,240,200,1)", x + (Math.sin(t * .1 + j) * 6) * d, y + (Math.cos(t * .13 + j) * 6) * d, 3 * d, 1); } }
  if (free) { if (!S.snap) { S.snap = { t0: T, P: [] }; for (const C of cs) for (let j = 0; j < 10; j++) { const i = Math.min(C.length - 2, Math.floor(j / 10 * (C.length - 1))), f = (j / 10 * (C.length - 1)) % 1, x = C[i].x + (C[i + 1].x - C[i].x) * f, y = C[i].y + (C[i + 1].y - C[i].y) * f;
          S.snap.P.push({ x, y, vx: (Math.random() - .5) * m0 * .5, vy: -Math.random() * m0 * .3, r: Math.random() * 6, vr: (Math.random() - .5) * 6, s: m0 * (.016 + Math.random() * .01), e: j % 2 }); }
        for (const R2 of AN_CH.last || []) for (let j = 0; j < 8; j++) { const u = j / 7, x = R2[0] + (R2[2] - R2[0]) * u, y = R2[1] + (R2[3] - R2[1]) * u; S.snap.P.push({ x, y, vx: (Math.random() - .5) * m0 * .6, vy: -Math.random() * m0 * .35, r: Math.random() * 6, vr: (Math.random() - .5) * 6, s: R2[4], e: j % 2 }); } }
    const e = T - S.snap.t0; if (e < 4.5) { ctx.globalCompositeOperation = "source-over"; for (const p of S.snap.P) { const x = p.x + p.vx * e, y = p.y + p.vy * e + m0 * .45 * e * e; ctx.save(); ctx.globalAlpha = clamp(1 - e / 4.5, 0, 1); ctx.translate(x, y); ctx.rotate(p.r + p.vr * e); anLinkDraw(ctx, p.s, p.e, e < 1.2); ctx.restore(); }
      ctx.globalCompositeOperation = "lighter"; if (e < .8) for (const C of cs) for (const q of C) g("rgba(255,230,170,1)", q.x, q.y, m0 * .08 * (1 - e / .8), 1 - e / .8); } }
  /* lightning crawling behind him once he is enraged */
  if (angry && !lo) { if (!S.bolts.length || t - S.bolts[S.bolts.length - 1].t > (free ? 700 : 1500) + Math.random() * 900) { const p = anPt(b, ctx, R.k, L.halo) || { x: W / 2, y: H * .3 }, a = Math.random() * TAU, r = m0 * (.25 + Math.random() * .3);
      S.bolts.push({ t, x0: p.x + Math.cos(a) * r * .3, y0: p.y + Math.sin(a) * r * .3, x1: p.x + Math.cos(a) * r, y1: p.y + Math.sin(a) * r * .8, sd: Math.random() * 1000 }); if (S.bolts.length > 6) S.bolts.shift(); }
    for (const B of S.bolts) { const e = (t - B.t) / 320; if (e > 1) continue; ctx.globalAlpha = (1 - e) * .8; ctx.strokeStyle = free ? "rgba(255,90,60,1)" : L.eye === "255,120,40" || L.eye === "255,150,40" ? "rgba(255,170,90,1)" : "rgba(190,170,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(B.x0, B.y0);
      for (let q = 1; q <= 8; q++) { const f = q / 8, j = q < 8 ? (Math.sin(B.sd + q * 12.9) * .5) * m0 * .05 : 0; ctx.lineTo(B.x0 + (B.x1 - B.x0) * f + j, B.y0 + (B.y1 - B.y0) * f - j * .4); } ctx.stroke(); } }
  /* embers once he is free */
  if (free && !lo) { while (S.emb.length < 40) S.emb.push({ x: Math.random() * W, y: H * (1 + Math.random() * .2), v: m0 * (.04 + Math.random() * .08), w: Math.random() * 6, s: 1 + Math.random() * 2.5 });
    for (const p of S.emb) { p.y -= p.v * .016; p.x += Math.sin(t * .001 + p.w) * .4; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } g("rgba(255,110,40,1)", p.x, p.y, p.s * 2.5 * d, .7); } }
  if (window.__anDbg) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; for (const [nm, c] of [["mouth", "#f0f"], ["crown", "#ff0"], ["halo", "#0ff"], ["heart", "#f00"]]) { const p = anPt(b, ctx, R.k, L[nm]); if (p) { ctx.fillStyle = c; ctx.fillRect(p.x - 4, p.y - 4, 8, 8); } } for (const e of L.eyes) { const p = anPt(b, ctx, R.k, e); if (p) { ctx.fillStyle = "#0f0"; ctx.fillRect(p.x - 3, p.y - 3, 6, 6); } } for (const C of cs) { ctx.strokeStyle = "#0f0"; ctx.lineWidth = 2; ctx.beginPath(); C.forEach((q, j) => ctx[j ? "lineTo" : "moveTo"](q.x, q.y)); ctx.stroke(); } }
  ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  /* the heartbeat: slow, quicker when enraged, quicker still when free */
  const per = free ? 900 : angry ? 1250 : 1700; if (T > .6 && t - S.beat > per) { S.beat = t; anBeat(); if (!lo && b.alive) b.alive.rec = Math.max(b.alive.rec || 0, .12); } }
/* the background of an Anima fight: the fight's progress for the push-in, the chains' strain and heat, then his presence over the painting */
for (const nm of ["anBack", "pnBack"]) { const f0 = window[nm] || (nm === "anBack" ? anBack : pnBack); const w = function (ctx, b, W, H, t, T, d, lo) { if (!anIsFight(b)) return f0(ctx, b, W, H, t, T, d, lo);
    const end = b.end || 20, [tp1, tp2] = tshTP(b); b.anT01 = T / end; AN_CH.t = t; AN_CH.strain = T >= tp1 ? .8 : .25 + .2 * Math.sin(t * .0007); AN_CH.hot = T >= tp1 && T < tp2 ? clamp((T - tp1) / 1.5, 0, 1) : 0; AN_CH.gone = T >= tp2; AN_CH.rec = [];
    let r; try { r = f0(ctx, b, W, H, t, T, d, lo); } finally { if (AN_CH.rec.length) AN_CH.last = AN_CH.rec; AN_CH.rec = null; AN_CH.gone = false; AN_CH.hot = 0; AN_CH.strain = 0; }
    try { anPresence(ctx, b, W, H, t, T, d, lo); } catch (e) {} return r; };
  if (nm === "anBack") anBack = w; else pnBack = w; }
/* the turning point he breaks free: the screen cracks */
{ const e0 = epicDraw; epicDraw = function (ctx, b, scr, T, W, H, d, lo, t) { const r = e0(ctx, b, scr, T, W, H, d, lo, t); try { if (!anIsFight(b) || lo) return r; const tp2 = tshTP(b)[1], e = T - tp2; if (e < 0 || e > 5) return r;
      const S = b.anS || (b.anS = { beat: 0, bolts: [], emb: [], snap: null }); if (!S.crk) { const cx = W * (.35 + Math.random() * .3), cy = H * (.3 + Math.random() * .2); S.crk = []; for (let i = 0; i < 9; i++) { let a = i / 9 * TAU + Math.random() * .4, x = cx, y = cy; const P = [[x, y]]; for (let j = 0; j < 7; j++) { a += (Math.random() - .5) * .8; const l = Math.min(W, H) * (.05 + Math.random() * .08); x += Math.cos(a) * l; y += Math.sin(a) * l; P.push([x, y]); } S.crk.push(P); } }
      const a = e < .15 ? e / .15 : clamp(1 - (e - 2.5) / 2.5, 0, 1); ctx.save(); for (const [w, c, ga] of [[5, "rgba(255,80,40,1)", .5], [1.6, "rgba(255,240,220,1)", .9]]) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a * ga; ctx.strokeStyle = c; ctx.lineWidth = w * d; for (const P of S.crk) { ctx.beginPath(); P.forEach(([x, y], j) => ctx[j ? "lineTo" : "moveTo"](x, y)); ctx.stroke(); } } ctx.restore(); } catch (x) {} return r; }; }
/* the broken chains of the beast's own breaking (the Infernal fight) fall as forged links too */
