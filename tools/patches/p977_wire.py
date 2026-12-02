"""v977: Ifryx's own attacks and living body; Solarion's rings stay aligned; Vespera back to size; Anima's objectives sit on his body (p977_ifx.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 976;", "const GAME_V = 977;")
# Solarion: the strike multiplied the ring's whole running angle (time x speed x 3), so each strike flung the rings round by huge,
# different amounts and they fell out of alignment; now a strike only adds a short push to the steady spin
rep("pnAx(j, n, s * SP[i] * (1 + st * 3) + (st - wu) * .5 * (i % 2 ? -1 : 1));", "pnAx(j, n, s * SP[i] + st * .5 * Math.sign(SP[i]) + (st - wu) * .5 * (i % 2 ? -1 : 1)); /* v977 */")
# Vespera: v971 scaled the camera's distance by K every frame, compounding, so she shrank and shrank; now K sets it absolutely from the
# distance at build, and K is capped
rep("const ctr = new TH.Box3().setFromObject(o).getCenter(new TH.Vector3()), d0 = cam.position.distanceTo(ctr) || 1, K = PNR.vesK || 1.12;",
    "const ctr = new TH.Box3().setFromObject(o).getCenter(new TH.Vector3()); if (PNR.vesO !== o) { PNR.vesO = o; PNR.vesD = cam.position.distanceTo(ctr) || 1; PNR.vesK = Math.min(PNR.vesK || 1.12, 1.3); } const d0 = PNR.vesD, K = PNR.vesK || 1.12; /* v977 */")
rep("cam.position.sub(ctr).multiplyScalar(K).add(ctr);", "cam.position.sub(ctr).setLength(d0 * K).add(ctr);")
rep("PNR.vesK = Math.max(K, cam.position.distanceTo(ctr) / d0);", "PNR.vesK = Math.min(1.3, Math.max(K, cam.position.distanceTo(ctr) / d0));")
# Ifryx stands bigger, a little lower so his horns stay on screen
rep('q.k === "pn_ifx" || q.k === "pn_ifxf" ? .43 : .38', 'q.k === "pn_ifx" || q.k === "pn_ifxf" ? .49 : .38')
rep('y: H * (Q[ti].k === "pn_shvf" ? .39 : .35)', 'y: H * (Q[ti].k === "pn_shvf" ? .39 : Q[ti].k === "pn_ifx" || Q[ti].k === "pn_ifxf" ? .4 : .35)')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p977_ifx.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
