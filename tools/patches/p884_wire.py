"""v884: the Hollow Choir, phase III (The Harvest Begins): a Star Harvester for every Great Star, extraction convoys, the Pale Cantor
and the Star Eater; a star drained dry goes dark (the gsDark hook); week 3 orders, new materials, Forge items, Archive records."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 883;", "const GAME_V = 884;")
rep('function hcLive(x, T) { if (x.mon === "hcspire"', 'function hcLive1(x, T) { if (x.mon === "hcspire"')
rep('function hcForce(x) { const n = 1 + Math.floor(x.lvl / 4); return x.mon === "hcanc"', 'function hcForce1(x) { const n = 1 + Math.floor(x.lvl / 4); return x.mon === "hcanc"')
rep('function hcLoot(x) { return x.mon === "hcanc"', 'function hcLoot1(x) { return x.mon === "hcanc"')
rep("const hcObjs = w => w >= 2 ? HC_OBJ2 : HC_OBJ;", "")
rep("HC_WAVES = 2;", "HC_WAVES = 3;")
rep("const PIRATES = PIRATES_ALL.filter", R("p884_hv.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("HC_SPIRES, HC_ANCS).filter", "HC_SPIRES, HC_ANCS, HV_HARV, HV_CONV, HV_BOSS).filter")
# a win: the harvest's own record, and every material the Choir has
rep("else hcSpWin(x, T, W); /* v881 */", "else if (HV_M[x.mon]) hvWin(x, T, W); /* v884 */ else hcSpWin(x, T, W); /* v881 */")
rep('for (const k of ["nullf", "resid", "reson"])', "for (const k of Object.keys(HC_MAT))")
rep("const got = [L.nullf ?", "const got = HV_M[x.mon] ? Object.keys(HC_MAT).filter(k => L[k]).map(k => `${L[k]} ${HC_MAT[k][0]}`).join(\", \") : [L.nullf ?")
rep('!["hcfrag", "hcspire", "hcanc"].includes(k)', '!["hcfrag", "hcspire", "hcanc", "hcharv", "hccantor", "hceater"].includes(k)')
rep('mon === "hcanc" ? HC_ANCS : HC_FRAGS', 'mon === "hcanc" ? HC_ANCS : mon === "hcharv" ? HV_HARV : mon === "hcconv" ? HV_CONV : HC_FRAGS')
rep('if (x.mon === "hcspire" || x.mon === "hcanc") return hcSpInfo(x, T);', 'if (HV_M[x.mon]) return hvInfo(x, T); /* v884 */ if (x.mon === "hcspire" || x.mon === "hcanc") return hcSpInfo(x, T);')
rep("HC_M[x.mon] ? HC_REGROW", "HC_M[x.mon] ? (HV_RG[x.mon] || HC_REGROW)")
# the hub
rep('["hcseek", "hcreav", "hclanc", "hcfrag", "hcspire", "hcanc"]', '["hcseek", "hcreav", "hclanc", "hcfrag", "hcspire", "hcanc", "hcweave", "hcharv", "hccantor", "hceater"]')
rep('${on && w >= 2 ? hcSpHTML(T) : ""}', '${on && w >= 3 ? hvHTML(T) : ""}${on && w >= 2 ? hcSpHTML(T) : ""}')
rep('<button class="btn" data-act="hcFind" data-m="hcpat"', '${w >= 3 ? `<button class="btn" data-act="hcFind" data-m="hcharv"${HV_HARV.some(x => hcLive(x, T) && pirDown(x) <= T) ? "" : " disabled"}>Nearest Harvester</button><button class="btn" data-act="hcFind" data-m="hcconv"${HV_CONV.some(x => hcLive(x, T) && pirDown(x) <= T) ? "" : " disabled"}>Nearest convoy</button>` : ""}<button class="btn" data-act="hcFind" data-m="hcpat"')
rep("Spend them all in the Choir Forge.", "From week 3, Dead Star Cores come from the Harvesters and their convoys, Gravitational Alloy from the Harvesters and the bosses, and the Pale Cantor leaves one Relic for everyone who silenced it. Spend them all in the Choir Forge.")
rep('${S.medals && S.medals.spire ? `<div class="mimmedal"><span>🏆 Spirebreaker ×${S.medals.spire}</span></div>` : ""}', '${hvMedals()}')
rep("hcGrant({ [d.k]: d.k === \"sh\" ? 25 : 1 }, \"Forged\")", "hcGrant(HC_FG[d.k] || { [d.k]: d.k === \"sh\" ? 25 : 1 }, \"Forged\")")
rep("const HC_LAB = [", "const HC_LABM = { hch: \"hcharv\", hcc: \"hccantor\", hce: \"hceater\" };\nconst HC_LAB = [")
rep('mon: k === "hcp" ? "hcpat" : "hcfrag"', 'mon: HC_LABM[k] || (k === "hcp" ? "hcpat" : "hcfrag")')
# the Great Stars: the harvest can put one out, and the Choir's week 3 brings them into view
rep("const gsOn = () => gsPrevOn() || !!(G.flags && G.flags.gs);", "const gsOn = () => gsPrevOn() || !!(G.flags && G.flags.gs) || hvBrings(); /* v884 the harvest needs its stars */")
rep('const gsDoc = () => "event/gs" + (gsPrevOn() ? "_prev" : "");', 'const gsDoc = () => "event/gs" + (gsPrevOn() || hcPrevOn() ? "_prev" : ""); /* v884 the Choir preview never touches the real stars */')
rep("const gsDark = (i, T) => false;", "const gsDark = (i, T) => hvDark(i, T); /* v884 */")
rep("if (!X || !X.grp.visible) continue; const s = proj(X.grp.position)", "if (!X || !X.grp.visible && !gsDark(i, T)) continue; const s = proj(X.grp.position)")
rep("return head + `<p class=\"note gsd\">${D.d}</p>` + hold + bon + harv", "return head + `<p class=\"note gsd\">${D.d}</p>` + hvStarHTML(i, T) + hold + bon + harv")
rep("harv = mine ?", "harv = mine && !gsDark(i, T) ?")
rep('if (!s || s.al !== S.ally || M.got[day + ":" + i]) return;', 'if (!s || s.al !== S.ally || M.got[day + ":" + i] || gsDark(i, T)) return;')
rep('${storm ? " · ☀ storm" : ""}</small>', '${storm ? " · ☀ storm" : ""}${gsDark(i, T) ? " · ◌ gone dark" : hvDrain(i, T).on ? " · ✺ being drained" : ""}</small>')
# the shared record, the map
rep('for (const d of ["event/hc_sp", "event/hc_sp_prev"])', 'for (const d of ["event/hc_hv", "event/hc_hv_prev"]) db.doc(d).onSnapshot(s => { (G.hcDoc = G.hcDoc || {})[d] = s.exists ? s.data() : null; HVC = {}; HVD = {}; GSB = {}; softRender(); }, () => {}); /* v884 */\n    for (const d of ["event/hc_sp", "event/hc_sp_prev"])')
rep("try { gsTick(W, t, T); } catch (e) { mapErr(e); }", "try { gsTick(W, t, T); } catch (e) { mapErr(e); } try { hvTick(W, t, T); } catch (e) { mapErr(e); } /* v884 */")
# the map's sweep finds what is near the camera by orbit; the harvest sits where it sits, so it is found where it really is (and has no far dot)
rep("a = it.a0 + T * TAU / period(it.r), x = Math.cos(a) * it.r, z = Math.sin(a) * it.r,", "a = it.a0 + T * TAU / period(it.r), q0 = it.hvx ? it.mv(T, PQH) : null, x = q0 ? q0.x : Math.cos(a) * it.r, z = q0 ? q0.z : Math.sin(a) * it.r,")
rep("A.aCol[j + 3] = hid || !nf || M.near.has(it.id)", "A.aCol[j + 3] = hid || !nf || M.near.has(it.id) || !!it.hvx")
# like the Great Stars they sit beside, the harvest is seen through the fog of war: the whole galaxy can see its stars being drunk
rep("nf = fogSeen(x, z) || !!CNT_BOSS[it.id] || it.aetSg != null;", "nf = fogSeen(x, z) || !!CNT_BOSS[it.id] || it.aetSg != null || !!it.hvx;")
rep("nf = fogSeen(q.x, q.z) || !!CNT_BOSS[it.id] || it.aetSg != null", "nf = fogSeen(q.x, q.z) || !!CNT_BOSS[it.id] || it.aetSg != null || !!it.hvx")
rep("if (!p || p.owner === G.me || CNT_BOSS[p.id] || p.aetSg != null) return false;", "if (!p || p.owner === G.me || CNT_BOSS[p.id] || p.aetSg != null || p.hvx) return false;")
# on the map the harvest holds still, faces its star, and the great ones loom
rep("// v515 a Starhive hangs where it is; its swarm does the moving", "// v515 a Starhive hangs where it is; its swarm does the moving\n        if (it.hvx) { o.body.rotation.set(0, it.a0 + Math.sin(t * .00005 + it.hj) * .06, 0); o.body.scale.setScalar((.6 + it.lvl * .0082) * (it.mon === \"hceater\" ? 2.2 : it.mon === \"hccantor\" ? 2 : it.mon === \"hcharv\" ? 1.5 : 1)); } /* v884 */")
# every Choir monster on the map compiled its material with "undefined" where its wave should be, so the shader failed and its body
# never drew (only its glow and motes did); a monster with no wave of its own now simply holds still
rep('float mt = uMT + modelMatrix[3].x * .37 + modelMatrix[3].z * .23;\\n" + MON_WAVE[kind]); }', 'float mt = uMT + modelMatrix[3].x * .37 + modelMatrix[3].z * .23;\\n" + (MON_WAVE[kind] || "")); }')
# models, battle tables, Archive
rep('else if (k === "hcpat") { /* scouts on the map', R("p884_hv_m.js").rstrip("\n").lstrip() + '\n  else if (k === "hcpat") { /* scouts on the map')
rep("function mimAtkAdd(b, v) {", R("p884_hv_c.js").rstrip("\n") + "\nfunction mimAtkAdd(b, v) {")
rep("function hcArch() {", R("p884_hv_b.js").rstrip("\n") + "\nfunction hcArch() {")
rep(".hcmi.s{", R("p884_hv.css").strip() + "\n.hcmi.s{")
open(p, "w", encoding="utf-8").write(s); print("ok")
