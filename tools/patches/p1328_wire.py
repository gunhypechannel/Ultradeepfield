"""v1328 the Titans drawn large again (owner: "Also now the titans are tiny, vorkah should be the rest"). bt3_titan.js: v1325b capped each
Titan's picture box (2L x L) to the field, but a Titan fills only part of its box (Vorakh about a fifth of its width), so they came out small
and the tall ones tiny. The cap is now on the visible model (box x its fill): in portrait the full width and 72% of the field's height, on a
wide screen 46% of the width and 92% of the height (the fleet's rows take the rest); each Titan stands in its own half and the fleet's rows keep clear of it.
Quetzalcoatl and the Cube Queen (drawn by their own code, no fill measure) use a measured fill; a Titan's escorts are back to their old size, beside it."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1328;", s); assert k == 1
rep("const P = b.l25, fh = Math.max(1, P.bot - P.top), Lm = bt26TiL(P.vert, P.W, fh), L = PNR.fitLr * MBF_Z; b.tk26 = clamp(k * Lm / Math.max(1, L), .15, 1);",
    "b.tk26 = bt28K(b, q, k, F0, ctx); /* v1328 the visible model, not its box */")
# the fill each Titan's fit measures was recovered from a scaled copy with a formula that assumed one update per draw: some Titans update
# it more than once (Vespera's ran away to 245 x 620 and she vanished). During the call the fill is now a property whose reads always give
# the scaled copy and whose writes are only recorded, so the measured extent is recovered exactly however many times it is written; an implausible
# reading is ignored, and a run-away value already in memory is cleared and measured again.
rep("const k = b.tk26 || 1, Fs = { fx: F0.fx / k, fy: F0.fy / k }; PN_FILL[q.k] = Fs; let r, dy = 0;",
    "const k = b.tk26 || 1, Fs = { fx: F0.fx / k, fy: F0.fy / k }; let Fw = null; Object.defineProperty(PN_FILL, q.k, { configurable: true, enumerable: true, get: () => Fs, set: v => { Fw = v; } }); let r, dy = 0; /* v1328 */")
rep("const F1 = PN_FILL[q.k]; if (F1 === Fs) PN_FILL[q.k] = F0; else if (F1) { const ex = (F1.fx - .88 * Fs.fx) / .12, ey = (F1.fy - .88 * Fs.fy) / .12; PN_FILL[q.k] = { fx: F0.fx + (ex - F0.fx) * .12, fy: F0.fy + (ey - F0.fy) * .12 }; }",
    "const F1 = Fw; delete PN_FILL[q.k]; if (!F1) PN_FILL[q.k] = F0; else { const ex = Fs.fx + (F1.fx - Fs.fx) / .12, ey = Fs.fy + (F1.fy - Fs.fy) / .12; PN_FILL[q.k] = ex > .03 && ey > .03 && ex < 1.1 && ey < 1.1 ? { fx: F0.fx + (ex - F0.fx) * .12, fy: F0.fy + (ey - F0.fy) * .12 } : F0; } /* v1328 exact; an implausible reading is ignored */")
rep("if (!b || !F0 || !b.l25 || b.anb || !(Math.max(F0.fx, F0.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);",
    "if (F0 && !(F0.fx <= 1.5 && F0.fy <= 1.5)) { delete PN_FILL[q.k]; return s0(ctx, b, q, i, cx, cy, Lr, T, real); } /* v1328 a run-away fill is measured again */ if (!b || !F0 || !b.l25 || b.anb || !(Math.max(F0.fx, F0.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);")
# the fleet facing a Titan takes the rest of the field (the Titan keeps its size)
rep("tiF ? (vert ? .52 : .54)", "tiF ? (vert ? .22 : .5) /* v1328 */")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/bt3_titan.js").read() + mk)
open(p, "w").write(s); print("p1328 ok")
