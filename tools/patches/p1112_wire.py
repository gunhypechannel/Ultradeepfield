"""v1112 the new effects on weaker phones, and bolder wounds (owner: "continue").
* Low-effects mode, reduced motion and weaker Android phones: the map's live-event debris and warp trails are skipped, at most three strike
  beams fly at once, and the War Room, page and flagship particle layers run at half their count. Everything else stays.
* A boss wounded in the shared hunt shows its cracks more clearly in battle: each crack now has a soft halo in the boss's colour.
GAME_V 1112."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1112;", s); assert k == 1
rep("if (tier && !Z.deb) {", "if (tier && !Z.deb && !evxLow()) {")
rep("if (W.fleets) for (const [fid, o] of W.fleets) {", "if (W.fleets && !evxLow()) for (const [fid, o] of W.fleets) {")
rep('Z.fx.filter(f => f.kind === "beam").length < 8', 'Z.fx.filter(f => f.kind === "beam").length < (evxLow() ? 3 : 8)')
rep("for (let i = 0; i < 34; i++) { const h1 = (i * 0.618) % 1", "for (let i = 0, nP = evxLow() ? 17 : 34; i < nP; i++) { const h1 = (i * 0.618) % 1")
rep("if (L.t >= 2) for (let i = 0; i < 26; i++) {", "if (L.t >= 2) for (let i = 0, nA = evxLow() ? 13 : 26; i < nA; i++) {")
rep("ctx.globalAlpha = .5 + .3 * Math.sin(t * .002 + j); ctx.drawImage(glowSprite(hot), cx2 - z, cy2 - z, z * 2, z * 2);",
    "ctx.globalAlpha = .22 + .1 * Math.sin(t * .0013 + j); ctx.drawImage(glowSprite(hot), cx2 - z * 2.2, cy2 - z * 2.2, z * 4.4, z * 4.4); ctx.globalAlpha = .6 + .3 * Math.sin(t * .002 + j); ctx.drawImage(glowSprite(hot), cx2 - z, cy2 - z, z * 2, z * 2);")
open(p, "w", encoding="utf-8").write(s); print("ok v1112")
