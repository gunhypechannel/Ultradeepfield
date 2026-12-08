"""v1057: the Aetherion's own warships show in battle again (owner: "in my battle at star dominion sentry was missing from battle").
The Dominion Sentry, Strider and Colossus and the Aetherion Drone, Weaver, Sentinel, Guard and Warden were built for the 3D map with
their length along z and their engine glow recorded as a mesh. The battle portrait studio expects the length along x and each engine
as [x, y, z, radius], so baking their battle art threw and the squadron was drawn as nothing but its label. Their battle models are
now turned side-on and their engines handed over in the studio's own form."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1057;", s); assert k == 1
rep("if (AET_U[k]) return buildAet(k); /* v801 */",
    "if (AET_U[k]) return aetBattleArt(k); /* v801, v1057 turned side-on for the battle portrait */")
rep("function buildAlien(k) {",
    """function aetBattleArt(k) { const m = buildAet(k), eng = (m.userData || {}).eng || []; if (!eng.some(e => e && e.isObject3D)) return m;
  let ez = 0; for (const e of eng) if (e && e.isObject3D) ez += e.position.z; const g = new TH.Group(); m.rotation.y = ez >= 0 ? -Math.PI / 2 : Math.PI / 2; g.add(m); m.updateMatrixWorld(true);
  g.userData.engCol = m.userData.engCol; g.userData.eng = eng.map(e => { if (!e || !e.isObject3D) return e; const v = e.getWorldPosition(new TH.Vector3()), r = ((e.geometry || {}).parameters || {}).radius || .1; return [v.x, v.y, v.z, r]; }); { const bb = new TH.Box3().setFromObject(m), sz = bb.getSize(new TH.Vector3()), c = bb.getCenter(new TH.Vector3()), pad = new TH.Mesh(new TH.BoxGeometry(sz.x * 1.35, sz.y * 1.35, .01), new TH.MeshBasicMaterial({ visible: false })); pad.position.copy(c); g.add(pad); } /* a little room round the hull in the portrait */ return g; }
function buildAlien(k) {""")
open(p, "w", encoding="utf-8").write(s)
