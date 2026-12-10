"""v1081: a Firstborn Titan's long name ("Quetzalcoatl, the Radiant Storm") ran off both sides of the screen on its title card on
phones; the title text now shrinks to fit the screen width. GAME_V 1081."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1081;", s); assert k == 1
rep('''ctx.font = `800 ${Math.round(px * d)}px system-ui,sans-serif`; const tw = ctx.measureText(s).width, ph = px * d;''',
    '''ctx.font = `800 ${Math.round(px * d)}px system-ui,sans-serif`; let tw = ctx.measureText(s).width; if (tw > W * .88) { px *= W * .88 / tw; ctx.font = `800 ${Math.round(px * d)}px system-ui,sans-serif`; tw = ctx.measureText(s).width; } /* v1081 fit long names */ const ph = px * d;''')
open(p, "w", encoding="utf-8").write(s); print("ok v1081")
