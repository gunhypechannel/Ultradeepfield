"""v1206 THE LOCKER REMASTERED (owner: "every single tab should have a unique variety of highly diverse loot ... what else can we
improve to make each piece worth grinding for", then "build it all"). Every wardrobe tab gains eight deed pieces earned only by
playing (the eighth for owning the other seven), each with its own look: banner patterns, four new frame styles, four new trail
shapes, aura styles, Advisor holograms, turning coronas for living skins (which now work with any painted skin). The Chamber's
aura and backdrop tabs gain 14 deed pieces, the Title tab 16 deed titles, the Collection Book a page per tab. Each piece counts
the wins you earn wearing it (mastery I/II/III); a mastered frame is gilded. Cards show rarity with slow sheens and edges. The
season set worn together shows on the Wardrobe. The living-skin corona no longer swells. Nothing is sold. Code in p1206_lkx.js.
GAME_V 1206."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1206;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1206_lkx.js")).read()
rep("const cosBannerStyle = id =>", "let cosBannerStyle = id =>")
rep("const advFxOf = d =>", "let advFxOf = d =>")
rep("const cosFrame = (uid, inner) =>", "let cosFrame = (uid, inner) =>")
# the wardrobe
rep('function shWardrobe() { const C = cosOf(), k = COS_K[sheet.k]', 'function shWardrobe() { try { cxSync(); } catch (e) {} const C = cosOf(), k = COS_K[sheet.k]')
rep('if (live || C.own[id]) all.push(id); } }\n', 'if (live || C.own[id]) all.push(id); } }\n  for (const id of cxIds(k)) all.push(id); /* v1206 deed pieces */\n')
rep('src = d => d.si === 12 ?', 'src = d => d.x ? cxSrc(d) : d.si === 12 ?')
rep('const rar = d => d.set ? "set" :', 'const rar = d => d.x ? CX_RAR[d.xr] : d.set ? "set" :')
rep('<small>${have ? (on ? "Equipped" : "Owned") : esc(src(d))}</small></div><div class="cwsb">', '<small>${have ? (on ? "Equipped" : "Owned") : esc(src(d))}</small>${cxStageM(d)}</div><div class="cwsb">')
rep('${have ? "" : `<button class="btn ghost sm" data-act="${d.set ? "cwTab" : "vpOpen"}"', '${have || d.x ? "" : `<button class="btn ghost sm" data-act="${d.set ? "cwTab" : "vpOpen"}"')
rep('`🔒 ${d.set ? "Season set" :', '`🔒 ${d.x ? esc(cxTxt(d.st, d.need)) + " · " + fmt(Math.min(cxProg(d), d.need)) + "/" + fmt(d.need) : d.set ? "Season set" :')
rep('<i class="cwset">${COS_SEA[d.si]} set ${setN(d.si)}/${COS_ORDER.length}</i></button>`; };', '${d.x ? `<i class="cwset">${CX_RN[d.xr]} · deeds ${cxHave(d.k)}/8</i>` : `<i class="cwset">${COS_SEA[d.si]} set ${setN(d.si)}/${COS_ORDER.length}</i>`}${have && cxM(id) ? `<i class="cwm">${cxStars(id)} ${fmt(cxM(id))} wins</i>` : ""}</button>`; };')
rep('<h2>Wardrobe</h2>', '<h2>Wardrobe</h2>${cxSetChip()}')
# rarity on chamber and ship cards
rep('return `<button class="cmcard ${cls}${have ? "" : " lock"}', 'return `<button class="cmcard ${cls} rr-${(r || (it && it.r) || "common")}${have ? "" : " lock"}')
rep('class="iacard${', 'class="iacard rr-${Dk.rar}${', 2)
# living skins: deed coronas on any painted skin; the corona no longer swells
rep('skOn = sx && VP_SEASONS[sx.d.si] && VP_SEASONS[sx.d.si][2] === p.px;', 'skOn = sx && (sx.d.x || (VP_SEASONS[sx.d.si] && VP_SEASONS[sx.d.si][2] === p.px)); if (o.skx && o.skxId !== (sx && sx.d.id)) cosSkxFree(o);')
rep('if (skOn) { if (!o.skx) { o.skx = new TH.Sprite(W.additive(W.glow.wht || (W.glow.wht = glowTex("255,255,255", 1)), sx.c1, .7));',
    'if (skOn) { if (!o.skx) { o.skxId = sx.d.id; o.skx = new TH.Sprite(W.additive(sx.d.x ? cxSkxTex(W, sx.d) : W.glow.wht || (W.glow.wht = glowTex("255,255,255", 1)), sx.d.x ? new TH.Color(0xffffff) : sx.c1, .7));')
rep('const pu = .5 + .5 * Math.sin(t * .0028); o.skx.scale.setScalar(o.rad * (2.6 + .8 * pu)); o.skx.material.opacity = .35 + .45 * pu; o.skx.material.color.copy(pu > .5 ? sx.c1 : sx.c2); }',
    'const pu = .5 + .5 * Math.sin(t * .0011); o.skx.scale.setScalar(o.rad * (sx.d.x ? 3.4 : 3)); o.skx.material.opacity = .4 + .25 * pu; if (sx.d.x) o.skx.material.rotation = t * .00012; else o.skx.material.color.copy(sx.c1).lerp(sx.c2, pu); /* v1206 no swelling */ }')
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1206 ok")
