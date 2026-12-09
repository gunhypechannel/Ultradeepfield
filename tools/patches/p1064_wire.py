"""v1064 (owner, 2026-12-09): "only make one per fleet"; "brood matriarch should fill up the screen more and should use forward
facing look most often, and only turn on occasion strike and then return back to forward face"; "kraken world boss tentacles are
still separated from its body at the base, they appear floating".
* The Cube Destroyer at the battle: one per fleet, whatever the count (the tag still says ×N).
* The Brood Matriarch in the battle: she faces the fleet head-on (her front was set 49 degrees off), drawn about 30% larger on a
  phone (15% on a wide screen) with her crown kept in view; most of her strikes come straight ahead, and now and then she turns
  45 degrees to strike one flank, holds, and turns slowly back to face forward.
* The Kraken: its eight tentacles root on the mantle itself (their bases were placed by an unnormalised direction, up to 1.8 times
  the body's radius out, so they floated), sunk a little into the hull, with an armoured collar over each joint; on phones and the
  galaxy map too.
* GAME_V 1064."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1064;", s); assert k == 1
rep("const cdCount = n => n >= 20 ? 3 : n >= 5 ? 2 : 1;", "const cdCount = n => 1; /* v1064 one per fleet */")
rep("matriarch: .85, tyrant: -.75", "matriarch: 0, tyrant: -.75")
rep("const WB_SWING = { omega: 1, aexion: 1 }", "const WB_SWING = { omega: 1, aexion: 1, matriarch: 1 }")
rep("""const OM = key === "omg", F = OM ? WBF_OMG : WBF,""", """const OM = key === "omg", F = OM ? WBF_OMG : key === "brd" ? WBF_BRD : WBF,""")
rep("const WBF = { turn: 650, hold: 900, atk: 2600, rest: 1000 },", "const WBF_BRD = { turn: 1100, hold: 700, atk: 2600, rest: 2400 }; /* v1064 the Matriarch: forward most of the time, a slow turn to a flank now and then */\nconst WBF = { turn: 650, hold: 900, atk: 2600, rest: 1000 },")
rep("const opts = [-1, 0, 1].filter(d => d !== last), w = opts.map(d => d === 0 ? .6 : 1 + (d < 0 ? L : R) / Math.max(1, tg.length));",
    "const BR = key === \"brd\", opts = [-1, 0, 1].filter(d => d !== last || (BR && d === 0)), w = opts.map(d => BR ? (d === 0 ? 3 : .55) : d === 0 ? .6 : 1 + (d < 0 ? L : R) / Math.max(1, tg.length));")
rep('mS = wbk === "scb" || wbk === "omg" ? clamp(fh * (tl ? .52 : .84) / Math.max(1, ah * .4), 1, 3.6) : 1',
    'mS = wbk === "scb" || wbk === "omg" ? clamp(fh * (tl ? .52 : .84) / Math.max(1, ah * .4), 1, 3.6) : wbk === "brd" ? (tl ? 1.3 : 1.15) : 1')
# the Kraken's tentacle roots on the mantle
rep("const R = rad(x0) * .88; root.position.set(x0, dir.y * R, dir.z * R);",
    "const R = rad(x0) * .88; if (KR) { const h = Math.hypot(dir.y, dir.z) || 1, R2 = rad(x0) * .8; root.position.set(x0, dir.y / h * R2, dir.z / h * R2); const cl = new TH.Mesh(new TH.SphereGeometry(r0 * 1.35, 14, 10), TM); cl.scale.set(1, .7, 1); root.add(cl); } else root.position.set(x0, dir.y * R, dir.z * R); /* v1064 rooted on the mantle, with a collar */")
rep("R = rad(x0) * .88, o = V(x0, dir.y * R, dir.z * R)",
    "R = rad(x0) * .88, hK = KR ? Math.hypot(dir.y, dir.z) || 1 : 1, o = KR ? V(x0, dir.y / hK * rad(x0) * .8, dir.z / hK * rad(x0) * .8) : V(x0, dir.y * R, dir.z * R)")
open(p, "w", encoding="utf-8").write(s)
print("ok")
