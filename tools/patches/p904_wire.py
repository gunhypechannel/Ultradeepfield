"""v904: The Neverending Punishment, phase 4: the Breaking of Eternity (the live event, its six phases, the seven Conduits of Punishment,
the Astral Heart, three endings that stay on the map, titles), the awakened Anima sculpted from the left-hand painting, and Anima brought
to life: the glyph prison, light along his chains, flame and embers, the beast's surge and hyper beam on the map and in battle."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 903;", "const GAME_V = 904;")
rep("const PIRATES = PIRATES_ALL.filter", R("p904_an.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("AN_ALL, AN_SGX).filter(x => !monGone(x));", "AN_ALL, AN_SGX, AN_LVX).filter(x => !monGone(x));")
rep("function anSgLive(x, T, w) { const o = AN_SGB[x.sgk];", "function anSgLive(x, T, w) { { const L = anLv(T); if (L.on || (L.done && w === 8) || AN_SGB[x.sgk] && AN_SGB[x.sgk].lv) return anLvLive(x, T, L); } /* v904 */ const o = AN_SGB[x.sgk];")
rep("function anSgWin(x, rep, T) { const o = AN_SGB[x.sgk]; if (!o) return;", "function anSgWin(x, rep, T) { const o = AN_SGB[x.sgk]; if (!o) return; if (o.lv) return anLvWin(x, o, T); /* v904 */")
rep("function anSgLoot(x) { const o = AN_SGB[x.sgk] || {};", "function anSgLoot(x) { const o = AN_SGB[x.sgk] || {}; if (o.lv) return o.k === \"heart\" ? { frag: 40, judg: 3, cgold: 4 } : { frag: 20, judg: 1, temporal: 3 }; /* v904 */")
rep("function anSgInfo(x, T) { const o = AN_SGB[x.sgk], A0 = anAtkNow(T);", "function anSgInfo(x, T) { if ((AN_SGB[x.sgk] || {}).lv) return anLvInfo(x, T); /* v904 */ const o = AN_SGB[x.sgk], A0 = anAtkNow(T);")
rep("  for (const a of A) { a.atk *= ya.atk; a.sh *= ya.sh; } for (const d of D) { d.atk *= da.atk; d.sh *= da.sh; }", "  try { anLvMods(o, T, ya, da, tac); } catch (e) {} /* v904 */\n  for (const a of A) { a.atk *= ya.atk; a.sh *= ya.sh; } for (const d of D) { d.atk *= da.atk; d.sh *= da.sh; }")
rep('res.anForm = anWeek(T) >= 8 ? "a" : "s";', 'res.anForm = anAwake(T) ? "a" : "s"; /* v904 */')
rep("function anAfter(x, res, rep) { const o = AN_SGB[x.sgk]; if (!o) return; const M = anS();", "function anAfter(x, res, rep) { const o = AN_SGB[x.sgk]; if (!o) return; const M = anS(); { const L = anLv(now()); if (L.on) { M.lv = M.lv || {}; M.lv.fought = 1; if (anCat(now())) M.lv.cat = 1; const W = anWk(M, 8); W.lv = (W.lv || 0) + 1; if (o.ult != null && res.winner === \"a\") W.ult = (W.ult || 0) + 1; if (o.k === \"heart\" && res.winner === \"a\") W.hrt = (W.hrt || 0) + 1; dirty(); } } /* v904 */")
rep("const t = travelRaw(from, to, n, r, pct); return", "let t = travelRaw(from, to, n, r, pct); try { if (to && to.mon && AN_M[to.mon] && anLvNear(now())) t = Math.min(t, 12e4); } catch (e) {} /* v904 the prison's pull */ return")
rep("const anSgRegroup = x => anPrevOn() ? 6e4 :", "const anSgRegroup = x => anLvNear(now()) ? 45e3 /* v904 */ : anPrevOn() ? 6e4 :")
rep('function anBand(T) { try { if (!anLive(T)) return "";', 'function anBand(T) { try { if (!anLive(T)) return ""; { const L = anLv(T); if (L.on) return anLvBand(T, L); if (anWeek(T) === 8 && L.pre) return `<button class="omb fin anb anlvb" data-act="anOpen"><b>✦ THE BREAKING OF ETERNITY</b><span>Begins in <b data-end="${T + L.until}">${ftime(L.until)}</b></span></button>`; } /* v904 */')
rep("const showP = wk >= 5 && !(after && !anHeld()); R.p.visible = showP;", "const showP = wk >= 5 && !(after && !anHeld()) && !(anOut() === \"d\" && !anLv(T).on); R.p.visible = showP; try { anLvTick(W, R, t, T, showP); } catch (e) { mapErr(e); } /* v904 */")
rep('+ (siege ? anStrip(T) : "")', '+ (siege ? anStrip(T) : "") + (w === 8 || anOut() ? anLvHTML(T) : "") /* v904 */')
rep("function anNext(T) { const w = anWeek(T), M = anS(),", "function anNext(T) { { const n = anWeek(T) === 8 ? anLvNext(T) : null; if (n) return n; } /* v904 */ const w = anWeek(T), M = anS(),")
rep('<button class="btn" data-act="anUnchain">Chain it again</button></div>` : ""}', '<button class="btn" data-act="anUnchain">Chain it again</button></div>` : ""}${w === 8 ? `<div><button class="btn" data-act="anLvGo" data-k="1">Breaking: full 35 min</button><button class="btn" data-act="anLvGo" data-k="6">Breaking: 6× faster</button><button class="btn" data-act="anLvOff">Breaking: off</button></div>` : ""}')
rep('function anHeld() { try { const o = ((G.anDoc || {})["event/an"] || {}).out; return o !== "d"; } catch (e) { return true; } }', 'function anHeld() { try { return anOut() !== "d"; } catch (e) { return true; } } /* v904 */')
rep('<div class="anhero2 s${stage}"><img src="art/an/${w >= 8 ? "anima_awakened" : "anima_sealed"}.webp" alt="Anima"><div><b>${w >= 8 ? "Anima, the Neverending Punishment" : "Anima, the Eternal Prisoner"}</b><small>${w < 1 ? "A signal older than the stars." : w < 5 ? "Unseen. Only his chains are visible." : w >= 8 ? "Unbound." : ""}</small>', '<div class="anhero2 s${anAwake(T) ? 8 : Math.min(7, stage)}"><img src="art/an/${anAwake(T) ? "anima_awakened" : "anima_sealed"}.webp" alt="Anima"><div><b>${anAwake(T) ? "Anima, the Neverending Punishment" : "Anima, the Eternal Prisoner"}</b><small>${w < 1 ? "A signal older than the stars." : w < 5 ? "Unseen. Only his chains are visible." : anAwake(T) ? "Unbound." : "His last chain is straining."}</small>')
open(p, "w", encoding="utf-8").write(s); print("ok")
