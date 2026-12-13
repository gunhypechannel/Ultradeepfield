"""v1156 WIDESCREEN ANIMA FILMS ON A PC (owner: "we might have to reshoot some videos in wide screen so we have both for all platforms",
"do all the most logical first then we can go back and update the rest").
* The Breaking of the Chains and the Lost Chronicles teaser now have true 16:9 cuts (films/an_breakout_w.mp4, films/lc1_teaser_w.mp4),
  re-rendered from the same 3D stage and painted plates at 1920x1080. On a wide screen (cnPc) the game plays the widescreen cut;
  phones keep the upright one.
* The two upright paintings in Proto-Molecule (The First Aperture, Over Nhalis) have 16:9 versions (art/aet/c_*_w.webp, outpainted
  from the originals) that the Chronicle uses on a PC.
* The v1153 blurred fill is skipped when the widescreen cut is playing (it is only for upright films on a PC).
GAME_V 1156."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1156;", s); assert k == 1
rep('<video src="${MEDIA}films/an_breakout.mp4?v=${AN_BO_V}"', '<video src="${MEDIA}films/${cnPc() ? "an_breakout_w.mp4?v=1156" : "an_breakout.mp4?v=" + AN_BO_V}"')
rep('<video src="${MEDIA}films/lc1_teaser.mp4?v=1059"', '<video src="${MEDIA}films/${cnPc() ? "lc1_teaser_w.mp4?v=1156" : "lc1_teaser.mp4?v=1059"}"')
rep('const v = w.querySelector("video"); if (!v) return; w.dataset.pc = 1;', 'const v = w.querySelector("video"); if (!v || /_w\\.mp4/.test(v.getAttribute("src") || "")) return; w.dataset.pc = 1;')
JS = r'''
/* ---------- v1156 widescreen paintings for the Chronicle on a PC ---------- */
const CN_W = { "art/aet/c_aperture.webp": "art/aet/c_aperture_w.webp", "art/aet/c_descent.webp": "art/aet/c_descent_w.webp" };
{ const o = cnPcFit; cnPcFit = function (el, url) { try { if (cnPc()) { const u = String(url), k = Object.keys(CN_W).find(x => u.split("?")[0].endsWith(x)); if (k) url = u.replace(k, CN_W[k]); } } catch (e) {} return o(el, url); }; }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1156 ok")
