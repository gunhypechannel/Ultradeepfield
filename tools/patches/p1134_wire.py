"""v1134 THE ARCHIVES, LIGHT AGAIN (owner screenshot: the Archives sheet drew blank and see-through in patches on the phone, with a stray
"PREVIEW" label). The v1122 encrypted film cards were too heavy for a phone's graphics memory: three blurred copies of each poster,
colour blending, a glowing border that repainted every frame and a glyph scramble every 140 ms. Now each card is one blurred poster
(drawn once), a light scan-line overlay, a glitch bar that only moves (no blending), a still glow, and a slower scramble (every 0.5 s,
only while the card is on screen). Cards off screen are skipped by the browser.
GAME_V 1134."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1134;", s); assert k == 1
rep('<div class="e2img e2r1" style="background-image:url(\'${f.img}\')"></div><div class="e2img e2b1" style="background-image:url(\'${f.img}\')"></div>', '')
rep('setInterval(() => { try { if (document.hidden) return; const els = document.querySelectorAll(".fmcard.enc [data-e2]"); if (!els.length) return; for (const e of els) if (Math.random() < .35) e.textContent = FM22_GL[(Math.random() * FM22_GL.length) | 0]; } catch (e) {} }, 140);',
    'setInterval(() => { try { if (document.hidden) return; const els = document.querySelectorAll(".fmcard.enc [data-e2]"); if (!els.length) return; const H = innerHeight; for (const e of els) { if (Math.random() > .3) continue; const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) continue; e.textContent = FM22_GL[(Math.random() * FM22_GL.length) | 0]; } } catch (e) {} }, 500); /* v1134 slower, on-screen only */')
CSS = r'''
document.head.insertAdjacentHTML("beforeend", `<style>
.fmcard.enc{contain:layout paint;content-visibility:auto;contain-intrinsic-size:auto 340px}
.fmcard.enc .fmp{animation:none!important;isolation:isolate;box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 0 0 1px color-mix(in srgb,var(--fc) 55%,transparent),0 0 16px color-mix(in srgb,var(--fc) calc(20% + 18% * var(--k)),transparent)!important}
.fmcard.enc .e2img{inset:-6%!important;transform:none!important;filter:blur(calc(9px - 7px * var(--k))) grayscale(calc(.75 - .4 * var(--k))) contrast(1.25) saturate(calc(.6 + .4 * var(--k))) brightness(calc(.62 + .25 * var(--k)))!important}
.fmcard.enc .e2bar{mix-blend-mode:normal!important;top:0!important;opacity:calc(.5 - .3 * var(--k))!important;animation:e2bar34 4.5s linear infinite!important;will-change:transform}
.fmcard.enc .e2bar2{animation-duration:6.5s!important;animation-delay:-2.5s!important;opacity:calc(.35 - .2 * var(--k))!important}
@keyframes e2bar34{from{transform:translateY(-120%)}to{transform:translateY(1100%)}}
.fmcard.enc .e2lock{animation:none!important;opacity:.8}
</style>`);
'''
rep("function shEvents(inline) {", CSS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1134")
