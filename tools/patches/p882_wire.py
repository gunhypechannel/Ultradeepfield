"""v882: the Great Stars. Twelve named stars built in code (surfaces, coronas, glare, prominence loops with matter running along them,
flares, ejections whose slower matter falls back), two in every layer, each guarded by a fleet from the galaxy's past. Alliances claim
them, station garrisons, take them from each other; every member gets the star's bonus. Solar storms, daily starlight, First Light,
Archive cards, cinematic view. Off for players until "f": {"gs": 1}. Also: a Choir target opened from the hub no longer shows as
uncharted space."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 881;", "const GAME_V = 882;")
rep("const PIRATES = PIRATES_ALL.filter", R("p882_gs.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
i = s.index("function hcArch2() {"); j = s.index("\n", i)
s = s[:j] + "\n" + R("p882_gs_b.js").rstrip("\n") + s[j:]
# fleets: a flight to a star is resolved against the shared record
rep("f.wb || f.om || f.sb ? (f.phase = \"resolving\")", "f.wb || f.om || f.sb || f.gs != null ? (f.phase = \"resolving\")")
rep("{ if (f.wb) wbResolve(f); else if (f.om)", "{ if (f.gs != null) gsResolve(f); else if (f.wb) wbResolve(f); else if (f.om)")
rep("|| wbById(id) || (id === \"nexus\" ? NEXUS", "|| wbById(id) || gsById(id) || (id === \"nexus\" ? NEXUS")
# the bonuses ride on the flagship's bonus totals (production, speed, research, building, cargo, gathering, battle)
rep("function fsB(k) { if (!S || !fsOn()) return 0;", "function fsB(k) { return fsB0(k) + gsB(k); } /* v882 the Great Stars */\nfunction fsB0(k) { if (!S || !fsOn()) return 0;")
# the map
rep("  try { arcTick(W, t, T); } catch (e) { mapErr(e); } /* v880 season map arcs */", "  try { arcTick(W, t, T); } catch (e) { mapErr(e); } /* v880 season map arcs */\n  try { gsTick(W, t, T); } catch (e) { mapErr(e); } /* v882 the Great Stars */")
rep("  { const st = wbState(T); for (const key in WB) { if (!(st.hp[key] > 0)", "  try { gsHits(W, proj, cp, k, lbl, hits, T); } catch (e) {} /* v882 */\n  { const st = wbState(T); for (const key in WB) { if (!(st.hp[key] > 0)")
rep("  if (best && best.wb) { ACT.wboss({ id: best.wb, nofly: 1 }); return; }", "  if (best && best.gs != null) { ACT.gstar({ id: best.gs, nofly: 1 }); return; } /* v882 */\n  if (best && best.wb) { ACT.wboss({ id: best.wb, nofly: 1 }); return; }")
rep("carcinid: shCarcinid, hc: shHc,", "carcinid: shCarcinid, hc: shHc, gstar: shGStar, gstars: shGStars,")
# cinematic view of a star
rep("function cineObjStart(id, n) { cineSharp(); const it = PB[id] || YB[id] || G.byId[id] || wbById(id) ||", "function cineObjStart(id, n) { cineSharp(); const it = PB[id] || YB[id] || G.byId[id] || wbById(id) || gsById(id) ||")
rep("wbScanOn(it.wb); return; } /* v384: a world boss gets its scan */", "wbScanOn(it.wb); return; } /* v384: a world boss gets its scan */ if (it.gsi != null) { c.cineObj.fit = 1; c.goal = { dist: GS_DEF[it.gsi].R * 14 + 24 }; $(\"#app\").classList.add(\"cine\"); cineBar(); return; } /* v882 */")
rep("function cineObjPos(W, T) { const id = W.cam.cineObj.id, it = PB[id] || YB[id] || G.byId[id] || wbById(id) ||", "function cineObjPos(W, T) { const id = W.cam.cineObj.id, it = PB[id] || YB[id] || G.byId[id] || wbById(id) || gsById(id) ||")
rep("if (it && it.wb) { const q = P3(it, T); return { x: q.x, y: q.y + 6 * WB[it.wb].sc, z: q.z, yaw: null }; } if (!it) return null;", "if (it && it.wb) { const q = P3(it, T); return { x: q.x, y: q.y + 6 * WB[it.wb].sc, z: q.z, yaw: null }; } if (it && it.gsi != null) { const q = P3(it, T); return { x: q.x, y: q.y, z: q.z, yaw: null }; } if (!it) return null;")
rep("const cineMaxD = c => c.cineObj && wbById(c.cineObj.id) ? 350 : 160;", "const cineMaxD = c => c.cineObj && (wbById(c.cineObj.id) || gsById(c.cineObj.id)) ? 350 : 160;")
rep("wo = wbById(id); if (wo) w.textContent", "wo = wbById(id), gso = gsById(id); if (gso) w.textContent = `✦ Great Star · ${gso.name}`; else if (wo) w.textContent")
# the shared record
rep('for (const d of ["event/hc_sp", "event/hc_sp_prev"])', 'for (const d of ["event/gs", "event/gs_prev"]) db.doc(d).onSnapshot(s => { (G.gsDoc = G.gsDoc || {})[d] = s.exists ? s.data() : null; GSC = {}; GSB = {}; softRender(); }, () => {}); /* v882 */\n    for (const d of ["event/hc_sp", "event/hc_sp_prev"])')
# where to find them: the layers, an alliance's page, the Battle Lab
rep("<dt>Your worlds here</dt><dd>${held}</dd></dl>", "${gsLayerRow(L)}<dt>Your worlds here</dt><dd>${held}</dd></dl>${gsOn() ? `<button class=\"btn ghost sm\" data-act=\"gsList\" style=\"margin-right:6px\">✦ Great Stars</button>` : \"\"}")
rep('<h2 class="sec">Members · ${mem.filter(isOnline).length} online</h2>', '${gsAllyHTML(a.id)}<h2 class="sec">Members · ${mem.filter(isOnline).length} online</h2>')
rep('sec("The Hollow Choir", hcLabHTML(row, b))', 'sec("The Great Stars", gsLabHTML(row, b)) + sec("The Hollow Choir", hcLabHTML(row, b))')
# a Choir site opened from the hub is never shown as uncharted space
rep("if (!fogSeen(q.x, q.y) && !CNT_BOSS[x.id] && x.aetSg == null) return shUnexplored(x);", "if (!fogSeen(q.x, q.y) && !CNT_BOSS[x.id] && x.aetSg == null && !HC_M[x.mon]) return shUnexplored(x);")
# the Choir's hub, built like the other invasions'
rep("function hcSpHTML(T) {", "function hcSpHTML0(T) {")
rep("const PIRATES = PIRATES_ALL.filter", R("p882_hc.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep('${obj}${on ? hcLightHTML() : ""}${on && w >= 2 ? hcSpHTML(T) : ""}${sig}', '${on && w >= 2 ? hcSpHTML(T) : ""}${obj}${on ? hcLightHTML() : ""}${on ? hcTacHTML(T) : ""}${sig}')
rep("Keep them: what they're for comes later in the invasion.</p>", "Resonance Crystals come from the Spires and their anchors. Spend them all in the Choir Forge.</p>${S.medals && S.medals.spire ? `<div class=\"mimmedal\"><span>🏆 Spirebreaker ×${S.medals.spire}</span></div>` : \"\"}${hcForgeHTML()}${hcTrackHTML()}")
rep('["hcseek", "hcreav", "hcfrag"].map(k =>', '["hcseek", "hcreav", "hclanc", "hcfrag", "hcspire", "hcanc"].map(k =>')
rep('M.got["sp" + j] = 1; S.shards = (S.shards || 0) + 25;', 'M.got["sp" + j] = 1; S.medals = S.medals || {}; S.medals.spire = (S.medals.spire || 0) + 1; S.shards = (S.shards || 0) + 25;')
# the look of the pages
rep(".hcbar i{", R("p882_gs.css").strip() + "\n.hcbar i{")
open(p, "w", encoding="utf-8").write(s); print("ok")
