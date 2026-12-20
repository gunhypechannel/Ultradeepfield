/* ---------- WIP · THE CUBE QUEEN, MORE OF HER (branch wip-cube-queen; not released)
   1) In her fight, when the real Advisor breaks through (her second fight line), a cut-in: her stone face, its gold slowly turning the
      Advisor's blue and back, over the battle (no flash; a soft fade in and out).
   2) "Unbound": the form-change cinematic (~14 s). Her crown breaks open, its spikes drifting out into the storm; her halo and rim burn
      red-gold; her arms open; she roars; the title.
   3) "The Fall": her death (~16 s). She sinks to one knee and crumbles from the feet up into the cube storm; her face is the last of her,
      and in the end it is the Advisor's blue; the real Advisor's own line closes it. ---------- */
setTimeout(() => { try {
  if (typeof PN_TP_SAY !== "undefined") { PN_TP_SAY.pn_cq = [QW_L.q1, QW_L.k1]; PN_TP_SAY.pn_cqf = [QW_L.q3, QW_L.k1]; }
  const tp0 = pnTpSay; pnTpSay = function (b, j) { const k = pnTitanK(b), f = "pnTp" + j, first = !(b && b[f]); const r = tp0.apply(this, arguments); if (first && j === 1 && (k === "pn_cq" || k === "pn_cqf")) qwCutIn(); return r; };
} catch (e) {} }, 0);
function qwCutIn() { try { let d = document.getElementById("qwcut"); if (d) d.remove(); d = document.createElement("div"); d.id = "qwcut";
    d.innerHTML = `<div class="qwc-f"><img src="art/queen/face.webp" alt=""></div><div class="qwc-t">The Keeper's Light</div>`; document.body.appendChild(d);
    requestAnimationFrame(() => { d.classList.add("on"); setTimeout(() => d.classList.add("blue"), 900); setTimeout(() => d.classList.remove("blue"), 4200); setTimeout(() => d.classList.remove("on"), 5400); setTimeout(() => d.remove(), 7000); }); } catch (e) {} }
try { const st = document.createElement("style"); st.textContent = `#qwcut{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 120px);transform:translateX(-50%);z-index:80;pointer-events:none;opacity:0;transition:opacity 1.2s ease;text-align:center}
#qwcut.on{opacity:1}#qwcut .qwc-f{width:min(56vw,250px);aspect-ratio:512/642;margin:0 auto;-webkit-mask:radial-gradient(closest-side,#000 70%,transparent);mask:radial-gradient(closest-side,#000 70%,transparent)}
#qwcut img{width:100%;height:100%;object-fit:cover;filter:brightness(1.35);transition:filter 1.6s ease}#qwcut.blue img{filter:brightness(1.5) hue-rotate(185deg) saturate(1.5)}
#qwcut .qwc-t{margin-top:4px;font-family:var(--f-display);letter-spacing:.24em;text-transform:uppercase;font-size:12px;color:#9fd4ff;text-shadow:0 0 12px #3a8cff}`; document.head.appendChild(st); } catch (e) {}
/* a small stage for her short films */
function qwStage(W, O) { const g = O.g = new TH.Group(); W.scene.add(g); let c = [0, 0, 0]; try { const q = P3(NEXUS, now()); c = [q.x, q.y, q.z]; } catch (e) {} O.C = c;
  const dl = Math.hypot(c[0], c[2]); O.dir = dl > 20 ? [c[0] / dl, 0, c[2] / dl] : [.8, 0, .6];
  g.add(new TH.AmbientLight(0x6a7090, .7)); g.add(new TH.HemisphereLight(0xffe2b8, 0x283048, .85)); const key = new TH.PointLight(0xffc880, 2.2, 1100, 1); key.position.set(c[0] + O.dir[0] * 220, c[1] + 200, c[2] + O.dir[2] * 220 + 90); g.add(key);
  const Q = O.Q = qwGoddess(O, TH.AdditiveBlending); O.QS = 1.55; Q.scale.setScalar(O.QS); Q.position.set(c[0], c[1] - 60, c[2]); Q.rotation.y = Math.atan2(O.dir[0], O.dir[2]); g.add(Q);
  try { W.renderer.compile(W.scene, W.camera); } catch (e) {} O.head = new TH.Vector3();
  O.front = (d, up, side) => { const y = Q.rotation.y, f = [Math.sin(y), Math.cos(y)], s = [Math.cos(y), -Math.sin(y)]; return [Q.position.x + f[0] * d + s[0] * (side || 0), Q.position.y + up, Q.position.z + f[1] * d + s[1] * (side || 0)]; }; return Q; }
const QW_UB = { n: "Unbound", col: "#ff9a4a", cls: "open", iso: 1,
  build(W, O) { const Q = qwStage(W, O), P = Q.userData.P; O.spikes = []; P.crown.children.forEach(m => { if (m.geometry && m.geometry.type === "ConeGeometry") O.spikes.push({ m, p: m.position.clone(), r: m.rotation.clone() }); }); },
  tick(W, O, t) { const Q = O.Q, P = Q.userData.P, u = O.u, sec = performance.now() / 1000, E = chrE, k = E(clamp((u - .3) / .4, 0, 1));
    qwGoddessPose(Q, sec, { spread: E(clamp((u - .35) / .35, 0, 1)), storm: .4 + .6 * k, bolt: k, clench: E(clamp((u - .55) / .2, 0, 1)), down: .1 - .2 * k });
    O.spikes.forEach((s, i) => { const d = 1 + k * (2.2 + (i % 3) * .6); s.m.position.set(s.p.x * d, s.p.y * (1 + k * .8), s.p.z * d); s.m.rotation.set(s.r.x + k * (i % 2 ? .9 : -.7), s.r.y + k * i * .3, s.r.z + k * (i % 2 ? -.6 : .5)); });
    P.U.uRim.value = .55 + .7 * k; P.halo.forEach(f => f.children.forEach(m => m.material && m.material.color && m.material.color.setRGB(1, .77 - .3 * k, .42 - .25 * k)));
    P.eyes.forEach(e => e.material.color.setRGB(1, 1 - .3 * k, 1 - .5 * k)); },
  shots: [{ id: "unbound", min: 14000, enter: (O) => { O.au && O.au.padOn(.3); try { chrFx(O.au, "rumble"); } catch (e) {} setTimeout(() => { if (G.chr === O) { qwRoar(O.au); chrTitle("Form 2", "The Cube Queen Unbound", "The Last Count begins"); } }, 7600); },
    cam: (u, e, O) => { const k = chrE(u); O.Q.userData.P.head.getWorldPosition(O.head); const h = O.head; return { p: opnLerp(O.front(90, 140), O.front(330, 110, 60), Math.pow(k, 1.2)), l: opnLerp([h.x, h.y + 6, h.z], [O.Q.position.x, O.Q.position.y + 125, O.Q.position.z], k), fov: 40 + 8 * k }; } }] };
const QW_FALL = { n: "The Fall", col: "#9fd4ff", cls: "open", iso: 1,
  build(W, O) { const Q = qwStage(W, O), P = Q.userData.P; Q.updateMatrixWorld(true); O.bits = []; const v = new TH.Vector3();
    Q.traverse(o => { if (!o.isMesh || o.material === P.fm || o === P.fim) return; o.getWorldPosition(v); O.bits.push({ o, y: v.y }); });
    const ys = O.bits.map(b => b.y), y0 = Math.min(...ys), y1 = Math.max(...ys); O.bits.forEach((b, i) => { b.at = .2 + .55 * (b.y - y0) / (y1 - y0 + 1e-6) + (i % 7) * .006; b.v = [(Math.random() - .5) * 30, 6 + Math.random() * 12, (Math.random() - .5) * 30]; b.w = [(Math.random() - .5) * 1.4, (Math.random() - .5) * 1.4, (Math.random() - .5) * 1.4]; }); },
  tick(W, O, t) { const Q = O.Q, P = Q.userData.P, u = O.u, sec = performance.now() / 1000, E = chrE, kneel = E(clamp(u / .25, 0, 1));
    if (!O.fallen) qwGoddessPose(Q, sec, { down: .5 * kneel, storm: .3, clench: 0 }); P.s1.rotation.x += .35 * kneel; P.legs[0].hj.rotation.x -= .9 * kneel; P.legs[0].kn.rotation.x += 1.5 * kneel; P.legs[1].kn.rotation.x += .5 * kneel;
    Q.position.y = O.C[1] - 60 - 22 * kneel; const dt = O.lt ? Math.min(.05, sec - O.lt) : 0; O.lt = sec;
    O.bits.forEach(b => { if (u < b.at) return; if (!b.free) { b.free = 1; O.g.attach(b.o); } b.o.position.x += b.v[0] * dt; b.o.position.y += b.v[1] * dt; b.o.position.z += b.v[2] * dt; b.v[1] -= 9 * dt; b.o.rotation.x += b.w[0] * dt; b.o.rotation.y += b.w[1] * dt; b.o.rotation.z += b.w[2] * dt; });
    /* her face is the last of her, and in the end it is the Advisor's */
    P.fm.uniforms.uK.value = E(clamp((u - .62) / .2, 0, 1)); P.fm.uniforms.uT.value = sec; P.fm.uniforms.uA.value = 1 - E(clamp((u - .9) / .1, 0, 1)); P.U.uRim.value = .55 * (1 - E(clamp((u - .5) / .3, 0, 1)));
    P.eyes.forEach(e => { e.material.opacity = .8 * (1 - E(clamp((u - .9) / .1, 0, 1))); e.material.color.setRGB(1 - .6 * P.fm.uniforms.uK.value, 1, 1 + .9 * P.fm.uniforms.uK.value); }); },
  shots: [{ id: "fall", min: 16000, lines: [QW_L.k0], enter: (O) => { O.au && O.au.padOn(.25); try { chrFx(O.au, "rumble"); } catch (e) {} },
    cam: (u, e, O) => { const k = chrE(u); O.Q.userData.P.head.getWorldPosition(O.head); const h = O.head; return { p: opnLerp(O.front(320, 120, -50), O.front(110, 120, 10), k), l: opnLerp([O.Q.position.x, O.Q.position.y + 110, O.Q.position.z], [h.x, h.y + 6, h.z], k), fov: 44 - 8 * k }; } }] };
function qwUbPlay(done) { return chrPlay(QW_UB, { done }); }
function qwFallPlay(done) { return chrPlay(QW_FALL, { done }); }
function qwBothPlay() { return qwUbPlay(() => setTimeout(() => qwFallPlay(), 600)); }
