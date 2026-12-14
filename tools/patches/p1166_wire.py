"""v1166 THE DEPTHS, CINEMATIC (owner: "how can we make it all more visually engaging and cinematic", "build it all").
* The descent: before every fight the camera sinks down a carved stone shaft, torches passing, and the floor number rises in gold. Slow,
  no flashes. Tap to skip.
* Warden entrances: on a Warden floor the shaft opens on a dark hall and the Warden rises out of the floor (a code-built model: the Gate,
  the Scales, the Serpent, the Scarab, the Colossus; obsidian with gold veins, turning slowly), with its name card. The Advisor names it.
* Battles in the Depths are fought in the Keepers' hall (the hall painting behind the field, with gold dust) instead of open space.
* The Signature ceremony: a vault door grinds open on amber light and the serial number is engraved before the piece's reveal.
* The pyramid cross-section on the Depths page: the hundred floors as a cut-away pyramid, your path glowing down it, this week's deepest
  commanders marked at their floors.
* Sound: a low drone while the Depths page is open, deepening floor by floor, and a heavy stone hit as a Warden rises (sound effects on).
GAME_V 1166."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1166;", s); assert k == 1
# the Keepers' hall behind Depths battles
rep("else bpSpace(x, W, H);\n    }", "else bpSpace(x, W, H);\n    try { if (r && r.pyd) pydArena(x, W, H, d); } catch (e) {}\n    }")
JS = r'''
/* ---------- v1166 the Depths, cinematic ---------- */
const PYD_HALL = new Image(); PYD_HALL.decoding = "async"; PYD_HALL.onload = () => { try { if (battle && battle.r && battle.r.pyd) battle.bg = null; } catch (e) {} }; setTimeout(() => { PYD_HALL.src = "art/pyd/rA.webp"; }, 5000);
function pydArena(x, W, H, d) { if (!PYD_HALL.complete || !PYD_HALL.naturalWidth) return; const iw = PYD_HALL.naturalWidth, ih = PYD_HALL.naturalHeight, k = Math.max(W / iw, H / ih), w = iw * k, h = ih * k;
  x.globalAlpha = 1; x.drawImage(PYD_HALL, (W - w) / 2, (H - h) / 2, w, h);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(4,3,2,.42)"); g.addColorStop(.5, "rgba(4,3,2,.16)"); g.addColorStop(1, "rgba(4,3,2,.5)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const v = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .2, W / 2, H / 2, Math.max(W, H) * .75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.4)"); x.fillStyle = v; x.fillRect(0, 0, W, H);
  const r = rnd(77); x.fillStyle = "#ffd88a"; for (let i = 0; i < Math.round(W * H / 9000); i++) { x.globalAlpha = .08 + r() * .22; const s = (.6 + r() * 1.4) * (d || 1); x.fillRect(r() * W, r() * H, s, s); } x.globalAlpha = 1; }
/* stone and gold textures for the shaft and the Wardens */
let PYD_TX = null;
function pydTex() { if (PYD_TX) return PYD_TX;
  const stone = texCanvas(256, 256, (x, w, h) => { const r = rnd(9); x.fillStyle = "#2a2219"; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 20 + r() * 40 | 0; x.fillStyle = `rgba(${v + 18},${v + 10},${v},${.25 + r() * .35})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    x.strokeStyle = "rgba(0,0,0,.55)"; x.lineWidth = 3; for (let y = 0; y <= h; y += 64) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } for (let y = 0; y < h; y += 64) for (let X = (y / 64 % 2) * 64; X < w; X += 128) { x.beginPath(); x.moveTo(X, y); x.lineTo(X, y + 64); x.stroke(); }
    x.strokeStyle = "rgba(232,194,90,.35)"; x.lineWidth = 2; for (let i = 0; i < 10; i++) { const cx = 20 + r() * 216, cy = 16 + (r() * 4 | 0) * 64; x.beginPath(); x.arc(cx, cy + 30, 8 + r() * 6, 0, Math.PI * (1 + r())); x.stroke(); x.beginPath(); x.moveTo(cx - 8, cy + 46); x.lineTo(cx + 8, cy + 46); x.stroke(); } });
  const obs = texCanvas(256, 256, (x, w, h) => { const r = rnd(4); x.fillStyle = "#0d0a10"; x.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { const v = r() * 30 | 0; x.fillStyle = `rgba(${v + 20},${v + 16},${v + 26},.5)`; x.fillRect(r() * w, r() * h, 2, 2); } });
  const vein = texCanvas(256, 256, (x, w, h) => { const r = rnd(12); x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ffb840"; x.lineCap = "round";
    for (let i = 0; i < 26; i++) { let X = r() * w, Y = r() * h; x.lineWidth = .8 + r() * 2.2; x.globalAlpha = .45 + r() * .55; x.beginPath(); x.moveTo(X, Y); for (let j = 0; j < 6; j++) { X += (r() - .5) * 60; Y += (r() - .5) * 60; x.lineTo(X, Y); } x.stroke(); } x.globalAlpha = 1; });
  for (const t of [stone, obs, vein]) { t.wrapS = t.wrapT = TH.RepeatWrapping; }
  return PYD_TX = { stone, obs, vein }; }
function pydMat(col) { const T = pydTex(); return new TH.MeshStandardMaterial({ color: 0x1a1520, map: T.obs, emissive: new TH.Color(col || 0xffb840), emissiveMap: T.vein, emissiveIntensity: .85, metalness: .55, roughness: .38 }); }
function pydGold() { return new TH.MeshStandardMaterial({ color: 0xd8a640, metalness: .9, roughness: .28, emissive: 0x3a2400 }); }
/* the five Warden forms */
const PYD_FORM = { 5: "gate", 10: "scales", 15: "court", 20: "lance", 25: "lance", 30: "maw", 35: "court", 40: "scarab", 45: "scarab", 50: "scales", 55: "colossus", 60: "serpent", 65: "court", 70: "scarab", 75: "lance", 80: "maw", 85: "gate", 90: "colossus", 95: "colossus", 100: "colossus" };
function pydWardenModel(f) { const k = PYD_FORM[f] || PYD_FORM[5 + ((f / 5 - 1) % 20) * 5] || "gate", g = new TH.Group(), M = pydMat(f >= 50 ? 0xffc860 : 0xff9a40), Gd = pydGold(), add = (geo, m, x, y, z, rx, ry, rz) => { const o = new TH.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); g.add(o); return o; };
  if (k === "gate") { add(new TH.BoxGeometry(.5, 4, .6), M, -1.4, 2); add(new TH.BoxGeometry(.5, 4, .6), M, 1.4, 2); add(new TH.BoxGeometry(3.6, .55, .7), M, 0, 4.2); add(new TH.TorusGeometry(.8, .09, 10, 40), Gd, 0, 2.2, .1); add(new TH.OctahedronGeometry(.42, 0), Gd, 0, 2.2, .1); }
  else if (k === "scales") { add(new TH.CylinderGeometry(.18, .35, 3.6, 12), M, 0, 1.8); add(new TH.BoxGeometry(3.8, .14, .14), Gd, 0, 3.55); for (const sx of [-1.8, 1.8]) { add(new TH.CylinderGeometry(.55, .4, .12, 20), Gd, sx, 2.4); for (let i = 0; i < 3; i++) { const a = i * 2.09; add(new TH.CylinderGeometry(.015, .015, 1.15, 4), Gd, sx + Math.cos(a) * .35, 2.98, Math.sin(a) * .35); } } add(new TH.ConeGeometry(.9, .5, 4), M, 0, .25); }
  else if (k === "court") { for (let i = 0; i < 5; i++) { const a = -.9 + i * .45, o = add(new TH.BoxGeometry(.7, 2.8 + (i === 2 ? .8 : 0), .7), M, Math.sin(a) * 2.2, 1.4 + (i === 2 ? .4 : 0), -Math.cos(a) * 1.1 + .6); add(new TH.SphereGeometry(.3, 16, 12), Gd, o.position.x, o.position.y + (i === 2 ? 1.8 : 1.6), o.position.z + .1); } }
  else if (k === "lance") { add(new TH.CylinderGeometry(.55, .75, 2.6, 8), M, 0, 1.3); add(new TH.CylinderGeometry(.75, .55, .5, 8), M, 0, 2.85); add(new TH.ConeGeometry(.45, 1.1, 4), M, 0, 3.65); add(new TH.CylinderGeometry(.05, .05, 4.6, 6), Gd, 1, 2.4, .2, 0, 0, .12); add(new TH.ConeGeometry(.16, .6, 4), Gd, 1.28, 4.85, .2, 0, 0, .12); if (f === 20) { add(new TH.CylinderGeometry(.05, .05, 4.6, 6), Gd, -1, 2.4, .2, 0, 0, -.12); add(new TH.ConeGeometry(.16, .6, 4), Gd, -1.28, 4.85, .2, 0, 0, -.12); } }
  else if (k === "maw") { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(new TH.ConeGeometry(.22, 1, 4), i % 2 ? Gd : M, Math.cos(a) * 1.6, 2.2 + Math.sin(a) * 1.6, 0, 0, 0, a + Math.PI / 2); } add(new TH.TorusGeometry(1.95, .28, 10, 40), M, 0, 2.2); }
  else if (k === "serpent") { add(new TH.TorusKnotGeometry(1.2, .32, 120, 14, 2, 3), M, 0, 2.2); add(new TH.ConeGeometry(.35, .9, 6), Gd, 0, 3.9, 0, 0, 0, 0); }
  else if (k === "scarab") { const sh = add(new TH.SphereGeometry(1.4, 24, 16), M, 0, 1.4); sh.scale.set(1, .6, 1.35); add(new TH.SphereGeometry(.6, 16, 12), M, 0, 1.3, 1.6); add(new TH.BoxGeometry(.06, .9, 2.4), Gd, 0, 2.15, 0); for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = -.8 + (i >> 1) * .8; add(new TH.CylinderGeometry(.06, .04, 1.4, 5), Gd, sd * 1.5, .6, z, 0, 0, sd * .9); } add(new TH.CircleGeometry(.9, 32), Gd, 0, 3.4, -.4); }
  else { add(new TH.BoxGeometry(2.4, 1.2, 1.8), M, 0, .6); add(new TH.BoxGeometry(1.6, 2.2, 1.1), M, 0, 2.3); add(new TH.BoxGeometry(.95, .95, .95), M, 0, 3.9); add(new TH.ConeGeometry(.22, 1, 4), M, -.3, 4.7); add(new TH.ConeGeometry(.22, 1, 4), M, .3, 4.7); add(new TH.BoxGeometry(.5, .2, .6), Gd, 0, 3.75, .55); for (const sx of [-.42, .42]) add(new TH.SphereGeometry(.07, 8, 6), new TH.MeshBasicMaterial({ color: 0xffd36a }), sx * .5, 4.0, .5); }
  return g; }
function pydCineFree() { const c = pydCine.C; if (!c) return; pydCine.C = null; try { cancelAnimationFrame(c.raf); } catch (e) {} try { c.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); c.R.dispose(); c.R.forceContextLoss && c.R.forceContextLoss(); } catch (e) {} try { c.el.remove(); } catch (e) {} }
function pydThud() { try { if (typeof AU === "undefined" || !AU.ctx || AU.muted || AU.sfxOn === false) return; const c = AU.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(32, t + 1.4); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.35, t + .06); g.gain.exponentialRampToValueAtTime(.0001, t + 1.8); o.connect(g); g.connect(AU.sfx || AU.master || c.destination); o.start(t); o.stop(t + 1.9); } catch (e) {} }
function pydCine(f, rm, done) { pydCineFree(); if (typeof TH === "undefined" || !TH.WebGLRenderer) { done(); return; }
  let fired = false; const fin = () => { if (fired) return; fired = true; const c = pydCine.C; if (c) { c.el.classList.add("out"); setTimeout(pydCineFree, 650); } done(); };
  const el = document.createElement("div"); el.className = "pydcine"; const W = Math.min(innerWidth, 1400), H = innerHeight; const W0 = pydWarden(f);
  el.innerHTML = `<canvas></canvas><div class="pydcn"><small>${W0 ? "Warden" : rm === "elite" ? "Elite floor" : "Floor"}</small><b>${f}</b>${W0 ? `<span>${esc(W0[0])}</span><i>${esc(W0[1])}</i>` : ""}</div><button class="pydskip" aria-label="Skip">Skip ›</button>`;
  document.body.appendChild(el); el.addEventListener("click", fin);
  let R; try { R = new TH.WebGLRenderer({ canvas: el.querySelector("canvas"), antialias: true, alpha: false }); } catch (e) { el.remove(); done(); return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2)); R.setSize(innerWidth, H, false); if (R.outputEncoding !== undefined && TH.sRGBEncoding) R.outputEncoding = TH.sRGBEncoding;
  const scene = new TH.Scene(); scene.background = new TH.Color(0x050403); scene.fog = new TH.Fog(0x050403, 6, 34);
  const cam = new TH.PerspectiveCamera(innerWidth < innerHeight ? 70 : 55, innerWidth / H, .1, 80); const T = pydTex(); T.stone.repeat.set(4, 10);
  const isW0 = !!W0, sTop = 4, sBot = isW0 ? -50 : -60, shaft = new TH.Mesh(new TH.CylinderGeometry(4, 4, sTop - sBot, 4, 1, true), new TH.MeshStandardMaterial({ map: T.stone, side: TH.BackSide, roughness: .9, metalness: .05, color: 0x9a8a70 })); shaft.rotation.y = Math.PI / 4; shaft.position.y = (sTop + sBot) / 2; scene.add(shaft);
  const torches = [new TH.PointLight(0xffa040, 1.5, 11, 2), new TH.PointLight(0xff9030, 1.3, 11, 2)]; torches.forEach(l => scene.add(l));
  const flG = new TH.ConeGeometry(.06, .24, 6), flM = new TH.MeshBasicMaterial({ map: texCanvas(32, 64, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, "#ffd070"); g.addColorStop(.5, "#ff8a20"); g.addColorStop(1, "#7a2a00"); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = rnd(3); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,${180 + r() * 60 | 0},90,${r() * .5})`; x.fillRect(r() * w, r() * h, 2, 3); } }) }), brG = new TH.CylinderGeometry(.06, .1, .35, 6), brM = pydGold();
  for (let i = 0; i < 11; i++) { const y = -2 - i * 5.5, sx = i % 2 ? 2.4 : -2.4; const fl = new TH.Mesh(flG, flM); fl.position.set(sx * 1.08, y + .3, 0); scene.add(fl); const br = new TH.Mesh(brG, brM); br.position.set(sx * 1.08, y, 0); scene.add(br); }
  scene.add(new TH.AmbientLight(0x3a3020, .6));
  let wm = null, hall = null; const isW = !!W0, Yb = -56;
  if (isW) { hall = new TH.Mesh(new TH.CylinderGeometry(9, 9, .3, 48), new TH.MeshStandardMaterial({ map: T.stone, color: 0x6a5a48, roughness: .8 })); hall.position.y = Yb - 1; scene.add(hall); wm = null; /* the Warden's painting arrives in the next pass; the boxy model is retired */ const kl = new TH.PointLight(0xffc870, 2.4, 16, 2); kl.position.set(0, Yb + 2.5, 1.5); scene.add(kl); const rim = new TH.PointLight(0x8a5aff, 1.1, 14, 2); rim.position.set(-3, Yb + 3, -6); scene.add(rim);
    if (PYD_HALL.complete && PYD_HALL.naturalWidth) { const tx = new TH.Texture(PYD_HALL); tx.needsUpdate = true; if (TH.sRGBEncoding) tx.encoding = TH.sRGBEncoding; const bp = new TH.Mesh(new TH.PlaneGeometry(34, 19), new TH.MeshBasicMaterial({ map: tx, color: 0x8a8070, fog: false })); bp.position.set(0, Yb + 6, -16); scene.add(bp); } }
  const t0 = performance.now(), D = isW ? 5.2 : 2.6, ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; let thud = false;
  const C = pydCine.C = { el, R, scene, raf: 0 };
  const loop = () => { if (pydCine.C !== C) return; const t = (performance.now() - t0) / 1000, e = ease(Math.min(1, t / 2.6));
    if (isW) { const yy = -2 + e * (Yb + 4.5); cam.position.set(Math.sin(t * .35) * .25, yy, e * 5.5); cam.lookAt(0, yy - 4 * (1 - e) + e * (Yb + 2.2 - yy), -3 * e); }
    else { const yy = -2 - e * 34; cam.position.set(Math.sin(t * .35) * .25, yy, 0); cam.lookAt(0, yy - 6, .01); }
    for (let i = 0; i < torches.length; i++) { const L = torches[i], ty = Math.round((cam.position.y + 2) / 5.5 - i) * 5.5 - 2; L.position.set(i % 2 ? 2.1 : -2.1, Math.min(-1.8, ty + .25), 0); L.intensity = 1.3 + .22 * Math.sin(t * 3.1 + i * 1.7) + .08 * Math.sin(t * 7.3 + i); }
    if (wm) { const v = Math.max(0, Math.min(1, (t - 2.4) / 2.6)); wm.position.y = Yb - 6.5 + ease(v) * 6.5; wm.rotation.y = .5 - t * .12; if (v > .02 && !thud) { thud = true; pydThud(); } if (v > .3) el.classList.add("named"); }
    else { if (t > (isW ? 2.4 : .9)) el.classList.add("named"); if (isW && t > 2.4 && !thud) { thud = true; pydThud(); } }
    R.render(scene, cam); if (t >= D) { fin(); return; } C.raf = requestAnimationFrame(loop); };
  loop(); }
/* the Signature ceremony */
function pydSigShow(it, f) { const el = document.createElement("div"); el.className = "pydsig"; const W = pydWarden(f);
  el.innerHTML = `<div class="pydvd l"></div><div class="pydvd r"></div><div class="pydsgc"><small>Signature</small><b data-sg="#${it.sg}"></b><span>${esc(fsItemName(it))}</span><i>${W ? esc(W[0]) + " · " : ""}Floor ${f} of the Pyramid Depths</i></div>`;
  document.body.appendChild(el); pydThud(); setTimeout(() => el.classList.add("open"), 60);
  const b = el.querySelector("b"), txt = "#" + it.sg; let i = 0; const tk = setInterval(() => { i++; b.textContent = txt.slice(0, i); if (i >= txt.length) clearInterval(tk); }, 260);
  const end = () => { clearInterval(tk); el.classList.add("out"); setTimeout(() => { el.remove(); try { bsNext(); } catch (e) {} }, 700); }; el.addEventListener("click", end); setTimeout(end, 5200); }
/* the pyramid cross-section */
function pydMapHTML(d) { return `<div class="pydmap"><canvas id="pydmapc" aria-label="The pyramid, floor ${d.floor} of 100"></canvas></div>`; }
function pydMapDraw() { const c = document.getElementById("pydmapc"), d = PYD.d; if (!c || !d) return; const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
  const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); const cx = w / 2, top = 10, base = h - 14, hw = Math.min(w * .46, (base - top) * 1.15), Y = f => top + (base - top) * Math.min(1, f / 100), half = f => hw * Math.min(1, f / 100);
  const g = x.createLinearGradient(0, top, 0, base); g.addColorStop(0, "#3a2c18"); g.addColorStop(1, "#140f08"); x.fillStyle = g; x.beginPath(); x.moveTo(cx, top); x.lineTo(cx + hw, base); x.lineTo(cx - hw, base); x.closePath(); x.fill();
  x.save(); x.clip(); x.strokeStyle = "rgba(0,0,0,.4)"; x.lineWidth = 1; for (let yy = top; yy < base; yy += 7) { x.beginPath(); x.moveTo(0, yy); x.lineTo(w, yy); x.stroke(); for (let xx = (yy / 7 % 2) * 9; xx < w; xx += 18) { x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 7); x.stroke(); } } x.restore();
  x.strokeStyle = "rgba(232,194,90,.55)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(cx, top); x.lineTo(cx + hw, base); x.lineTo(cx - hw, base); x.closePath(); x.stroke();
  x.font = "10px system-ui, sans-serif"; x.textAlign = "left"; for (let f = 10; f <= 100; f += 10) { const yy = Y(f); x.strokeStyle = "rgba(232,194,90,.18)"; x.beginPath(); x.moveTo(cx - half(f), yy); x.lineTo(cx + half(f), yy); x.stroke(); x.fillStyle = "rgba(232,194,90,.55)"; x.fillText(String(f), cx + half(f) + 4, yy + 3); }
  const fd = Math.min(100, d.floor), yb = Y(fd); x.strokeStyle = "#ffd36a"; x.lineWidth = 2.4; x.shadowColor = "rgba(255,200,90,.6)"; x.shadowBlur = 8; x.beginPath(); x.moveTo(cx, top + 2); for (let f = 1; f <= fd; f++) x.lineTo(cx + Math.sin(f * .7) * half(f) * .35, Y(f)); x.stroke(); x.shadowBlur = 0;
  const T = PYD.top && PYD.top.week ? PYD.top.week.filter(r => !r.me).slice(0, 6) : []; T.forEach((r, i) => { const f = Math.min(100, r.f), xx = cx + (i % 2 ? 1 : -1) * half(f) * (.55 + (i % 3) * .12), yy = Y(f); x.fillStyle = "#9fd8ff"; x.beginPath(); x.arc(xx, yy, 3, 0, 6.283); x.fill(); x.fillStyle = "rgba(200,230,255,.8)"; x.textAlign = i % 2 ? "left" : "right"; x.fillText(r.n.slice(0, 12), xx + (i % 2 ? 6 : -6), yy + 3); });
  const mx = cx + Math.sin(fd * .7) * half(fd) * .35; x.fillStyle = "#fff0c0"; x.beginPath(); x.arc(mx, yb, 4.5, 0, 6.283); x.fill(); x.fillStyle = "#ffd36a"; x.textAlign = "center"; x.font = "bold 11px system-ui, sans-serif"; x.fillText(`You · ${d.floor}`, mx, Math.max(top + 12, yb - 9));
  if (d.floor > 100) { x.fillStyle = "rgba(159,216,255,.8)"; x.fillText(`Below the base · floor ${d.floor}`, cx, base + 11); } }
{ const r0 = pydRunHTML; pydRunHTML = function (d) { const h = r0.apply(this, arguments); return h.replace('<div class="depstats">', pydMapHTML(d) + '<div class="depstats">'); }; }
{ const rs0 = renderSheet; renderSheet = function () { const r = rs0.apply(this, arguments); try { if (sheet && sheet.type === "depths") { requestAnimationFrame(pydMapDraw); if (!PYD.top) pydTop(); } } catch (e) {} return r; }; }
/* the drone */
const PDR = { o: null };
function pydDrone(t) { try { const on = sheet && sheet.type === "depths" && typeof AU !== "undefined" && AU.ctx && !AU.muted && AU.sfxOn !== false && !document.hidden;
    if (on && !PDR.o) { const c = AU.ctx, g = c.createGain(), lp = c.createBiquadFilter(), o1 = c.createOscillator(), o2 = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(); lp.type = "lowpass"; lp.frequency.value = 220; o1.type = "sawtooth"; o2.type = "sine"; lfo.frequency.value = .07; lg.gain.value = 40;
      lfo.connect(lg); lg.connect(lp.frequency); o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(AU.sfx || AU.master || c.destination); g.gain.value = 0; g.gain.setTargetAtTime(.035, c.currentTime, 1.5); o1.start(); o2.start(); lfo.start(); PDR.o = { g, o1, o2, lfo }; }
    if (PDR.o) { const f = PYD.d ? PYD.d.floor : 0, base = 55 * Math.pow(.5, Math.min(1, f / 100) * .6); PDR.o.o1.frequency.setTargetAtTime(base, AU.ctx.currentTime, 2); PDR.o.o2.frequency.setTargetAtTime(base * 1.5, AU.ctx.currentTime, 2); }
    if (!on && PDR.o) { const o = PDR.o; PDR.o = null; o.g.gain.setTargetAtTime(0, AU.ctx.currentTime, .6); setTimeout(() => { try { o.o1.stop(); o.o2.stop(); o.lfo.stop(); } catch (e) {} }, 2500); } } catch (e) {} }
setInterval(pydDrone, 700);
document.head.insertAdjacentHTML("beforeend", `<style>
.pydcine{position:fixed;inset:0;z-index:100000;background:#050403;opacity:0;animation:pydin .6s ease forwards}.pydcine.out{animation:pydout .6s ease forwards}@keyframes pydin{to{opacity:1}}@keyframes pydout{from{opacity:1}to{opacity:0}}
.pydcine canvas{position:absolute;inset:0;width:100%;height:100%}
.pydcn{position:absolute;left:0;right:0;bottom:16%;display:grid;justify-items:center;gap:4px;text-align:center;opacity:0;transform:translateY(14px);transition:opacity 1.2s ease,transform 1.6s ease;padding:0 max(16px,env(safe-area-inset-left,0px));pointer-events:none}
.pydcine.named .pydcn{opacity:1;transform:none}.pydcn small{letter-spacing:.32em;text-transform:uppercase;color:#c9b07a;font-size:.8rem}.pydcn b{font:700 clamp(54px,12vw,110px)/1 Georgia,serif;color:#ffd36a;text-shadow:0 2px 0 #3a2400,0 0 24px rgba(255,190,80,.35);background:linear-gradient(180deg,#fff0c0,#d8a640 60%,#8a5a10);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.pydcn span{font:700 clamp(20px,4.6vw,34px) Georgia,serif;color:#f6e6c0;letter-spacing:.06em;text-transform:uppercase}.pydcn i{color:#bfae84;font-style:italic}
.pydskip{position:absolute;right:max(16px,env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px));border:1px solid rgba(232,194,90,.4);background:rgba(10,8,5,.6);color:#e8d7aa;border-radius:999px;padding:6px 14px;font:inherit}
.pydsig{position:fixed;inset:0;z-index:100001;display:grid;place-items:center;background:radial-gradient(60% 50% at 50% 50%,#3a2810,#060403 70%);opacity:0;transition:opacity .5s ease}.pydsig.open{opacity:1}.pydsig.out{opacity:0}
.pydvd{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(90deg,#1a140c,#2c2214 40%,#120d08),repeating-linear-gradient(0deg,rgba(232,194,90,.06) 0 2px,transparent 2px 22px);border:1px solid rgba(232,194,90,.35);transition:transform 2.6s cubic-bezier(.6,.05,.3,1) .4s;box-shadow:inset 0 0 40px rgba(0,0,0,.8)}
.pydvd.l{left:0}.pydvd.r{right:0}.pydsig.open .pydvd.l{transform:translateX(-100%)}.pydsig.open .pydvd.r{transform:translateX(100%)}
.pydsgc{position:relative;display:grid;justify-items:center;gap:6px;text-align:center;padding:0 16px;opacity:0;transition:opacity 1.4s ease 1.4s}.pydsig.open .pydsgc{opacity:1}
.pydsgc small{letter-spacing:.4em;text-transform:uppercase;color:#d8b870}.pydsgc b{font:700 clamp(56px,14vw,120px)/1 Georgia,serif;color:#ffe08a;min-height:1em;text-shadow:0 0 22px rgba(255,190,80,.4)}.pydsgc span{font:700 clamp(18px,4vw,28px) Georgia,serif;color:#f6e6c0}.pydsgc i{color:#bfae84}
.pydmap{margin:8px 0;border-radius:12px;border:1px solid rgba(232,194,90,.22);background:radial-gradient(80% 90% at 50% 100%,rgba(232,194,90,.08),transparent 70%),#080604;overflow:hidden}.pydmap{position:relative;height:190px}.pydmap canvas{display:block;position:absolute!important;inset:0;width:100%!important;height:190px!important}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1166 ok")
