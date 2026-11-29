"""v889: the Great Stars' wonders (starfall, Lightkeeper pilgrimage, alignments, the invasions' raids, Starforge, the Relighting Rite)
and the Nullbreaker, a Titan whose blueprint is the Sovereign's heart."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 888;", "const GAME_V = 889;")
rep("const PIRATES = PIRATES_ALL.filter", R("p889_gw.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("HV_HARV, HV_CONV, HV_BOSS, AW_ALL).filter", "HV_HARV, HV_CONV, HV_BOSS, AW_ALL, GW_RAIDS).filter")
# the raids ride the Choir's machinery for fights and reports, with their own rules
rep("function hcLive(x, T) { if (AW_M[x.mon]) return awLive(x, T);", "function hcLive(x, T) { if (GW_RM[x.mon]) return gwRaidLive(x, T); /* v889 */ if (AW_M[x.mon]) return awLive(x, T);")
rep("function hcForce(x) { return AW_M[x.mon]", "function hcForce(x) { return GW_RM[x.mon] ? gwRaidForce(x) : AW_M[x.mon]")
rep("function hcLoot(x) { return AW_M[x.mon]", "function hcLoot(x) { return GW_RM[x.mon] ? { pts: 0 } : AW_M[x.mon]")
rep("function hcWin(x, rep, T) { const M = hcS(), L = hcLoot(x)", "function hcWin(x, rep, T) { if (GW_RM[x.mon]) return gwRaidWin(x, rep, T); /* v889 */ const M = hcS(), L = hcLoot(x)")
rep('function hcFight(x, f) { if (!HC_M[x.mon] || x.mon === "hcanom") return null;', 'function hcFight(x, f) { if (!HC_M[x.mon] || x.mon === "hcanom" || GW_RM[x.mon]) return null;')
rep("function hcInfo(x, T) { if (AW_M[x.mon])", "function hcInfo(x, T) { if (GW_RM[x.mon]) return gwRaidInfo(x, T); /* v889 */ if (AW_M[x.mon])")
rep("function buildMonster(k, part) {", "function buildMonster(k, part) {\n  if (GW_RM[k]) return buildAlien(GW_RM[k]); /* v889 the invaders raiding a Great Star */")
# the bonus with the wonders; the star's page; the scouts' arrival; the map
rep('if (!s || s.al !== S.ally || gsDark(i, T)) continue; const m = gsStorm(i, T) ? 2 : 1; for (const b in GS_DEF[i].b) v[b] = (v[b] || 0) + GS_DEF[i].b[b] * m;',
    'if (!s || s.al !== S.ally || gsDark(i, T)) continue; const m = (gsStorm(i, T) ? 2 : 1) * gwBonus(i, s, T), pl = gwPlus(s); if (!m) continue; for (const b in GS_DEF[i].b) v[b] = (v[b] || 0) + (GS_DEF[i].b[b] + pl) * m; /* v889 */')
rep("+ hvStarHTML(i, T) + hold", "+ hvStarHTML(i, T) + gwStarHTML(i, T) + hold")
rep('if (!D) return home(); if (!gsOn()) return home(`${D.n} can', 'if (!D) return home(); if (f.pil && gsOn()) return gwPilResolve(f, home); /* v889 a scout or salvage, no battle */ if (!gsOn()) return home(`${D.n} can')
rep("function hvTick(W, t, T) { HC_TU.value = t * .001; awTick(T);", "function hvTick(W, t, T) { HC_TU.value = t * .001; awTick(T); try { gwTick(W, t, T); } catch (e) { mapErr(e); }")
# the Nullbreaker
rep('"worldbreaker", "eclipse", "armageddon", "sovereign", "harbinger"], role: "End-game flagships', '"worldbreaker", "eclipse", "armageddon", "sovereign", "harbinger", "nullbreaker"], role: "End-game flagships')
rep("function buildShip(k, M) {", "function buildShip(k, M) {\n  if (k === \"nullbreaker\") return nbShip(); /* v889 */")
rep('const harb = A.some(s => s.k === "harbinger" && s.own === G.me),', 'const nbk = A.some(s => s.k === "nullbreaker"); for (const s of A) if (s.k === "nullbreaker") s.atk *= 1.6; if (nbk) tac.push("null"); /* v889 the Nullbreaker */ const harb = A.some(s => s.k === "harbinger" && s.own === G.me),')
rep("const HC_TAC = {", "const HC_TAC = { null: [\"The Nullbreaker\", \"Our Nullbreakers hit the Choir 60% harder.\"],")
rep('if (k === "sov") { M.m.heart = (M.m.heart || 0) + 1; S.medals.sov = 1; awOpenCache(); }', 'if (k === "sov") { M.m.heart = (M.m.heart || 0) + 1; S.medals.sov = 1; awOpenCache(); nbHeart(); }')
rep("setTimeout(() => boot(", R("p889_nb.js").rstrip("\n") + "\nsetTimeout(() => boot(")
# the Archive: the Architects' wall
rep("function hcArch() {", '''/* v889 the Architects' wall (draft) */
Object.assign(ARCH, { x_wall: { cat: "gstars", t: "The Architects' Wall", era: "Before the Concord", civ: "The Architects", loc: "Round the twelve lights", img: "art/gs/s11.webp", th: "Extreme",
  frag: "Pieces of it still fall out of the stars when they storm. It was never finished.",
  interp: "The Architects built their wall round the Great Stars, anchor by anchor, and wrote a survey of every one. The pieces that fall out of the stars in their storms are the wall's own stones; the surveys our scouts recover tell us what the Architects thought each star was for. Read together, they say the wall was not a defence. It was a promise to keep the lights burning.",
  adv: "Every piece we pull out of a storm is the same black stone, Commander, cut to fit something enormous. They were building for a very long time.",
  enc: ["A piece of the wall, warm from the storm."], def: ["Enough pieces to see the shape of it.", "It was a promise, not a wall."] } });
ARCH_ORD.push("x_wall");
function hcArch() {''')
rep(".hcmi.s{", R("p889_gw.css").strip() + "\n.hcmi.s{")
open(p, "w", encoding="utf-8").write(s); print("ok")
