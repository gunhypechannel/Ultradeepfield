"""v1284 every monster has its own loot set (ms1_sets.js): 65 new 8-piece boss sets, server-rolled finds, Pocket Legends drop rates,
the Set Book in groups. Server side: tools/sql/ms_v1.sql (inv_mset, inv_mch, inv_tier, inv_bset/inv_boss read inv_mset, inv_ops)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1284;", s); assert k == 1
# the new sets join BSET before BSRC, FS_SETS and FS_LOOK are built from it
rep('const BSRC = {}; for (const k in BSET) {', open(D + "/ms1_sets.js").read() + '\nconst BSRC = {}; for (const k in BSET) {')
# the hot set keeps rotating through the 11 world-boss sets (the server's inv_hot uses the same 11)
rep('const bsHot = () => Object.keys(BSET)[Math.floor(Date.now() / WEEK) % Object.keys(BSET).length];',
    'const bsHot = () => BS_HOT11[Math.floor(Date.now() / WEEK) % BS_HOT11.length];')
rep('const bsSrcName = k => k === "omega" ? "the Omega Cube" : WB[k] ? WB[k].n : k;',
    'const bsSrcName = k => k === "omega" ? "the Omega Cube" : WB[k] ? WB[k].n : /^m:/.test(String(k)) ? msSrcName(k) : k;')
# Pocket Legends rarity (same table as the server's inv_tier); hunt, patrol, pirate and Cube sets stop at Mythic
rep('function bsRollTier(kill) { const r = Math.random(); if (r < (kill ? .012 : .003)) return 8; if (r < (kill ? .06 : .023)) return 7; if (r < (kill ? .2 : .1)) return 6; if (r < (kill ? .5 : .33)) return 5; if (r < .75) return 4; return 3; }',
    'function bsRollTier(kill, set) { const r = Math.random(); let t = r < (kill ? .002 : .0005) ? 8 : r < (kill ? .012 : .004) ? 7 : r < (kill ? .05 : .02) ? 6 : r < (kill ? .18 : .1) ? 5 : r < (kill ? .5 : .4) ? 4 : 3; if (set && /^[hf]$/.test(MS_KIND[set] || "")) t = Math.min(t, 6); return t; }')
rep('t: bsRollTier(kill), set,', 't: bsRollTier(kill, set), set,')
rep('const BS_DAY = 6;', 'const BS_DAY = 10;')
# the Set Book: groups
rep('return head + Object.keys(BSET).sort((a, b) => (b === foc) - (a === foc)).map(card).join("")',
    'return head + (() => { const K = msBookKeys(foc, worn); return msBookTabs() + K.sort((a, b) => (b === foc) - (a === foc)).map(card).join(""); })()')
rep('Each titan has its own 8-piece set, found only in its fights and never forged.',
    'Every monster has its own 8-piece set, found only by beating it and never forged.')
# Nemesis: a monster's own set fights harder against it, as the world-boss sets do against theirs
rep('const techElVs = x => { const t = techVs(x),', 'const techElVs = x => msNemX(techElVs0(x), x); const techElVs0 = x => { const t = techVs(x),')
# resonance shown at the monster sets' rate (+0.5% a miss)
rep('<span>Resonance +${n * 3}%</span>', '<span>Resonance +${/^b/.test(k) ? n * 3 : n / 2}%</span>')
open(p, "w").write(s); print("p1284 ok")
