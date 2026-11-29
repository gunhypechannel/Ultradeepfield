"""v876: the Elementals' planet skins and the Pentarch's (the owner's paintings, cut by tools/evskin_cut3.py)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 875;", "const GAME_V = 876;")
# the five-realm world goes to the Pentarch (owner: "the one with all 5 colors should be for the pentarch convergence")
rep('''  ["aetworld", "Aetherion", 2400, "#ffc860", "Five realms around one burning cube, bound together in gold.", "void", ["#0a0612", "#5a2a6a", "#ffc860"], [255, 200, 100], "aet"],''',
'''  ["pentworld", "The Convergence", 2400, "#ffc860", "Five elemental realms around one burning heart, bound together in gold: the Pentarch's world.", "void", ["#0a0612", "#5a2a6a", "#ffc860"], [255, 200, 100], "wb:epx"],
  /* v876 the Elementals (owner: "More planet skins for the elementals") */
  ["elvolt", "Voltaris Stormworld", 2400, "#4ac8ff", "A world of blue lightning and storm-swept spires, ringed by Voltaris's own orbiting sentinels.", "ice", ["#04102a", "#1a4a8a", "#8ad8ff"], [74, 200, 255], "wb:est"],
  ["elign", "Ignaroth's Pyre", 2400, "#ff7a2a", "A world of rivers of fire under horned black crags, burning from the core out.", "lava", ["#1a0400", "#7a1a04", "#ff8a2a"], [255, 122, 42], "wb:efi"],
  ["elaur", "Auricor's Crown", 2400, "#ffd050", "A world of golden light and a floating citadel, its waterfalls pouring into the clouds.", "rock", ["#1a1004", "#8a6a20", "#ffe080"], [255, 208, 80], "wb:eli"],
  ["elgrave", "Gravemorn's Hollow", 2400, "#9a5cff", "A violet world of hanging stone and spiralling void-wells, cold and silent.", "void", ["#080418", "#3a1a7a", "#b080ff"], [154, 92, 255], "wb:eic"],
  ["elvir", "Viridrax's Bloom", 2400, "#80ff34", "A pale world strangled by thorned green growth around one glowing seed.", "rock", ["#0a1404", "#2a4a14", "#a0ff60"], [128, 255, 52], "wb:ena"],''')
rep('const PX_BOSS = { lev: "levworld", ovl: "ovlworld", krk: "krksea", tyr: "tyrforge", col: "colshard", dev: "devmaw" };',
    'const PX_BOSS = { lev: "levworld", ovl: "ovlworld", krk: "krksea", tyr: "tyrforge", col: "colshard", dev: "devmaw", epx: "pentworld", est: "elvolt", efi: "elign", eli: "elaur", eic: "elgrave", ena: "elvir" };')
rep('pxEarn("aetworld", "Earned for helping bring down one of Aetherion\'s great bosses."); /* v875 */ ', '')
# a single-word boss name is a name ("Help bring down Voltaris"), a title takes "the" ("the Pyramid Overlord", "the Leviathan")
rep('return t === "wb" ? `Help bring down the ${wb}`', 'return t === "wb" ? `Help bring down ${/^The /.test(WB[b].n) || / /.test(wb) ? "the " : ""}${wb}`')
rep('if (PX_BOSS[key]) pxEarn(PX_BOSS[key], `Earned for helping bring down the ${D.n.replace(/^The /, "")}.`);', 'if (PX_BOSS[key]) pxEarn(PX_BOSS[key], `Earned for helping bring down ${/^The /.test(D.n) || / /.test(D.n) ? "the " : ""}${D.n.replace(/^The /, "")}.`);')
open(p, "w", encoding="utf-8").write(s); print("ok")
