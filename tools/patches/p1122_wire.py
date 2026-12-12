"""v1122 THE CINEMATIC CHRONICLE, ENCRYPTED (owner: "the names and pictures of the cinematic chronicle ... grey and unlocked to be even
more glow encrypted and distorted until a good time closer till their release, each should have a scheduled release date").
* Every film that hasn't come out yet is an encrypted transmission: its poster is blurred, colour-split and broken by moving scan bars
  and glitch slices under a faint glow in the film's colour; its title and subtitle are a scramble of void glyphs that keeps shifting.
* Each card shows its scheduled release ("Decrypts Dec 28, 2026 · in 16 days"), worked out from the same calendar the story runs on
  (the First Aperture, each chapter's end, the end of the prologue).
* The last two weeks before release it decrypts bit by bit: the blur thins, the glitches calm and letters of the real title lock into
  place one by one, until on the day it opens fully.
* The owner sees the same encrypted cards (with the Preview play button) so the players' view can be checked.
GAME_V 1122."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1122;", s); assert k == 1

JS = r'''
/* ---------- v1122 the Cinematic Chronicle, encrypted until release ---------- */
const FM22_WIN = 14 * DAY, FM22_GL = "⟁⌬⟟⧉◬⍜⌖⏃⏁⎎⍀⌰⋔⟒⍙⎅⊑⟊⏚";
function fm22Rel(f) { const T = now(); try { if (f.k === "pm") return aetOpenAt(); if (f.k === "om") return omStart(OMEN_K.length);
    if (/^c:/.test(f.k)) { const D = fmChD(+f.k.split(":")[1]); if (!D) return null; const n0 = Math.max(0, finN(T) - 1); for (let n = n0; n <= n0 + 4; n++) { const w = finWinOf(D.gk, n); if (w && w[2] > T) return w[2]; } } } catch (e) {} return null; }
const fm22K = rel => rel ? clamp(1 - (rel - now()) / FM22_WIN, 0, 1) : 0; /* 0 sealed, 1 open */
function fm22Scr(txt, k, seed) { const ch = [...String(txt || "")]; let out = ""; ch.forEach((c, i) => { if (c === " " || c === "·") { out += c === " " ? " " : "·"; return; } const shown = (hash(seed + ":" + i) % 1000) / 1000 < k; out += shown ? `<span class="e2r">${esc(c)}</span>` : `<span class="e2g" data-e2="1">${FM22_GL[hash(seed + i) % FM22_GL.length]}</span>`; }); return out; }
function fm22Split(n) { const i = String(n).indexOf(" · "); return i < 0 ? ["", n] : [n.slice(0, i), n.slice(i + 3)]; }
function fm22When(rel) { if (!rel) return "Release date sealed"; const d = new Date(rel).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }), left = rel - now();
  return left <= 0 ? `Decrypting now · ${d}` : `Decrypts ${d} · in ${left > 2 * DAY ? Math.ceil(left / DAY) + " days" : left > HOUR ? Math.ceil(left / HOUR) + " hours" : Math.max(1, Math.ceil(left / 60000)) + " min"}`; }
fmLibHTML = function () { const L = fmLib(), d = t => t ? new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";
  return `<h2 class="sec arsec">The Cinematic Chronicle</h2><p class="note">The history of this galaxy, as it happened here. Sealed films arrive as encrypted transmissions and decrypt as their release draws near.</p><div class="fmlib">${L.map((f, fi) => { const live = f.on && !fm91Sil(f), col = fm91Col(f, fi);
    if (live) return `<div class="fmcard live" style="--fc:${col}"><div class="fmp" style="background-image:url('${f.img}')"><s></s><s></s><s></s><s></s><button class="fmplay" data-act="fmWatch" data-k="${f.k}" aria-label="Play ${esc(f.n)}">▶</button></div><b>${esc(f.n)}</b><small>${esc(f.sub)} · ${esc(f.rt)}</small><p>${esc(f.syn)}</p><em>${esc(f.out)}${f.rel ? ` · ${d(f.rel)}` : ""}</em>${f.k === "lc1" && G.owner ? `<div class="lc1ed">${[["v", "Victory"], ["p", "Partial"], ["d", "Defeat"]].map(([e, n]) => `<button class="btn ghost" data-act="fmWatch" data-k="lc1" data-e="${e}">${n}</button>`).join("")}</div>` : ""}</div>`;
    const rel = fm22Rel(f), k = fm22K(rel), [lab, nm] = fm22Split(f.n);
    return `<div class="fmcard enc" style="--fc:${col};--k:${k.toFixed(3)}"><div class="fmp"><div class="e2img" style="background-image:url('${f.img}')"></div><div class="e2img e2r1" style="background-image:url('${f.img}')"></div><div class="e2img e2b1" style="background-image:url('${f.img}')"></div><u class="e2scan"></u><u class="e2bar"></u><u class="e2bar e2bar2"></u><span class="e2chip">${k > .02 ? `Decrypting ${Math.round(k * 100)}%` : "Encrypted"}</span>${f.on ? `<span class="fmprev">Preview</span><button class="fmplay" data-act="fmWatch" data-k="${f.k}" aria-label="Preview ${esc(f.n)}">▶</button>` : `<i class="e2lock">⟁</i>`}</div>
      <b>${lab ? `<span class="e2lab">${esc(lab)} · </span>` : ""}${fm22Scr(nm, k, f.k + "n")}</b><small>${fm22Scr(f.sub, k, f.k + "s")}</small><p class="e2when">${esc(fm22When(rel))}</p><p class="lk">${esc(f.lock || "")}</p></div>`; }).join("")}</div>`; };
setInterval(() => { try { if (document.hidden) return; const els = document.querySelectorAll(".fmcard.enc [data-e2]"); if (!els.length) return; for (const e of els) if (Math.random() < .35) e.textContent = FM22_GL[(Math.random() * FM22_GL.length) | 0]; } catch (e) {} }, 140);
document.head.insertAdjacentHTML("beforeend", `<style>
.fmcard.enc .fmp{position:relative;overflow:hidden;background:#05070c!important;box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 0 0 1px color-mix(in srgb,var(--fc) 45%,transparent),0 0 18px color-mix(in srgb,var(--fc) calc(18% + 20% * var(--k)),transparent);animation:e2glow 4.5s ease-in-out infinite}
@keyframes e2glow{0%,100%{box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 0 0 1px color-mix(in srgb,var(--fc) 40%,transparent),0 0 12px color-mix(in srgb,var(--fc) 18%,transparent)}50%{box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 0 0 1px color-mix(in srgb,var(--fc) 80%,transparent),0 0 26px color-mix(in srgb,var(--fc) 38%,transparent),inset 0 0 22px color-mix(in srgb,var(--fc) 22%,transparent)}}
.fmcard.enc .e2img{position:absolute;inset:-8%;background:center/cover no-repeat;filter:blur(calc(14px - 11px * var(--k))) grayscale(calc(1 - .5 * var(--k))) contrast(1.35) brightness(calc(.42 + .25 * var(--k)));transform:scale(1.06)}
.fmcard.enc .e2r1,.fmcard.enc .e2b1{mix-blend-mode:screen;opacity:calc(.5 - .3 * var(--k))}
.fmcard.enc .e2r1{filter:blur(calc(10px - 8px * var(--k))) brightness(.5) sepia(1) hue-rotate(-50deg) saturate(5);animation:e2sl 3.1s steps(1) infinite}
.fmcard.enc .e2b1{filter:blur(calc(10px - 8px * var(--k))) brightness(.5) sepia(1) hue-rotate(160deg) saturate(5);animation:e2sl 2.3s steps(1) infinite reverse}
@keyframes e2sl{0%{transform:translate(-4%,0) scale(1.06);clip-path:inset(0 0 0 0)}12%{transform:translate(5%,1%) scale(1.06);clip-path:inset(30% 0 52% 0)}24%{transform:translate(-2%,0) scale(1.06);clip-path:inset(0 0 0 0)}61%{transform:translate(3%,-1%) scale(1.06);clip-path:inset(64% 0 12% 0)}73%{transform:translate(-4%,0) scale(1.06);clip-path:inset(0 0 0 0)}}
.fmcard.enc .e2scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.38) 0 1px,transparent 1px 3px);opacity:calc(1 - .55 * var(--k));pointer-events:none}
.fmcard.enc .e2bar{position:absolute;left:0;right:0;height:9%;top:-12%;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--fc) 45%,transparent),transparent);mix-blend-mode:screen;opacity:calc(.8 - .5 * var(--k));animation:e2bar 3.8s linear infinite;pointer-events:none}
.fmcard.enc .e2bar2{height:3%;animation-duration:5.3s;animation-delay:-2s;opacity:calc(.55 - .35 * var(--k))}
@keyframes e2bar{to{top:112%}}
.fmcard.enc .e2chip{position:absolute;right:8px;bottom:8px;z-index:2;font:700 9px system-ui;letter-spacing:.16em;text-transform:uppercase;color:var(--fc);background:rgba(0,0,0,.65);border:1px solid color-mix(in srgb,var(--fc) 50%,transparent);padding:3px 7px;border-radius:999px;text-shadow:0 0 6px var(--fc)}
.fmcard.enc .e2lock{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;font-style:normal;font-size:30px;color:var(--fc);text-shadow:0 0 14px var(--fc),0 0 30px var(--fc);opacity:.85;animation:e2lk 3s ease-in-out infinite}
@keyframes e2lk{0%,100%{opacity:.55}50%{opacity:.95}}
.fmcard.enc .fmplay,.fmcard.enc .fmprev{z-index:3}
.fmcard.enc b{color:color-mix(in srgb,var(--fc) 55%,#c8d2dc);font-family:ui-monospace,Menlo,monospace;letter-spacing:.04em;text-shadow:0 0 8px color-mix(in srgb,var(--fc) 45%,transparent)}
.fmcard.enc b .e2lab{color:#9aa4ae;font-family:var(--f-display,system-ui);letter-spacing:0;text-shadow:none}
.fmcard.enc .e2r{color:#eef3f8;text-shadow:0 0 6px color-mix(in srgb,var(--fc) 60%,transparent)}
.fmcard.enc .e2g{display:inline-block;min-width:.6em;opacity:.85}
.fmcard.enc small{font-family:ui-monospace,Menlo,monospace;color:#7f8a96}
.fmcard.enc .e2when{margin:6px 0 2px;font:700 11.5px system-ui;color:var(--fc);text-shadow:0 0 8px color-mix(in srgb,var(--fc) 40%,transparent)}
@media (prefers-reduced-motion:reduce){.fmcard.enc .fmp,.fmcard.enc .e2r1,.fmcard.enc .e2b1,.fmcard.enc .e2bar,.fmcard.enc .e2lock{animation:none!important}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1122")
