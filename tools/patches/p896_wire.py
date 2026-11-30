# v896: every season's map arc: Omens, the Countdown, the Signal (the opening seasons) and the ten seasons of year one.
import sys, os
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 895;", "const GAME_V = 896;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep("const nx = seaCyc(si + 1);", "const nx = arcCyc(si + 1); /* v896 the opening seasons too */")
rep("return { cyc: seaCyc(si), w, u:", "return { cyc: arcCyc(si), w, u:")
rep('function arcLabHTML(row0, b) { const N = { 14: "The Hollow Choir · the stars go out" };', 'function arcLabHTML(row0, b) { const N = ARC_NAMES; /* v896 */')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p896_arcs.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
open(f, "w", encoding="utf-8").write(s); print("ok v896")
