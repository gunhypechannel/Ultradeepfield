"""v867: the Annihilation Barrage rebuilt (p867_barrage.js); the Continuum's red glow lasts the whole fight, on phones too."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 866;", "const GAME_V = 867;")
CNT_XD = "eSwarm: 3.4, eBarrage: 3.6 };"
rep(CNT_XD, "eSwarm: 3.4, eBarrage: 3.8 }; /* v867 room for the great blast */")
# the old barrage out, the new one in
i = s.index("function cntEterBarrage("); j = s.index("function cntEterAtk(", i)
s = s[:i] + open(__file__.rsplit('/', 1)[0] + "/p867_barrage.js", encoding="utf-8").read() + s[j:]
# inside cntAtkDraw only: an attack keeps the last place its target was seen; the Barrage runs a little past its end
i = s.index("function cntAtkDraw("); j = s.index("\nfunction ", i + 10); f = s[i:j]
a = "const S0 = scr[m.s], E0 = scr[m.e]; if (!S0 || !E0 || !(b.n[m.s] > 0)) continue;"
assert f.count(a) == 1
f = f.replace(a, "const S0 = scr[m.s]; let E0 = scr[m.e]; if (E0 && b.n[m.e] > 0) m.lE = { x: E0.x, y: E0.y }; else if (m.lE) E0 = m.lE; /* v867 */ if (!S0 || !E0 || !(b.n[m.s] > 0)) continue;")
assert f.count("    if (u > 1) continue;") == 1
f = f.replace("    if (u > 1) continue;", "    if (u > (m.a === \"eBarrage\" ? 1.12 : 1)) continue;")
s = s[:i] + f + s[j:]
# the dread: on phones too, a little deeper; and their eyes stay lit, slowly pulsing, for the whole fight
rep("  if (!lo) { const n0 = b.kUs0", "  { const n0 = b.kUs0")
rep("gr.addColorStop(1, `rgba(120,0,8,${(.16 + .16 * beat + (b.kDark || 0) * .6).toFixed(3)})`);", "gr.addColorStop(1, `rgba(120,0,8,${(.22 + .18 * beat + (b.kDark || 0) * .6).toFixed(3)})`);")
rep("else if (sT >= 4.2) b.kScanDone = 1;", """else if (sT >= 4.2) b.kScanDone = 1;
  if (sT > 3.4) { ctx.globalCompositeOperation = "lighter"; const ef = Math.min(1, (sT - 3.4) / .8); for (const i of them) { if (!(b.n[i] > 0)) continue; const P = scr[i], Lg = geoL(i), p = .7 + .3 * Math.sin(T * 1.6 + i * 1.7); ctx.globalAlpha = .85 * ef * p; ctx.drawImage(rs, P.x - Lg * .15, P.y - Lg * .15, Lg * .3, Lg * .3); } } /* v867 their eyes stay lit */""")
open(p, "w", encoding="utf-8").write(s); print("ok")
