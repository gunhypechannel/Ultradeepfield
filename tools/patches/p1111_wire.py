"""v1111 live event effects and sound (owner: "what other VFX and SFX visuals can we add to the live events ... build it all").
On the galaxy map during a season finale (the seven staged ones):
* every commander's strike shows live: a streak of light from their side of the galaxy to the boss, a flare where it lands and a tag
  rising from it ("NovaStrike · 3 sections");
* each stage opens with a slow ring rolling out across the map from the boss, its name as a title and a low horn;
* the last hour before the fight: the event's colour gathers around the boss and the screen's edges take its tint; a rising tone in the
  final five minutes;
* the boss shows its wounds: glowing cracks and shed debris at 75%, 50% and 25% hull, its aura deepening;
* when it falls it comes apart into drifting shards with a deep impact and a buzz on phones, then that chapter's seal lights in gold;
  if the hunt runs out, a red, cracked seal;
* fleets closing on the boss leave warp trails;
* each finale has its own low sound near the boss (fire and rumble, the Starhive's hum, a deep drone, crystal tones, a low choir, a deep
  bell, grinding stone), louder as the camera nears it.
In the battles: a boss already wounded in the shared hunt shows its cracks and debris; the killing blow adds the impact, a buzz and the
boss breaking apart; finale fights play the owner's remixes (the driving one against the world bosses, the ominous one against the super
bosses). War Rooms chime when a milestone is claimed and tick as marks are added. All slow; no white flashes. GAME_V 1111."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1111;", s); assert k == 1

LX = r'''
/* ---------- v1111 live event effects and sound ---------- */
const lvxRgb = h => { const n = parseInt(String(h).slice(1), 16); return `${n >> 16},${n >> 8 & 255},${n & 255}`; };
function lvxTone(kind) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, osc = (f, ty, a, d, f2, at, dl) => { const o = c.createOscillator(), t0 = t + (dl || 0); o.type = ty; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d); if (SFX.bv(o, t0, a, d, 0, .5, at || .02)) { o.start(t0); o.stop(t0 + d + .05); } };
  if (kind === "horn") { osc(110, "sawtooth", .12, 2.8, 104, .35); osc(165, "sawtooth", .07, 2.6, 156, .4); osc(55, "triangle", .18, 3, 52, .35); }
  else if (kind === "rise") { osc(80, "sawtooth", .06, 5, 320, 1.2); osc(160, "triangle", .05, 5, 640, 1.4); }
  else if (kind === "chime") { osc(880, "sine", .1, 1.6, 0, .005); osc(1320, "sine", .08, 1.6, 0, .005, .12); osc(1760, "sine", .06, 1.8, 0, .005, .24); }
  else if (kind === "tick") osc(1500, "square", .02, .05, 0, .002);
  else if (kind === "impact") { osc(62, "sine", .4, 2.4, 26, .005); osc(124, "triangle", .16, 1.3, 40, .005); try { SFX.blast(2.6, 0); } catch (e) {} } } catch (e) {} }
const lvxBuzz = p => { try { if (navigator.vibrate && !reduced) navigator.vibrate(p); } catch (e) {} };
/* each finale's own low sound near the boss */
const LVX_AMB = { lev: [[55, "sawtooth"], [82.5, "triangle"], 520], brd: [[98, "triangle"], [147, "sine"], 700], wym: [[41, "sine"], [61.5, "sine"], 260], aex: [[523, "sine"], [784, "sine"], 2600], vae: [[146.8, "triangle"], [220, "sine"], 900], khz: [[73.4, "triangle"], [110, "sine"], 600], med: [[49, "sawtooth"], [73.5, "triangle"], 420] };
let LVXA = null;
function lvxAmb(k, vol) { try { if (!AU.ctx || !AU.sfx) return; const c = AU.ctx; if (LVXA && LVXA.k !== k) { const A = LVXA; LVXA = null; A.g.gain.setTargetAtTime(0, c.currentTime, .6); setTimeout(() => { try { A.os.forEach(o => o.stop()); A.g.disconnect(); } catch (e) {} }, 3000); }
  if (!k) return; if (!LVXA) { const D = LVX_AMB[k]; if (!D) return; const g = c.createGain(); g.gain.value = 0; const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = D[2]; lp.Q.value = 2; const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .07; lg.gain.value = D[2] * .45; lfo.connect(lg); lg.connect(lp.frequency);
    const os = [lfo]; for (const [f, ty] of [D[0], D[1]]) { const o = c.createOscillator(); o.type = ty; o.frequency.value = f; const og = c.createGain(); og.gain.value = ty === "sine" ? .5 : .28; o.connect(og); og.connect(lp); o.start(); os.push(o); const o2 = c.createOscillator(); o2.type = ty; o2.frequency.value = f * 1.004; const g2 = c.createGain(); g2.gain.value = ty === "sine" ? .3 : .16; o2.connect(g2); g2.connect(lp); o2.start(); os.push(o2); }
    lp.connect(g); g.connect(AU.sfx); lfo.start(); LVXA = { k, g, os }; }
  const on = SFX.ok() && !document.hidden; LVXA.g.gain.setTargetAtTime(on ? vol : 0, c.currentTime, .9); } catch (e) {} }
/* the overlays: the edge tint and the stage title */
function lvxVig(a, col) { let el = document.getElementById("lvxvig"); if (a <= .005 || view !== "galaxy") { if (el) el.style.opacity = "0"; return; } if (!el) { el = document.createElement("div"); el.id = "lvxvig"; (document.getElementById("app") || document.body).appendChild(el); } el.style.setProperty("--fc", col); el.style.opacity = String(Math.min(.45, a)); }
function lvxTitle(t1, t2, col) { if (view !== "galaxy") return; const o = document.getElementById("lvxstage"); if (o) o.remove(); const el = document.createElement("div"); el.id = "lvxstage"; el.style.setProperty("--fc", col); el.innerHTML = `<small>${esc(t2)}</small><b>${esc(t1)}</b>`; (document.getElementById("app") || document.body).appendChild(el); setTimeout(() => { try { el.classList.add("out"); setTimeout(() => el.remove(), 1400); } catch (e) {} }, 4200); }
function lvxBossPos(W, k, T) { const X = W.fin; if (X && X.k === k && X.foc) return X.foc; try { if (FIN_EV[k].typ === "wb") return wbPos(k, T, {}); const q = SBX[k].p; return { x: q[0], y: q[1], z: q[2] }; } catch (e) { return null; } }
function lvxTagTex(txt, rgb) { const c = document.createElement("canvas"); c.width = 512; c.height = 96; const x = c.getContext("2d"); x.font = "700 40px Oxanium, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.shadowColor = `rgba(${rgb},1)`; x.shadowBlur = 16; x.fillStyle = "#fff"; x.fillText(txt, 256, 48, 500); const t = new TH.CanvasTexture(c); t.encoding = TH.sRGBEncoding; return t; }
function lvxSealTex(rgb, cracked) { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"), m = 256; x.strokeStyle = `rgba(${rgb},1)`; x.shadowColor = `rgba(${rgb},1)`; x.shadowBlur = 18; x.lineWidth = 8; x.beginPath(); x.arc(m, m, 220, 0, TAU); x.stroke(); x.lineWidth = 4; x.beginPath(); x.arc(m, m, 176, 0, TAU); x.stroke();
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; x.save(); x.translate(m + Math.cos(a) * 198, m + Math.sin(a) * 198); x.rotate(a); x.fillStyle = `rgba(${rgb},1)`; x.fillRect(-6, -14, 12, 28); x.restore(); }
  x.lineWidth = 5; x.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU * 2 / 5, px = m + Math.cos(a) * 140, py = m + Math.sin(a) * 140; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.stroke();
  if (cracked) { x.strokeStyle = "rgba(255,90,70,1)"; x.lineWidth = 6; x.beginPath(); x.moveTo(m - 30, 30); x.lineTo(m + 10, 150); x.lineTo(m - 20, 260); x.lineTo(m + 30, 370); x.lineTo(m, 482); x.stroke(); }
  const t = new TH.CanvasTexture(c); t.encoding = TH.sRGBEncoding; return t; }
function lvxMapFree(W) { const Z = W.lvx9; if (!Z || !Z.grp) return; try { W.scene.remove(Z.grp); Z.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map && o.material.map.isCanvasTexture) o.material.map.dispose(); o.material.dispose(); } }); } catch (e) {} Z.grp = null; Z.fx = []; Z.fog = Z.aura = Z.cr = Z.deb = null; }
function lvxMap(W, t, T) { if (!W || !W.scene || !TH) return; const Z = W.lvx9 || (W.lvx9 = { grp: null, fx: [], si: -1, k: null, said: {}, dm: null, dmId: "", trail: new Map(), done: {} });
  let F = finNow(T); if (F && !LVX_K().includes(F.k)) F = null; const add = o => { Z.grp.add(o); return o; }, spr = (rgb, col, op) => { const s = new TH.Sprite(W.additive(glowTex(rgb, .9), col, op)); s.material.toneMapped = false; return add(s); };
  /* a hunt that just ran out: the red seal, once */
  if (!F) { lvxVig(0); lvxAmb(null); for (const k of LVX_K()) { const w = lvxWin(k, T); if (!w.past || T - w.end > 120e3) continue; const id = k + w.s0; if (Z.done["c" + id]) continue; const st = lvxSt(k, w.s0, T); Z.done["c" + id] = 1; if (st.dead) continue; const P = lvxBossPos(W, k, T); if (!P) continue; if (!Z.grp) { Z.grp = new TH.Group(); W.scene.add(Z.grp); }
      const m = add(new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.MeshBasicMaterial({ map: lvxSealTex("255,120,90", 1), transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false }))); m.rotation.x = -Math.PI / 2; m.position.set(P.x, P.y, P.z); Z.fx.push({ o: m, t, life: 26000, kind: "seal" }); lvxTitle("The seal cracked", FIN_EV[k].n, "#ff7a6a"); lvxTone("horn"); } }
  if (F) { const k = F.k, D = FIN_EV[k], rgb = lvxRgb(D.col), col = new TH.Color(D.col), P = lvxBossPos(W, k, T); if (!P) return; if (!Z.grp) { Z.grp = new TH.Group(); W.scene.add(Z.grp); }
    const st = lvxSt(k, F.s0, T), fight = F.e >= D.set, bR = 26, cam = W.camera.position, dist = Math.hypot(cam.x - P.x, cam.y - P.y, cam.z - P.z);
    lvxAmb(st.dead ? null : k, .055 * clamp(1 - dist / 1600, 0, 1) + .008);
    /* a new stage: the ring and the title */
    if (Z.k === k && Z.s0 === F.s0 && Z.si !== F.si) { const m = add(new TH.Mesh(new TH.RingGeometry(.94, 1, 128), new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: .5, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false }))); m.rotation.x = -Math.PI / 2; m.position.set(P.x, P.y, P.z); Z.fx.push({ o: m, t, life: 7000, kind: "ring" }); lvxTitle(D.st[F.si][2], D.n, D.col); lvxTone("horn"); }
    Z.k = k; Z.s0 = F.s0; Z.si = F.si;
    /* the last hour before the fight */
    const pre = !fight && D.set - F.e < 3600e3 ? 1 - (D.set - F.e) / 3600e3 : 0; if (!Z.fog) Z.fog = spr(rgb, col, 0); Z.fog.position.set(P.x, P.y, P.z); Z.fog.scale.setScalar(bR * (6 + 6 * pre)); Z.fog.material.opacity = .32 * pre * (.85 + .15 * Math.sin(t * .0008));
    lvxVig(pre ? .3 * pre : fight && !st.dead ? .1 : 0, D.col); if (!fight && D.set - F.e < 5 * 60e3 && !Z.said["rise" + F.s0]) { Z.said["rise" + F.s0] = 1; lvxTone("rise"); }
    /* wounds: cracks, shed debris and a deeper aura */
    const tier = fight && !st.dead ? (st.hp <= .25 ? 3 : st.hp <= .5 ? 2 : st.hp <= .75 ? 1 : 0) : 0;
    if (!Z.aura) Z.aura = spr(rgb, col, 0); Z.aura.position.set(P.x, P.y, P.z); Z.aura.scale.setScalar(bR * (3 + tier)); Z.aura.material.opacity = tier ? (.1 + .07 * tier) * (.8 + .2 * Math.sin(t * .0011)) : 0;
    if (Z.crT !== tier) { if (Z.cr) for (const c of Z.cr) Z.grp.remove(c.s); Z.cr = []; Z.crT = tier; const hot = col.clone().lerp(new TH.Color(1, 1, 1), .45), R = finR ? finR(77) : Math.random; for (let i = 0; i < tier * (MOBILE ? 2 : 3); i++) { const s = spr("255,240,220", hot, 0); const a = R() * TAU, b = (R() - .5) * 1.4, r = bR * (.25 + R() * .45); Z.cr.push({ s, o: [Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r], ph: R() * TAU, z: bR * (.25 + R() * .3) }); } }
    for (const c of Z.cr || []) { c.s.position.set(P.x + c.o[0], P.y + c.o[1], P.z + c.o[2]); c.s.scale.setScalar(c.z); c.s.material.opacity = .45 + .4 * Math.sin(t * .0016 + c.ph); }
    if (tier && !Z.deb) { const n = 90, g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(new Float32Array(n * 3), 3)); Z.deb = add(new TH.Points(g, new TH.PointsMaterial({ size: 3, map: glowTex(rgb, 1), color: col, transparent: true, opacity: .8, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }))); Z.deb.userData.v = Array.from({ length: n }, (_, i) => [Math.sin(i * 12.9898) * 43758 % 1, Math.sin(i * 78.233) * 43758 % 1, Math.sin(i * 39.425) * 43758 % 1]); Z.deb.frustumCulled = false; }
    if (Z.deb) { Z.deb.visible = !!tier; if (tier) { const A = Z.deb.geometry.attributes.position, V = Z.deb.userData.v, nOn = Math.round(V.length * tier / 3); for (let i = 0; i < V.length; i++) { const [a, b, c] = V[i].map(Math.abs), p = (t * .00008 * (1 + b) + a) % 1, ang = a * TAU * 7, r = bR * (.4 + p * 2.2); if (i >= nOn) { A.array[i * 3 + 1] = -1e5; continue; } A.array[i * 3] = P.x + Math.cos(ang) * r; A.array[i * 3 + 1] = P.y - p * bR * 1.6 + (c - .5) * bR; A.array[i * 3 + 2] = P.z + Math.sin(ang) * r; } A.needsUpdate = true; } }
    /* every strike, live */
    const id = k + F.s0; if (Z.dmId !== id) { Z.dmId = id; Z.dm = Object.assign({}, st.dmg); Z.dmAt = t; }
    else if (t - Z.dmAt > 1500) { Z.dmAt = t; let n = 0; for (const u in st.dmg) { const dv = (st.dmg[u] || 0) - (Z.dm[u] || 0); if (dv > 0 && n < 4 && Z.fx.filter(f => f.kind === "beam").length < 8) { n++;
          const a = (hash("lx" + u) % 628) / 100, O = new TH.Vector3(P.x + Math.cos(a) * 240, P.y + 70, P.z + Math.sin(a) * 240), g = new TH.BufferGeometry().setFromPoints([O, new TH.Vector3(P.x, P.y, P.z)]), ln = add(new TH.Line(g, new TH.LineBasicMaterial({ color: col, transparent: true, opacity: .9, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }))); ln.frustumCulled = false;
          const hd = spr("255,255,255", col, .9); hd.scale.setScalar(14); const fl = spr(rgb, col, 0); fl.scale.setScalar(bR * 2.4);
          const tag = add(new TH.Sprite(new TH.SpriteMaterial({ map: lvxTagTex(`${u === G.me ? "You" : String(nameOf(u)).replace(/ \((ally|rival|hostile)\)$/, "")} · ${D.typ === "wb" ? `${fmt(dv)} section${dv > 1 ? "s" : ""}` : `${fmt(dv)}% hull`}`, rgb), transparent: true, depthWrite: false, toneMapped: false }))); tag.scale.set(120, 22.5, 1);
          Z.fx.push({ kind: "beam", o: ln, hd, fl, tag, O, P: new TH.Vector3(P.x, P.y, P.z), t, life: 4500 }); } } Z.dm = Object.assign({}, st.dmg); }
    /* the fall */
    if (st.dead && T - st.dead < 12 * 60e3 && !Z.done["f" + id]) { Z.done["f" + id] = 1; const n = 160, g = new TH.BufferGeometry(), A = new Float32Array(n * 3), V = []; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, b = (Math.random() - .5) * 2, sp = 6 + Math.random() * 22; V.push([Math.cos(a) * Math.cos(b) * sp, Math.sin(b) * sp, Math.sin(a) * Math.cos(b) * sp]); A[i * 3] = P.x; A[i * 3 + 1] = P.y; A[i * 3 + 2] = P.z; }
      g.setAttribute("position", new TH.BufferAttribute(A, 3)); const pts = add(new TH.Points(g, new TH.PointsMaterial({ size: 5, map: glowTex(rgb, 1), color: col.clone().lerp(new TH.Color(1, 1, 1), .3), transparent: true, opacity: 1, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }))); pts.frustumCulled = false; Z.fx.push({ kind: "shards", o: pts, V, P: new TH.Vector3(P.x, P.y, P.z), t, life: 9000 }); lvxTone("impact"); lvxBuzz([70, 50, 140]);
      setTimeout(() => { try { if (!Z.grp) return; const m = new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.MeshBasicMaterial({ map: lvxSealTex("255,226,150", 0), transparent: true, depthWrite: false, blending: TH.AdditiveBlending, side: TH.DoubleSide, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(P.x, P.y, P.z); Z.grp.add(m); Z.fx.push({ o: m, t: performance.now(), life: 26000, kind: "seal" }); lvxTitle("The seal holds", D.n, "#ffe29a"); lvxTone("chime"); } catch (e) {} }, 3500); }
    /* warp trails on fleets closing on the boss */
    if (W.fleets) for (const [fid, o] of W.fleets) { if (!o || !o.grp || !o.grp.visible) continue; const q = o.grp.position, d = Math.hypot(q.x - P.x, q.z - P.z); let tr = Z.trail.get(fid); if (!tr) { tr = { h: [], ln: null }; Z.trail.set(fid, tr); } tr.h.push([t, q.x, q.y, q.z]); while (tr.h.length && t - tr.h[0][0] > 1400) tr.h.shift();
      const h0 = tr.h[0], closing = h0 && Math.hypot(h0[1] - P.x, h0[3] - P.z) > d + 2 && d < 420; if (closing) { if (!tr.ln) { tr.ln = add(new TH.Line(new TH.BufferGeometry().setFromPoints([new TH.Vector3(), new TH.Vector3()]), new TH.LineBasicMaterial({ color: col, transparent: true, opacity: .7, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }))); tr.ln.frustumCulled = false; } const A = tr.ln.geometry.attributes.position.array; A[0] = h0[1]; A[1] = h0[2]; A[2] = h0[3]; A[3] = q.x; A[4] = q.y; A[5] = q.z; tr.ln.geometry.attributes.position.needsUpdate = true; tr.ln.visible = true; tr.ln.material.opacity = .65 * clamp((420 - d) / 120, 0, 1); }
      else if (tr.ln) tr.ln.visible = false; }
    for (const [fid, tr] of Z.trail) if (!W.fleets.has(fid)) { if (tr.ln) { Z.grp.remove(tr.ln); tr.ln.geometry.dispose(); tr.ln.material.dispose(); } Z.trail.delete(fid); } }
  /* age every effect */
  if (Z.grp) Z.fx = Z.fx.filter(f => { const e = (t - f.t) / f.life; if (e >= 1) { for (const o of [f.o, f.hd, f.fl, f.tag]) if (o) { Z.grp.remove(o); if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map && o.material.map.isCanvasTexture) o.material.map.dispose(); o.material.dispose(); } } return false; }
    if (f.kind === "ring") { const r = 30 + e * 900; f.o.scale.setScalar(r); f.o.material.opacity = .5 * (1 - e) * (1 - e); }
    else if (f.kind === "seal") { const g = Math.min(1, e * 26000 / 2000); f.o.scale.setScalar(140 * (.6 + .4 * g)); f.o.rotation.z = e * 1.2; f.o.material.opacity = Math.min(g, (1 - e) * 4) * .85; }
    else if (f.kind === "shards") { const A = f.o.geometry.attributes.position, s9 = (t - f.t) / 1000; for (let i = 0; i < f.V.length; i++) { A.array[i * 3] = f.P.x + f.V[i][0] * s9; A.array[i * 3 + 1] = f.P.y + f.V[i][1] * s9 - s9 * s9 * .6; A.array[i * 3 + 2] = f.P.z + f.V[i][2] * s9; } A.needsUpdate = true; f.o.material.opacity = (1 - e) * (1 - e); }
    else if (f.kind === "beam") { const tt = t - f.t, hp = Math.min(1, tt / 700); f.o.material.opacity = .85 * Math.max(0, 1 - tt / 1600); f.hd.position.lerpVectors(f.O, f.P, hp); f.hd.material.opacity = hp < 1 ? .95 : 0; const fe = clamp((tt - 650) / 900, 0, 1); f.fl.position.copy(f.P); f.fl.material.opacity = fe > 0 ? .7 * Math.sin(Math.PI * fe) : 0; f.tag.position.set(f.P.x, f.P.y + 34 + e * 26, f.P.z); f.tag.material.opacity = clamp((tt - 600) / 300, 0, 1) * (1 - e); }
    return true; });
  if (!F && Z.grp && !Z.fx.length) lvxMapFree(W); }
'''
rep("function finBand(T) { const F = finNow(T); if (F) {", LX.lstrip("\n") + "function finBand(T) { const F = finNow(T); if (F) {")
rep("function finTick(W, t, T) { const F = finNow(T);", "function finTick(W, t, T) { try { lvxMap(W, t, T); } catch (e) { mapErr(e); } /* v1111 */ const F = finNow(T);")

# ---------- battles: wounds, a stronger killing blow, the owner's remixes ----------
rep("  if ((b.r || {}).lvxKill && b.n[i] <= 0 && b.deadAt && b.deadAt[i] != null) { if (!b.lvxKT) { b.lvxKT = t; b.slowUntil = Math.max(b.slowUntil || 0, t + 2800); }",
    "  { const r = b.r || {}, sg = r.wbSeg || r.sbSeg, h0 = sg ? sg[0] / (r.wbSeg ? WB_SEG : 100) : 1, tier = h0 <= .25 ? 3 : h0 <= .5 ? 2 : h0 <= .75 ? 1 : 0; /* v1111 the shared hunt's wounds */\n"
    "    if (p && tier && b.n[i] > 0 && !lo) { const fp = (b.lastP || []).find(o => o.i === i), rx = Math.max((fp ? fp.rx : 0) * vs, W * .14), ry = Math.max((fp ? fp.ry : 0) * vs, H * .2), X0 = p.x * vs + vtx, Y0 = p.y * vs + vty, hot = `rgba(${lvxRgb(FIN_EV[k].col)},1)`; ctx.save(); ctx.globalCompositeOperation = \"lighter\";\n"
    "      for (let j = 0; j < tier * 4; j++) { const a = (hash(\"wc\" + j) % 628) / 100, rr = ((hash(\"wr\" + j) % 100) / 100) * .5, cx2 = X0 + Math.cos(a) * rx * rr * 1.4, cy2 = Y0 + ry * .35 + Math.sin(a) * ry * rr, z = Math.max(12 * d, rx * (.06 + (j % 3) * .03)); ctx.globalAlpha = .5 + .3 * Math.sin(t * .002 + j); ctx.drawImage(glowSprite(hot), cx2 - z, cy2 - z, z * 2, z * 2); ctx.globalAlpha *= .9; ctx.drawImage(glowSprite(\"rgba(255,245,225,1)\"), cx2 - z * .35, cy2 - z * .35, z * .7, z * .7); }\n"
    "      for (let j = 0; j < tier * 10; j++) { const pp = (t * .00012 * (1 + (j % 5) * .2) + j * .137) % 1, a = (hash(\"wd\" + j) % 628) / 100, x2 = X0 + Math.cos(a) * rx * (.3 + pp * .9), y2 = Y0 + Math.sin(a) * ry * .4 + pp * ry * 1.1; ctx.globalAlpha = .6 * (1 - pp); ctx.fillStyle = hot; ctx.fillRect(x2 - 2 * d, y2 - 2 * d, 4 * d, 4 * d); } ctx.restore(); } }\n"
    "  if ((b.r || {}).lvxKill && b.n[i] <= 0 && b.deadAt && b.deadAt[i] != null) { if (!b.lvxKT) { b.lvxKT = t; b.slowUntil = Math.max(b.slowUntil || 0, t + 2800); lvxTone(\"impact\"); lvxBuzz([70, 50, 140]); b.lvxKP = p ? { x: p.x * vs + vtx, y: p.y * vs + vty } : { x: W / 2, y: H / 2 }; }\n"
    "    { const e2 = (t - b.lvxKT) / 3600; if (e2 < 1 && b.lvxKP) { ctx.save(); ctx.globalCompositeOperation = \"lighter\"; const hot = `rgba(${lvxRgb(FIN_EV[k].col)},1)`; for (let j = 0; j < 46; j++) { const a = (hash(\"ks\" + j) % 628) / 100, sp = (60 + hash(\"kv\" + j) % 140) * d, x2 = b.lvxKP.x + Math.cos(a) * sp * e2, y2 = b.lvxKP.y + Math.sin(a) * sp * e2 * .7 + e2 * e2 * 40 * d, z = (2 + j % 3) * d; ctx.globalAlpha = (1 - e2) * .85; ctx.save(); ctx.translate(x2, y2); ctx.rotate(a + e2 * 3); ctx.fillStyle = j % 3 ? hot : \"rgba(255,240,215,1)\"; ctx.fillRect(-z * 2, -z * .6, z * 4, z * 1.2); ctx.restore(); } ctx.restore(); } }")
rep("function titanBattle() {", "{ const tt0 = titanTrackOf; titanTrackOf = function (b) { const r = tt0(b); if (r) return r; try { if (b && !b.done) { const k = lvxArK(b); if (k) return FIN_EV[k].typ === \"wb\" ? \"a\" : \"b\"; } } catch (e) {} return null; }; } /* v1111 the owner's remixes in the finale fights */\nfunction titanBattle() {")
# ---------- War Room sounds ----------
rep("R.ms.push(i); S.shards = (S.shards || 0) + M[2].sh;", "R.ms.push(i); lvxTone(\"chime\"); lvxBuzz(40); S.shards = (S.shards || 0) + M[2].sh;")
rep("function lvxMkAdd(k, n, R) { S.lvxM = S.lvxM || {};", "function lvxMkAdd(k, n, R) { try { for (let j = 0; j < Math.min(6, Math.ceil(n / 8)); j++) setTimeout(() => lvxTone(\"tick\"), 220 + j * 70); } catch (e) {} S.lvxM = S.lvxM || {};")
rep("@keyframes lvxIn{", "#lvxvig{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0;transition:opacity 3s;box-shadow:inset 0 0 160px 40px var(--fc);background:radial-gradient(120% 90% at 50% 50%,transparent 55%,color-mix(in srgb,var(--fc) 30%,transparent))}#lvxstage{position:fixed;left:50%;top:21%;transform:translate(-50%,-50%);z-index:45;pointer-events:none;text-align:center;animation:lvxSt 1.4s ease-out}#lvxstage small{display:block;letter-spacing:.3em;font-size:12px;color:var(--fc);text-transform:uppercase}#lvxstage b{display:block;font-size:34px;letter-spacing:.06em;color:#fff;text-shadow:0 0 18px var(--fc),0 0 4px var(--fc)}#lvxstage.out{opacity:0;transition:opacity 1.3s}@keyframes lvxSt{from{opacity:0;letter-spacing:.3em}to{opacity:1}}\n@keyframes lvxIn{")
open(p, "w", encoding="utf-8").write(s); print("ok v1111")
