"""v1259 the Locker flickered on Android (owner's video, Z Fold): previews blanking for single frames and once the whole header. Every
corona card animated a 70px box-shadow plus a brightness filter (repainted every frame, on every card), its overlay turned with
mix-blend-mode:screen (a blend layer per card), and the map kept warming its shaders every 150 ms behind the page. Together that ran the
phone's GPU out of tile memory, so the compositor dropped tiles. Now: the planet's glow is still (no pulse), the overlay turns without a
blend mode, each card is its own paint boundary (contain:paint), and the map waits to warm until the Locker is closed."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1259;", s); assert k == 1
rep("@keyframes skx{50%{box-shadow:0 0 38px var(--c1),0 0 70px color-mix(in srgb,var(--c2) 60%,transparent);filter:brightness(1.25) saturate(1.3)}}",
    "@keyframes skx{to{opacity:1}}.pau.skx .pl{animation:none!important;box-shadow:0 0 22px var(--c1),0 0 40px color-mix(in srgb,var(--c2) 45%,transparent)}.cwc{contain:paint}.cwstage{contain:paint}")
rep(".cxk{position:absolute;left:50%;top:50%;width:92%;height:92%;transform:translate(-50%,-50%);opacity:.8;pointer-events:none;animation:cxTurn 60s linear infinite;mix-blend-mode:screen}",
    ".cxk{position:absolute;left:50%;top:50%;width:92%;height:92%;transform:translate(-50%,-50%);opacity:.8;pointer-events:none;animation:cxTurn 60s linear infinite;will-change:transform}")
rep('if (G3 && G3.warmQ && G3.warmed !== 2 && view !== "galaxy" && !battle && !document.hidden) mapWarmStep(performance.now());',
    'if (G3 && G3.warmQ && G3.warmed !== 2 && view !== "galaxy" && !battle && !document.hidden && !document.querySelector(".cwc,.cpv")) mapWarmStep(performance.now());')
open(p, "w").write(s); print("p1259 ok")
