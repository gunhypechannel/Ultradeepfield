"""v868: Continuum and Carcinid fights given a voice; the Eternal Commander's phases as moments; the Continuum's own battle theme (see p868_fight.js)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
D = __file__.rsplit('/', 1)[0]
rep("const GAME_V = 867;", "const GAME_V = 868;")
rep("Object.assign(AWE, AWE_CRC);", "Object.assign(AWE, AWE_CRC);\n" + open(D + "/p868_fight.js", encoding="utf-8").read())
rep("  { const c = crcVoiceKey(ks); if (c) return c; } /* v705 */", "  { const c = cntVoiceKey(ks); if (c !== undefined) return c; } /* v868 */ { const c = crcVoiceKey(ks); if (c) return c; } /* v705 */")
rep('if (ks.some(k => CRC_U[k])) return "crc"; return null; }', 'if (ks.includes("cnest") && Math.random() < .6) return "crcnest"; /* v868 */ if (ks.some(k => CRC_U[k])) return "crc"; return null; }')
rep("try { cntAtkDraw(ctx, b, scr, T, W, H, d, t); cntPrimeFx(ctx, b, scr, T, W, H, d, t); cntDread(ctx, b, scr, T, W, H, d, t, lo); } catch (e) {} /* v856, v861 */",
    "try { cntAtkDraw(ctx, b, scr, T, W, H, d, t); cntPrimeFx(ctx, b, scr, T, W, H, d, t); cntDread(ctx, b, scr, T, W, H, d, t, lo); } catch (e) {} /* v856, v861 */ sigScan(b); /* v868 */")
rep("ctx.drawImage(rs, P.x - Lg * .15, P.y - Lg * .15, Lg * .3, Lg * .3); } } /* v867 their eyes stay lit */",
    "ctx.drawImage(rs, P.x - Lg * .15, P.y - Lg * .15, Lg * .3, Lg * .3); } } /* v867 their eyes stay lit */\n  try { cntCallTick(b, scr, them, us, T, sT); cntCallDraw(ctx, b, scr, them, geoL, T, d, W, H); } catch (e) {} /* v868 they speak */")
rep("bpm = 55 + 75 * (1 - f)", "bpm = 55 + 75 * (1 - f) + 22 * (b.kPhMax || 0)")
rep("const e = (t - sn[i]) / 1000, ph = cntEterPh(b, i); /* v858 its own clock */", "const e = (t - sn[i]) / 1000, ph = cntEterPh(b, i); /* v858 its own clock */ if (e >= 4) try { cntPhaseMoment(ctx, b, i, P, Lg, ph, T, t, W, H, d, rs); } catch (e2) {} /* v868 */")
rep("if (!alive && P && sn[i] != null && !b.kEDead) { b.kEDead = T;", "if (!alive && P && sn[i] != null && !b.kEDead) { b.kEDead = T; try { cntCall(b, i, \"die\", true); } catch (e) {} /* v868 */")
# the Continuum's own battle theme: plays while a fight with them is on screen, over every other theme
rep("function cubeWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; return", "function cubeWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready || cntWant()) return false; return")
for a in ["AU.cduck = AU.boss || AU.cube ? 0 : 1;", "AU.cduck = AU.conv || AU.boss ? 0 : 1;", "AU.cduck = AU.conv || AU.cube ? 0 : 1;"]:
    rep(a, a.replace("AU.cduck = ", "AU.cduck = AU.cnt || "))
rep("setInterval(() => { try { cubeTheme(); } catch (e) {} }, 1000);", """setInterval(() => { try { cubeTheme(); } catch (e) {} }, 1000);
/* v868 the Continuum's theme: cold, mechanical, a three-note brass motif (owner: "what else would make their fights feel special and dramatic", "yes build it all") */
function cntWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; return typeof battle !== "undefined" && !!battle && cntIn(battle) && !battle.done; } catch (e) { return false; } }
function cntTheme() { const c = AU.ctx; if (!c) return;
  if (!cntWant()) { if (AU.cnt) { const B = AU.cnt; AU.cnt = null; B.out.gain.setTargetAtTime(0, c.currentTime, .9); setTimeout(() => { try { if (!(AU.cnt && AU.cnt.el === B.el)) B.el.pause(); } catch (e) {} try { B.out.disconnect(); } catch (e) {} }, 4500); AU.cduck = AU.conv || AU.boss || AU.cube ? 0 : 1; applyAudio(); } return; }
  if (!AU.cnt) { let el = AU.cntEl; if (!el) { el = AU.cntEl = new Audio("music_cnt.mp3?v=868"); el.loop = true; el.preload = "auto"; try { AU.cntSrc = c.createMediaElementSource(el); } catch (e) { AU.cntSrc = null; } }
    const out = c.createGain(); out.gain.value = 0; out.connect(AU.master); if (AU.cntSrc) { try { AU.cntSrc.disconnect(); } catch (e) {} AU.cntSrc.connect(out); } try { el.currentTime = 0; } catch (e) {} el.play().catch(() => {}); AU.cnt = { out, el }; AU.cduck = 0; applyAudio(); }
  const vv = .12 * gainOf(AU.mv) / gainOf(50) * (AU.duck || 1); AU.cnt.out.gain.setTargetAtTime(vv, c.currentTime, AU.cnt.on ? .3 : 1.2); if (!AU.cntSrc) AU.cnt.el.volume = clamp(vv * 8, 0, 1); AU.cnt.on = 1;
  if (AU.cnt.el.paused && !AU.cnt.tried) { AU.cnt.tried = 1; AU.cnt.el.play().catch(() => { AU.cnt.tried = 0; }); } }
setInterval(() => { try { cntTheme(); } catch (e) {} }, 1000);""")
rep("function bossWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; if (cubeWant()) return false;", "function bossWant() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready) return false; if (cubeWant() || cntWant()) return false;")
# the tide's last word: Korvax, and the Abyssal Legion
rep("function crcCine(k) { if (document.getElementById(\"omcine\")) return;", open(D + "/p868_kor.js", encoding="utf-8").read() + "function crcCine(k) { if (document.getElementById(\"omcine\")) return;")
rep('rsurge: "Shipyard Surge" }', 'rsurge: "Shipyard Surge", legion: "Abyssal Legion" }')
rep("const C = st.b.cc; if (C && C.dead && !M.fin) { M.fin = 1; dirty();", "const C = st.b.cc; if (C && C.dead && !M.fin) { M.fin = 1; S.buffs = S.buffs || {}; S.buffs.legion = { until: Math.max(T, (S.buffs.legion || {}).until || 0) + LEGION_D }; /* v868 */ dirty();")
rep('w.addEventListener("click", () => { if (n < q.length) n = q.length - 1; else { w.classList.add("out"); setTimeout(() => w.remove(), 600); } }); }',
    'w.addEventListener("click", () => { if (n < q.length) n = q.length - 1; else { w.classList.add("out"); setTimeout(() => w.remove(), 600); if (k === "fin") setTimeout(() => { try { crcCine("kor"); } catch (e) {} }, 1000); /* v868 Korvax */ } }); }')
rep("try { if (document.body.contains(w)) sbSay(CRC_SAY[\"cine_\" + k]); } catch (e) {}", "try { if (document.body.contains(w) && CRC_SAY[\"cine_\" + k]) sbSay(CRC_SAY[\"cine_\" + k]); } catch (e) {}")
rep("simulate(stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl)), xStacks(x))", "simulate(stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl), legionStacks(x.lvl, f.arrive)), xStacks(x)) /* v868 the Abyssal Legion */")
rep("f.n = Object.assign({}, f.allies ? (res.aByOwn[G.me] || {}) : res.aLeft); fieldRepair(f, mine0, rep); repairDocks(rep, lossesOf(mine0, f.n));", "f.n = Object.assign({}, f.allies || legionOn(f.arrive) ? (res.aByOwn[G.me] || {}) : res.aLeft); fieldRepair(f, mine0, rep); repairDocks(rep, lossesOf(mine0, f.n));")
open(p, "w", encoding="utf-8").write(s); print("ok")
