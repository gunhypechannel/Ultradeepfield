import sys, re, os
p = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = \d+;", "const GAME_V = 1341;", s); assert k == 1
# every super-sized enemy is planned like the Super Cube
rep('(b.superSide && !bt40Cu(b)) || b.anb) return false; if (bt40Cu(b)) return true;', '(b.superSide && !bt40Cu(b) && !bt41Bs(b)) || b.anb) return false; if (bt40Cu(b) || bt41Bs(b)) return true;')
rep('low = vert && bt40Cu(b) ? b.superSide : P0.low', 'low = vert && (bt40Cu(b) || bt41Bs(b)) ? b.superSide : P0.low')
rep('tS = ti >= 0 ? Q[ti].side : bt40Cu(b) ? b.superSide : null;', 'tS = ti >= 0 ? Q[ti].side : bt40Cu(b) || bt41Bs(b) ? b.superSide : null;')
rep('const c = bt40CuAt(b, W, H, W), r =', 'const c = bt41At(b, W, H, W), r =')
rep('[tx, ty] = (b.r.wb || b.r.sbk || b.r.omega) ? wbFitC(b, W, H, mx, my) : bt40CuAt(b, W, H, mx);', '[tx, ty] = bt41Bs(b) && b.l39 && b.l39.bad ? wbFitC(b, W, H, mx, my) : bt41At(b, W, H, mx);')
# the Omega Cube: large, but no longer over the whole field
rep('(wbk === "scb" ? BT40Q : 1) : wbk === "brd"', '(wbk === "scb" ? BT40Q : tl ? .62 : .8) : wbk === "brd"')
rep('dy = mS > 1 && wbk !== "scb" ?', 'dy = mS > 1 && wbk !== "scb" && wbk !== "omg" ?')
# the Omega Cube's own beam, bolts and waves reached past the camera and filled the screen with white; they stay in front of the Cube now
def om(a, b):
    global s; i = s.index("  function omega() { const grp"); j = s.index("moves: Object.keys(mv.dur), r: 9, h: 12 }; }", i); c = s[i:j].count(a); assert c == 1, (c, a[:80]); s = s[:i] + s[i:j].replace(a, b) + s[j:]
om("const TL = 70,", "const TL = 9,")
om("trac.scale.set(1 + hold * .15 + Math.sin(t * .006) * .05, 1 + hold * .15 + Math.sin(t * .006) * .05,", "trac.scale.set(.34 + hold * .05 + Math.sin(t * .006) * .02, .34 + hold * .05 + Math.sin(t * .006) * .02,")
om("cone.material.opacity = .2 * hold * fl; cone2.material.opacity = .28 * hold * fl; tcore.material.opacity = .9 * hold;", "cone.material.opacity = .012 * hold * fl; cone2.material.opacity = .02 * hold * fl; tcore.material.opacity = .4 * hold;")
om("r.scale.setScalar(2.4 + 5 * u); r.material.opacity = .8 * hold", "r.scale.setScalar(2.4 + 5 * u); r.material.opacity = .05 * hold")
om("B.h.material.opacity = on ? 1 - k * .5 : 0; B.tl.material.opacity = on ? .8 * (1 - k * .5) : 0;", "B.h.material.opacity = on ? (1 - k) * .8 : 0; B.tl.material.opacity = on ? .3 * (1 - k) : 0;")
om("F + k * 64);", "F + k * 18);")
rep("function wave(par, R, sphere, col = VIO2) {", "function wave(par, R, sphere, col = VIO2, lim = 1) {")
rep("m.scale.setScalar(.2 + f * 2.6); m.material.opacity = (1 - f) * (sphere ? .16 : .9); }; }", "m.scale.setScalar(.2 + f * 2.6 * lim); m.material.opacity = (1 - f) * (sphere ? .16 : .9); }; }")
om("const shell = wave(body, 9, true, GRN), wring = wave(body, 14, false, GRN2);", "const shell = wave(body, 9, true, GRN, .42), wring = wave(body, 14, false, GRN2, .42);")
# the bosses' painted plates stay in ordinary memory, so a graphics reset can't empty them (a boss came back white)
rep('function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }\n  function plateTex(', 'function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d", { willReadFrequently: true }); return c; } /* v1341 */\n  function plateTex(')
mk = "/* ---------- v1333 the films:"; assert s.count(mk) == 1
s = s.replace(mk, open(os.path.join(here, "bt41_boss.js"), encoding="utf-8").read() + mk)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1341 ok")
