"""v898: The Neverending Punishment, phase 1: Anima's eight-week season clock, the owner's preview of every week, the galaxy changing week
by week (chains, observatories, the seven anchors, fractures and portals, black anomalies, the final chain), Anima's sealed form above the
Core, the season page and its band. Switched off for players until version.json carries "an": 1."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 897;", "const GAME_V = 898;")
rep("hc: shHc,", "hc: shHc, an: shAn,")
rep("html = crcBand(T) || cntBand(T) || aetBand(T) || hcBand(T);", "html = crcBand(T) || cntBand(T) || aetBand(T) || hcBand(T) || anBand(T);")
rep("+ aetBand(T) + hcBand(T) + wheelBand();", "+ aetBand(T) + hcBand(T) + anBand(T) + wheelBand();")
rep("try { pnMapTick(W, t, T); } catch (e) { mapErr(e); } /* v897 */", "try { pnMapTick(W, t, T); } catch (e) { mapErr(e); } /* v897 */ try { anMapTick(W, t, T); } catch (e) { mapErr(e); } /* v898 */")
rep('    for (const d of ["event/pn", "event/pn_prev"])', '    for (const d of ["event/an"]) db.doc(d).onSnapshot(s => { (G.anDoc = G.anDoc || {})[d] = s.exists ? s.data() : null; softRender(); }, () => {}); /* v898 */\n    for (const d of ["event/pn", "event/pn_prev"])')
rep('sec("The Firstborn Pantheon", pnLabHTML(row, b))', 'sec("The Neverending Punishment", anLabHTML(row, b)) + sec("The Firstborn Pantheon", pnLabHTML(row, b))')
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p898_an.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
