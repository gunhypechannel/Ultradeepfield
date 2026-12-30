"""v1349 the Cube Queen: sculpted figure in both forms, her throne room as the battlefield, the Ascension film when she turns Unbound."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1349;", s); assert k == 1
def rep(a, b, n=1):
    global s; assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
# the film: one more event film, for the moment she turns
rep("cube: [6.2, 6.2] }, EVFS", "cube: [6.2, 6.2], cq: [12.6, 12.6] }, EVFS")
rep('k === "cube" ? "Battle for the Cube" : WB[k].n', 'k === "cube" ? "Battle for the Cube" : k === "cq" ? "The Cube Queen Unbound" : WB[k].n')
rep('k === "cube" ? "#5dff6a" : WB[k].col', 'k === "cube" ? "#5dff6a" : k === "cq" ? "#ffb45a" : WB[k].col')
rep('return k === "cube" ? !!evActive(T) :', 'if (k === "cq") { const q = pnCqOn(T) && pnState(T).t.cq; return !!(q && q.live && q.F && q.F.m === "pn_cqf"); } return k === "cube" ? !!evActive(T) :')
rep("function evfOpen() { const T = now(); let k = null;", 'function evfOpen() { const T = now(); let k = null; { const q = document.querySelector("[data-cqf]"); if (q && q.parentNode && q.parentNode.offsetParent && evfLive("cq", T)) return "cq"; }')
rep('<img src="art/queen/face.webp" alt=""></div><div class="qwc-t">', '<img src="art/queen/face_s.webp" alt=""></div><div class="qwc-t">')
rep('else if (v === 2) qwUbPlay();', 'else if (v === 2) evfPlay("cq", false);')
rep("""if (why === "load") { if (auto) EVFS.no = k;""", """if (why === "load") { if (k === "cq" && !auto) setTimeout(() => qwUbPlay(), 800); else if (auto) EVFS.no = k;""")
rep("try { if (r && r.pyd) pydArena(x, W, H, d); } catch (e) {}", "try { if (r && r.pyd) pydArena(x, W, H, d); } catch (e) {} try { cqHall(x, W, H, b); } catch (e) {}")
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + "".join(open(os.path.join(D, f), encoding="utf-8").read() + "\n" for f in ("cq1_figure.js", "cq2_fight.js")) + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1349 ok")
