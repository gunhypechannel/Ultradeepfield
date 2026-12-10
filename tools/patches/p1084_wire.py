"""v1084 (owner: "build all the other options given when asked about building fleet on map"): the rest of the map-battle menu
* Real armies: each side of a map battle is its real fleet in formation (the armada builder, up to dozens of hulls by class), not a
  4-ship escort. When the battle ends, a wreck field stays: torn hull plates and girders, some still burning, drifting and turning
  slowly for three minutes before they fade.
* Visible from afar: zoomed out, every live battle pulses with a ring and flashes as ships die; a "⚔ N live battles" chip on the map
  opens a Live Battles list with a Watch button for each.
* Battle sound: beams, explosions and shield hits when you watch a battle or fly the camera close to one.
* GAME_V 1084."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1084;", s); assert k == 1

# real armies
rep('sn = esc ? clashEscort(cdOut(sn0) || genComp(clashCnt(n))) : sn0;', 'sn = esc ? (cdOut(sn0) || genComp(clashCnt(n))) : sn0; /* v1084 the real fleet, not a 4-ship escort */')
rep('g = fleet3D(W, sn || genComp(clashCnt(n)), col, hostile, false, false, fg);', 'g = fleet3D(W, sn || genComp(clashCnt(n)), col, hostile, !!esc, false, fg);')
rep('g.userData.size = fleetSzOf(sn || genComp(clashCnt(n)), g, esc ? .6 : 1);', 'g.userData.size = fleetSzOf(sn || genComp(clashCnt(n)), g, esc ? .85 : 1);')
# the wreck field when a battle ends, and the wrecks drifting each frame
rep('if (k >= 1 || !c.loc) { clashDispose(W, c); G.clashes = G.clashes.filter(x => x !== c); continue; }',
    'if (k >= 1 || !c.loc) { if (k >= 1 && c.loc && c.o && !reduced) try { f84Wreck(W, c); } catch (er) {} clashDispose(W, c); G.clashes = G.clashes.filter(x => x !== c); continue; }')
rep('f82HudSync(); for (const c of G.clashes.slice()) {', 'f82HudSync(); try { f84Tick(W, tn); } catch (er) {} for (const c of G.clashes.slice()) {')
# sound while you watch or are close
rep("f.beams.push({ a, b, t0: tn, life: 760,", "f84Sfx(W, c, q, 'laser', tn); f.beams.push({ a, b, t0: tn, life: 760,")
rep("f.chain = f.chain.filter(x => { if (tn < x.t0) return true;", "f.chain = f.chain.filter(x => { if (tn < x.t0) return true; f84Sfx(W, c, q, 'boom', tn);")
rep("function f82Hex(f, p, s, tn, col) {", "function f82Hex(f, p, s, tn, col) { if (f.c84) f84Sfx(G3, f.c84, f.q84, 'shield', tn);")
rep("c.q82 = (c.q82 || new TH.Vector3()).set(q.x, q.y, q.z);", "c.q82 = (c.q82 || new TH.Vector3()).set(q.x, q.y, q.z); if (o.f82) { o.f82.c84 = c; o.f82.q84 = c.q82; }")
# visible from afar: a pulse ring, flashes as ships die
rep('label(k > .88 ? (c.winner === "draw" ? "STALEMATE"',
    'if (G3.cam.dist > 90 && k < .9) { const tq = performance.now(), ph = (tq % 1400) / 1400, far = Math.min(1, (G3.cam.dist - 90) / 200); ctx.save(); ctx.strokeStyle = `rgba(255,120,80,${(1 - ph) * .85})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s[0], s[1], 8 + ph * (22 + 14 * far), 0, TAU); ctx.stroke();\n'
    '      if (c.ri !== c.fl84) { c.fl84 = c.ri; c.flT84 = tq; } const fa = (tq - (c.flT84 || 0)) / 500; if (fa >= 0 && fa < 1) { ctx.globalCompositeOperation = "lighter"; const rg = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], 26); rg.addColorStop(0, `rgba(255,220,150,${.9 * (1 - fa)})`); rg.addColorStop(1, "rgba(255,120,40,0)"); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(s[0], s[1], 26, 0, TAU); ctx.fill(); }\n'
    '      ctx.fillStyle = "#ff9a6a"; ctx.beginPath(); ctx.arc(s[0], s[1], 3.5, 0, TAU); ctx.fill(); ctx.restore(); } /* v1084 */\n'
    '    label(k > .88 ? (c.winner === "draw" ? "STALEMATE"')
# the Live Battles sheet
rep('arena: shArena, league: shLeague, throne: shThrone, sealLed: shSealLed', 'arena: shArena, league: shLeague, throne: shThrone, sealLed: shSealLed, liveBat: shLiveBat')

JS = r"""
/* ---------- v1084 real armies, wreck fields, battles you can see from afar, battle sound ---------- */
function f84Sfx(W, c, q, kind, tn) { try { if (typeof SFX === "undefined" || !G3 || (typeof AU !== "undefined" && AU.muted)) return; const cam = G3.cam, watched = cam.cine && cam.cineBattle === c;
    if (!watched) { if (!q || cam.dist > 45) return; const dx = cam.tx - q.x, dz = cam.tz - q.z; if (dx * dx + dz * dz > 900) return; }
    const T = f84Sfx.t || (f84Sfx.t = {}), gap = kind === "laser" ? 420 : kind === "boom" ? 260 : 900; if (T[kind] && tn - T[kind] < gap) return; T[kind] = tn;
    if (kind === "laser" && SFX.laser) SFX.laser(); else if (kind === "boom" && SFX.blast) SFX.blast(watched ? 1.3 : .9, 0); else if (kind === "shield" && SFX.shield) SFX.shield(0); } catch (e) {} }
function f84Wreck(W, c) { const o = c.o, q = c.q82 || P3(c.loc, now()), L = W.wk84 || (W.wk84 = []); if (L.length > 4) { const old = L.shift(); W.scene.remove(old.g); old.g.traverse(m => { if (m.material) m.material.dispose(); if (m.geometry && !m.isSprite) m.geometry.dispose(); }); }
  const g = new TH.Group(); W.scene.add(g); const fs = c.fs || FLEET_FS, R = Math.max(1.2, o.ga.position.distanceTo(o.gd.position) * .55), rr = rnd(hash(String(c.key)) % 99991 + 7);
  const hull = new TH.MeshStandardMaterial({ color: 0x7d838c, metalness: .6, roughness: .55, flatShading: true, transparent: true, opacity: 1 }), burn = new TH.MeshStandardMaterial({ color: 0x3a3633, metalness: .4, roughness: .8, flatShading: true, emissive: 0xff5a10, emissiveIntensity: .7, transparent: true, opacity: 1 });
  const geos = [new TH.BoxGeometry(1, .08, .6), new TH.TetrahedronGeometry(.45, 0), new TH.CylinderGeometry(.07, .1, 1.1, 6), new TH.BoxGeometry(.6, .06, .9)], ft = W.glow.boom || (W.glow.boom = glowTex("255,170,80", 1)), parts = [];
  const lost = Math.min(18, 6 + Math.round(Math.log2(1 + (c.nA - c.nA * (c.fa == null ? 1 : c.fa)) + (c.nD - c.nD * (c.fd == null ? 1 : c.fd))) * 1.4));
  for (let i = 0; i < lost; i++) { const m = new TH.Mesh(geos[i % 4], rr() < .3 ? burn : hull); const sc = fs * (.35 + rr() * .55); m.scale.setScalar(sc); m.position.set(q.x + (rr() - .5) * R * 2, q.y + (rr() - .5) * R * .5, q.z + (rr() - .5) * R * 2); m.rotation.set(rr() * 6, rr() * 6, rr() * 6); g.add(m);
    let fire = null; if (m.material === burn || rr() < .2) { fire = new TH.Sprite(W.additive(ft, 0xff9a50, .8)); fire.scale.setScalar(sc * 1.6); fire.position.copy(m.position); fire.renderOrder = 15; g.add(fire); }
    parts.push({ m, fire, v: new TH.Vector3((rr() - .5), (rr() - .5) * .3, (rr() - .5)).multiplyScalar(fs * .0009), w: new TH.Vector3((rr() - .5) * .0006, (rr() - .5) * .0006, (rr() - .5) * .0006), ph: rr() * 6 }); }
  L.push({ g, parts, t0: performance.now(), life: 180000, hull, burn }); }
function f84Tick(W, tn) { const L = W.wk84; if (!L || !L.length) return; for (const w of L.slice()) { const a = (tn - w.t0) / w.life;
    if (a >= 1) { W.scene.remove(w.g); w.g.traverse(m => { if (m.material) m.material.dispose(); if (m.geometry && !m.isSprite) m.geometry.dispose(); }); W.wk84 = W.wk84.filter(x => x !== w); continue; }
    const fade = a > .85 ? 1 - (a - .85) / .15 : 1, dt = Math.min(60, tn - (w.lt || tn)); w.lt = tn; w.hull.opacity = fade; w.burn.opacity = fade; w.burn.emissiveIntensity = .35 + .35 * Math.max(0, 1 - a * 1.6);
    for (const p of w.parts) { if (!reduced) { p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += p.w.x * dt; p.m.rotation.y += p.w.y * dt; p.m.rotation.z += p.w.z * dt; } if (p.fire) { p.fire.position.copy(p.m.position); p.fire.material.opacity = fade * Math.max(0, 1 - a * 1.4) * (.55 + .35 * Math.sin(tn * .006 + p.ph)); } } } }
/* the "N live battles" chip and its list */
function f84Chip() { const el0 = document.getElementById("lbchip"), T = performance.now(), live = (G.clashes || []).filter(c => c.o && c.loc && (T - c.t0) / c.dur < .88), show = view === "galaxy" && live.length && !(G3 && G3.cam.cine) && !sheet;
  if (!show) { if (el0) el0.remove(); return; } let el = el0; if (!el) { el = document.createElement("button"); el.id = "lbchip"; el.dataset.act = "liveBat"; const app = document.getElementById("app"); if (!app) return; app.appendChild(el); }
  const t = `<i></i>⚔ ${live.length} live battle${live.length === 1 ? "" : "s"}`; if (el.innerHTML !== t) el.innerHTML = t; }
setInterval(() => { try { f84Chip(); } catch (e) {} }, 700);
setTimeout(() => { ACT.liveBat = () => openSheet({ type: "liveBat" }); ACT.lbWatch = d => { closeSheet(); setTimeout(() => { try { clashWatch(d.k); } catch (e) {} }, 60); }; }, 0);
function shLiveBat() { const T = performance.now(), L = (G.clashes || []).filter(c => c.o && c.loc && (T - c.t0) / c.dur < 1);
  const row = c => { const k = (T - c.t0) / c.dur, N = c.rounds.length, rp = (S.reports || []).find(x => x.id === c.rep), an = c.you === "a" ? S.homeName : rp ? rp.aName : "Attackers", dn = rp ? rp.dName : c.loc.name || "Defenders";
    return `<div class="strow"><div style="flex:1;min-width:0"><b>⚔ ${esc(an)} <span class="note">vs</span> ${esc(dn)}</b><div class="note">${esc(c.loc.name || "")} · ${k > .88 ? (c.winner === "draw" ? "stalemate" : "over") : N ? `round ${Math.max(1, (c.ri || 0) + 1)} of ${N}` : "fighting"} · ${fmt(c.nA)} vs ${fmt(c.nD)}${c.you ? " · yours" : ""}</div></div><button class="btn amber sm" data-act="lbWatch" data-k="${esc(String(c.key))}">▶ Watch</button></div>`; };
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">On the map</div><h2>Live battles</h2><p class="note">Every battle being fought in charted space right now. Watch one: the camera flies in and films it.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${L.length ? `<div class="strows">${L.map(row).join("")}</div>` : `<p class="note">No battles right now.</p>`}`; }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
#lbchip{position:absolute;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 168px);z-index:30;display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:999px;border:1px solid rgba(255,120,80,.6);background:rgba(30,8,4,.82);color:#ffd2c0;font:700 .78rem Oxanium,sans-serif;box-shadow:0 0 16px rgba(255,90,50,.35)}
#lbchip i{width:8px;height:8px;border-radius:50%;background:#ff6a4a;box-shadow:0 0 8px #ff6a4a;animation:lbp 1.4s ease-in-out infinite}
@keyframes lbp{50%{opacity:.35}}@media (prefers-reduced-motion:reduce){#lbchip i{animation:none}}`; document.head.appendChild(st); } catch (e) {} }, 0);
"""
rep("function drawClashes(W, t, T) {", JS + "\nfunction drawClashes(W, t, T) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1084")
