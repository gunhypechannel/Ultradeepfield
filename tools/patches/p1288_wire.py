"""v1288 Great Star sets (one per star) and invasion sets with Invasion Bane (ss1_stars.js). Owner: "make sets themed after all 17
stars, and also highly unique loot sets for each invasion theme" (the game has 12 Great Stars). Server: tools/sql/ss_v1.sql (inv_mset rows
for m:#gs0..11 and m:#i<theme>, kinds g and i in inv_mch and cos_sig, cos_def rows wc_<set>)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1288;", s); assert k == 1
# the new sets join BSET after the monster sets (ms1) and before BSRC, FS_SETS and FS_LOOK are built from it
rep('const BSRC = {}; for (const k in BSET) {', open(D + "/ss1_stars.js").read() + '\nconst BSRC = {}; for (const k in BSET) {')
# a Great Star report remembers its star; Nemesis against a star's guardians
rep('const rep = mkRep({ at, kind: "attack", title: `Great Star · ${D.n}`,', 'const rep = mkRep({ at, kind: "attack", gsI: i, title: `Great Star · ${D.n}`,')
rep('A = stacksOf(f.n, techOf(null), G.me), Dk = gsDefStacks(s, i, at);', 'A = stacksOf(f.n, ssGsNem(techOf(null), i, s.al), G.me), Dk = gsDefStacks(s, i, at);')
# Invasion Bane in the season boss fights that build their fleet from techVs (Mimic hives, Alphas and the Convergence, Carcinid bosses,
# Continuum bosses and the Prime Ark), in file order
a = "stacksOf(f.n, techVs(x), G.me)"; ths = ["mim", "mim", "crc", "cn", "cn"]; ctx = ["mimRise", "M0.adapt", "Z.mods.pA; s.sh *= Z", "cntTeam(f), mkA", "bonus; q.sh"]
assert s.count(a) == 5; i = 0
for th, c in zip(ths, ctx):
    j = s.find(a, i); assert j > 0 and c in s[j - 120:j + 200], (th, c); b = f'stacksOf(f.n, ssBane(techVs(x), x, "{th}"), G.me)'; s = s[:j] + b + s[j + len(a):]; i = j + len(b)
# the Set Book: the Bane lines on the 4 and 8 piece bonuses
rep('t === 8 ? ` · ${esc(FS_LOOK[k][2])} · Nemesis +10%` : t === 6 ? " · motes · Nemesis +5%" : t === 4 ? " · aura" :',
    't === 8 ? ` · ${esc(FS_LOOK[k][2])} · Nemesis +10%${esc(ssBaneTxt(k, 8))}` : t === 6 ? " · motes · Nemesis +5%" : t === 4 ? " · aura" + esc(ssBaneTxt(k, 4)) :')
rep('n === 8 ? ` · ${esc(FS_LOOK[set][2])} · Nemesis +10%` : n === 6 ? " · motes · Nemesis +5%" : n === 4 ? " · aura" :',
    'n === 8 ? ` · ${esc(FS_LOOK[set][2])} · Nemesis +10%${esc(ssBaneTxt(set, 8))}` : n === 6 ? " · motes · Nemesis +5%" : n === 4 ? " · aura" + esc(ssBaneTxt(set, 4)) :')
rep('Every monster has its own 8-piece set, found only by beating it and never forged.',
    'Every monster, Great Star and invasion has its own 8-piece set, found only by beating it and never forged. Invasion sets also carry Invasion Bane against their invasion.')
# signature colours: Great Star sets Celestial-rank (6), invasion sets 5; a set with a second colour alternates between its two colours
rep('const CS_RAR = k => /^b/.test(k) ? 6 : /^[ts]$/.test((typeof MS_KIND !== "undefined" && MS_KIND[k]) || "") ? 5 : 4;',
    'const CS_RAR = k => /^b/.test(k) || (typeof MS_KIND !== "undefined" && MS_KIND[k] === "g") ? 6 : /^[tsi]$/.test((typeof MS_KIND !== "undefined" && MS_KIND[k]) || "") ? 5 : 4;')
rep('o2: csMix(a, [255, 255, 255], .55).join(","),', 'o2: (B.col2 ? csRGB(B.col2) : csMix(a, [255, 255, 255], .55)).join(","),')
# the Set complete card names the Bane too
rep('Nemesis +10% against ${esc(bsSrcName(B.src[0]))}</small>', 'Nemesis +10% against ${esc(bsSrcName(B.src[0]))}${esc(ssBaneTxt(k, 8))}</small>')
open(p, "w").write(s); print("p1288 ok")
