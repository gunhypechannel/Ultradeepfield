"""v933: Titans drawn as large as the world and super bosses (not the whole screen like Anima); Titans and Anima rise to meet big
fleets like the world bosses, so their fights last several rounds instead of ending in one volley; Anima's fleet remastered (p933_ships.js).
Owner: "why haven't the new titans been resized to be bigger and more significant just not taking up the whole page like anima, they
should be sized similar to other titans", "why do All the anima fights end so quick? Is he really weak or what?"."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 932;", "const GAME_V = 933;")
# --- Titans as big as the world bosses: their sprite may run past the screen's sides (the model stays centred) so it can stand tall
rep("const bFitL = (k, L, W) => Math.min(L, W * .95 / (DRAWK[k] || (AL[k] ? 2 : 1.8)));",
    "const bFitL = (k, L, W) => Math.min(L, W * (PN_FX[k] && !PN_FX[k][5] ? 2.05 : .95) / (DRAWK[k] || (AL[k] ? 2 : 1.8))); /* v933 a Titan may stand as tall as a world boss */")
rep("if (q.k === b.Q[b.pnb.i].k) return 2;", "if (q.k === b.Q[b.pnb.i].k) return TITAN_VS; /* v933 */")
rep("const bFitL = (k, L, W)", "let TITAN_VS = 1.6;\nconst bFitL = (k, L, W)")
rep("if (!A.home) A.home = { x: clamp(p.x, W * .3, W * .7), y: Math.max(p.y, H * .27) };", "if (!A.home) A.home = { x: W * .5, y: Math.max(p.y, H * .36) }; /* v933 centred, standing tall */")
# a Titan is drawn as a station (its picture at MIM_STA x the screen width): .6 -> 1.2, as big on screen as a world boss
rep("for (const k in PN_FX) if (!PN_FX[k][5] && MIM_HULL[k]) MIM_HULL[k] = 5.6; /* v928 the largest thing on the field */", "for (const k in PN_FX) if (!PN_FX[k][5] && MIM_HULL[k]) { MIM_HULL[k] = 5.6; MIM_STA[k] = 1.05; } /* v928 the largest thing on the field; v933 drawn as large as a world boss */")
# --- the real reason the Titans looked small in battle: their glow sprite (9 units across) was counted when the battle picture was
#     framed, so the body sat small in the middle of a big empty frame. Glows (and Anima's live effects) are marked as effects: the
#     picture frames the body and adds them after (shipArt's userData.fx rule)
rep('const h = pnGlowSp(col, 9, .28); h.userData.sculpt = 1; g.add(h); return g; }', 'const h = pnGlowSp(col, 9, .28); h.userData.sculpt = 1; h.userData.fx = 1; g.add(h); return g; } /* v933 framed out */')
rep('g.add(pnGlowSp(col, k === "anwyrm" || k === "anexec" ? 7 : 4, .22));', '{ const gs = pnGlowSp(col, k === "anwyrm" || k === "anexec" ? 7 : 4, .22); gs.userData.fx = 1; g.add(gs); } /* v933 */')
rep('sp.userData.anfx = { kind, p0: p.slice(0, 3), s, ph }; inner.add(sp);', 'sp.userData.anfx = { kind, p0: p.slice(0, 3), s, ph }; sp.userData.fx = 1; inner.add(sp);')
# --- rising to meet a big fleet: the hunt's defenders are made tougher and stronger until the fight lasts about four rounds
rep("function pnFight(x, f) {", R("p933_rise.js").rstrip("\n") + "\nfunction pnFight(x, f) {")
rep("  const res = simulate(A, D); res.pnTac = m.tac; res.pnDmg = m.dmg; return res; }",
    "  const res = huntSim(A, D, m.tac, \"It\"); res.pnTac = m.tac; res.pnDmg = m.dmg; return res; } /* v933 */")
rep("  const res = simulate(A, D); res.anTac = tac; return res; }", "  const res = huntSim(A, D, tac, \"Anima's forces\"); res.anTac = tac; return res; } /* v933 */")
rep("const res = simulate(A, D); res.anTac = tac; res.anAtk = half ?", "const res = huntSim(A, D, tac, \"Anima\"); /* v933 */ res.anTac = tac; res.anAtk = half ?")
if os.path.exists(os.path.join(D, "p933_ships.js")):
    rep("function anLinks(", R("p933_ships.js").rstrip("\n") + "\nfunction anLinks(")
open(p, "w", encoding="utf-8").write(s); print("ok")
