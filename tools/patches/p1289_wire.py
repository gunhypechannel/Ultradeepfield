"""v1289 Ascension and mix-and-match flagship looks (as1_asc.js). Owner: "when wearing a full set each should give some kind of ultra
unique animation ... i want them to be highly desirable using all the glows effects, elemental sparks and unique glows and glyphs etc",
"build it all", and "allow players to mix auras and glows from different sets". A full 8-piece set Ascends the flagship (element,
glyph ring, signature moment, rarity layers) in battle, on the galaxy map and on the hero / Set Book preview; the Flagship tab's
"Flagship look" card mixes glow, aura, motes, element and glyph ring from any unlocked set (S.fsMix, S.fsUl), published as tech.fsx."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1289;", s); assert k == 1
# the module, after the look system and before the hero's frame loop
rep("/* v1109 the flagship's look, live on the hero", open(D + "/as1_asc.js").read() + "\n/* v1109 the flagship's look, live on the hero")
# battle: the aura in its own colour (or off), Ascension behind the hull and in front of it
rep('if (e.look && e.look.t >= 2 && !lo) { ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = e.rgba;', 'if (e.look && e.look.t >= 2 && !e.look.noA && !lo) { ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = e.look.ar || e.rgba;')
rep('ctx.drawImage(glowSprite(e.rgba), x - L0 * 1.6, y - L0 * .8, L0 * 3.2, L0 * 1.6)', 'ctx.drawImage(glowSprite(e.look.ar || e.rgba), x - L0 * 1.6, y - L0 * .8, L0 * 3.2, L0 * 1.6)')
rep('try { bsLookBat(ctx, e.look, x, y, L0, d, t, fade); } catch (er) {} /* v1115 */', 'try { bsLookBat(ctx, e.look, x, y, L0, d, t, fade); } catch (er) {} /* v1115 */ try { ascBat(ctx, e, x, y, L0, d, fade, face, 0, lo); } catch (er) {} /* v1289 */')
rep('    ctx.restore();\n    if (e.dead == null) { const fz = Math.max(11 * d, L0 * .1);', '    ctx.restore(); try { ascBat(ctx, e, x, y, L0, d, fade, face, 1, lo); } catch (er) {} /* v1289 Ascension in front of the hull */\n    if (e.dead == null) { const fz = Math.max(11 * d, L0 * .1);')
# galaxy map: the aura's colour, and Ascension on the flagship
rep('if (fl1 && look && look.t >= 2) pts.push([s, 0, 0, 0, (G1.len || 1) * (look.t >= 3 ? 1.2 : .9), .32, fc, 1]);', 'if (fl1 && look && look.t >= 2 && !look.noA) pts.push([s, 0, 0, 0, (G1.len || 1) * (look.t >= 3 ? 1.2 : .9), .32, look.ac != null ? new TH.Color(look.ac) : fc, 1]);')
rep('grp.userData.anim = pose; grp.userData.eng = eng; grp.userData.detailed = true;', 'if (flag && look && look.A) try { ascMapAdd(grp, eng, slots, shipGeo(K, "flagship"), look); } catch (e) { console.warn("asc map", e); } /* v1289 */\n  grp.userData.anim = pose; grp.userData.eng = eng; grp.userData.detailed = true;')
# the look others see: the base code as before (older copies read it) plus the mix in tech.fsx
rep('fsl: fsBuilt() ? fsLookCode(fsLookOf(fsOf())) : "" }', 'fsl: fsBuilt() ? ascPub(0) : "", fsx: fsBuilt() ? ascPub(1) : "" }')
rep('fsl: typeof (v.tech || {}).fsl === "string" ? v.tech.fsl.slice(0, 10) : "" }', 'fsl: typeof (v.tech || {}).fsl === "string" ? v.tech.fsl.slice(0, 12) : "", fsx: typeof (v.tech || {}).fsx === "string" ? v.tech.fsx.replace(/[^a-z0-9.\\-]/g, "").slice(0, 60) : "" }')
# the hero: aura colour / off, then Ascension
rep('if (L.t >= 2) for (let i = 0, nA = evxLow() ? 13 : 26;', 'if (L.t >= 2 && !L.noA) for (let i = 0, nA = evxLow() ? 13 : 26;')
rep('x.drawImage(glowSprite(col), px - z * 2, py - z * 2, z * 4, z * 4); }', 'x.drawImage(glowSprite(L.ar || col), px - z * 2, py - z * 2, z * 4, z * 4); }')
rep('try { bsLookHero(x, L, cx, cy, R, s); } catch (e) {} /* v1115 */', 'try { bsLookHero(x, L, cx, cy, R, s); } catch (e) {} /* v1115 */ try { ascHero(x, L, cx, cy, R, cv); } catch (e) {} /* v1289 */')
# the Flagship tab: the look card with mix and match, after the Prism
rep('${prismHTML(f)}<details class="armdet">', '${prismHTML(f)}${ascMixHTML(f)}<details class="armdet">')
# say so where a set is completed and in its 8-piece bonus lines (Set Book, piece cards)
rep('<em>Set complete</em><b>${esc(B.n)}</b><small>${esc(FS_LOOK[k][2])} in every battle · ', '<em>Set complete</em><b>${esc(B.n)}</b><small>Your flagship Ascends · ${esc(FS_LOOK[k][2])} in every battle · ')
rep('t === 8 ? ` · ${esc(FS_LOOK[k][2])} · Nemesis +10%', 't === 8 ? ` · Ascension · ${esc(FS_LOOK[k][2])} · Nemesis +10%')
rep('n === 8 ? ` · ${esc(FS_LOOK[set][2])} · Nemesis +10%', 'n === 8 ? ` · Ascension · ${esc(FS_LOOK[set][2])} · Nemesis +10%')
open(p, "w").write(s); print("p1289 ok")
