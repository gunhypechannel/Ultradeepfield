"""v923: balance. The old Void Warden, Pyramid Overlord, Orbital Devourer, Iron Tyrant, Brood Matriarch, Shard Colossus, Pentarch, Vaelthar, Khezaroth, Kraken and Leviathan everywhere (Medusara keeps her model, no longer melting); world and super bosses take more attacks; a super boss's carried damage no longer
breaks whole sections after a risen fight; fleets flying to station or reinforce show their own ships, not the flagship; two Chamber
recipes in line with their prices. (Owner: "Yes the old void warden comes back, approved names and prices, just make sure it's
balanced", "for super bosses they will need higher hp, I dropped it with two attacks", "When I station my ships on a friendly planet
it should only show the ships I stationed not the flagship too".)"""
import sys, os
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 922;", "const GAME_V = 923;")
# the Void Warden keeps its code-built void sphere and rings on the map, in live events and in battle (no Meshy model)
rep('warden: () => G.wbArtB ? null : "warden",', 'warden: () => null, /* v923 the old Void Warden everywhere */')
# and the Pyramid Overlord and the Orbital Devourer on their code-built models everywhere (the Kraken, built by the same function, keeps its model)
rep('{ const KEY = { overlord: () => "overlord", warden:', '{ const KEY = { overlord: () => null, warden:')
rep('devourer: a => a[0] === "krk" ? "kraken" : "devourer",', 'devourer: a => a[0] === "krk" ? "kraken" : null,')
# and the Iron Tyrant and the Brood Matriarch
rep('matriarch: () => "matriarch", tyrant: () => "tyrant", colossus: () => "colossus",', 'matriarch: () => null, tyrant: () => null, colossus: () => null,')
rep('for (const k of ["wyrm", "el_ice", "el_fire", "el_light", "el_storm", "el_nature", "aexion"]) delete BOSS_GLB[k];',
    'for (const k of ["wyrm", "el_ice", "el_fire", "el_light", "el_storm", "el_nature", "aexion", "warden", "overlord", "devourer", "matriarch", "tyrant", "colossus", "pentarch", "vaelthar", "khezaroth", "kraken", "leviathan"]) delete BOSS_GLB[k]; /* v923 only Medusara, the Omega Cube and the Pantheon keep models */')
# world bosses: one attack breaks 5% (2 of 40 sections) for a fleet just strong enough, up to 15% (6) for the very largest (was 30-60%),
# and a fleet below the rise threshold is held to the same 2 (the Warden fell to 13 of 40 from a fleet a sixth of that strength)
rep('function wbFightRise(mkA, mkD, k, n0) { let { F, x } = wbRiseK(mkA(), mkD()); if (F <= 1) return { res: simulate(mkA(), mkD()), rise: 1 };',
    'function wbFightRise(mkA, mkD, k, n0) { let { F, x } = wbRiseK(mkA(), mkD()); const tgt = Math.min(n0, Math.max(1, Math.round(WB_SEG * clamp(WB_SH[0] + WB_SH[1] * Math.log10(x), WB_SH[0], WB_SH[2]))));\n'
    '  if (F <= 1) { const r0 = simulate(mkA(), mkD()), s0 = n0 - clamp(Math.round(((r0.dLeft || {})[k]) || 0), 0, n0); if (s0 <= tgt) return { res: r0, rise: 1 }; F = 1; } /* v923 */')
rep('const tgt = Math.min(n0, Math.round(WB_SEG * clamp(.3 + .09 * Math.log10(x), .3, .6))); let res = null;', 'let res = null;')
# super bosses: 4% to 13% of 100 sections a strike on the body (was 8-20%), weak points still multiply it; the same hold below the threshold
rep('function sbFightRise(mkA, mkD, n0, cap, m) { let { F, x } = wbRiseK(mkA(), mkD()); const k = SBW[mkD.k].u; if (F <= 1) return { res: simulate(mkA(), mkD()), rise: 1 };',
    'function sbFightRise(mkA, mkD, n0, cap, m) { let { F, x } = wbRiseK(mkA(), mkD()); const k = SBW[mkD.k].u, tgt = Math.min(cap, Math.max(1, Math.round(100 * clamp(SB_SH[0] + SB_SH[1] * Math.log10(x), SB_SH[0], SB_SH[2]) * m)));\n'
    '  if (F <= 1) { const r0 = simulate(mkA(), mkD()), s0 = n0 - clamp(Math.round(((r0.dLeft || {})[k]) || 0), 0, n0); if (Math.min(s0, cap) <= tgt) return { res: r0, rise: 1 }; F = 1; } /* v923 */')
rep('const tgt = Math.min(cap, Math.max(1, Math.round(100 * clamp(.08 + .04 * Math.log10(x), .08, .2) * m))); let lo = 1, hi = 0, best = null;', 'let lo = 1, hi = 0, best = null;')
rep('const WB_RISE = .5, WB_RISE_E = .05;', 'const WB_SH = [.05, .035, .15], SB_SH = [.04, .03, .13]; /* v923 the share of a boss one attack breaks: [floor, per tenfold of strength, ceiling] */\nconst WB_RISE = .5, WB_RISE_E = .05;')
# carried damage only from a fight the boss did not rise for (a risen boss's hull is scaled, so its damage read as thousands of sections)
# a small target must be met closely (within 2 of a target of 2 let a strong fleet break nothing), and one attack above the threshold breaks at least 1
B = "\n    if (!best || err < best.err) best = { res, F, err }; if (err <= 2) break;"; B2 = B.replace("err <= 2", "err <= (tgt >= 8 ? 2 : tgt >= 4 ? 1 : 0)")
for a in ["[k]) || 0), 0, n0), err = Math.abs(seg - tgt);", "[k]) || 0), 0, n0), err = Math.abs(Math.min(seg, cap) - tgt);"]: rep(a + B, a + B2)
rep('const carry = sbCarryAdd(k, s0, res, D.u, seg,', 'const carry = rise > 1.01 ? 0 : sbCarryAdd(k, s0, res, D.u, seg,')
# a fleet flying out to station with an ally, or to reinforce one of your worlds, is pictured by its own ships
rep('  if (f.mission === "spy") return null; // v279: probes fly alone', '  if (f.mission === "spy") return null; // v279: probes fly alone\n  if (f.mission === "station" || f.mission === "reinforce" || f.stay) return null; // v923 guards and deployments show only the ships sent')
# Chamber crafting in line with the prices (rare 90 -> 60 common materials; transcendent 145 -> 105 rare ones)
rep('"rare":[["alloy",1,60],["circuit",1,30]]', '"rare":[["alloy",1,40],["circuit",1,20]]')
rep('"transcendent":[["alloy",3,60],["crystal",3,40],["void",3,30],["cube",3,15]]', '"transcendent":[["alloy",3,40],["crystal",3,30],["void",3,20],["cube",3,15]]')
# Medusara keeps her model; her attacks no longer melt her: the serpent zone fades in above the brow instead of a hard cut across the face,
# and the serpents' lunge and storm thrash turn about a third as far (a 25-degree swing smeared the crown down over her face)
rep('(1 - rigS(a1 - .2, a1 + .2, a)) * (y > 15 || x > 30 ? 1 : 0); },', '(1 - rigS(a1 - .2, a1 + .2, a)) * Math.max(rigS(12, 22, y), rigS(28, 36, Math.abs(x))); },')
rep('return { e: [Math.sin(t * .0006 + ph) * .05 + lu * .28 + th * Math.sin(t * .006 + ph) * .1, Math.sin(t * .00045 + ph * 1.7) * .04, side * (Math.sin(t * .0005 + ph * 2.3) * .05 + th * Math.sin(t * .005 + ph) * .08)] }; },',
    'return { e: [Math.sin(t * .0006 + ph) * .03 + lu * .1 + th * Math.sin(t * .003 + ph) * .035, Math.sin(t * .00045 + ph * 1.7) * .025, side * (Math.sin(t * .0005 + ph * 2.3) * .03 + th * Math.sin(t * .0025 + ph) * .03)] }; },')
# and the Pentarch, Vaelthar, Khezaroth, the Kraken and the Leviathan back on their code-built bodies too (owner)
# the Boss Lab's Anima entries were generic monster waves against the 20-million-ship test fleet (over in two seconds, nothing like
# Anima's battles): they leave the stress list, and the Anima lab row gets every one of his fights, played for real with your own fleet
rep('  try { for (const m of Object.keys(AN_SG || {})) if (AL[m] && !has(m)) wave("✧", `Anima · ${(MON[m] && MON[m].sp) || m}`, { [m]: 1 }, m);',
    '  try { if (0) for (const m of Object.keys(AN_SG || {})) if (AL[m] && !has(m)) wave("✧", `Anima · ${(MON[m] && MON[m].sp) || m}`, { [m]: 1 }, m);')
rep('for (const m of ["anexec", "anwyrm", "ansent", "anfrac", "ancdrea"]) if (AL[m] && !has(m)) wave(', 'for (const m of []) if (AL[m] && !has(m)) wave(')
rep('b("anPrev", "0", "Off") + b("anOpen", "", "Page")); }', 'b("anPrev", "0", "Off") + b("anOpen", "", "Page")) + anLabFights(row, b); }\n' + R("p923_an.js").rstrip("\n"))
# the Matriarch's old body faces the way it did before v914 turned her for the Meshy model
rep("matriarch: 0, tyrant: -.75,", "matriarch: .85, tyrant: -.75,")
open(p, "w", encoding="utf-8").write(s); print("ok")
