"""v1168 THE DEPTHS, REMASTERED (owner: "i dont like all the menus, lets bring it to life with effects, glows, sounds and an elegant layout
utilizing the art"; on the boxy Warden: "any way we can remaster anything like this to be way more visually engaging?").
* The Depths page opens on a living painting: the next room's art (or the next Warden's portrait) drifts slowly, torchlight breathes,
  light rays sweep and gold dust floats. Your floor, deepest floor, free runs and keys sit on engraved plaques over it.
* Stone tablets replace the pill tabs; the main button is a carved gold plinth with a slow sheen.
* The stair glows: Warden and special rooms show their art in the step, the next step is lit.
* Every encounter has a painted card (the Warden's portrait on Warden floors); rooms (vault, shrine, trap, Merchant) have their own art.
* Rewards arrive one by one with a chime; steps sound as you descend, a stone door rumbles in special rooms, a low choir under a Signature.
* The twenty Wardens are a portrait gallery: defeated ones in full colour with your kill count, the rest still in shadow.
* Warden entrances: after the shaft, the Warden's painting fades up and drifts, with rising embers and a slow light sweep, under its name.
  The Signature ceremony shows the Warden behind the vault doors. Warden battles are fought in front of that Warden's painting.
* Fix: the ✕ in the 3D Xeno Sanctuary now closes it (the photo button had taken its click handler).
* Motion is slow; no flashes, no size pulsing.
GAME_V 1168."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1168;", s); assert k == 1
rep("depths: shDepths,", "depths: (...a) => shDepths(...a),")
rep("D = isW ? 5.2 : 2.6", "D = isW ? 7.4 : 2.6")
# the 3D Sanctuary's close button: photo mode's button shares the class and came first, so the close handler sat on the camera
rep('el.querySelector(".xs3x").addEventListener("click", xs3Close);', 'el.querySelector(".xs3x:not(.xs3cam)").addEventListener("click", xs3Close);')
JS = r'''
/* ---------- v1168 the Depths, remastered ---------- */
const PYD_RA = { vault: "r2", shrine: "r7", trap: "r6", merchant: "r9", elite: "r5", fight: "r1" };
function pydWF(f) { return 5 + ((Math.round(f / 5) - 1) % 20) * 5; }
function pydArt(f, rm) { return pydWarden(f) ? `art/pyd/w${pydWF(f)}.webp` : `art/pyd/${PYD_RA[rm] || "rA"}.webp`; }
const PYD_WI = {};
function pydWImg(f) { const k = pydWF(f); let im = PYD_WI[k]; if (!im) { im = PYD_WI[k] = new Image(); im.decoding = "async"; im.onload = () => { try { if (typeof battle !== "undefined" && battle && battle.r && battle.r.pyd && pydWF(battle.r.pyd) === k) battle.bg = null; } catch (e) {} }; im.src = `art/pyd/w${k}.webp`; } return im; }
const pydT = per => `animation-delay:-${((performance.now() / 1000) % per).toFixed(2)}s`;
/* sound */
function pydAu() { return typeof AU !== "undefined" && AU.ctx && !AU.muted && AU.sfxOn !== false ? AU : null; }
function pydSfx(k, n) { const A = pydAu(); if (!A) return; try { const c = A.ctx, t = c.currentTime, out = A.sfx || A.master || c.destination;
    const noise = dur => { const b = c.createBuffer(1, Math.max(1, c.sampleRate * dur | 0), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; };
    const env = (g, t0, a, pk, rel) => { g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(pk, t0 + a); g.gain.exponentialRampToValueAtTime(.0001, t0 + a + rel); };
    if (k === "step") for (let i = 0; i < 3; i++) { const t0 = t + i * .34, s = noise(.3), f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.value = 240 + i * 20; env(g, t0, .012, .2, .22); s.connect(f); f.connect(g); g.connect(out); s.start(t0); s.stop(t0 + .3); }
    else if (k === "door") { const s = noise(2.8), f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.setValueAtTime(110, t); f.frequency.linearRampToValueAtTime(300, t + 1.3); f.frequency.linearRampToValueAtTime(80, t + 2.6); env(g, t, .5, .28, 2.2); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 2.8); }
    else if (k === "chime") { const base = 660 * [1, 1.125, 1.25, 1.5, 1.6875, 2][(n || 0) % 6]; [1, 2.76, 5.4].forEach((m, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = base * m; env(g, t, .006, [.09, .035, .015][i], 1.6 - i * .4); o.connect(g); g.connect(out); o.start(t); o.stop(t + 1.8); }); }
    else if (k === "choir") { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.06, t + 1.4); g.gain.setValueAtTime(.06, t + 3.2); g.gain.exponentialRampToValueAtTime(.0001, t + 5.6); g.connect(out);
      [220, 261.63, 329.63, 440].forEach((fq, i) => { [-4, 4].forEach(dt => { const o = c.createOscillator(), b1 = c.createBiquadFilter(), v = c.createOscillator(), vg = c.createGain(); o.type = "sawtooth"; o.frequency.value = fq; o.detune.value = dt; v.frequency.value = 4.6 + i * .3; vg.gain.value = 3; v.connect(vg); vg.connect(o.detune);
        b1.type = "bandpass"; b1.frequency.value = 800 + i * 120; b1.Q.value = 3.5; o.connect(b1); b1.connect(g); o.start(t); v.start(t); o.stop(t + 5.8); v.stop(t + 5.8); }); }); } } catch (e) {} }
/* drifting motes on a canvas: slow, textured glints */
function pydMotes(cv, n, warm, rise) { if (!cv || cv._m) return; const r = rnd(9 + n), M = []; for (let i = 0; i < n; i++) M.push({ x: r(), y: r(), s: .6 + r() * 1.8, v: (.012 + r() * .02) * rise, w: r() * 6.28, a: .25 + r() * .5 }); cv._m = M; let last = 0, pt = 0;
  const step = ts => { if (!cv.isConnected) return; requestAnimationFrame(step); if (ts - last < 33) return; const dt = Math.min(.1, (ts - (pt || ts)) / 1000); pt = ts; last = ts; const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); if (!w || !h) return;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); } const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); const tt = ts / 1000;
    for (const m of M) { m.y -= m.v * dt; m.x += Math.sin(tt * .3 + m.w) * .0009; if (m.y < -.03) { m.y = 1.03; m.x = r(); } const al = m.a * (.6 + .4 * Math.sin(tt * .7 + m.w)); x.globalAlpha = al; x.fillStyle = warm ? (m.s > 1.6 ? "#ffb060" : "#ff8a30") : (m.s > 1.6 ? "#fff0c0" : "#e8c25a"); const px = m.x * w, py = m.y * h; x.fillRect(px, py, m.s, m.s * .7); x.globalAlpha = al * .4; x.fillRect(px - m.s * .6, py + m.s * .2, m.s * .5, m.s * .3); }
    x.globalAlpha = 1; };
  requestAnimationFrame(step); }
/* the living painting at the top of the page */
function pydHero(d) { const f = d ? d.floor + 1 : 1, rm = d ? pydRoom(d, f) : "fight", W = d ? pydWarden(f) : null, R = PYD_RM[rm], art = d ? pydArt(f, rm) : "art/pyd/rA.webp";
  const cap = d ? (W ? `Next · Warden of floor ${f}: <b>${esc(W[0])}</b>` : `Next · floor ${f}${R && rm !== "fight" ? `: <b>${esc(R[0])}</b>` : ""}`) : "";
  return `<div class="pyh" style="--img:url(${art})"><div class="pyh-art" style="${pydT(76)}"></div><div class="pyh-ray" style="${pydT(16)}"></div><div class="pyh-tc l"></div><div class="pyh-tc r"></div><canvas class="pyh-dust"></canvas><div class="pyh-sh"></div>
    <div class="pyh-top"><small>Beneath the pyramid stations${d ? ` · reseals in <b data-end="${Date.parse(d.reseal)}">${ftime(Date.parse(d.reseal) - now())}</b>` : ""}</small><button class="pyh-x" data-act="close" aria-label="Close">✕</button></div>
    <div class="pyh-ti"><h2>The Pyramid Depths</h2>${cap ? `<p>${cap}</p>` : ""}</div>
    ${d ? `<div class="pyh-pl"><span><b>${d.floor}</b><small>This week</small></span><span><b>${d.best}</b><small>Deepest</small></span><span><b>${d.free}</b><small>Free runs</small></span><span><b>${d.keys}</b><small>Keys</small></span></div>` : ""}</div>`; }
shDepths = function () { pydLoad(); const d = PYD.d, T = PYD.tab, tabs = [["run", "Descend"], ["war", "Wardens"], ["lore", "Record"], ["rank", "Ranks"], ["tu", "Trade-Up"], ["top", "Leaders"]];
  const head = pydHero(d) + `<div class="deptabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" aria-selected="${T === k}" class="${T === k ? "on" : ""}" data-act="pydTab" data-t="${k}"><span>${n}</span></button>`).join("")}</div>`;
  let body; if (!pydOn()) body = `<p class="note">The Depths are kept on the galaxy's server: connect online to descend.</p>`; else if (!d) body = `<p class="note">Opening the first door…</p>`;
  else body = ({ run: pydRunHTML, war: pydWarHTML, lore: pydLoreHTML, rank: pydRankHTML, tu: pydTuHTML, top: pydTopHTML })[T](d);
  return `<div class="pydx">${head}<div class="pydb">${body}</div></div>`; };
/* the run page: art cards, glowing stair, rewards that arrive */
{ const r0 = pydRunHTML; pydRunHTML = function (d) { let h = r0.apply(this, arguments); const run = d.run && d.run.left > 0 ? d.run : null, f = d.floor + 1, rm = pydRoom(d, f), W = pydWarden(f), R = PYD_RM[rm], offer = run && run.offer && run.offer.length;
  h = h.replace(/<div class="depstats">(?:<div>[\s\S]*?<\/div>){4}<\/div>/, "");
  h = h.replace(/<div class="depfl ([^"]*)"><b>(\d+)<\/b>/g, (m, cl, n) => { const ff = +n, w = /\bw\b/.test(cl), r2 = (cl.match(/rm-(\w+)/) || [])[1]; if (!w && !(r2 && r2 !== "fight")) return m; return `<div class="depfl ${cl} pyart" style="--img:url(${pydArt(ff, r2)})"><b>${n}</b>`; });
  h = h.replace(/class="pydroom rm-(\w+)"/g, (m, k) => `class="pydroom pyart rm-${k}" style="--img:url(${pydArt(f, k)})"`);
  if (!offer && (rm === "fight" || rm === "elite" || rm === "warden" || W)) { const fresh = PYD.encF !== f; PYD.encF = f;
    const card = `<div class="pyenc${fresh ? " pyin" : ""}${W ? " wd" : ""}" style="--img:url(${pydArt(f, rm)})"><div class="pyenc-a" style="${pydT(60)}"></div><div class="pyenc-t"><small>${W ? `Warden · floor ${f}` : rm === "elite" ? `Elite floor ${f}` : `Floor ${f}`}</small><b>${W ? esc(W[0]) : rm === "elite" ? "An elite Hive brood" : "The Hive holds this floor"}</b><i>${W ? esc(W[1]) : rm === "elite" ? esc(R[2]) : "Clear it to go deeper"}</i>${W && f >= 50 ? `<em>Signature roll</em>` : ""}</div></div>`;
    h = h.replace(/<h2 class="sec">[^<]*<\/h2>/, card); }
  const L = PYD.last; if (L) { const g = L.got, fly = L.won && g && PYD.flown !== L; const parts = [];
    if (g) { if (g.cr) parts.push(`<span>₵${fmt(g.cr)}</span>`); const m = pydMats(g.mats); if (m) parts.push(`<span>${m}</span>`); if (g.id) parts.push(g.sg ? `<span class="sg">Signature #${g.sg}</span>` : `<span class="pc">${FS_TIER[g.t][0]} Vaultkeeper piece</span>`); }
    const nb = `<div class="pyres ${L.won ? "win" : "loss"}${fly ? " fly" : ""}"><b>${L.won ? `Floor ${L.f} cleared` : `Floor ${L.f} held`}</b>${parts.length ? `<div class="pyrw">${parts.map((x, i) => x.replace("<span", `<span style="--d:${i}"`)).join("")}</div>` : PYD.busy ? "<small>Recording…</small>" : ""}${L.rep ? `<button class="btn ghost sm" data-act="pydWatch">▶ Watch the battle</button>` : ""}</div>`;
    h = h.replace(/<div class="depres[\s\S]*?<\/div>/, nb);
    if (fly) { PYD.flown = L; parts.forEach((x, i) => setTimeout(() => pydSfx("chime", i), 450 + i * 380)); } }
  return h; }; }
/* the Wardens as a portrait gallery */
{ const w0 = pydWarHTML; pydWarHTML = function (d) { const h = w0.apply(this, arguments), K = d.kills || {};
  const gal = `<div class="pywg">${Object.keys(PYD_W).map(Number).map(f => { const W = PYD_W[f], beat = d.best >= f, k = +(K[f] || K[String(f)] || 0);
    return `<div class="pywc${beat ? " beat" : ""}"><div class="pywi" style="background-image:url(art/pyd/w${f}.webp)" role="img" aria-label="${esc(W[0])}"></div><b class="pywf">${f}</b><div class="pywt"><span>${beat ? esc(W[0]) : "Unknown Warden"}</span><small>${beat ? esc(W[1]) : `Waits on floor ${f}`}${f >= 50 ? " · Signature" : ""}</small>${beat ? `<i>✓ Defeated${k > 1 ? ` ×${k}` : ""}</i>` : ""}</div></div>`; }).join("")}</div>`;
  return h.replace(/<div class="depwl">[\s\S]*$/, gal); }; }
/* the descent: sound, the Warden's painting */
setTimeout(() => { const g0 = ACT.pydGo, s0 = ACT.pydStart; if (g0) ACT.pydGo = function (dd) { const d = PYD.d; if (!PYD.busy && d && d.run && d.run.left > 0) { const rm = pydRoom(d, d.floor + 1); pydSfx("step"); if (rm !== "fight" && rm !== "elite" && rm !== "warden") setTimeout(() => pydSfx("door"), 700); } return g0.apply(this, arguments); };
  if (s0) ACT.pydStart = function () { if (!PYD.busy) pydSfx("step"); return s0.apply(this, arguments); }; }, 30);
{ const c0 = pydCine; pydCine = function (f, rm, done) { c0.apply(this, arguments); const C = pydCine.C; if (!C || !pydWarden(f)) { if (C && rm === "elite") pydSfx("door"); return; }
  const lay = document.createElement("div"); lay.className = "pydws"; lay.innerHTML = `<div class="pydwsa" style="background-image:url(art/pyd/w${pydWF(f)}.webp)"></div><div class="pydwsr"></div><canvas class="pydwse"></canvas><div class="pydwsv"></div>`;
  const cn = C.el.querySelector(".pydcn"); C.el.insertBefore(lay, cn); pydMotes(lay.querySelector("canvas"), MOBILE ? 40 : 70, true, 2.4); setTimeout(() => pydSfx("door"), 1600); }; }
{ const a0 = pydArena; pydArena = function (x, W, H, d) { const f = typeof battle !== "undefined" && battle && battle.r && battle.r.pyd; if (f && pydWarden(f)) { const im = pydWImg(f); if (im.complete && im.naturalWidth) { const iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(W / iw, H / ih), w = iw * k, h = ih * k;
      x.globalAlpha = 1; x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(4,3,2,.5)"); g.addColorStop(.5, "rgba(4,3,2,.28)"); g.addColorStop(1, "rgba(4,3,2,.58)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const v = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .2, W / 2, H / 2, Math.max(W, H) * .75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.45)"); x.fillStyle = v; x.fillRect(0, 0, W, H); return; } }
  return a0.apply(this, arguments); }; }
{ const sg0 = pydSigShow; pydSigShow = function (it, f) { const r = sg0.apply(this, arguments); try { const el = [...document.querySelectorAll(".pydsig")].pop(); if (el && pydWarden(f)) { const b = document.createElement("div"); b.className = "pydsgw"; b.style.backgroundImage = `url(art/pyd/w${pydWF(f)}.webp)`; el.insertBefore(b, el.firstChild); } pydSfx("choir"); } catch (e) {} return r; }; }
/* keep the next Warden's painting warm, and the dust moving */
{ const rs1 = renderSheet; renderSheet = function () { const r = rs1.apply(this, arguments); try { if (sheet && sheet.type === "depths") { const d = PYD.d; if (d) { const f = d.floor + 1, nw = Math.ceil(f / 5) * 5; pydWImg(nw); } pydMotes(document.querySelector(".pyh-dust"), MOBILE ? 26 : 44, false, 1); } } catch (e) {} return r; }; }
document.head.insertAdjacentHTML("beforeend", `<style>
.pydx{--g1:#ffe7a8;--g2:#e3b04e;--g3:#a8741c}
.pyh{position:relative;height:clamp(230px,44vw,330px);border-radius:14px;overflow:hidden;border:1px solid rgba(232,194,90,.4);background:#070504;box-shadow:0 12px 32px rgba(0,0,0,.6),inset 0 0 0 1px rgba(0,0,0,.6);isolation:isolate}
.pyh-art{position:absolute;inset:-5% -7%;background:var(--img) center/cover no-repeat,#070504;animation:pyhpan 76s ease-in-out infinite;will-change:transform}
@keyframes pyhpan{0%,100%{transform:translate3d(-3.5%,0,0)}50%{transform:translate3d(3.5%,-1.6%,0)}}
.pyh-ray{position:absolute;inset:-30% -40%;background:linear-gradient(104deg,transparent 42%,rgba(255,214,140,.07) 47%,rgba(255,228,170,.13) 50%,rgba(255,214,140,.07) 53%,transparent 58%);mix-blend-mode:screen;animation:pyhray 16s ease-in-out infinite;pointer-events:none}
@keyframes pyhray{0%{transform:translateX(-38%)}55%,100%{transform:translateX(38%)}}
.pyh-tc{position:absolute;bottom:-20%;width:60%;height:90%;background:radial-gradient(closest-side,rgba(255,150,50,.30),rgba(255,120,40,.10) 55%,transparent);mix-blend-mode:screen;animation:pyhtc 7s ease-in-out infinite;pointer-events:none}.pyh-tc.l{left:-22%}.pyh-tc.r{right:-22%;animation-delay:-3.1s}
@keyframes pyhtc{0%,100%{opacity:.75}20%{opacity:.62}45%{opacity:.82}70%{opacity:.66}}
.pyh-dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pyh-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,4,3,.72),rgba(5,4,3,.05) 32%,rgba(5,4,3,.12) 55%,rgba(5,4,3,.88));pointer-events:none}
.pyh-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:10px 10px 0 14px}.pyh-top small{flex:1;min-width:0;color:#e8d3a0;letter-spacing:.12em;text-transform:uppercase;font-size:.68rem;text-shadow:0 1px 3px #000}.pyh-top small b{color:#ffe08a}
.pyh-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(232,194,90,.45);background:rgba(10,8,5,.6);color:#f0dfb0;font:inherit;cursor:pointer}
.pyh-ti{position:absolute;left:0;right:0;bottom:62px;padding:0 14px;text-align:center}.pyh-ti h2{margin:0;font:700 clamp(24px,5.6vw,40px)/1.05 Georgia,"Times New Roman",serif;letter-spacing:.08em;text-transform:uppercase;background:linear-gradient(180deg,#fff3cc,#e8b850 55%,#8a5a10);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 2px rgba(0,0,0,.9));text-wrap:balance}
.pyh-ti p{margin:4px 0 0;color:#d9c79a;font-size:.82rem;text-shadow:0 1px 3px #000}.pyh-ti p b{color:#ffe7a8}
.pyh-pl{position:absolute;left:10px;right:10px;bottom:10px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.pyh-pl span{display:grid;justify-items:center;padding:5px 2px 4px;border-radius:7px;background:linear-gradient(180deg,rgba(40,32,20,.88),rgba(14,11,7,.92));border:1px solid rgba(232,194,90,.4);box-shadow:inset 0 1px 0 rgba(255,230,170,.12),0 3px 8px rgba(0,0,0,.6)}
.pyh-pl b{font:700 1.15rem/1.1 Georgia,serif;color:#ffe08a;text-shadow:0 0 10px rgba(255,200,90,.35)}.pyh-pl small{font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;color:#bba878}
.pydx .deptabs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:10px 0 4px}
.pydx .deptabs button{display:grid;justify-items:center;gap:3px;padding:9px 3px 7px;border-radius:10px 10px 5px 5px;border:1px solid rgba(232,194,90,.24);background:linear-gradient(180deg,#2a2218,#120e09),#120e09;color:#cbb788;font:600 .66rem/1.1 inherit;letter-spacing:.08em;text-transform:uppercase;box-shadow:inset 0 1px 0 rgba(255,230,170,.08),0 3px 8px rgba(0,0,0,.5);transition:color .4s,border-color .4s,box-shadow .6s;min-width:0}
.pydx .deptabs button span{overflow:hidden;text-overflow:ellipsis;max-width:100%}
.pydx .deptabs button::before{font-size:1.15rem;line-height:1;color:#d8b25a;text-shadow:0 0 8px rgba(232,194,90,.35)}
.pydx .deptabs [data-t=run]::before{content:"▼"}.pydx .deptabs [data-t=war]::before{content:"☥"}.pydx .deptabs [data-t=lore]::before{content:"❦"}.pydx .deptabs [data-t=rank]::before{content:"♛"}.pydx .deptabs [data-t=tu]::before{content:"⚖"}.pydx .deptabs [data-t=top]::before{content:"✦"}
.pydx .deptabs button.on{color:#fff2cc;border-color:rgba(255,212,120,.75);background:linear-gradient(180deg,#4a3818,#1c150a);box-shadow:0 0 0 1px rgba(255,200,90,.2),0 0 18px rgba(255,190,80,.22),inset 0 1px 0 rgba(255,240,200,.2)}.pydx .deptabs button.on::before{color:#ffe7a8;text-shadow:0 0 12px rgba(255,210,120,.7)}
.pydx .btn.wide.amber{position:relative;overflow:hidden;min-height:58px;margin:10px 0 6px;font:700 1.02rem Georgia,"Times New Roman",serif;letter-spacing:.14em;text-transform:uppercase;color:#2a1a04;border:1px solid #ffe3a0;border-radius:12px;background:linear-gradient(180deg,var(--g1),var(--g2) 46%,var(--g3));box-shadow:0 0 0 3px rgba(20,14,6,.95),0 0 0 4px rgba(232,194,90,.5),0 10px 26px rgba(255,180,60,.22),inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 0 rgba(90,50,0,.45);text-shadow:0 1px 0 rgba(255,240,200,.6)}
.pydx .btn.wide.amber::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);animation:pydsheen 7s ease-in-out infinite;pointer-events:none}
@keyframes pydsheen{0%,55%{transform:translateX(0)}100%{transform:translateX(400%)}}
.pydx .btn.wide.amber:disabled{filter:grayscale(.75) brightness(.7)}.pydx .btn.wide.amber:disabled::after{display:none}
.pydx .depstair{gap:4px;background:linear-gradient(180deg,#14100a,#050403);border-color:rgba(232,194,90,.25)}
.pydx .depfl{border:1px solid rgba(232,194,90,.08);min-height:34px}
.pydx .depfl.pyart{background:linear-gradient(90deg,rgba(8,6,4,.93) 30%,rgba(8,6,4,.25)),var(--img) right center/cover no-repeat;border-color:rgba(232,194,90,.22)}
.pydx .depfl.next{border-color:rgba(255,212,120,.7);box-shadow:0 0 16px rgba(255,190,80,.22),inset 0 0 12px rgba(255,200,90,.12);color:#fff3cf}
.pydx .depfl.next:not(.pyart){background:linear-gradient(90deg,rgba(232,194,90,.28),rgba(232,194,90,.05) 60%,rgba(232,194,90,.18)) 0 0/200% 100%;animation:pydglow 6s ease-in-out infinite}
@keyframes pydglow{0%,100%{background-position:0 0}50%{background-position:100% 0}}
.pydx .depfl.next b{color:#ffe08a;text-shadow:0 0 10px rgba(255,200,90,.6)}.pydx .depfl.done b{color:#e8c25a}
.pyenc{position:relative;height:clamp(150px,30vw,210px);margin:12px 0 8px;border-radius:12px;overflow:hidden;border:1px solid rgba(232,194,90,.4);background:#070504;box-shadow:0 8px 22px rgba(0,0,0,.55)}
.pyenc.wd{border-color:rgba(255,170,90,.6);box-shadow:0 8px 22px rgba(0,0,0,.55),0 0 22px rgba(255,150,60,.16)}
.pyenc-a{position:absolute;inset:-4% -6%;background:var(--img) center/cover no-repeat;animation:pyhpan 60s ease-in-out infinite}
.pyenc::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,4,3,.9),rgba(5,4,3,.35) 60%,rgba(5,4,3,.15)),linear-gradient(0deg,rgba(5,4,3,.6),transparent 50%)}
.pyenc-t{position:absolute;left:14px;right:14px;bottom:12px;z-index:1;display:grid;gap:2px;justify-items:start;max-width:34em}.pyenc-t small{letter-spacing:.24em;text-transform:uppercase;color:#d8b870;font-size:.66rem}
.pyenc-t b{font:700 clamp(18px,4.2vw,28px)/1.1 Georgia,serif;color:#fff0cc;text-shadow:0 2px 6px #000;text-wrap:balance}.pyenc-t i{color:#cbb98e;font-size:.82rem}.pyenc-t em{margin-top:4px;font-style:normal;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;padding:2px 8px;border-radius:999px;color:#ffe9a8;border:1px solid rgba(255,210,120,.5);background:rgba(60,40,10,.6)}
.pyin{animation:pyin 1s ease both}@keyframes pyin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.pydx .pydroom.pyart{min-height:120px;align-items:flex-end;background:linear-gradient(90deg,rgba(5,4,3,.9),rgba(5,4,3,.4) 65%,rgba(5,4,3,.2)),var(--img) center/cover no-repeat;animation:pyin 1s ease both}
.pyres{display:grid;gap:6px;padding:12px 14px;border-radius:12px;margin:10px 0;border:1px solid}.pyres>b{font:700 1.05rem Georgia,serif;letter-spacing:.04em}
.pyres.win{border-color:rgba(232,194,90,.5);background:radial-gradient(120% 140% at 0% 0%,rgba(232,194,90,.18),transparent 60%),linear-gradient(160deg,#1c160c,#0a0806)}.pyres.win>b{color:#ffe08a}
.pyres.loss{border-color:rgba(255,110,90,.4);background:linear-gradient(160deg,rgba(100,30,24,.35),rgba(20,8,6,.6))}.pyres.loss>b{color:#ffb0a0}
.pyrw{display:flex;flex-wrap:wrap;gap:6px}.pyrw>span{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:8px;font-size:.84rem;color:#f3e3c3;background:linear-gradient(180deg,rgba(60,46,24,.8),rgba(20,15,9,.9));border:1px solid rgba(232,194,90,.35)}
.pyrw .pc{color:#ffd9a0;border-color:rgba(255,170,90,.55)}.pyrw .sg{color:#ffe9a8;border-color:rgba(255,220,130,.8);box-shadow:0 0 14px rgba(255,200,90,.3);font-weight:700}
.pyres.fly .pyrw>span{opacity:0;animation:pyrw .8s ease forwards;animation-delay:calc(.45s + var(--d) * .38s)}@keyframes pyrw{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
.pyres .btn{justify-self:start}
.pywg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0}
.pywc{position:relative;border-radius:10px;overflow:hidden;border:1px solid rgba(232,194,90,.18);background:#070504;min-width:0}
.pywi{aspect-ratio:16/9;background:#0a0806 center/cover no-repeat;filter:grayscale(.85) brightness(.32) contrast(1.1)}.pywc.beat{border-color:rgba(232,194,90,.5)}.pywc.beat .pywi{filter:none}
.pywf{position:absolute;top:6px;left:6px;min-width:28px;padding:1px 6px;text-align:center;border-radius:6px;font:700 .8rem Georgia,serif;color:#ffe08a;background:rgba(10,8,5,.78);border:1px solid rgba(232,194,90,.45)}
.pywt{display:grid;gap:1px;padding:6px 8px 8px}.pywt span{color:#f3e3c3;font-weight:600;font-size:.84rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pywt small{color:#a99a72;font-size:.7rem}.pywt i{font-style:normal;font-size:.7rem;color:#8dffb0}
.pydws{position:absolute;inset:0;opacity:0;transition:opacity 1.8s ease;pointer-events:none}.pydcine.named .pydws{opacity:1}
.pydwsa{position:absolute;inset:-4% -8%;background:#050403 center/cover no-repeat;animation:pydwsd 9s ease-out both}@keyframes pydwsd{from{transform:translate3d(-4%,1.5%,0)}to{transform:translate3d(3%,-1%,0)}}
.pydwsr{position:absolute;inset:-30% -40%;background:linear-gradient(100deg,transparent 42%,rgba(255,220,150,.08) 47%,rgba(255,232,180,.15) 50%,rgba(255,220,150,.08) 53%,transparent 58%);mix-blend-mode:screen;animation:pyhray 7s ease-in-out .6s both}
.pydwse{position:absolute;inset:0;width:100%;height:100%}.pydwsv{position:absolute;inset:0;background:radial-gradient(90% 80% at 50% 45%,transparent 45%,rgba(0,0,0,.7)),linear-gradient(0deg,rgba(5,4,3,.92),transparent 45%)}
.pydsgw{position:absolute;inset:0;background:center/cover no-repeat;opacity:.38;filter:saturate(.9)}
@media (max-width:520px){.pydx .deptabs{grid-template-columns:repeat(3,minmax(0,1fr))}.pyh-ti{bottom:58px}.pywg{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.pyh-art,.pyh-ray,.pyenc-a,.pydwsa,.pydwsr,.pydx .btn.wide.amber::after{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1168 ok")
