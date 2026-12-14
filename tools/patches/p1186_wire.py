"""v1186 THE MISSING GLOW FOUND; FREEZES EXPLAIN THEMSELVES (owner: "we need to stabilize and optimize all gameplay ... whats causing
it? please make sure it does not happen again").
* The source of the battle-frame error since v1165, found by the v1181 crumb in the owner's own performance report (v1182, line 41794):
  the two side rails of a squadron's thrusters drew glowSprite(col.gk), a colour that is only filled in lazily elsewhere, so on the first
  frames of a fight it was undefined. It now fills itself in the same way. (v1181's guards already stopped it blanking the frame.)
* Freezes in battle (the owner's laptop logged six of 1.2-2.5 s in one session) now record what took the time: each frame keeps a short
  tally of the heavy parts (the Titan's 3D render, boss sprites, the battle simulation, glow and texture building, art painting, the
  layout), and a freeze over 0.7 s stores its top three parts with the report, so the next report says which part to fix.
GAME_V 1186."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1186;", s); assert k == 1
rep("ctx.drawImage(glowSprite(col.gk), face > 0 ? -rl * .08 : -rl * 1.92", "ctx.drawImage(glowSprite(col.gk || (col.gk = `rgba(${col.glow},1)`)), face > 0 ? -rl * .08 : -rl * 1.92")
rep("if (rd > 700) { PF.frz.push([Math.round(rd), k, Date.now()]);", "if (rd > 700) { PF.frz.push([Math.round(rd), k, Date.now(), pfzTop()]);")
rep("frz: JSON.stringify(P.frz || []).slice(0, 900)", "frz: JSON.stringify(P.frz || []).slice(0, 1800)")
rep("const k = pfKey(), s = PF.vw[k] || (PF.vw[k] = [0, 0, 0, 0, 0]); s[0]++;", "const k = pfKey(), s = PF.vw[k] || (PF.vw[k] = [0, 0, 0, 0, 0]); try { if (rd <= 700) PFZ.c = {}; } catch (e) {} s[0]++;")
JS = r'''
/* ---------- v1186 freeze attribution: the heavy parts of a frame, timed ---------- */
const PFZ = { c: {} };
function pfzAdd(k, ms) { if (ms > 2) PFZ.c[k] = (PFZ.c[k] || 0) + ms; }
function pfzTop() { const L = Object.entries(PFZ.c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + ":" + Math.round(v)).join(","); PFZ.c = {}; return L; }
{ const T = (k, f) => function () { const t = performance.now(); try { return f.apply(this, arguments); } finally { pfzAdd(k, performance.now() - t); } };
  try { pnStaDraw = T("titan3d", pnStaDraw); } catch (e) {} try { bFinalLay = T("layout", bFinalLay); } catch (e) {} try { battleSim = T("sim", battleSim); } catch (e) {} try { simulate = T("sim", simulate); } catch (e) {}
  try { bossHd = T("bosshd", bossHd); } catch (e) {} try { bpPaint = T("backdrop", bpPaint); } catch (e) {} try { texCanvas = T("texture", texCanvas); } catch (e) {} try { bmvDraw = T("bossmoves", bmvDraw); } catch (e) {}
  try { hfxOver = T("hullfx", hfxOver); } catch (e) {} try { hfxUnder = T("hullfx", hfxUnder); } catch (e) {} try { cineDirect = T("cine", cineDirect); } catch (e) {}
  try { const g0 = glowSprite; glowSprite = function (kind) { if (GSPR[kind]) return GSPR[kind]; const t = performance.now(); try { return g0.apply(this, arguments); } finally { pfzAdd("glowbuild", performance.now() - t); } }; } catch (e) {}
  try { const s0 = shipArtSoon; shipArtSoon = function () { const t = performance.now(); try { return s0.apply(this, arguments); } finally { pfzAdd("shipart", performance.now() - t); } }; } catch (e) {} }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1186 ok")
