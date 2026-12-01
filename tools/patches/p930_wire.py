"""v930: Anima's units come alive (p930_fx.js: spirit fire, lightning, vortices, falls of light, on the map and in battle); deeper
colours on the sculpts (rebaked); the Dimensional Portal and all five Condemned fleets in the Lab and the stress tests. Owner: "Build it all"."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 929;", "const GAME_V = 930;")
# the effects ride on each sculpt
rep("const g = anUMesh(U[0], U[1]); if (!g) return b(k);", "const g = anUMesh(U[0], U[1]); if (!g) return b(k); try { anFxBuild(k, g.children[0]); } catch (e) {} /* v930 */")
rep('const m = AN_UGEO.anobs && anUMesh("anobs", 9); if (m) {', 'const m = AN_UGEO.anobs && anUMesh("anobs", 9); if (m) { try { anFxBuild("anobs", m.children[0]); } catch (e) {}')
rep('const m = AN_UGEO.ananc && anUMesh("ananc", 15); if (m) {', 'const m = AN_UGEO.ananc && anUMesh("ananc", 15); if (m) { try { anFxBuild("ananc", m.children[0]); } catch (e) {}')
rep("for (const g of (R.obs || []).concat(R.anc || [])) if (g.userData.sc) g.userData.sc.rotation.y = t * .00003; }",
    "for (const g of (R.obs || []).concat(R.anc || [])) if (g.userData.sc) { g.userData.sc.rotation.y = t * .00003; if (g.visible) try { anFxTick(g.userData.sc, t); } catch (e) {} } }")
rep("try { pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {}", "try { pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {} try { anFxDraw(ctx, b, scr, T, W, d, lo, t); } catch (e) {}")
# the Portal and every Condemned fleet in the Lab (and so in the stress tests)
rep('["ananc", "ansent", 0], ["anfrac", "anfrac", 0], ["ancond", "ancdrea", 4]]) if (AL[u] && AN_M[m]) L.push({ x: { id: "anlab_" + m, kind: "pirate", mon: m, lvl: 45, hj, name: AL[u].n, a0: 0 }, n: AL[u].n }); return L; };',
    '["ananc", "ansent", 0], ["anfrac", "anfrac", 0], ["anport", "anport", 0], ["ancond", "ancfrig", 0], ["ancond", "ancdest", 1], ["ancond", "anccrui", 2], ["ancond", "anccarr", 3], ["ancond", "ancdrea", 4]]) if (AL[u] && AN_M[m]) L.push({ x: { id: "anlab_" + m + hj, kind: "pirate", mon: m, lvl: 45, hj, name: m === "ancond" ? `The Condemned · ${AL[u].n.replace(/^Condemned /, "")}s` : AL[u].n, a0: 0 }, n: m === "ancond" ? `Condemned ${AL[u].n.replace(/^Condemned /, "")}s` : AL[u].n }); return L; }; /* v930 */')
rep("function anLinks(", R("p930_fx.js").rstrip("\n") + "\nfunction anLinks(")
open(p, "w", encoding="utf-8").write(s); print("ok")
