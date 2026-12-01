"""v929: Anima's units sculpted after the owner's paintings (tools/sculpt/an_*.py -> docs/art/an/m/), the paintings on their pages
(docs/art/an/u/), and Anima on the map only ever as the Meshy model (owner: "Anima on map only uses new meshy model")."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 928;", "const GAME_V = 929;")
# --- Anima on the map: the Meshy model only. It loads even where models were switched off after a crash, and the old sculpt never shows
rep('function anGlbBody(k) { if (typeof glbGet !== "function" || !glbOn()) return null; const src = glbGet(AN_GLB[k]); if (!src) return null;',
    'function anGlbGet(k) { const e = GLB[k]; if (e) return e.scene || null; if (!(TH && TH.GLTFLoader)) return null; GLB[k] = {}; GLB_Q.push(k); glbNext(); return null; } /* v929 */\nfunction anGlbBody(k) { const src = anGlbGet(AN_GLB[k]); if (!src) return null;')
rep('anSwapBody(R, "body", g); return; } b(R); }; }', 'anSwapBody(R, "body", g); return; } /* v929 only the Meshy model: nothing until it lands */ }; }')
rep('if (anBody2(R)) {} else if (!R.body2 && AN_GEO.awakened) {', 'if (anBody2(R)) {} else if (0 && !R.body2 && AN_GEO.awakened) { /* v929 only the Meshy model */')
# --- the owner's paintings on the units' pages
rep(': "season_anima_banner"}.webp" alt="" loading="lazy">', ': AN_UART[x.mon] ? "u/" + AN_UART[x.mon] : "season_anima_banner"}.webp" alt="" loading="lazy">')
rep("function anHeadArt(x) {", "const AN_UART = { anexec: \"anexec\", ansent: \"ansent\", ananc: \"ananc\", anwyrm: \"anwyrm\", anfrac: \"anfrac\", anport: \"anport\", anobs: \"anobs\", andcore: \"andcor\", andcor: \"andcor\", anccrui: \"anccrui\", ancdest: \"ancdest\", anccarr: \"anccarr\" }; /* v929 */\nfunction anHeadArt(x) {")
rep('<div class="monart pnart anart" style="--pc:#9fd4ff"><img src="art/an/anima_celestial_crown.webp" alt=""></div><p class="note">${MON.anobs.d}', '<div class="monart pnart anart" style="--pc:#9fd4ff"><img src="art/an/u/anobs.webp" alt=""></div><p class="note">${MON.anobs.d}')
# --- the units' sculpts, and the map's observatories and anchors
rep("  R.obs.forEach((g, i) => { g.visible = wk >= 1 && wk <= 4;", "  try { anDressMap(R); } catch (e) {} /* v929 */\n  R.obs.forEach((g, i) => { g.visible = wk >= 1 && wk <= 4;")
rep("function anLinks(", R("p929_an.js").rstrip("\n") + "\nfunction anLinks(")
open(p, "w", encoding="utf-8").write(s); print("ok")
