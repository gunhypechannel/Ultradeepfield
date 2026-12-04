"""v1008: eight-week seasons with eight weekly map changes; every event keeps its length and runs in the back half of its season
(the build-up first, the finale at the end). p1008_arcs.js: the new weekly Advisor lines."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1007;", "const GAME_V = 1008;")
rep("const VP_BASE = SRV0, VP_LEN = 28 * 864e5, VP_TIERS = 40, VP_XP = 2000, VP_PREM = 500;",
    "const VP_BASE = SRV0, VP_LEN = 56 * 864e5, VP_TIERS = 40, VP_XP = 4000, VP_PREM = 500, SEA_W = 8, EV_SH = 28 * 864e5; /* v1008 eight-week seasons; the pass needs twice the XP a tier; events run in the second half (EV_SH in) */")
# the four season events start halfway through their season
for X in ("MIM", "CRC", "CNT", "HC"):
    rep(f"VP_BASE + k * VP_LEN + {X}_LEN > T) return VP_BASE + k * VP_LEN;", f"VP_BASE + k * VP_LEN + EV_SH + {X}_LEN > T) return VP_BASE + k * VP_LEN + EV_SH;")
for a in ("return VP_BASE + (PRO + 4) * VP_LEN; }", "return VP_BASE + (PRO + 7) * VP_LEN; }"):
    rep(a, a.replace("* VP_LEN; }", "* VP_LEN + EV_SH; }"))
rep("return VP_BASE + (PRO + 10) * VP_LEN; }", "return VP_BASE + (PRO + 10) * VP_LEN + EV_SH; }", 2)
rep("const anT0 = () => VP_BASE + (PRO + 25) * VP_LEN;", "const anT0 = () => VP_BASE + (PRO + 25) * VP_LEN + (2 * VP_LEN - AN_LEN); /* v1008 its two seasons build up to it */")
# the Aetherion saga: four stages a saga season, two weeks each, the finale on the season's closing Saturday
rep("const AET_FIN_E = 26 * AET_D + 25 * 3600e3;", "const AET_FIN_E = 54 * AET_D + 25 * 3600e3; /* v1008 eight-week seasons */")
rep("const AET_OPEN_E = 3 * 28 * 864e5 + AET_FIN_E + 3600e3;", "const AET_OPEN_E = 3 * 56 * 864e5 + AET_FIN_E + 3600e3;")
rep("p.j * VP_LEN + (p.w - 1) * AET_WK + 3600e3", "p.j * VP_LEN + (p.w - 1) * 2 * AET_WK + 3600e3")
rep("return { j, w: Math.min(4, 1 + Math.floor(es / AET_WK)), es, e }; }", "return { j, w: Math.min(4, 1 + Math.floor(es / (2 * AET_WK))), es, e }; }")
# the super-boss finales: the third week of four becomes the seventh of eight (the prologue omens stay in each season's second week)
rep("const wed = ROT0 + (4 * D.si + 2) * WEEK;", "const wed = ROT0 + (SEA_W * D.si + 2) * WEEK;")
rep("(PRO + D.ch - 1 + seaY0(n)) * VP_LEN + MO_D0;", "(PRO + D.ch - 1 + seaY0(n)) * VP_LEN + EV_SH + MO_D0;")
rep("const sun = ROTS0 + (4 * (PRO + 9 + seaY0(n)) + 2) * WEEK + 864e5;", "const sun = ROTS0 + (SEA_W * (PRO + 9 + seaY0(n)) + SEA_W - 2) * WEEK + 864e5;")
rep("const w = 4 * (PRO + D.ch - 1 + seaY0(n)) + 2;", "const w = SEA_W * (PRO + D.ch - 1 + seaY0(n)) + SEA_W - 2;")
rep("x = seaCyc(si), w = 4 * si + 2,", "x = seaCyc(si), w = SEA_W * si + SEA_W - 2,")
rep("if (mim && T >= VP_BASE + si0 * VP_LEN + 26 * 864e5)", "if (mim && T >= VP_BASE + si0 * VP_LEN + EV_SH + 26 * 864e5)")
# the map arcs: eight weekly stages
rep("const w = Math.min(4, 1 + Math.floor(e / (7 * 864e5))); return { cyc: arcCyc(si), w,", "const w = Math.min(SEA_W, 1 + Math.floor(e / (7 * 864e5))); return { cyc: arcCyc(si), w,")
rep("const ARP = st => st.w === 0 ? 0 : clamp((st.w - 1 + st.u) / 4, 0, 1)", "const ARP = st => st.w === 0 ? 0 : clamp((st.w - 1 + st.u) / SEA_W, 0, 1)")
# the Pantheon: each Titan season is a full season, the five Firstborn wake across the first one, the Ascension on the last Saturday
rep("PN_SEA = 28 * PN_D", "PN_SEA = 56 * PN_D")
rep("return i1 >= 0 ? i1 * 5 * PN_D :", "return i1 >= 0 ? i1 * 11 * PN_D :")
rep("(i2 + 1) * PN_SEA + 3 * PN_WK + 5 * PN_D + 19 * 3600e3;", "(i2 + 1) * PN_SEA + 7 * PN_WK + 5 * PN_D + 19 * 3600e3;")
rep('["Aurelion", 29], ["Shivara", 57], ["Quetzalcoatl", 85], ["Ifryx", 113], ["Nivalor", 141], ["Vorakh", 169]].',
    '["Aurelion", 57], ["Shivara", 113], ["Quetzalcoatl", 169], ["Ifryx", 225], ["Nivalor", 281], ["Vorakh", 337]].')
rep("Everything we've built these four weeks comes down to this.", "Everything we've built these eight weeks comes down to this.", 2)
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1008_arcs.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
