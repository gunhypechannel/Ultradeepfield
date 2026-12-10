"""v1094 (owner rule: no white-out flashes, motion slow and realistic). The montage captures caught five full-screen white washes still in
battles; each is now a faint warm lift, never a white screen:
* the end of every battle: the screen washed .6 white the moment VICTORY came (defeat: .45 red) -> .1 warm (.18 red);
* a boss's red shockwave beat: an .8 pure white frame -> .12 warm;
* the storm Elemental's clap: .6 -> .14; a second form's reveal: .7 of its colour -> .22; the Omega's last strike: .5 -> .14.
* GAME_V 1094."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1094;", s); assert k == 1
rep('ctx.fillStyle = o === "loss" ? `rgba(255,60,40,${.45 * (1 - k / .18)})` : `rgba(255,250,230,${.6 * (1 - k / .18)})`;',
    'ctx.fillStyle = o === "loss" ? `rgba(255,60,40,${.18 * (1 - k / .18)})` : `rgba(255,236,200,${.1 * (1 - k / .18)})`;')
rep('ctx.globalAlpha = .8 * (1 - Math.abs(k - .62) / .18); ctx.fillStyle = "#fff";', 'ctx.globalAlpha = .12 * (1 - Math.abs(k - .62) / .18); ctx.fillStyle = "rgba(255,225,200,1)";')
rep('if (u >= 0 && u < .12) { ctx.globalAlpha = (1 - u / .12) * .6; ctx.fillStyle = "rgba(230,240,255,1)";', 'if (u >= 0 && u < .12) { ctx.globalAlpha = (1 - u / .12) * .14; ctx.fillStyle = "rgba(230,240,255,1)";')
rep('if (A.rev && T < 3) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = clamp(1 - T / 3, 0, 1) * .7;', 'if (A.rev && T < 3) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = clamp(1 - T / 3, 0, 1) * .22;')
rep('ctx.globalAlpha = .5 * (1 - e / .15); ctx.fillStyle = "rgba(255,240,200,1)"; ctx.fillRect(0, 0, W, H)', 'ctx.globalAlpha = .14 * (1 - e / .15); ctx.fillStyle = "rgba(255,240,200,1)"; ctx.fillRect(0, 0, W, H)')
open(p, "w", encoding="utf-8").write(s); print("ok v1094")
