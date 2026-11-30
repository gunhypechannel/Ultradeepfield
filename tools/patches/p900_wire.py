"""v900: The Neverending Punishment, phase 3: the Celestial Siege (weeks 5 to 7). Anima fought as two battles, one per half; the beast in
chains until its ultimate breaks them; the nine objectives round his body; his twelve attacks on a two-hour rotation; Celestial Defense
Stations; the siege on the season page; the halves drawn as their paintings in battle. Still behind the "an" flag."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 899;", "const GAME_V = 900;")
rep("const PIRATES = PIRATES_ALL.filter", R("p900_an.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("GW_RAIDS, PN_ALL, AN_ALL).filter(x => !monGone(x));", "GW_RAIDS, PN_ALL, AN_ALL, AN_SGX).filter(x => !monGone(x));")
# the season's hooks, extended for the siege
rep("return r && r.k === k ? { anc: r.anc || {}, port: r.port || {}, hit: r.hit || {} } : AN_E; }", "return r && r.k === k ? Object.assign({ anc: {}, port: {}, hit: {}, obj: {}, hp: {} }, r) : AN_E; }")
rep("const AN_E = { anc: {}, port: {}, hit: {} };", "const AN_E = { anc: {}, port: {}, hit: {}, obj: {}, hp: {} };")
rep("function anForce(x) { const n = 1 + Math.floor(x.lvl / 6);", "function anForce(x) { if (AN_SG[x.mon]) return anSgForce(x); /* v900 */ const n = 1 + Math.floor(x.lvl / 6);")
rep("const anRegroup = x => anPrevOn() ? 6e4 :", "const anRegroup = x => AN_SG[x.mon] ? anSgRegroup(x) /* v900 */ : anPrevOn() ? 6e4 :")
rep("function anLoot(x) { return x.mon", "function anLoot(x) { if (AN_SG[x.mon]) return anSgLoot(x); /* v900 */ return x.mon")
rep("function anFight(x, f) { if (!AN_M[x.mon]) return null;", "function anFight(x, f) { if (!AN_M[x.mon]) return null; if (AN_SG[x.mon]) return anSgFight(x, f); /* v900 */")
rep("function anWin(x, rep, T) { const M = anS(), L = anLoot(x);", "function anWin(x, rep, T) { if (AN_SG[x.mon]) anSgWin(x, rep, T); /* v900 */ const M = anS(), L = anLoot(x);")
rep("function anLiveX(x, T) { if (!anOn(T)) return false; const w = anWeek(T); if (w > 8) return false;", "function anLiveX(x, T) { if (!anOn(T)) return false; const w = anWeek(T); if (w > 8) return false; if (AN_SG[x.mon]) return anSgLive(x, T, w); /* v900 */")
rep("function anInfo(x, T) {", "function anInfo(x, T) { if (AN_SG[x.mon]) return anSgInfo(x, T); /* v900 */")
rep("function anPose(it, o, t) { const s = it.mon", "function anPose(it, o, t) { const s = AN_SG[it.mon] ? AN_SG[it.mon].sc : it.mon")
rep("function anBuild3(k) {", "function anBuild3(k) { if (AN_SG[k]) return anSgBuild(k); /* v900 */")
rep('${on ? anPlayHTML(T) : ""}', '${on ? anSiegeHTML(T) + anPlayHTML(T) : ""}')
# after every fight against Anima (won or lost): the beast breaking free, Eternal Agony; the attack goes into the report for the replay
rep("  f.n = Object.assign({}, f.allies || legionOn(f.arrive) ? (res.aByOwn[G.me] || {}) : res.aLeft); fieldRepair(f, mine0, rep);",
    "  if (res.anAtk) { rep.anAtk = res.anAtk; rep.anBrk = res.anBrk; rep.anForm = res.anForm; } if (AN_SG[x.mon]) try { anAfter(x, res, rep); } catch (e) { console.warn(e); } /* v900 */\n  f.n = Object.assign({}, f.allies || legionOn(f.arrive) ? (res.aByOwn[G.me] || {}) : res.aLeft); fieldRepair(f, mine0, rep);")
# the map: the beast's chains
rep("R.storm.rotation.y = t * .00002;", "R.storm.rotation.y = t * .00002; try { anChainsTick(R, t, T); } catch (e) { mapErr(e); } /* v900 */")
# the battle: the halves as paintings, their attacks
rep('if (q.role === "turret" || q.role === "station") { // rendered batteries', 'if (AN_BQ[q.k]) anbSq(ctx, b, q, i, cx, cy, W * .4 * clamp(zs, .8, 1.25), [W, H], t, T, d, b.lowFx, dying, dying ? clamp((T - b.deadAt[i]) / .5, 0, 1) : 0); /* v900 */\n    else if (q.role === "turret" || q.role === "station") { // rendered batteries')
rep("try { hcAtkDraw(ctx, b, scr, T, W, d, lo, t, H, mainCtx); } catch (e) {}", "try { hcAtkDraw(ctx, b, scr, T, W, d, lo, t, H, mainCtx); } catch (e) {} try { anAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {} /* v900 */")
rep("try { hcHush(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v893 the Hush */", "try { hcHush(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v893 the Hush */ try { anBack(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v900 Anima fills the field */")
rep("function bVsK(b, q) { if (!b || !q || bBeast(q.k)) return 1;", "function bVsK(b, q) { if (b && q && b.Q && anbInit(b)) return q.side === b.Q[b.anb.i].side ? .6 : .5; /* v900 small before Anima */ if (!b || !q || bBeast(q.k)) return 1;")
rep('Lr = (MIM_STA[q.k] ? W * MIM_STA[q.k] : q.role === "station" ? W * .24 : W * .12) * clamp(zs, .6, 1.25);', 'Lr = (MIM_STA[q.k] ? W * MIM_STA[q.k] : q.role === "station" ? W * .24 : W * .12) * clamp(zs, .6, 1.25) * (b.anb ? .55 : 1); /* v900 */')
rep('<img src="art/an/season_anima_banner.webp" alt="" loading="lazy"><span class="pncomp">', '<img src="art/an/${x.mon === "anupx" ? "anima_upper_manifestation" : x.mon === "aninfx" ? "anima_infernal_manifestation" : "season_anima_banner"}.webp" alt="" loading="lazy"><span class="pncomp">')
rep("function mimAtkAdd(b, v) {", R("p900_an_b.js").rstrip("\n") + "\nfunction mimAtkAdd(b, v) {")
open(p, "w", encoding="utf-8").write(s); print("ok")
