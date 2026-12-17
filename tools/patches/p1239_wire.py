"""v1239 GALAXY FIRST OPEN, PART 3: the twelve Great Stars were all built in the first frame of a cold map (54-59 ms in the harness, about
three times that on a phone). They are now built one a frame, so all twelve are in within about a fifth of a second of the map opening.
Everything that reads them (wake check, finder hits, the Harvesters' drain) already skips a star that isn't there yet."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1239;", s); assert k == 1
rep('if (!W.gs) { const Z = W.gs = { grp: new TH.Group(), S: [], t0: t }; W.scene.add(Z.grp); for (let i = 0; i < 12; i++) { try { const X = buildGStar(W, i), q = P3(GSO[i], T, {}); X.grp.position.set(q.x, q.y, q.z); Z.grp.add(X.grp); Z.S.push(X); } catch (e) { mapErr(e); Z.S.push(null); } } }',
    'if (!W.gs) { const Z = W.gs = { grp: new TH.Group(), S: new Array(12).fill(null), t0: t, nb: 0 }; W.scene.add(Z.grp); }\n'
    '  if (W.gs.nb < 12) { const Z = W.gs, i = Z.nb++; try { const X = buildGStar(W, i), q = P3(GSO[i], T, {}); X.grp.position.set(q.x, q.y, q.z); Z.grp.add(X.grp); Z.S[i] = X; } catch (e) { mapErr(e); } } /* v1239 one a frame: a cold map no longer builds all twelve in its first frame */')
open(p, "w").write(s); print("p1239 ok")
