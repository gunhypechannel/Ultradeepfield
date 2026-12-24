"""v1307 SET HULL EFFECTS (st1_setfx.js). Owner: "each should give unique hull effects like flames, sparks, ice, magma, sandstorm, holo glyph
glow effects, all should be highly unique to each them and everyone should want to grind for each set" and "want all the effects to be high
visual effects". Each set's look builds piece by piece on the flagship (2 tint + motes, 4 the element on the hull as a GPU shader, 6 the
element on shots and hits, 8 Ascension + an entrance + a map trail); 4 + 4 of two sets blends them (steam, obsidian glass, thunderstorm,
aurora, or a drifting mix). Shown in battle, on the galaxy map, in the Locker's 3D flagship, on the Flagship tab's hero and the Set Book."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1307;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/st1_setfx.js").read() + mk)
# the galaxy map: every set look on the flagship (2+ pieces), not only Ascension
rep('if (flag && look && look.A) try { ascMapAdd(grp, eng, slots, shipGeo(K, "flagship"), look); } catch (e) { console.warn("asc map", e); } /* v1289 */',
    'if (flag && look && look.A) try { ascMapAdd(grp, eng, slots, shipGeo(K, "flagship"), look); } catch (e) { console.warn("asc map", e); } /* v1289 */ if (flag && look) try { sfxMapAdd(grp, eng, slots, shipGeo(K, "flagship"), look, flag); } catch (e) { console.warn("sfx map", e); } /* v1307 */')
open(p, "w").write(s); print("p1307 ok")
