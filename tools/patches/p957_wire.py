"""v957: Titans sized edge to edge by their own extent, the fade kept to the picture rim, and Vespera's vortex kept inside her picture (no more window look)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 956;", "const GAME_V = 957;")
# Vespera's vortex filled the whole picture, so its glow ended in the picture's frame: it now ends well inside it
rep("sc = 14 * (1 + (T < 3 ? (1 - T / 3) * .4 : 0))", "sc = 8.5 * (1 + (T < 3 ? (1 - T / 3) * .4 : 0)) /* v957 inside the frame */")
# the fade at the picture's edges kept off the Titan: only its outer rim
rep("float m = 1. - smoothstep(.62, 1., length(d * vec2(.82, 1.))); m *= smoothstep(0., .1, vU.x) * smoothstep(1., .9, vU.x) * smoothstep(0., .1, vU.y) * smoothstep(1., .9, vU.y);",
    "float m = 1. - smoothstep(.86, 1.02, length(d * vec2(.9, 1.))); m *= smoothstep(0., .04, vU.x) * smoothstep(1., .96, vU.x) * smoothstep(0., .05, vU.y) * smoothstep(1., .95, vU.y); /* v957 the rim only */")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p957_fit.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
