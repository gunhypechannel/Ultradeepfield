"""v1091 (owner: "use a different picture for chapter 2 in archive cinematic chronicle, and all of the others should be grey or silouette
out until the have unlocked, what kind of exciting effects could we come up with for viewing each archive")
* Chapter 2 (The Count Speeds Up) uses the painted Cube (art/chron/c6.webp) instead of the old screen capture, on the shelf and in the Archive.
* Films not yet released on this server show as dark grey silhouettes with a slow drifting haze, for everyone. The owner still sees a
  small play button on them ("Preview"), so nothing is lost for testing.
* Released films come alive on the shelf: the poster drifts very slowly (a Ken Burns move), a rim of light in the chapter's colour
  breathes, and motes rise through it.
* Opening a film: the poster fills the screen, a ring of the chapter's colour opens slowly from the centre like a seal giving way,
  hairline cracks of light spread, dust drifts toward you, the title is etched in letter by letter, then the film fades in. About
  2.6 s, no white flash, tap to skip.
* Fix: on phones the film shelf was squeezed to a thin strip inside the Archives sheet (it could shrink); it keeps its full height now.
* GAME_V 1091."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1091;", s); assert k == 1

rep('"loc": "The Cube", "img": "art/cube-event.jpg"', '"loc": "The Cube", "img": "art/chron/c6.webp"')
rep('L.map(f => `<div class="fmcard${f.on ? "" : " lock"}"><div class="fmp" style="background-image:url(\'${f.img}\')">${f.on ? `<button class="fmplay"',
    'L.map((f, fi) => `<div class="fmcard${f.on && !fm91Sil(f) ? " live" : " lock"}" style="--fc:${fm91Col(f, fi)}"><div class="fmp" style="background-image:url(\'${f.img}\')">${f.on && !fm91Sil(f) ? "<s></s><s></s><s></s><s></s>" : ""}${f.on && fm91Sil(f) ? `<span class="fmprev">Preview</span>` : ""}${f.on ? `<button class="fmplay"')
# a locked card keeps its locked text even when the owner can preview it
rep('`<i>🔒</i>`}</div><b>${esc(f.n)}</b><small>${esc(f.sub)} · ${esc(f.rt)}</small>${f.on ? `<p>',
    '`<i>🔒</i>`}</div><b>${esc(f.n)}</b><small>${esc(f.sub)} · ${esc(f.rt)}</small>${f.on && !fm91Sil(f) ? `<p>')
rep('for (const f of fmLib()) { if (!f.on || f.k === "pm") continue; const c = f.k.split(":")[1]', 'for (const f of fmLib()) { if (!f.on || fm91Sil(f) || !/^c:/.test(f.k)) continue; const c = f.k.split(":")[1]')
rep('ACT.fmWatch = d => {', 'ACT.fmWatch = d => { if (!d.i91) { const f0 = fmLib().find(x => x.k === String(d.k || "")); if (f0 && f0.on) return fm91Open(f0, () => ACT.fmWatch(Object.assign({}, d, { i91: 1 }))); }')

JS = r"""
/* ---------- v1091 the Cinematic Chronicle: silhouettes until released, living posters, and a seal-opening before each film ---------- */
const FM91_COL = ["#ffb070", "#7dffa0", "#8ad8ff", "#c88aff", "#ffd36a", "#9ae8ff", "#ff8a6a", "#b0a0ff", "#ff6aa8", "#e8e0ff"];
function fm91Sil(f) { return !f.on || /^Preview/.test(f.out || ""); }
function fm91Col(f, i) { if (/^c:/.test(f.k)) { const c = +f.k.split(":")[1]; try { const D = fmChD(c), FE = FIN_EV[D.gk]; if (FE && FE.col) return FE.col; } catch (e) {} return FM91_COL[c % 10]; } return f.k === "om" ? "#c88aff" : f.k === "pm" ? "#8ad8ff" : "#e2c48a"; }
function fm91Open(f, go) { const old = document.getElementById("fm91"); if (old) old.remove(); const col = fm91Col(f, 0), el = document.createElement("div"); el.id = "fm91"; el.style.setProperty("--fc", col);
  const cr = [...Array(9)].map((_, i) => { const a = i / 9 * 360 + (hash(f.k + i) % 30); return `<i style="--a:${a}deg;--d:${(.25 + (hash(f.k + "d" + i) % 40) / 100).toFixed(2)}s"></i>`; }).join("");
  const t = esc(f.n).split("").map((ch, i) => `<span style="--i:${i}">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
  el.innerHTML = `<div class="f91img" style="background-image:url('${f.img}')"></div><div class="f91ring"></div><div class="f91cr">${cr}</div><canvas></canvas><div class="f91t"><small>${esc(f.sub || "")}</small><b>${t}</b></div>`;
  document.body.appendChild(el); try { SFX.research && SFX.research(); } catch (e) {}
  const cv = el.querySelector("canvas"), x = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1); let W, H; const fit = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }; fit();
  const P = [...Array(70)].map(() => ({ a: Math.random() * TAU, r: Math.random() * .2, v: .0006 + Math.random() * .0016, s: .6 + Math.random() * 1.8, o: .3 + Math.random() * .6 })), t0 = performance.now(); let done = 0, raf;
  const step = tn => { if (done) return; const u = (tn - t0) / 1000; x.clearRect(0, 0, W, H); x.fillStyle = col; const m = Math.max(W, H);
    for (const q of P) { q.r += q.v * (1 + u * 1.2); const px = W / 2 + Math.cos(q.a) * q.r * m, py = H / 2 + Math.sin(q.a) * q.r * m; x.globalAlpha = q.o * Math.min(1, u * 1.5) * Math.max(0, 1 - q.r * 1.4); x.beginPath(); x.arc(px, py, q.s * dpr * (1 + q.r * 2), 0, TAU); x.fill(); }
    raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
  const end = () => { if (done) return; done = 1; cancelAnimationFrame(raf); el.classList.add("out"); setTimeout(() => el.remove(), 700); go(); };
  el.addEventListener("click", end); setTimeout(end, 2600); }
setTimeout(() => { const st = document.createElement("style"); st.textContent = `
.fmlib{flex-shrink:0!important;align-items:flex-start!important}.fmcard{flex-shrink:0}
.fmcard.lock .fmp{filter:grayscale(1) brightness(.5) contrast(1.25)!important}
.fmcard.lock .fmp::before{content:"";position:absolute;inset:-20%;background:radial-gradient(40% 30% at 30% 40%,rgba(160,175,190,.18),transparent 70%),radial-gradient(35% 25% at 70% 65%,rgba(160,175,190,.14),transparent 70%);animation:fm91haze 14s ease-in-out infinite alternate;z-index:1}
@keyframes fm91haze{from{transform:translate(-6%,-3%)}to{transform:translate(6%,4%)}}
.fmcard.lock b{color:#9aa4ae}.fmcard .fmprev{position:absolute;left:8px;top:8px;z-index:2;font:700 9.5px system-ui;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.6);padding:3px 7px;border-radius:999px}
.fmcard.lock .fmp .fmplay{filter:none}
.fmcard.live .fmp{animation:fm91kb 26s ease-in-out infinite alternate,fm91rim 5s ease-in-out infinite;background-size:112%}
@keyframes fm91kb{from{background-position:40% 45%;background-size:112%}to{background-position:60% 55%;background-size:124%}}
@keyframes fm91rim{0%,100%{box-shadow:0 6px 18px rgba(0,0,0,.45),inset 0 0 0 1px color-mix(in srgb,var(--fc) 30%,transparent)}50%{box-shadow:0 6px 22px color-mix(in srgb,var(--fc) 28%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--fc) 75%,transparent),inset 0 0 26px color-mix(in srgb,var(--fc) 22%,transparent)}}
.fmcard.live .fmp s{position:absolute;bottom:-6px;width:3px;height:3px;border-radius:50%;background:var(--fc);box-shadow:0 0 6px var(--fc);opacity:0;z-index:1;animation:fm91mote 7s linear infinite}
.fmcard.live .fmp s:nth-child(1){left:22%}.fmcard.live .fmp s:nth-child(2){left:48%;animation-delay:2.2s}.fmcard.live .fmp s:nth-child(3){left:70%;animation-delay:4.1s}.fmcard.live .fmp s:nth-child(4){left:84%;animation-delay:5.6s;animation-duration:9s}
@keyframes fm91mote{0%{transform:translateY(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-300px) translateX(12px);opacity:0}}
#fm91{position:fixed;inset:0;z-index:99998;background:#000;overflow:hidden;cursor:pointer;transition:opacity .7s}#fm91.out{opacity:0}
#fm91 .f91img{position:absolute;inset:-4%;background:#000 center/cover no-repeat;filter:brightness(.55) saturate(1.1);animation:f91in 2.8s cubic-bezier(.3,.6,.3,1) forwards}
@keyframes f91in{from{transform:scale(1.18);filter:brightness(.15) saturate(.6) blur(4px)}to{transform:scale(1.02);filter:brightness(.62) saturate(1.15) blur(0)}}
#fm91 .f91ring{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:2px solid var(--fc);box-shadow:0 0 24px var(--fc),inset 0 0 24px var(--fc);opacity:0;animation:f91ring 2.4s cubic-bezier(.25,.6,.3,1) .2s forwards}
@keyframes f91ring{0%{transform:scale(.2);opacity:0}25%{opacity:.85}100%{transform:scale(60);opacity:0}}
#fm91 .f91cr i{position:absolute;left:50%;top:50%;width:46vmax;height:1.5px;transform-origin:0 50%;transform:rotate(var(--a)) scaleX(0);background:linear-gradient(90deg,var(--fc),transparent);opacity:.7;filter:drop-shadow(0 0 4px var(--fc));animation:f91cr 1.6s ease-out var(--d) forwards}
@keyframes f91cr{to{transform:rotate(var(--a)) scaleX(1);opacity:0}}
#fm91 canvas{position:absolute;inset:0;width:100%;height:100%}
#fm91 .f91t{position:absolute;left:0;right:0;bottom:16%;text-align:center;padding:0 max(16px,env(safe-area-inset-left,0px));color:#f4ead6;text-shadow:0 2px 18px #000,0 0 14px color-mix(in srgb,var(--fc) 50%,transparent)}
#fm91 .f91t small{display:block;font:600 11px system-ui;letter-spacing:.22em;text-transform:uppercase;color:var(--fc);opacity:0;animation:f91f .8s ease .5s forwards}
#fm91 .f91t b{display:block;margin-top:8px;font:600 clamp(20px,5vw,40px)/1.15 Georgia,serif;text-wrap:balance}
#fm91 .f91t span{display:inline-block;opacity:0;transform:translateY(6px);filter:blur(3px);animation:f91l .5s ease forwards;animation-delay:calc(.7s + var(--i) * 28ms)}
@keyframes f91l{to{opacity:1;transform:none;filter:none}}@keyframes f91f{to{opacity:.95}}
@media (prefers-reduced-motion:reduce){.fmcard.live .fmp,.fmcard.lock .fmp::before,.fmcard.live .fmp s{animation:none!important}}`; document.head.appendChild(st); }, 0);
"""
rep("function fmLibHTML() {", JS + "\nfunction fmLibHTML() {")
open(p, "w", encoding="utf-8").write(s); print("ok v1091")
