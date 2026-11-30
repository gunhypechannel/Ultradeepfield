"""v906: the Firstborn Pantheon rebuilt as chosen: the Firstborn Wake (season 41), the weekly Titan Hunt of the five one-form Titans
(from season 42), one season each for Aurelion, Shivara, Quetzalcoatl and Ifryx with its Ascension live event; the Pantheon's page
(Titans, Forge, Chronicle), its band, twelve planet skins and nine Titan portraits."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 905;", "const GAME_V = 906;")
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p906_pn.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
rep("const aw = on && E >= D.i * PN_STEP", "const aw = on && pnAct(D, T, E) /* v906 */")
rep("e >= 0 && e < PN_LEN; };", "e >= 0; }; /* v906 the Titan Hunt goes on for good */")
rep("an: shAn2,", "an: shAn2, pn: shPn,")
rep("|| anBand(T);", "|| anBand(T) || pnBand(T);")
rep("+ anBand(T) + wheelBand();", "+ anBand(T) + pnBand(T) + wheelBand();")
rep("try { pnMapTick(W, t, T); } catch (e) { mapErr(e); } /* v897 */", "try { pnMapTick(W, t, T); } catch (e) { mapErr(e); } /* v897 */ try { pnAscTick(T); } catch (e) {} /* v906 */")
rep("dmg = Math.max(1, rep && rep.pnDmg || 1);", "dmg = Math.max(1, rep && rep.pnDmg || 1) * (() => { const A = pnAsc(T); if (A && A.on && A.k === x.pnk) { pnTitle(\"Witness of the Ascension\"); return 2; } return 1; })(); /* v906 the Ascension counts double */")
rep("else if (r === \"fell\") { note(`${D.n} has fallen.", "else if (r === \"fell\") { { const A = pnAsc(now()); if (A && A.on && A.k === D.k) pnTitle(\"Firstborn Slayer\"); } /* v906 the Triumph */ note(`${D.n} has fallen.")
rep('["animaawake", "Anima, Unbound"]] /* v905 */', '["animaawake", "Anima, Unbound"], ...["sol", "ves", "nex", "xer", "aur", "shv", "qtz", "tha", "ifx"].map(k => ["pn_" + k, { sol: "Solarion", ves: "Vespera", nex: "Nexaris", xer: "Xerathis", aur: "Aurelion", shv: "Shivara", qtz: "Quetzalcoatl", tha: "Thalassor", ifx: "Ifryx" }[k]])] /* v905, v906 */')
rep('PX_EVW.push(["prisoneternity",', 'PX_EVW.push(["vespera", "Vespera\'s Veil", 2400, "#b88cff", "Violet membranes folded between universes. Forged in the Pantheon Forge.", "void", ["#0a0418", "#3a1a6a", "#b88cff"], [184, 140, 255], ""], ["nexaris", "Nexaris\' Root", 2400, "#6aff8a", "A world grown over by living metal roots, glowing green. Forged in the Pantheon Forge.", "rock", ["#04100a", "#1a4a2a", "#6aff8a"], [106, 255, 138], ""], ["xerathis", "Xerathis\' Bloom", 2400, "#d58cff", "Crystal petals opening across a world of many realities. Forged in the Pantheon Forge.", "ice", ["#0c0418", "#4a1a6a", "#d58cff"], [213, 140, 255], ""], ["aurs", "Aurelion Celestial", 2600, "#fff2c8", "The Bastion\'s second form as a world. Forged in the Pantheon Forge.", "ice", ["#0c0c10", "#5a5a6a", "#fff2c8"], [255, 242, 200], ""], ["shvf", "Shivara Eclipse", 2600, "#ff5a8a", "Ivory cracked open on a burning eclipse. Forged in the Pantheon Forge.", "lava", ["#0a0206", "#5a0a2a", "#ff5a8a"], [255, 90, 138], ""], ["qtzf", "Quetzalcoatl Fallen", 2600, "#ff5ad0", "A storm world fallen into fury. Forged in the Pantheon Forge.", "void", ["#0a0410", "#4a0a4a", "#ff5ad0"], [255, 90, 208], ""]); /* v906 */ PX_EVW.push(["prisoneternity",')
rep("try { if (to && to.mon && AN_M[to.mon] && anLvNear(now())) t = Math.min(t, 12e4); } catch (e) {}", "try { if (to && to.mon && AN_M[to.mon] && anLvNear(now())) t = Math.min(t, 12e4); if (to && to.pnk && pnAscNear(to.pnk, now())) t = Math.min(t, 12e4); /* v906 the Titan's call */ } catch (e) {}")
rep("const pnRegroup = x => pnPrevOn() ? 6e4 : PN_RG;", "const pnRegroup = x => pnAscNear(x.pnk, now()) ? 45e3 /* v906 */ : pnPrevOn() ? 6e4 : PN_RG;")
open(p, "w", encoding="utf-8").write(s); print("ok")
