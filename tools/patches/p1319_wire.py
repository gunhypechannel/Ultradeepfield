"""v1319 faction signature sets (fx1_sets.js + fx2_look.js; server tools/sql/fx_v1.sql).
Owner: "some sets should be faction locked and unique to each faction, and some sets and equip to any faction what can we come up with",
then "Yes build and release it all". (1) Twelve 8-piece faction sets, three per faction (Commander Lv 10 / 30 / 50, set tiers II / V /
VII), only that faction can wear them and they trade only between its commanders; bonuses follow the creed; each with its own hull
element, signature motif and sound; found on top of a fight's own find (pirates and hunts, season / invasion / star bosses, world
bosses / super bosses / Titans). (2) Every shared set tints its hull effect and trims toward the wearer's faction accent. (3) Creed
resonance: a shared set whose element matches your creed adds +2% to its full set. The Set Book has a "Faction" tab."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1319;", s); assert k == 1
# the sets join BSET after the tiers (rt1), before BSRC, FS_SETS and FS_LOOK are built from it
a = 'const BSRC = {}; for (const k in BSET) {'
rep(a, open(D + "/fx1_sets.js").read() + "\n" + a)
# the lock, the looks, the finds and the screens, after the tiers on screen (rt2) and the invasion boss sets' looks (ib2)
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/fx2_look.js").read() + mk)
# the set-complete card: a faction set has no Nemesis (no single enemy)
rep('· Nemesis +10% against ${esc(bsSrcName(B.src[0]))}${esc(ssBaneTxt(k, 8))}</small>', '${B.fx ? "" : `· Nemesis +10% against ${esc(bsSrcName(B.src[0]))}`}${esc(ssBaneTxt(k, 8))}</small>')
open(p, "w").write(s); print("p1319 ok")
