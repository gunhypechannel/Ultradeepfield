"""v969: Ifryx rebuilt with anatomy (owner: "Ifryts hands are very pronounced in the art, can we clean his up?", "ifryts arms are way to
unnatural, please correct them, any thoughts on how to perfect his body shape?", "Build ifryt!"): turned three-quarter as painted, real
arms (shoulder, biceps and triceps, a bent spiked elbow, a forearm reaching for the fleet), huge armoured hands with jointed fingers and
hooked talons, a trapezius the head sinks between (pn_ifx.py + ifx_arm.py, rig ifx)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 968;", "const GAME_V = 969;")
# three-quarter, as the painting stands: face on, his reach toward the fleet was lost
rep("CRC_FACE.pn_ifx = CRC_FACE.pn_ifxf = -Math.PI / 2; /* v958 */", "CRC_FACE.pn_ifx = CRC_FACE.pn_ifxf = -Math.PI / 2 - .6; /* v958; v969 three-quarter, as painted */")
open(p, "w", encoding="utf-8").write(s); print("ok")
