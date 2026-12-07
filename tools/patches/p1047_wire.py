"""v1047: every battle report keeps everything in the pulled-back frame (owner: "i dont like how in the battle ... the screen keeps adjusting
and everything gets closer and further ... always keep the pulled back view ... make everything fit neatly, in every battle report").
The camera itself was already fixed wide (v1039). What still read as zooming: at the start of a fight the formations are laid out wider
than the screen (squads off both edges) and then close in, so the picture seems to pull in and out. Every squad is now kept inside the
frame from the first moment: positions past the edge are folded softly back in (nothing piles up on the border), so the fight opens on
everything at once and never seems to zoom. The free-camera button (drag and pinch) is gone too: one pulled-back view, always."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1047;", s); assert k == 1
rep("try { pnStage(b, scr, W, H); } catch (e) {} /* v959 */",
    "try { pnStage(b, scr, W, H); } catch (e) {} /* v959 */ try { bFitAll(b, scr, W, H); } catch (e) {} /* v1047 */")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, """/* v1047 everything in the pulled-back frame: a squad laid out past the edge is folded softly back inside (a smooth limit, so squads near
   the border keep their spacing and none piles up on it); the bosses' own staging is left alone */
function bFitAll(b, scr, W, H) { const mx = W * .07, my = H * .07, soft = (v, a, z) => { const w = (z - a) * .12; if (v < a + w) return a + w * Math.exp((v - a - w) / w); if (v > z - w) return z - w * Math.exp((z - w - v) / w); return v; };
  const boss = i => { const q = b.Q[i]; return !q || (b.superSide && q.side === b.superSide) || (b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i); };
  for (let i = 0; i < scr.length; i++) { const p = scr[i]; if (!p || boss(i)) continue; const x = soft(p.x, mx, W - mx), y = soft(p.y, my, H - my); if (x !== p.x || y !== p.y) scr[i] = Object.assign({}, p, { x, y }); } }
""" + a)
rep('const camFree = b => { if (b.vw && b.vw.mode !== "free") {', 'const camFree = b => { if (false) { /* v1047 no free camera: one pulled-back view */')
i = s.index('<button data-act="bcam"'); j = s.index('</button>', i) + len('</button>'); assert s.count('<button data-act="bcam"') == 1; s = s[:i] + s[j:]
open(p, "w", encoding="utf-8").write(s); print("ok")
