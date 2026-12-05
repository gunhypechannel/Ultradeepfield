"""v1025 (wip): the Living Chronicle engine and the Season 1 preview (p1025_chron.js/.css); the weekly boss rotation and the prologue
omens moved onto eight-week seasons (owner: "adapt it to our 8 week season schedule")."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1024;", "const GAME_V = 1025;")
# ---- the rotation on eight-week seasons: weeks 1-7 rotate, week 8 is the finale pair (Monday hunt, Wednesday). The prologue keeps the
#      exact Monday hunts it has had so far (the first season's eight weeks are its old two four-week plans back to back).
rep('if (si < PRO) return (SEA_PLAN[key] = sat ? (si > 0 ? ["dev", "ovl", "war", "ovl"] : ["ovl", "ovl", "dev", "war"]) : [null, null, null, null]);',
    'if (si < PRO) return (SEA_PLAN[key] = sat ? (si > 0 ? ["dev", "ovl", "war", "ovl", "dev", "ovl", "war", "ovl"] : ["ovl", "ovl", "dev", "war", "dev", "ovl", "war", "ovl"]) : Array(SEA_W).fill(null)); /* v1025 eight weeks */')
rep("const p = [0, 1, 2].map(i => pool[(o + i) % pool.length]); if (p[0] === pf) [p[0], p[1]] = [p[1], p[0]]; return (SEA_PLAN[key] = [...p, fin]); }",
    "const p = Array.from({ length: SEA_W - 1 }, (_, i) => pool[(o + i) % pool.length]); return (SEA_PLAN[key] = [...p, fin]); } /* v1025 seven rotation weeks, then the finale */")
rep("rotKey = w => w < 0 ? null : seaPlan(Math.floor((w + 1) / 4), false)[(w + 1) % 4]", "rotKey = w => w < 0 ? null : seaPlan(Math.floor((w + 1) / SEA_W), false)[(w + 1) % SEA_W]")
rep("rotKeyS = w => w < 0 ? null : seaPlan(Math.floor((w + 1) / 4), true)[(w + 1) % 4]", "rotKeyS = w => w < 0 ? null : seaPlan(Math.floor((w + 1) / SEA_W), true)[(w + 1) % SEA_W]")
rep("return w >= 4 * PRO && w % 4 === 3; };", "return w >= SEA_W * PRO && w % SEA_W === SEA_W - 1; }; /* v1025 */")
# ---- the twelve omens over the prologue's 24 weeks: the four already shown keep their weeks, the other eight share the remaining twenty
rep("const omenWk = T => Math.floor((T - ROT_SEA0) / WEEK), omenKey = T => { const w = omenWk(T); return w >= 0 && w < 4 * PRO ? OMEN_K[w] : null; }, omenWk0 = T => ROT_SEA0 + omenWk(T) * WEEK;",
    "const omenWkRaw = T => Math.floor((T - ROT_SEA0) / WEEK), OMEN_W = () => SEA_W * PRO, omenWk = T => { const w = omenWkRaw(T); return w < 4 ? w : w >= OMEN_W() ? 4 * PRO + w - OMEN_W() : 4 + Math.floor((w - 4) * (4 * PRO - 4) / (OMEN_W() - 4)); }, /* v1025 the omen's index, stretched over eight-week seasons */ omenKey = T => { const w = omenWk(T); return w >= 0 && w < 4 * PRO ? OMEN_K[w] : null; }, omenWk0 = T => { const j = omenWk(T); return ROT_SEA0 + (j < 4 ? j : j >= 4 * PRO ? OMEN_W() + j - 4 * PRO : 4 + Math.ceil((j - 4) * (OMEN_W() - 4) / (4 * PRO - 4))) * WEEK; };")
# ---- a Chronicle opening shows its season's map arc while it plays
rep("function arcState(T) { const p = S && S.arcPrev;", "function arcState(T) { if (G.chrArc) return { cyc: G.chrArc.cyc, w: G.chrArc.w, u: .6, prev: 1, si: -1 }; /* v1025 */ const p = S && S.arcPrev;")
# ---- the owner's map-arc preview covers all eight weeks
rep("[0, 1, 2, 3, 4].map(w => b(\"arcPrev\", c + \":\" + w, w ? \"W\" + w : \"Teaser\"))", "[0, 1, 2, 3, 4, 5, 6, 7, 8].map(w => b(\"arcPrev\", c + \":\" + w, w ? \"W\" + w : \"Teaser\"))")
# ---- the finale preview can run longer (the Chronicle's Watch preview uses three minutes)
rep("const C = G.finSim, s = (performance.now() - C.t0) / 1000, F = FIN_EV[C.k], L = 120;", "const C = G.finSim, s = (performance.now() - C.t0) / 1000, F = FIN_EV[C.k], L = C.L || 120;")
# ---- the film directs the map's camera
rep("if (G.opn) { try { opnCam(W, t); } catch (e) {} } else if (G.levIn)", "if (G.opn) { try { opnCam(W, t); } catch (e) {} } else if (G.chr) { try { chrCam(W, t); } catch (e) {} } else if (G.levIn)")
# ---- Chapter 1's wall, remastered: thick gold hexagon panels behind the glow, gold shards when it breaks, panels the commanders held stay up
rep("X.wall.frustumCulled = false; X.grp.add(X.wall);",
    "X.wall.frustumCulled = false; X.grp.add(X.wall); try { const K = chrWallKit(MOBILE || WEAK ? 2 : 0); X.wallB = new TH.InstancedMesh(chrPanelGeo(pw * 1.01, 80, 6), new TH.MeshStandardMaterial({ map: K.panel.map, normalMap: K.panel.nrm, emissiveMap: K.panel.emi, emissive: 0xffc070, emissiveIntensity: .5, metalness: .85, roughness: .38, transparent: true, opacity: 0 }), X.Pn); X.wallB.frustumCulled = false; X.grp.add(X.wallB); X.shN = MOBILE || WEAK ? 90 : 180; X.sh = new TH.InstancedMesh(new TH.TetrahedronGeometry(4.5, 0), new TH.MeshStandardMaterial({ color: 0xd8a450, emissive: 0xff9a40, emissiveIntensity: .8, metalness: .8, roughness: .35, transparent: true, opacity: 0 }), X.shN); X.sh.frustumCulled = false; X.grp.add(X.sh); X.shV = Array.from({ length: X.shN }, (_, i) => { const r = finR(500 + i); return { a: X.aB + (r() - .5) * .5, y: 6 + r() * 60, v: 60 + r() * 260, up: (r() - .5) * 120, sp: 1 + r() * 5, ax: new TH.Vector3(r() - .5, r() - .5, r() - .5).normalize(), s: .5 + r() * 1.6, d: .1 + r() * .3, dir: i % 3 ? 1 : -.6 }; }); } catch (er) {} /* v1025 */")
rep("if (p.br && e >= E[2]) { const k = brk", "if (p.br && e >= E[2] && !(X.keep && p.sp < X.keep * .7)) { const k = brk")
rep("M.compose(V, Q, Sx); X.wall.setMatrixAt(i, M); } X.wall.instanceMatrix.needsUpdate = true;",
    "M.compose(V, Q, Sx); X.wall.setMatrixAt(i, M); if (X.wallB) X.wallB.setMatrixAt(i, M); } X.wall.instanceMatrix.needsUpdate = true;\n"
    "    if (X.wallB) { X.wallB.instanceMatrix.needsUpdate = true; X.wallB.material.opacity = Math.min(1, op * 1.1); X.wallB.material.emissiveIntensity = .4 + .25 * Math.sin(t * .003) + (e >= E[2] ? .5 * Math.max(0, 1 - Math.abs(u2 - .45) / .2) : 0); }\n"
    "    if (X.sh) { const on = e >= E[2] ? 1 : 0, kq = fsm(u2 * 1.15); X.sh.material.opacity = on * fade * (1 - fsm((u2 - .7) / .3) * .6); for (let i = 0; i < X.shN; i++) { const q = X.shV[i], kk = clamp((kq - q.d) / (1 - q.d), 0, 1), r = X.RW + kk * q.v * q.dir; V.set(Math.cos(q.a) * r, q.y + kk * q.up, Math.sin(q.a) * r); Q.setFromAxisAngle(q.ax, kk * q.sp * 3); Sx.setScalar(on && kk > 0 ? q.s : .001); M.compose(V, Q, Sx); X.sh.setMatrixAt(i, M); } X.sh.instanceMatrix.needsUpdate = true; } /* v1025 */")
css = open(os.path.join(D, "p1025_chron.css"), encoding="utf-8").read()
i = s.index("</style>", s.index("#celeb{position:fixed")); s = s[:i] + css + s[i:]
js = open(os.path.join(D, "p1025_chron.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
