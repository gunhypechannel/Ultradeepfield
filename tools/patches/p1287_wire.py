"""v1287 bigger ships in the anchored formations, and the Depths' floor battles play by themselves (owner: "in battle simulation i love
the spacing and formations but cant we make all the ships bigger to maximize their appearance across platforms? just dont want all the
empty wasted space, keep it neat and clean" / "when descending pyramids you shouldnt have to press play battle it should automatically
play and allow you to skip it"). Code in p1287_fm.js:
  fm87Fit   each anchored side: a box (its half of the field; facing a colossal boss, more of it), rows front (small hulls) to rear
            (capitals) whose depth follows their hulls, every free stretch of width used (fm87Lay cuts out the Cube Destroyer's corner,
            Back/Log, a playback bar floating in the field, and bosses/giants), and a two-way scale settled while the fleets are out of
            sight (b.dnF holds the fade-in until it fits), then slots and sizes held; fleets within 1.6x of each other
  fm87Zones the places rows keep clear of;  fm87Pos  slot -> screen;  fm87CdR  the Cube Destroyer as bFinalLay draws it (b.cd87 keeps
            the Cube at its pre-growth size, +15%)
  PYD87     pydSend wrapper: the floor's battle opens at once with a Skip button; toasts, the piece reveal (bsNext) and the Signature
            ceremony wait until the battle closes (Skip, Back or its end), then the result card flies in. "Watch the battle" replays."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1287;", s); assert k == 1
# each side remembers its ship types in order (front to rear) so its slot grid can be chosen once the sizes are known
rep("S2[sd] = { slot, front:", "S2[sd] = { slot, ks, front:")
# the fit: box, grid and scale (two-way while the fleets settle out of sight, then shrink-only)
a = "if ((!F.fit || b.intro > 0) && b.lastP && b.lastP.length) { F.fit = 1; for (const sd in F.S) {"
z = "if (mr > 1.02 && b.fitS && b.fitS[sd]) b.fitS[sd] /= Math.min(mr, 1.25); } } /* every ship fits its slot: settled during the intro, then held */"
i = s.find(a); j = s.find(z, i); assert i > 0 and j > i and j - i < 1200
s = s[:i] + "if ((!F.fit || b.intro > 0 || !b.setl) && b.lastP && b.lastP.length) { F.fit = 1; try { fm87Fit(b, F, Q, W, H, top, bot); } catch (e) {} } /* v1287 each side's box, grid and scale: settled out of sight, then held */" + s[j + len(z):]
rep("          if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb",
    "          const P87 = fm87Pos(F, G2, Q, ii); if (P87) { sx = P87[0]; sy = P87[1]; } /* v1287 */ else if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb")
# the Cube Destroyer's footprint in the layout = its capped, bottom-left place as drawn (so the push never works from a bigger, other Cube)
rep("      if (ca.v) { const down = ca.e; p.y = down",
    "      if (b.fmS) { const c87 = fm87CdR(p.rx, p.ry, W, top, bot, b); p.rx0 = p.rx; p.ry0 = p.ry; p.rx = c87.rx; p.ry = c87.ry; p.x = c87.x; p.y = c87.y; } /* v1287 */ else if (ca.v) { const down = ca.e; p.y = down")
rep('function pnFight(x, f) {', open(D + "/p1287_fm.js").read() + '\nfunction pnFight(x, f) {')
# the "still overlapping: step down" pass leaves an anchored side alone (its rows are spaced by fm87Fit)
rep("for (const sd of [\"a\", \"d\"]) { if (sd === b.superSide) continue; Z[sd] = b.dclR[sd] > .035", "for (const sd of [\"a\", \"d\"]) { if (sd === b.superSide || (b.fmS && b.fmS.S[sd] && b.fmS.S[sd].L87)) continue; Z[sd] = b.dclR[sd] > .035")
# an anchored squadron starts each frame's spacing pass from its slot (an old push no longer sticks to it for the rest of the fight)
rep("P = b.lastP = reps.map(i => { const [rx, ry, w] = fpOf(i); return { i, x: scr[i].x + lay[i].x, y: scr[i].y + lay[i].y, rx, ry, w }; })",
    "P = b.lastP = reps.map(i => { const [rx, ry, w] = fpOf(i), G87 = b.fmS && b.fmS.S[Q[i].side], an = G87 && G87.L87 && G87.slot[i] ? 0 : 1; return { i, x: scr[i].x + lay[i].x * an, y: scr[i].y + lay[i].y * an, rx, ry, w }; })")
# bFitAll's soft edges squeezed the outer slots inward (rows then overlapped and were pushed): anchored slots are already inside the field
rep("const p = scr[i]; if (!p || boss(i)) continue; const f = fp[i]", "const p = scr[i]; if (!p || boss(i)) continue; { const G87 = b.fmS && b.Q[i] && b.fmS.S[b.Q[i].side]; if (G87 && G87.L87 && G87.slot[i]) continue; } /* v1287 */ const f = fp[i]")
# the Cube Destroyer keeps the size it had before the fleets grew (v1287 grows the formations, not the Cube that holds the corner)
rep("const cap = Math.min(FH * .34, W * .2) / Math.max(1, ry * 2), sc = Math.min(1, cap)", "const cap = Math.min(FH * .34, W * .2, b.cd87 ? b.cd87 * 2 : 1e9) / Math.max(1, ry * 2), sc = Math.min(1, cap)")
# bFinalLay caps the Cube from its full footprint (the push above now works from the capped one)
rep("if (P && P.rx) { const k = p && p.s && P.s0 ? p.s / P.s0 : 1; return [P.rx * k, P.ry * k]; }", "if (P && P.rx) { const k = p && p.s && P.s0 ? p.s / P.s0 : 1; return [(P.rx0 || P.rx) * k, (P.ry0 || P.ry) * k]; }")
open(p, "w").write(s); print("p1287 ok")
