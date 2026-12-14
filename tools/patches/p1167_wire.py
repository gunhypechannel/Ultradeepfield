"""v1167 PREMIUM HULLS IN BATTLE (owner: "during battles with premium hull skins like carcinid it glitches and they lose their secondary effect,
same for other 3 from seasons").
Found: battles bake the imported ship models (not the hand-built ones the hangar shows before they load), and on those models:
* a battle sprite baked before the finish's pattern texture had loaded used the glyph-rune texture in its place (white specks on black) and
  stayed cached for the whole fight;
* Eternal Judgment had no pattern on imported models at all (plain dark metal), so its gold engraving never showed in battle;
* the patterned finishes lit up every mid-bright texel 2.4x, which washed the Bioweave, Chitin and Black Chrome patterns out into white
  blotches and lost their colour.
Fixed: a premium finish's battle sprite waits (flat icon meanwhile) until its pattern has loaded, and the patterns are fetched at start-up
for the hulls you wear; Eternal Judgment is a patterned finish on imported models too; the pattern glow now comes only from the bright veins,
in the finish's own colour, over the finish's base colour, so each finish reads as itself.
GAME_V 1167."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1167;", s); assert k == 1
rep("em = tx * smoothstep(.05, .45, tl) * 2.4 * pul + rim * pow(fr, 3.0) * .22; return tx * (0.45 + 0.85 * d); }",
    "em = mix(tx, rim * tl * 1.6, .2) * smoothstep(.2, .62, tl) * 1.55 * pul + rim * pow(fr, 3.0) * .22; return mix(base * (0.22 + 0.8 * d), tx * (0.5 + 0.85 * d), .72); }")
rep("({ mimic: 1.6, continuum: 1.4, carcinid: 1.0 }[pf] || 1.5)", "({ mimic: 1.6, continuum: 1.4, carcinid: 1.0, eternal: 1.3 }[pf] || 1.5)")
rep('if (!LIV_K.eternal) LIV_K.eternal = 0; LIV_C.eternal = "#120e08";', 'LIV_K.eternal = 8; if (!LIV_MR[8]) LIV_MR[8] = [.9, .16]; LIV_C.eternal = "#120e08"; /* v1167 the engraving shows on imported models too */')
JS = r'''
/* ---------- v1167 premium hulls in battle ---------- */
const PREM_PAT = { mimic: 1, carcinid: 1, continuum: 1, eternal: 1 };
{ const a0 = shipArtSoon; shipArtSoon = function (k, accent, view) { try { const m = /~h([a-z]+)/.exec(String(hullAccK(k, accent) || "")); if (m && PREM_PAT[m[1]] && TH) { const e = HULL_TEX[m[1]]; if (!e || (!e.t && !e.fail)) { hullTex(m[1]); return null; } } } catch (e) {} return a0.apply(this, arguments); }; }
setTimeout(() => { try { const hf = (S && S.hullF) || {}, ht = (S && S.hullT) || {}; for (const f of new Set([...Object.values(hf), ...Object.values(ht)])) if (f && HULL_F[f]) hullTex(f); } catch (e) {} }, 2500);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1167 ok")
