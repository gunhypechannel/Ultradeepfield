
/* ---------- v1265 THE GALACTIC CONSIGNMENT DOCK (owner's brief): the Exchange gets a home on the galaxy map. An ancient alien trading
   station built round an orbital harbour floats above the Outer Reach, high over the plane so it covers no world, field or route: two
   great carved rings with orange energy in their seams, a hub and spire, eight docking piers with landing pads, cargo containers and cranes
   on the piers, the Exchange's insignia and three holographic trade boards, and merchant ships slowly arriving and leaving. Tap it for
   the Dock panel: Enter Exchange, My Listings, My Transactions, Exchange Information. The marketplace itself is the existing server-side
   Exchange (listings, purchases, fees, history all settled on the server); nothing about trading changes. Built once, the first time the
   camera comes near; it only animates while it can be seen. Motion is slow. ---------- */
const XD = { ang: 5.85, y: 44 };
function xdPos() { const r = (LAYERS[2].r0 + LAYERS[2].r1) / 2; return new TH.Vector3(Math.cos(XD.ang) * r, XD.y, Math.sin(XD.ang) * r); }
function xdTex() { if (xdTex.T) return xdTex.T; const N = 256;
  const mk = (draw) => { const c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"); draw(x); const t = new TH.CanvasTexture(c); t.wrapS = t.wrapT = TH.RepeatWrapping; t.anisotropy = 4; return t; };
  const r = (() => { let s = 911; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const metal = mk(x => { x.fillStyle = "#2b2824"; x.fillRect(0, 0, N, N); for (let i = 0; i < 2400; i++) { const v = 30 + r() * 40; x.fillStyle = `rgba(${v + 8},${v + 4},${v},.35)`; x.fillRect(r() * N, r() * N, 1 + r() * 3, 1 + r() * 3); }
    x.strokeStyle = "rgba(10,8,6,.85)"; x.lineWidth = 2; for (let i = 0; i <= N; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, N); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(N, i); x.stroke(); }
    x.strokeStyle = "rgba(120,110,96,.35)"; x.lineWidth = 1; for (let i = 1; i <= N; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, N); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(N, i); x.stroke(); }
    x.fillStyle = "rgba(160,150,130,.55)"; for (let a = 4; a < N; a += 32) for (let b = 4; b < N; b += 32) { x.fillRect(a, b, 2, 2); x.fillRect(a + 23, b, 2, 2); }
    for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(0,0,0,${.15 + r() * .2})`; x.fillRect(Math.floor(r() * 8) * 32 + 3, Math.floor(r() * 8) * 32 + 3, 26, 26); } });
  const glow = mk(x => { x.fillStyle = "#000"; x.fillRect(0, 0, N, N); x.strokeStyle = "#ff8a2a"; x.shadowColor = "#ff9a3a"; x.shadowBlur = 6; x.lineWidth = 1.6;
    for (let i = 16; i < N; i += 64) { x.beginPath(); x.moveTo(0, i); x.lineTo(N, i); x.stroke(); }
    for (let i = 0; i < 40; i++) { const gx = r() * N, gy = Math.floor(r() * 4) * 64 + 26 + r() * 20; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + 6, gy); x.lineTo(gx + 6, gy + 8); x.moveTo(gx + 10, gy + 4); x.lineTo(gx + 16, gy + 4); x.stroke(); } });
  const cont = mk(x => { x.fillStyle = "#8a8a8a"; x.fillRect(0, 0, N, N); for (let i = 0; i < N; i += 10) { x.fillStyle = i % 20 ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.12)"; x.fillRect(i, 0, 5, N); }
    x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(0, 0, N, 10); x.fillRect(0, N - 10, N, 10); x.fillStyle = "rgba(255,255,255,.7)"; x.font = "bold 30px monospace"; x.fillText("UDF·" + Math.floor(r() * 900 + 100), 18, N / 2); });
  const pad = mk(x => { x.fillStyle = "#24221f"; x.fillRect(0, 0, N, N); x.translate(N / 2, N / 2); x.strokeStyle = "#e8a050"; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, N * .42, 0, TAU); x.stroke(); x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.arc(0, 0, N * .32, 0, TAU); x.stroke(); x.setLineDash([]);
    x.fillStyle = "#e8a050"; x.font = "bold 70px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("⬡", 0, 0); });
  return xdTex.T = { metal, glow, cont, pad }; }
function xdHolo(lines, col, w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.strokeStyle = col; x.lineWidth = 3; x.shadowColor = col; x.shadowBlur = 12; x.strokeRect(6, 6, w - 12, h - 12);
  x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "middle"; lines.forEach((l, i) => { x.font = `${l[1]} ${l[2]}px Oxanium, sans-serif`; x.fillText(l[0], w / 2, h * (i + 1) / (lines.length + 1)); });
  for (let y = 0; y < h; y += 4) { x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(0, y, w, 1); } return new TH.CanvasTexture(c); }
function xdBuild(W) { const T = xdTex(), g = new TH.Group(), P = xdPos(); g.position.copy(P); W.add(g);
  const mat = (rep, ei) => { const m = new TH.MeshStandardMaterial({ map: T.metal.clone(), roughness: .6, metalness: .72, emissive: 0xff8a2a, emissiveMap: T.glow.clone(), emissiveIntensity: ei == null ? 1.25 : ei }); m.map.needsUpdate = m.emissiveMap.needsUpdate = true; m.map.repeat.set(rep[0], rep[1]); m.emissiveMap.repeat.set(rep[0], rep[1]); return m; };
  const ring1 = new TH.Mesh(new TH.TorusGeometry(9, 1.35, 18, 96), mat([10, 1])); ring1.rotation.x = Math.PI / 2; g.add(ring1);
  const ring2 = new TH.Mesh(new TH.TorusGeometry(13, .75, 14, 120), mat([14, 1], .9)); ring2.rotation.x = Math.PI / 2 + .12; ring2.position.y = 1.6; g.add(ring2);
  const hub = new TH.Mesh(new TH.CylinderGeometry(3.4, 4.6, 8, 28, 1), mat([4, 2])); g.add(hub);
  const cap = new TH.Mesh(new TH.ConeGeometry(3.4, 3, 28), mat([4, 1], .6)); cap.position.y = 5.5; g.add(cap);
  const spire = new TH.Mesh(new TH.CylinderGeometry(.35, 1, 12, 12), mat([1, 4], .8)); spire.position.y = 12.5; g.add(spire);
  for (let k = 0; k < 6; k++) { const sp = new TH.Mesh(new TH.BoxGeometry(.5, .5, 9), mat([1, 3], .7)), a = k / 6 * TAU; sp.position.set(Math.cos(a) * 6.2, 0, Math.sin(a) * 6.2); sp.lookAt(0, 0, 0); g.add(sp); } /* spokes, hub to ring */
  const padM = new TH.MeshStandardMaterial({ map: T.pad, roughness: .7, metalness: .4, emissive: 0xffa050, emissiveMap: T.pad, emissiveIntensity: .45 }), pads = [];
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + .2, pier = new TH.Mesh(new TH.BoxGeometry(10, .7, 2), mat([4, 1], .8)); pier.position.set(Math.cos(a) * 18, -.6, Math.sin(a) * 18); pier.rotation.y = -a; g.add(pier);
    const pd = new TH.Mesh(new TH.CylinderGeometry(2.6, 2.6, .45, 28), [mat([2, 1], .5), padM, padM]); pd.position.set(Math.cos(a) * 24.5, -.6, Math.sin(a) * 24.5); g.add(pd); pads.push(pd.position.clone());
    if (k % 2 === 0) { const cr = new TH.Mesh(new TH.BoxGeometry(.35, 5, .35), mat([1, 2], .3)); cr.position.set(Math.cos(a) * 15, 2, Math.sin(a) * 15); g.add(cr); const arm = new TH.Mesh(new TH.BoxGeometry(5, .3, .3), mat([2, 1], .3)); arm.position.set(Math.cos(a) * 16.5, 4.4, Math.sin(a) * 16.5); arm.rotation.y = -a; g.add(arm); } }
  { const n = 64, cg = new TH.BoxGeometry(1.3, .8, .8), cm = new TH.MeshStandardMaterial({ map: T.cont, roughness: .65, metalness: .5 }), im = new TH.InstancedMesh(cg, cm, n), M4 = new TH.Matrix4(), q = new TH.Quaternion(), C = [0xc0563a, 0x3a7ac0, 0xc0a03a, 0x6a6a6a, 0x3ac08a, 0x9a4ac0], col = new TH.Color(), rr = rnd(17);
    for (let i = 0; i < n; i++) { const k = i % 8, a = k / 8 * TAU + .2, d = 14 + (Math.floor(i / 8) % 4) * 2.1, side = (Math.floor(i / 32) ? 1 : -1) * .55, sx = Math.cos(a) * d - Math.sin(a) * side, sz = Math.sin(a) * d + Math.cos(a) * side;
      q.setFromAxisAngle(new TH.Vector3(0, 1, 0), -a); M4.compose(new TH.Vector3(sx, .2 + (rr() < .3 ? .8 : 0), sz), q, new TH.Vector3(1, 1, 1)); im.setMatrixAt(i, M4); im.setColorAt(i, col.set(C[i % C.length])); }
    g.add(im); }
  const add = (tex, w, h) => { const s = new TH.Sprite(new TH.SpriteMaterial({ map: tex, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false })); s.scale.set(w, h, 1); g.add(s); return s; };
  const ins = add(xdHolo([["⬡", "700", 120], ["GALACTIC EXCHANGE", "800", 46], ["CONSIGNMENT DOCK", "600", 30]], "#ffa64a", 512, 360), 15, 10.5); ins.position.y = 21;
  const boards = [[["BUY · SELL · TRADE", "800", 44], ["COMMANDERS' MARKET", "600", 28]], [["RARE FINDS", "800", 48], ["SERIAL PIECES · SETS", "600", 26]], [["LIVE TRADES", "800", 46], ["ALL ACROSS THE GALAXY", "600", 26]]].map((L, i) => {
    const m = new TH.Mesh(new TH.PlaneGeometry(7, 3.6), new TH.MeshBasicMaterial({ map: xdHolo(L, i === 1 ? "#ffcf6a" : "#6ae8ff", 512, 264), transparent: true, opacity: .8, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide })), a = i / 3 * TAU + .9;
    m.position.set(Math.cos(a) * 11, 6, Math.sin(a) * 11); m.lookAt(Math.cos(a) * 30, 6, Math.sin(a) * 30); g.add(m); return m; });
  const beacon = add(glowTex("255,170,90", 1), 4, 4); beacon.position.y = 18.8;
  const L = new TH.PointLight(0xffa050, 1.6, 140, 1.6); L.position.y = 8; g.add(L);
  /* merchant ships: a hull and engine glow, arriving at a pad, resting, leaving */
  const shipM = new TH.MeshStandardMaterial({ map: T.metal, roughness: .5, metalness: .8, emissive: 0x6ae8ff, emissiveMap: T.glow, emissiveIntensity: .35 }), ships = [];
  for (let i = 0; i < 5; i++) { const s = new TH.Group(), body = new TH.Mesh(new TH.CylinderGeometry(.55, .75, 3.4, 10), shipM); body.rotation.z = Math.PI / 2; s.add(body); const nose = new TH.Mesh(new TH.ConeGeometry(.55, 1.3, 10), shipM); nose.rotation.z = -Math.PI / 2; nose.position.x = 2.3; s.add(nose);
    const pod = new TH.Mesh(new TH.BoxGeometry(1.6, .6, 1.8), shipM); pod.position.set(-.3, -.2, 0); s.add(pod); const eg = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("140,220,255", 1), transparent: true, blending: TH.AdditiveBlending, depthWrite: false })); eg.position.x = -2.1; eg.scale.setScalar(1.6); s.add(eg);
    s.userData = { pad: pads[(i * 3) % 8], ph: i / 5, eg }; g.add(s); ships.push(s); }
  return { g, ring1, ring2, ins, boards, beacon, ships, P }; }
function xdTick(W, t) { const cp = W.camera.position, P = XD.P || (XD.P = xdPos()), d = cp.distanceTo(P);
  if (!XD.o) { if (d > 2600) return; XD.o = xdBuild(W); } const o = XD.o; o.g.visible = d < 3200; if (!o.g.visible || d > 1800) return;
  o.ring1.rotation.z = t * .00002; o.ring2.rotation.z = -t * .000014; o.ins.position.y = 21 + Math.sin(t * .0006) * .3; o.ins.material.opacity = .82 + .08 * Math.sin(t * .0011);
  o.boards.forEach((b, i) => { b.material.opacity = .72 + .1 * Math.sin(t * .0009 + i * 2); }); o.beacon.material.opacity = .6 + .25 * Math.sin(t * .0015);
  const CY = 70000; for (const s of o.ships) { const u = ((t / CY) + s.userData.ph) % 1, pd = s.userData.pad, out = pd.clone().setLength(pd.length() + 60).add(new TH.Vector3(0, 14, 0)), dock = pd.clone().add(new TH.Vector3(0, 1.1, 0));
    let k, from, to; if (u < .4) { k = u / .4; from = out; to = dock; } else if (u < .6) { k = 1; from = dock; to = dock; } else { k = (u - .6) / .4; from = dock; to = out.clone().add(new TH.Vector3(0, 8, 0)); }
    const e = k * k * (3 - 2 * k); s.position.copy(from).lerp(to, e); const dir = to.clone().sub(from); if (dir.lengthSq() > .01) s.rotation.y = Math.atan2(-dir.z, dir.x); s.userData.eg.material.opacity = u >= .4 && u < .6 ? .15 : .85; } }
setTimeout(() => { try {
  const pm0 = pnMapTick; pnMapTick = function (W, t, T) { const r = pm0.apply(this, arguments); try { if (W && W.scene && W.camera) xdTick(W, t); } catch (e) {} return r; };
  const ov0 = overlay3D; overlay3D = function (W, fx, w, h, dpr, t, T) { const r = ov0.apply(this, arguments); try { if (!W || !XD.o || !XD.o.g.visible || W.cam.cine || W.cam.live) return r;
      const V = XD.V || (XD.V = new TH.Vector3()); V.copy(XD.P).add(new TH.Vector3(0, 6, 0)); const d = V.distanceTo(W.camera.position); V.project(W.camera); if (V.z >= 1 || Math.abs(V.x) > 1.1 || Math.abs(V.y) > 1.1) return r;
      const x = (V.x * .5 + .5) * w, y = (-V.y * .5 + .5) * h, k = (h / 2) / Math.tan(W.camera.fov * Math.PI / 360), sr = clamp(k * 26 / d, 18, 220); (W.hits = W.hits || []).push({ xdock: 1, x, y, sr });
      if (d < 1400) { const ctx = fx.getContext("2d"), yy = y + Math.min(sr * .9, 160) + 10; ctx.save(); ctx.font = "700 11px Oxanium, sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(255,180,100,.95)"; ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 4; ctx.fillText("GALACTIC EXCHANGE", x, yy); ctx.restore(); } } catch (e) {} return r; };
  const sx0 = shXc; shXc = function () { const t = sheet && sheet.tab; if (t !== "dock" && t !== "info") return sx0.apply(this, arguments); let base = ""; try { const s0 = sheet.tab; sheet.tab = "show"; base = sx0.apply(this, arguments); sheet.tab = s0; } catch (e) {}
    const b = XC.bal, P = XC.pulse; if (!P && typeof bsPulse === "function" && !shXc.pl) { shXc.pl = 1; bsPulse().then(() => { if (sheet && sheet.type === "xc" && (sheet.tab === "dock" || sheet.tab === "info")) renderSheet(); }).catch(() => {}).finally(() => setTimeout(() => shXc.pl = 0, 30000)); }
    const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#ffa64a">The Outer Reach · above the plane</div><h2>Galactic Consignment Dock</h2><p class="note">Where commanders across the galaxy trade with one another.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
    if (t === "info") return head + `<div class="xdinfo">
      <div class="card"><b>How it works</b><p class="note">List a piece from your hold at the price you choose. It is held by the Exchange while it is listed. When another commander buys it, the piece goes to their Vault and the Galactic Credits to yours. Unsold pieces come back to your Vault when the listing ends.</p></div>
      <div class="card"><b>Fees</b><dl class="kv"><dt>Sale commission</dt><dd>${b ? b.fee : "…"}% of the price, only when it sells</dd><dt>Listing slots</dt><dd>${b && b.slots != null ? b.slots : "…"} at a time</dd><dt>Currency</dt><dd>Galactic Credits, earned in play and never bought</dd></dl></div>
      <div class="card"><b>What can be traded</b><p class="note">Flagship gear, materials, cosmetics and other pieces marked tradeable. Bound pieces, account rewards and Void Shards cannot be listed. Every sale is settled on the Exchange's server: two commanders can never buy the same piece, and a failed purchase never costs you credits.</p></div>
      <div class="segc"><button class="btn amber" data-act="xcTab" data-v="dock">‹ Back to the Dock</button></div></div>`;
    return head + `<div class="xddock">
      <div class="xdhero"><div class="xdins">⬡</div><div><b>${b ? "₵ " + fmt(b.cr) : "₵ …"}</b><small>Your Galactic Credits</small></div></div>
      ${typeof xcPulseHTML === "function" ? xcPulseHTML() : ""}
      <div class="xdgrid">
        <button class="xdb main" data-act="xcTab" data-v="show"><i>⬡</i><b>Enter Exchange</b><small>Browse every listing</small></button>
        <button class="xdb" data-act="xcTab" data-v="list"><i>▤</i><b>My Listings</b><small>Active, sold, expired</small></button>
        <button class="xdb" data-act="xcTab" data-v="hist"><i>⇄</i><b>My Transactions</b><small>Bought and sold</small></button>
        <button class="xdb" data-act="xcTab" data-v="info"><i>ⓘ</i><b>Exchange Information</b><small>Fees and rules</small></button></div></div>`; };
  document.head.insertAdjacentHTML("beforeend", `<style>
.xddock{display:flex;flex-direction:column;gap:10px}.xdhero{display:flex;gap:14px;align-items:center;padding:14px;border-radius:14px;border:1px solid rgba(255,166,74,.45);background:radial-gradient(circle at 15% 50%,rgba(255,140,40,.22),rgba(10,14,22,.95) 70%)}
.xdins{font-size:44px;color:#ffa64a;text-shadow:0 0 18px rgba(255,150,60,.8);line-height:1}.xdhero b{display:block;font-family:var(--f-display);font-size:22px;color:#ffe2b8}.xdhero small{color:#b8a690}
.xdgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.xdb{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px;border-radius:14px;border:1px solid rgba(255,166,74,.35);background:linear-gradient(160deg,rgba(255,150,60,.1),rgba(8,12,20,.95) 65%);color:inherit;font:inherit;text-align:left;cursor:pointer}
.xdb i{font-style:normal;font-size:22px;color:#ffa64a}.xdb b{font-family:var(--f-display);letter-spacing:.04em}.xdb small{color:#9fb0c2;font-size:12px}.xdb.main{grid-column:1/-1;border-color:rgba(255,166,74,.7);box-shadow:0 0 20px rgba(255,140,40,.18) inset}
.xdinfo{display:flex;flex-direction:column;gap:10px}</style>`);
} catch (e) {} }, 0);
