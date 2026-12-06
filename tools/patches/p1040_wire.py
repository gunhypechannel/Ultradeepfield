"""v1040: the Titans' own music, two remixes of the game's song made by the owner (Titan fights, a second form switches track, and the
Firstborn Pantheon page)."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1040;", s); assert k == 1
# a Titan fight takes over from every other theme
rep('function convWant() { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || bossWant() || cubeWant()) return null;',
    'function convWant() { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || bossWant() || cubeWant() || titanBattle()) return null; /* v1040 */')
rep('function bossWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; if (cubeWant() || cntWant()) return false;',
    'function bossWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; if (cubeWant() || cntWant() || titanBattle()) return false;')
rep('function cubeWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready || cntWant()) return false;',
    'function cubeWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready || cntWant() || titanBattle()) return false;')
# your song stays down while a Titan theme plays, whatever the other themes do as they stop
rep("AU.mus.gain.setTargetAtTime(AU.musicOn ? .1 * gainOf(AU.mv) / gainOf(50) * (AU.duck || 1) * (AU.cduck == null ? 1 : AU.cduck) : 0,",
    "AU.mus.gain.setTargetAtTime(AU.musicOn ? .1 * gainOf(AU.mv) / gainOf(50) * (AU.duck || 1) * (AU.titan ? 0 : AU.cduck == null ? 1 : AU.cduck) : 0,")
rep("* 1.6 * (AU.duck || 1) * (AU.cduck == null ? 1 : AU.cduck), 0, 1);", "* 1.6 * (AU.duck || 1) * (AU.titan ? 0 : AU.cduck == null ? 1 : AU.cduck), 0, 1);")
# and starts inside a tap like the others (phones)
rep("for (const X of [AU.boss, AU.conv, AU.cube]) if (X && X.el.paused) X.el.play().catch(() => {});", "for (const X of [AU.boss, AU.conv, AU.cube, AU.titan]) if (X && X.el.paused) X.el.play().catch(() => {}); /* v1040 the Titan theme too */")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1040_titan.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
