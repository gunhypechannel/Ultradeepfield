"""v1072 (owner: "Build it all", the Ten Seals made visible and explained):
* The Seal Ledger page: the ten seals in a ring (gold held, red cracked, white live, dim to come). Tap one for its chapter, what it
  guards, how it ended here and when, the "previously" card, your shard, and buttons for its finale, its chapter film, its Archive
  record and its monument on the map; then the Seal Watch, the Galactic Dispatch, your shards and the galaxy's choices (Seal Strain).
* Ten seal monuments stand inside the Rim. Held seals wear a slow gold ring; cracked ones lean, split and flicker red; the live one
  blazes with a beam; the next one builds up in three steps (three weeks, one week, one day out) with its chapter's colour, rising
  embers and a stronger glow. Tap a monument (or its label) for its page.
* Seal breaches: during the build-up a breach opens beside the next monument. Once a day you can send a patrol (20 minutes) for
  resources and diamonds; every patrol counts on the Seal Watch, a board of alliances, and earns you that chapter's shard.
* The Advisor briefs you at each build-up step (what the seal guards, when, what to do); the map band shows the next seal from three
  weeks out.
* Galactic Dispatch: when a chapter ends, its result is filed with who fought, the top three, your rank and the patrols sent.
* Seal shards: take part in a chapter (fight its finale or patrol its breaches) and you earn its shard (diamonds, more if it held).
* GAME_V 1072."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1072;", s); assert k == 1

rep("function finTick(W, t, T) { const F = finNow(T); try { finScars(W, t, T); } catch (e) { mapErr(e); }",
    "function finTick(W, t, T) { const F = finNow(T); try { finScars(W, t, T); } catch (e) { mapErr(e); } try { sealMap(W, t, T); } catch (e) { mapErr(e); } /* v1071 */")
rep("  try { aetOverlay(W, hits, proj, label, cp, k, T); } catch (e) {} /* v800 */",
    "  try { aetOverlay(W, hits, proj, label, cp, k, T); } catch (e) {} /* v800 */ try { sealOverlay(W, ctx, proj, label, hits, cp, t, T); } catch (e) {} /* v1071 */")
rep("  if (best && best.cache) { ACT.grabCache({ id: best.cache }); return; }",
    "  if (best && (best.seal || best.rift)) { openSheet({ type: \"sealLed\", ch: best.seal || best.rift }); return; } /* v1071 */\n  if (best && best.cache) { ACT.grabCache({ id: best.cache }); return; }")
rep("aetsaga: shAetSaga,", "aetsaga: shAetSaga, sealLed: shSealLed,")
rep('<h2 class="sec">The Seal Ledger</h2><ol class="finled">${led}</ol>`; }',
    '<h2 class="sec">The Seal Ledger</h2><ol class="finled">${led}</ol><button class="btn ghost wide" data-act="sealOpen" data-ch="${D.ch}">⟡ Open the Seal Ledger</button>`; }')
rep('  return ""; }\nfunction cubeHB', '  try { const sb = sealBand(T); if (sb) return sb; } catch (e) {} /* v1071 */\n  return ""; }\nfunction cubeHB')

JS = r"""/* ---------- v1071 THE TEN SEALS, MADE VISIBLE: the Seal Ledger page, ten monuments inside the Rim, the build-up, seal breaches and
   patrols, the Seal Watch (alliances), the Galactic Dispatch and the seal shards. Built only from the chapters' own records (FIN_EV,
   FIN_SAY, the Archives, the chapter films); nothing here adds to the story. ---------- */
const SEAL_RN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"], SEAL_PATROL = 20 * 60e3, SEAL_COST = { m: 1500, c: 750 }, SEAL_RW = { m: 3000, c: 1500, g: 400, shards: 5 };
const sealBegun = T => T >= ROT_SEA0 + 4 * PRO * WEEK, sealK = ch => finKeys().find(k => FIN_EV[k].ch === ch);
function sealNext(T) { let b = null; for (const k of finKeys()) { const w = finCur(k, T); if (w) return { k, ch: FIN_EV[k].ch, at: w[0], live: 1, d: 0 }; const nx = finNext(k, T); if (!b || nx < b.at) b = { k, ch: FIN_EV[k].ch, at: nx }; } if (b) b.d = (b.at - T) / 864e5; return b; }
const sealStage = N => !N ? 0 : N.live ? 4 : N.d <= 1 ? 3 : N.d <= 7 ? 2 : N.d <= 21 ? 1 : 0;
const sealKey = (ch, s0) => "sw_" + ch + "_" + Math.floor(s0 / 864e5);
function sealPos(ch) { const a = -Math.PI / 2 + (ch - 1) * TAU / 10, R = LAYERS[0].r1 + 18; return { x: Math.cos(a) * R, z: Math.sin(a) * R, a }; }
function sealRiftPos(ch) { const a = -Math.PI / 2 + (ch - 1) * TAU / 10 + .045, R = LAYERS[0].r1 - 6; return { x: Math.cos(a) * R, z: Math.sin(a) * R }; }
/* ---- the monuments ---- */
function sealMonBuild(W, ch) { const g = new TH.Group(), p = sealPos(ch), AB = TH.AdditiveBlending; g.position.set(p.x, 0, p.z); g.rotation.y = -p.a; g.scale.setScalar(1.5);
  const mat = new TH.MeshStandardMaterial({ color: 0x252c3a, emissive: 0x8fb4ff, emissiveIntensity: .25, metalness: .75, roughness: .32, flatShading: true });
  const sp = new TH.Mesh(new TH.OctahedronGeometry(1, 0), mat); sp.scale.set(2.2, 9, 2.2); sp.position.y = 10; g.add(sp);
  const base = new TH.Mesh(new TH.CylinderGeometry(4.2, 5.2, 1.6, 10), new TH.MeshStandardMaterial({ color: 0x161b26, emissive: 0x223044, emissiveIntensity: .35, metalness: .8, roughness: .5, flatShading: true })); base.position.y = .8; g.add(base);
  const ring = new TH.Mesh(new TH.TorusGeometry(5.4, .22, 8, 56), new TH.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, blending: AB, depthWrite: false })); ring.rotation.x = Math.PI / 2; ring.position.y = 10; g.add(ring);
  const halo = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,255,255", 1), color: 0x8fb4ff, transparent: true, opacity: .25, blending: AB, depthWrite: false })); halo.scale.setScalar(34); halo.position.y = 10; g.add(halo);
  const sh = []; for (let i = 0; i < 3; i++) { const m = new TH.Mesh(new TH.TetrahedronGeometry(1.2, 0), mat); m.visible = false; g.add(m); sh.push(m); }
  const n = 54, E = [], geo = new TH.BufferGeometry(); for (let i = 0; i < n; i++) E.push({ a: Math.random() * TAU, r: 2.5 + Math.random() * 6, y: Math.random(), s: .4 + Math.random() * .6 }); geo.setAttribute("position", new TH.BufferAttribute(new Float32Array(n * 3), 3));
  const emb = new TH.Points(geo, new TH.PointsMaterial({ size: 1.7, map: glowTex("255,255,255", 1), color: 0xffffff, transparent: true, opacity: 0, blending: AB, depthWrite: false })); emb.frustumCulled = false; g.add(emb);
  const bm = new TH.Mesh(new TH.CylinderGeometry(.9, .9, 160, 12, 1, true), new TH.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: AB, depthWrite: false, side: TH.DoubleSide })); bm.position.y = 80; g.add(bm);
  W.scene.add(g); return { g, sp, mat, ring, halo, sh, emb, E, bm }; }
function sealRiftBuild(W) { const g = new TH.Group(), AB = TH.AdditiveBlending;
  const r1 = new TH.Mesh(new TH.TorusGeometry(6, .5, 8, 48), new TH.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6, blending: AB, depthWrite: false })), r2 = new TH.Mesh(new TH.TorusGeometry(3.6, .35, 8, 40), r1.material.clone());
  const core = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,255,255", 1), color: 0xffffff, transparent: true, opacity: .55, blending: AB, depthWrite: false })); core.scale.setScalar(16);
  g.add(r1, r2, core); g.position.y = 8; W.scene.add(g); return { g, r1, r2, core }; }
function sealMap(W, t, T) { const Z = W.seal || (W.seal = { m: {}, lt: 0, led: [], nx: null }); if (!Z.gold) { Z.gold = new TH.Color(0xffc860); Z.red = new TH.Color(0xff3a2a); }
  if (t > Z.lt) { Z.lt = t + 3000; try { Z.led = finLedger(T); Z.nx = sealNext(T); } catch (e) { Z.led = []; Z.nx = null; } }
  const hide = !!G.chr, tt = reduced ? 0 : t * .001, stN = sealStage(Z.nx);
  for (let ch = 1; ch <= 10; ch++) { const M = Z.m[ch] || (Z.m[ch] = sealMonBuild(W, ch)); M.g.visible = !hide; if (hide) continue;
    const L = Z.led.find(x => x.ch === ch), D = L ? FIN_EV[L.k] : null, st = L ? L.st : "soon", stg = Z.nx && Z.nx.ch === ch ? stN : 0, col = D ? D.col : "#8fb4ff";
    if (M.col !== col) { M.col = col; M.cc = new TH.Color(col); }
    let ec = M.cc, em = .3, halo = .3, emb = 0, beam = 0, ring = 0, tilt = 0;
    if (st === "held") { ec = Z.gold; em = .55 + .08 * Math.sin(tt * .7 + ch); ring = .75; halo = .38; }
    else if (st === "cracked") { ec = Z.red; em = .3 + .25 * Math.max(0, Math.sin(tt * 1.9 + ch * 1.7)); halo = .28; tilt = .22; }
    if (stg === 4 || st === "live") { ec = M.cc; em = 1.1 + .25 * Math.sin(tt * 1.4); halo = .85; beam = .32 + .08 * Math.sin(tt * 1.1); emb = 1; }
    else if (stg) { ec = M.cc; em = .35 + stg * .22 + .12 * stg * Math.sin(tt * (.7 + stg * .25)); halo = .3 + stg * .16; emb = stg / 3; }
    M.mat.emissive.copy(ec); M.mat.emissiveIntensity = em; M.halo.material.color.copy(ec); M.halo.material.opacity = halo; M.ring.material.opacity = ring; M.ring.rotation.z = tt * .12; M.bm.material.color.copy(M.cc); M.bm.material.opacity = beam;
    M.sp.rotation.z = tilt; M.sp.rotation.y = tt * .08; M.sh.forEach((m, i) => { m.visible = tilt > 0; if (!tilt) return; const a = tt * .15 + i * TAU / 3; m.position.set(Math.cos(a) * 4.5, 17 + Math.sin(tt * .5 + i) * 1.2, Math.sin(a) * 4.5); m.rotation.set(tt * .3 + i, tt * .2, 0); });
    M.emb.material.opacity = emb * .85; M.emb.material.color.copy(M.cc);
    if (emb > 0) { const A = M.emb.geometry.attributes.position, arr = A.array; M.E.forEach((q, i) => { q.y += .0009 * q.s * (1 + emb); if (q.y > 1) { q.y -= 1; q.a = Math.random() * TAU; } const r = q.r * (1 - q.y * .4); arr[i * 3] = Math.cos(q.a + q.y * 2) * r; arr[i * 3 + 1] = 2 + q.y * 34; arr[i * 3 + 2] = Math.sin(q.a + q.y * 2) * r; }); A.needsUpdate = true; } }
  /* the breach beside the next monument, during the build-up */
  const rOn = !hide && stN >= 1 && stN <= 3 && Z.nx; if (rOn && !Z.rift) Z.rift = sealRiftBuild(W); if (Z.rift) { Z.rift.g.visible = !!rOn; if (rOn) { const q = sealRiftPos(Z.nx.ch), D = FIN_EV[Z.nx.k], c = new TH.Color(D ? D.col : "#8fb4ff"); Z.rift.g.position.set(q.x, 8, q.z); Z.rift.r1.material.color.copy(c); Z.rift.r2.material.color.copy(c); Z.rift.core.material.color.copy(c);
    Z.rift.r1.rotation.set(Math.PI / 2 + Math.sin(tt * .3) * .3, tt * .25, 0); Z.rift.r2.rotation.set(Math.PI / 2 - Math.sin(tt * .25) * .4, -tt * .35, 0); const pu = .5 + .5 * Math.sin(tt * 1.1); Z.rift.core.material.opacity = .35 + .25 * pu * stN / 3; Z.rift.r1.material.opacity = .35 + .15 * stN; Z.rift.r2.material.opacity = .25 + .12 * stN; } } }
function sealOverlay(W, ctx, proj, label, hits, cp, t, T) { const Z = W.seal; if (!Z || G.chr) return; const V = sealOverlay.v || (sealOverlay.v = new TH.Vector3()), stN = sealStage(Z.nx); ctx.save(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.shadowBlur = 0;
  for (let ch = 1; ch <= 10; ch++) { const p = sealPos(ch); V.set(p.x, 34, p.z); const dc = cp.distanceTo(V); if (dc > 1400) continue; const s = proj(V); if (!s) continue;
    const L = Z.led.find(x => x.ch === ch), st = L ? L.st : "soon", nx = Z.nx && Z.nx.ch === ch && stN, col = st === "held" ? "#ffd27a" : st === "cracked" ? "#ff6a5a" : nx || st === "live" ? (FIN_EV[(L || {}).k] || {}).col || "#cfe0ff" : "#9fb3d6";
    if (dc < 900 || nx || st === "live") label(`SEAL ${SEAL_RN[ch - 1]}${st === "held" ? " · HELD" : st === "cracked" ? " · CRACKED" : st === "live" ? " · LIVE" : nx ? " · RISING" : ""}`, s[0], s[1] - 6, col, 11);
    hits.push({ seal: ch, x: s[0], y: s[1] + 18, sr: 16 }); }
  if (Z.rift && Z.rift.g.visible) { V.copy(Z.rift.g.position); const s = proj(V); if (s && cp.distanceTo(V) < 1400) { label("⚠ SEAL BREACH", s[0], s[1] - 18, (FIN_EV[Z.nx.k] || {}).col || "#cfe0ff", 11); hits.push({ rift: Z.nx.ch, x: s[0], y: s[1], sr: 18 }); } } ctx.restore(); }
/* ---- the band on the map, from three weeks out ---- */
function sealBand(T) { const N = sealNext(T), sg = sealStage(N); if (!sg || sg > 3) return ""; const D = FIN_EV[N.k];
  return `<button class="omb fin soon" style="--fc:${D.col}" data-act="sealOpen" data-ch="${N.ch}"><b>⟡ SEAL ${SEAL_RN[N.ch - 1]} · ${esc(D.chap.toUpperCase())}</b><span>${esc(D.n)} in ${ftime(N.at - T)}</span>${S.sealRift && S.sealRift.end > T ? "<i>Patrol out</i>" : sealPatrolOk(T) ? "<i>⚠ Breach</i>" : ""}</button>`; }
/* ---- taking part: patrols, hits, the shard ---- */
const sealDay = T => Math.floor(T / 864e5);
function sealPatrolOk(T) { const N = sealNext(T), sg = sealStage(N); if (!sg || sg > 3) return false; const R = S.sealRift; return !(R && (R.end > T || R.day === sealDay(T))); }
function sealHit(k, s0) { const D = FIN_EV[k], me = G.me; if (!D || !me) return false; try {
    if (D.typ === "sb") { const d = sbState(k, s0 + D.set).dmg; return !!(d && d[me]); }
    if (D.typ === "wb") { const d = (wbState(now()).dmg || {})[k]; return !!(d && d[me]); }
    if (D.typ === "conv") { const d = wbState(now()).dmg || {}; return [...WB_EL, "epx"].some(e => d[e] && d[e][me]); }
    if (D.typ === "mim") { const o = (mimRaw() || {}).o; return !!(o && o.dmg && o.dmg[me]); }
    if (D.typ === "dv") { const o = omState(s0); return !!(o && o.dmg && o.dmg[me]); } } catch (e) {} return false; }
function sealDmg(k, s0) { const D = FIN_EV[k]; try { if (D.typ === "sb") return sbState(k, s0 + D.set).dmg || {}; if (D.typ === "wb") return (wbState(now()).dmg || {})[k] || {}; if (D.typ === "mim") return ((mimRaw() || {}).o || {}).dmg || {}; if (D.typ === "dv") return (omState(s0) || {}).dmg || {};
    if (D.typ === "conv") { const d = wbState(now()).dmg || {}, o = {}; for (const e of [...WB_EL, "epx"]) for (const u in d[e] || {}) o[u] = (o[u] || 0) + d[e][u]; return o; } } catch (e) {} return {}; }
const sealName = u => u === G.me ? "You" : (G.names || {})[u] || ((typeof BOTS !== "undefined" && BOTS.find(b => b.id === u)) || {}).name || "A commander";
function sealTick() { if (!S || !S.intro || typeof finKeys !== "function") return; const T = now(); S.sealW = S.sealW || {}; S.sealGot = S.sealGot || {}; S.sealSay = S.sealSay || {}; S.sealDisp = S.sealDisp || {}; S.sealSh = S.sealSh || {}; S.sealHt = S.sealHt || {};
  /* live: remember that you fought (the boss's damage book can reset before the result is filed) */
  const N = sealNext(T); if (N && N.live) { const key = sealKey(N.ch, N.at); if (!S.sealHt[key] && sealHit(N.k, N.at)) { S.sealHt[key] = 1; dirty(); } }
  /* the build-up briefings, one per step */
  const sg = sealStage(N); if (N && sg >= 1 && sg <= 3) { const id = sealKey(N.ch, N.at) + "_" + sg; if (!S.sealSay[id] && !(typeof omQuiet === "function" && omQuiet())) { S.sealSay[id] = 1; dirty(); const D = FIN_EV[N.k], R = SEAL_RN[N.ch - 1], days = Math.max(1, Math.round(N.d));
      const L = sg === 1 ? [`Commander, the next seal is under strain: Seal ${R}, Chapter ${N.ch}, ${D.chap}. ${D.n} comes in ${days} days.${D.d ? " " + D.d : ""}`, `Its monument stands inside the Rim, and a breach has opened beside it. Send a patrol once a day: every patrol counts on the Seal Watch and earns you the seal's shard.`]
        : sg === 2 ? [`One week until ${D.n}, Commander. Seal ${R} is glowing on the Rim and the breach beside it is widening. Keep the patrols going.`] : [`Tomorrow: ${D.n}. Seal ${R} is blazing on the Rim. Be ready, Commander.`];
      try { say(L); } catch (e) {} } }
  /* results: the dispatch and the shard, once each, for the year's chapters that have ended */
  for (const x of finLedger(T)) { if (x.st !== "held" && x.st !== "cracked") continue; const key = sealKey(x.ch, x.at); if (S.sealGot[key] != null) continue;
    if (!S.sealDisp[key]) { const dm = sealDmg(x.k, x.at), ranked = Object.entries(dm).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]), me = ranked.findIndex(([u]) => u === G.me), tl = (G.storyT || {})[key] || {};
      S.sealDisp[key] = { ch: x.ch, k: x.k, at: x.at, st: x.st, n: ranked.length, top: ranked.slice(0, 3).map(([u, v]) => [sealName(u), v]), me: me >= 0 ? [me + 1, ranked[me][1]] : null, pat: tl._n || (S.sealW[key] | 0), pp: tl._p || (S.sealW[key] ? 1 : 0) }; dirty(); }
    const took = (S.sealW[key] | 0) > 0 || S.sealHt[key] || sealHit(x.k, x.at);
    if (took) { S.sealGot[key] = 1; S.sealSh[x.ch] = (S.sealSh[x.ch] | 0) + 1; const d = x.st === "held" ? 40 : 20; grantRw({ shards: d }, `Seal ${SEAL_RN[x.ch - 1]} shard`); dirty();
      toast(`⟡ Seal ${SEAL_RN[x.ch - 1]} shard: ◆${d}. The seal ${x.st === "held" ? "held" : "cracked"}. Your Galactic Dispatch is in the Seal Ledger.`, "win"); }
    else if (T - x.at > 14 * 864e5) { S.sealGot[key] = 0; dirty(); } }
  /* a patrol coming home */
  const R = S.sealRift; if (R && !R.done && R.end <= T) { R.done = 1; grantRw(SEAL_RW, `Seal ${SEAL_RN[R.ch - 1]} patrol`); S.sealW[R.key] = (S.sealW[R.key] | 0) + 1; dirty(); toast(`⟡ Your patrol is back from the breach at Seal ${SEAL_RN[R.ch - 1]}: ◆${SEAL_RW.shards} and resources. It counts on the Seal Watch.`, "win");
    try { if (window.udfStory && G.mode === "online") window.udfStory.act(R.key, S.ally || "", S.sealW[R.key]).then(() => storySync(true)).catch(() => {}); } catch (e) {} } }
setInterval(() => { try { sealTick(); } catch (e) {} }, 6000);
/* ---- the Seal Ledger page ---- */
function shSealLed() { const T = now(), L = finLedger(T), N = sealNext(T), sg = sealStage(N), ch = +sheet.ch || (N ? N.ch : 1), x = L.find(q => q.ch === ch) || {}, k = x.k || sealK(ch), D = FIN_EV[k] || {}, R = SEAL_RN[ch - 1];
  const dt = v => new Date(v).toLocaleDateString([], { month: "short", day: "numeric" }), held = L.filter(q => q.st === "held").length, crk = L.filter(q => q.st === "cracked").length, sh = S.sealSh || {}, shN = Object.keys(sh).filter(c => sh[c] > 0).length;
  const ring = L.map(q => { const a = -Math.PI / 2 + (q.ch - 1) * TAU / 10, nx = N && N.ch === q.ch && sg; return `<button class="sldot ${q.st}${q.ch === ch ? " sel" : ""}${nx ? " rise" : ""}" style="left:${50 + Math.cos(a) * 41}%;top:${50 + Math.sin(a) * 41}%;--fc:${FIN_EV[q.k].col}" data-act="sealPick" data-ch="${q.ch}" aria-label="Seal ${SEAL_RN[q.ch - 1]}"><b>${SEAL_RN[q.ch - 1]}</b>${sh[q.ch] ? "<i>✦</i>" : ""}</button>`; }).join("");
  const stTxt = x.st === "held" ? `✓ Held · ${dt(x.at)}` : x.st === "cracked" ? `✗ Cracked · ${dt(x.at)}` : x.st === "live" ? "● Happening now" : `Comes ${dt(x.at)} · in ${ftime(x.at - T)}`;
  const A = ARCH["c_" + ch], film = (() => { try { return fmLib().find(f => f.k === "c:" + (ch - 1)); } catch (e) { return null; } })();
  /* previously: the chapter before this one */
  let prev = ""; try { const pk = sealK(ch === 1 ? 10 : ch - 1), ps = pk ? finLast(pk, (x.at || T) + 1) : null, po = ps != null ? finOutcome(pk, ps, T) : null, FL = FIN_SAY[k] || {}; if (po) prev = `<div class="slprev"><small>PREVIOUSLY · CHAPTER ${FIN_EV[pk].ch}</small><b>${esc(FIN_EV[pk].n)}: the seal ${po === "held" ? "held" : "cracked"}.</b>${(po === "held" ? FL.prevH : FL.prevC) ? `<p>“${esc(po === "held" ? FL.prevH : FL.prevC)}”</p>` : ""}</div>`; } catch (e) {}
  /* the breach and the patrol */
  let rift = ""; if (N && N.ch === ch && sg >= 1 && sg <= 3) { const Rr = S.sealRift, out = Rr && !Rr.done && Rr.end > T, ok = sealPatrolOk(T), mine = (S.sealW || {})[sealKey(ch, N.at)] | 0;
    rift = `<div class="slrift" style="--fc:${D.col}"><b>⚠ Seal breach</b><p>A breach has opened beside the monument. A patrol takes 20 minutes and brings back resources and ◆${SEAL_RW.shards}. One a day; each counts on the Seal Watch and earns you this seal's shard.</p>${out ? `<p class="note">Your patrol is out: back in <b data-end="${Rr.end}">${ftime(Rr.end - T)}</b>.</p>` : ok ? `<button class="btn amber wide" data-act="sealPatrol" data-ch="${ch}">Send a patrol · ${costHTML(SEAL_COST)}</button>` : `<p class="note">You've patrolled today. The next breach opens tomorrow.</p>`}<small>Your patrols this season: ${mine}</small></div>`; }
  /* the Seal Watch: alliances */
  let watch = ""; { const key = N && N.ch === ch && sg ? sealKey(ch, N.at) : x.at ? sealKey(ch, x.at) : null, tl = key ? (G.storyT || {})[key] : null;
    if (key && (tl || (S.sealW || {})[key])) { const rows = tl ? Object.entries(tl).filter(([v]) => v[0] !== "_" && v).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([v, n], i) => { const a = (G.alliances || {})[v]; return `<li><span>${i + 1}. ${a ? `[${esc(a.tag)}] ${esc(a.name)}` : "An alliance"}${v === S.ally ? " · yours" : ""}</span><b>${n} on patrol</b></li>`; }).join("") : "";
      watch = `<h2 class="sec">The Seal Watch</h2><p class="note">${tl ? `${tl._n || 0} patrols sent by ${tl._p || 0} commanders.` : `Your patrols: ${(S.sealW || {})[key] | 0}.`}</p>${rows ? `<ol class="finled slw">${rows}</ol>` : ""}`; } }
  /* the Galactic Dispatch */
  let disp = ""; { const Dp = x.at ? (S.sealDisp || {})[sealKey(ch, x.at)] : null; if (Dp) disp = `<div class="sldisp ${Dp.st}"><small>GALACTIC DISPATCH · ${dt(Dp.at)}</small><h3>Seal ${R} ${Dp.st === "held" ? "holds" : "cracks"}</h3><p>${esc(D.n)}: ${Dp.n ? `${Dp.n} commander${Dp.n === 1 ? "" : "s"} fought.` : "The galaxy's fleets fought."} ${Dp.pat ? `${Dp.pat} patrols went into the breaches.` : ""}</p>${Dp.top.length ? `<ol>${Dp.top.map(([n, v]) => `<li><span>${esc(n)}</span><b>${fmt(v)}</b></li>`).join("")}</ol>` : ""}${Dp.me ? `<p class="note">You placed #${Dp.me[0]}.</p>` : ""}</div>`; }
  const acts = [k ? `<button class="btn ghost" data-act="finOpen" data-k="${k}">The finale</button>` : "", film && film.on ? `<button class="btn ghost" data-act="fmWatch" data-k="c:${ch - 1}">▶ Chapter film</button>` : "", A && archLv("c_" + ch) ? `<button class="btn ghost" data-act="archEntry" data-id="c_${ch}">📜 Archive</button>` : "", `<button class="btn ghost" data-act="sealFly" data-ch="${ch}">⟡ On the map</button>`].join("");
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">THE TEN SEALS</div><h2>The Seal Ledger</h2><p class="note">${sealBegun(T) ? `${held} held · ${crk} cracked · ${10 - held - crk} to come.` : "The Ten Seals have not begun yet."} The Judge carries the same ledger on his hand: gold for a seal held, red for a seal cracked.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="slring">${ring}<div class="slmid"><b>${held}</b><small>held</small><b class="c">${crk}</b><small>cracked</small></div></div>
    <div class="slcard" style="--fc:${D.col || "#8fb4ff"}">${A && A.img ? `<div class="slart" style="background-image:url('${A.img}')"></div>` : ""}<div class="slbody"><small>SEAL ${R} · CHAPTER ${ch}</small><h3>${esc(D.chap || "")}</h3><b class="sln">${esc(D.n || "")}</b><span class="slst ${x.st || "soon"}">${stTxt}</span>${D.d ? `<p>${esc(D.d)}</p>` : ""}<p class="note">${sh[ch] ? `✦ You hold this seal's shard${sh[ch] > 1 ? ` ×${sh[ch]}` : ""}.` : "Take part in this chapter (fight its finale or patrol its breaches) to earn its shard."}</p><div class="slacts">${acts}</div></div></div>
    ${rift}${prev}${disp}${watch}
    <h2 class="sec">Your seal shards · ${shN} of 10</h2><div class="slsh">${SEAL_RN.map((r, i) => `<span class="${sh[i + 1] ? "on" : ""}" style="--fc:${(FIN_EV[sealK(i + 1)] || {}).col || "#8fb4ff"}">${r}</span>`).join("")}</div>
    <h2 class="sec">The galaxy's choices</h2>${typeof storyPanel === "function" ? storyPanel() : ""}`; }
"""
anchor = "function finScars(W, t, T) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)

ACTS = """  sealOpen: d => openSheet({ type: "sealLed", ch: +d.ch || 0 }), sealPick: d => { if (sheet && sheet.type === "sealLed") { sheet.ch = +d.ch; renderSheet(); } },
  sealFly: d => { const p = sealPos(+d.ch || 1); closeSheet(); if (view !== "galaxy") { view = "galaxy"; render(); } setTimeout(() => { try { const c = G3 && G3.cam; if (c) { c.follow = null; c.followFleet = null; c.goal = { tx: p.x, ty: 10, tz: p.z, dist: 170, th: .62 }; } } catch (e) {} }, 300); },
  sealPatrol: d => { const T = now(), N = sealNext(T); if (!N || N.ch !== +d.ch || !sealPatrolOk(T)) return; if (!pay(SEAL_COST)) return toast("Not enough resources for a patrol.", "warn"); S.sealRift = { ch: N.ch, key: sealKey(N.ch, N.at), at: T, end: T + SEAL_PATROL, day: sealDay(T) }; dirty(); toast(`⟡ Patrol sent into the breach at Seal ${SEAL_RN[N.ch - 1]}. Back in 20 minutes.`, "win"); renderSheet(); },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)

CSS = """.slring,.slcard,.slrift,.slprev,.sldisp,.slsh{flex-shrink:0}
.slring{position:relative;width:min(84vw,320px);aspect-ratio:1;margin:6px auto 12px;border-radius:50%;background:radial-gradient(circle,rgba(40,60,110,.28),transparent 70%);border:1px solid rgba(140,170,230,.14)}
.sldot{position:absolute;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;border:1px solid rgba(160,180,220,.3);background:#0b1120;color:#9fb3d6;font:700 .82rem Oxanium,sans-serif;display:grid;place-items:center;padding:0}
.sldot.held{border-color:#ffc860;color:#ffe2a0;box-shadow:0 0 14px rgba(255,200,96,.45);background:#1d1606}.sldot.cracked{border-color:#ff4a3a;color:#ffb0a6;box-shadow:0 0 12px rgba(255,60,40,.45);background:#1e0a08}
.sldot.live{border-color:#fff;color:#fff;box-shadow:0 0 20px var(--fc)}.sldot.rise{border-color:var(--fc);color:#fff;box-shadow:0 0 14px var(--fc);animation:slrise 3.2s ease-in-out infinite}.sldot.sel{outline:2px solid #fff;outline-offset:3px}
.sldot i{position:absolute;right:-4px;top:-4px;font-style:normal;font-size:.7rem;color:#9ff0ff}@keyframes slrise{50%{box-shadow:0 0 4px var(--fc)}}
.slmid{position:absolute;inset:32%;display:grid;place-items:center;align-content:center;text-align:center;gap:0}.slmid b{font-size:1.5rem;color:#ffd27a;line-height:1}.slmid b.c{color:#ff7a6a;margin-top:6px}.slmid small{font-size:.62rem;letter-spacing:.2em;opacity:.7;text-transform:uppercase}
.slcard{border:1px solid color-mix(in srgb,var(--fc) 45%,transparent);border-radius:14px;overflow:hidden;background:#090d18;margin-bottom:12px}.slart{height:150px;background:center/cover no-repeat}
.slbody{padding:12px 14px;display:grid;gap:6px}.slbody small{letter-spacing:.24em;font-size:.66rem;color:var(--fc)}.slbody h3{margin:0;font-size:1.2rem}.sln{color:#dfe9ff}.slbody p{margin:0;font-size:.86rem;line-height:1.45}
.slst{font-size:.8rem;font-weight:700}.slst.held{color:#ffd27a}.slst.cracked{color:#ff7a6a}.slst.live{color:#fff}.slacts{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.slrift,.slprev,.sldisp{border-radius:12px;padding:12px 14px;margin-bottom:12px;display:grid;gap:6px;background:#0a0f1c;border:1px solid rgba(140,170,230,.18)}.slrift{border-color:var(--fc);box-shadow:inset 0 0 22px color-mix(in srgb,var(--fc) 18%,transparent)}
.slrift p,.slprev p,.sldisp p{margin:0;font-size:.86rem;line-height:1.45}.slprev small,.sldisp small{letter-spacing:.22em;font-size:.64rem;opacity:.7}.slprev p{font-style:italic;opacity:.85}
.sldisp h3{margin:0;font-size:1.15rem}.sldisp.held h3{color:#ffd27a}.sldisp.cracked h3{color:#ff7a6a}.sldisp ol{margin:0;padding-left:18px}.sldisp li{display:flex;justify-content:space-between;gap:8px;font-size:.85rem}
.slsh{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-bottom:12px}.slsh span{aspect-ratio:1;display:grid;place-items:center;border-radius:8px;border:1px dashed rgba(160,180,220,.25);font:700 .74rem Oxanium,sans-serif;color:#5a6680}.slsh span.on{border:1px solid var(--fc);color:#fff;box-shadow:0 0 10px var(--fc);background:#0e1424}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 70000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
