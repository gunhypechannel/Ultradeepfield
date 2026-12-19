"""v1251 THE OPENING, REMASTERED, PART 1 (p1251_open.js): nothing of the game shows through the opening (the Cube war fleet, the Great Star
banners, the live-battle tag); a House is previewed before it is chosen (its fleet lifts out, its creed and colours, then Lead them); the pods
are saved by the player (tap the swarm, six down or fifteen seconds); the first celebration names the goal of the game (hold the Ten Seals until
the Eclipse); a new commander's base stays quiet while the tutorial runs. Also: the story's opening (Lab) no longer shows the Cube war."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1251;", s); assert k == 1
rep('  if (!on || reduced || G.chr) { if (C) C.grp.visible = false; return; } /* v1250 never in a film */',
    '  if (!on || reduced || G.chr || G.opn) { if (C) C.grp.visible = false; return; } /* v1250 never in a film; v1251 nor the opening */')
rep('cut: 1, h: null, ark: null, pod: 0 }, o || {});', 'cut: 1, kill: 0, h: null, ark: null, pod: 0 }, o || {});')
rep('if (x.h && !x.h.dead && Math.random() < .4) { x.h.dead = 1;', 'if (x.h && !x.h.dead && (x.kill || Math.random() < .4)) { x.h.dead = 1; if (x.kill) try { opnFgKill(); } catch (e) {}')
rep('pk = O.picked && O.pickF === OPN_FAC[it.h] ? 1 : 0', 'pk = (O.picked ? O.pickF : O.prevF) === OPN_FAC[it.h] ? 1 : 0')  # v1251 the previewed House lifts out
rep('replayIntro: () => { closeSheet(); closeMenu(); cinOpen(() => proPlay(true));', 'replayIntro: () => { closeSheet(); closeMenu(); if (typeof opnCan === "function" && opnCan()) return opnPlay({ replay: true }); cinOpen(() => proPlay(true));')  # v1251 Watch the opening plays the 3D opening
rep('function pnFight(x, f) {', open(D + "/p1251_open.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1251 ok")
