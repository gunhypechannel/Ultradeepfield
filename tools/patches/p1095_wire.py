"""v1095 (owner: "Build it all", approving the story and script pass at claude.ai/artifact/2AXPNZoZfPXLZQB3zSuwXT)
* 25 existing lines rewritten (films: every ending names its seal, Chapter 3 and 9 seal-count fixes, the Proto-Molecule descent line;
  Architect logs: the Leviathan as the Wall's keeper, where the proto-molecule came from, Ifryx no longer "one last time"; Hale's
  Firstborn count; the Brood Matriarch on Wednesday; the Cube victories blame the Collective, not the Hive; the Events intro).
* Nivalor and Vorakh get a story each (STORY 27, 28): Keeper Varn and Captain Hale's transmissions while he is awake, his Architect log
  in the Archives, and a held or cracked closing line; the Advisor's live, fall and remembered lines.
* The Cube and its Throne: the Advisor says the Throne rides with the Cube when the battle begins, and who holds the Regent's seat; the
  claim toast says two weeks (it said "this month").
* Xeno Sanctuary lines: first pet, care streak, Bloom Sunday, the featured species, a five-heart creature, visiting a dome, our dome in
  the weekly top three. Boss victories get three lines.
* Lines play as text until their new recordings are installed (voice keys follow the text).
* GAME_V 1095."""
import sys, re, json
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from p1095_pairs import P, NEWS, BOSS_W, ST27, ST28
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1095;", s); assert k == 1
for o, nw, sp in P:
    c = s.count(o); assert c >= 1, o[:80]; s = s.replace(o, nw)
rep('"boss": {"w": []', '"boss": {"w": ' + json.dumps(BOSS_W))
rep('ARCH_CAT.push(["alog"', 'STORY[27] = ' + json.dumps(ST27) + '; STORY[28] = ' + json.dumps(ST28) + '; ARCH_CAT.push(["alog"')
rep('"♛ The Throne is yours this month, Regent."', '"♛ The Throne is yours for two weeks, Regent."; if (r && r.ok) try { advHolo(ADV_NEWS.cube_regent); } catch (e) {} 0 ? 0 : "x"')
s = s.replace('"♛ The Throne is yours for two weeks, Regent."; if (r && r.ok) try { advHolo(ADV_NEWS.cube_regent); } catch (e) {} 0 ? 0 : "x"', '(setTimeout(() => { try { advHolo(ADV_NEWS.cube_regent); } catch (e) {} }, 1500), "♛ The Throne is yours for two weeks, Regent.")')
rep('C.pets[id] = 1; dirty(); xs90Hearts', 'C.pets[id] = 1; if (!S.xs95p) { S.xs95p = 1; setTimeout(() => { try { advHolo(ADV_NEWS.xs_pet_first); } catch (e) {} }, 1600); } dirty(); xs90Hearts')
rep('function xs90MoodAdd(id, n) { const C = xs90Care(), cur = xs90Mood(id); C.mood[id] = { m: clamp(cur + n, 0, 5), t: Date.now() }; }',
    'function xs90MoodAdd(id, n) { const C = xs90Care(), cur = xs90Mood(id); C.mood[id] = { m: clamp(cur + n, 0, 5), t: Date.now() }; if (cur < 5 && cur + n >= 5 && !(S.xs95h = S.xs95h || {})[id]) { S.xs95h[id] = 1; setTimeout(() => { try { advHolo(ADV_NEWS.xs_happy); } catch (e) {} }, 2200); } }')
rep('if (R && st && st.rw', 'if (R) setTimeout(() => { try { advHolo(ADV_NEWS.xs_streak); } catch (e) {} }, 2500); if (R && st && st.rw')
rep('toast(`🏆 Your dome placed #${r.rank} last week: ◆${r.shards}.`, "ok");', 'toast(`🏆 Your dome placed #${r.rank} last week: ◆${r.shards}.`, "ok"); try { advHolo(ADV_NEWS.xs_top); } catch (e) {}')
rep('G.xsVisit = { n: r.n || "A commander",', 'setTimeout(() => { try { advHolo(ADV_NEWS.xs_visit); } catch (e) {} }, 2500); G.xsVisit = { n: r.n || "A commander",')
rep('function xs90HTML() {', 'function xs90HTML() { try { const day = new Date().toISOString().slice(0, 10), wk = Math.floor(now() / (7 * 864e5)); if (new Date().getUTCDay() === 0 && S.xs95b !== day) { S.xs95b = day; setTimeout(() => { try { advHolo(ADV_NEWS.xs_bloom); } catch (e) {} }, 1200); } else if (S.xs95f !== wk) { S.xs95f = wk; setTimeout(() => { try { advHolo(ADV_NEWS.xs_feat); } catch (e) {} }, 1200); } } catch (e) {}')
JS = r"""
/* ---------- v1095 the story pass: new Advisor lines, Nivalor and Vorakh's stories, the Cube's Throne ---------- */
setTimeout(() => { try { Object.assign(ADV_NEWS, """ + json.dumps(NEWS) + r"""); } catch (e) {} }, 0);
/* the Throne rides with the Cube: said after the Cube battle's opening line; and who holds the Regent's seat */
setTimeout(() => { try { const h0 = advHolo; advHolo = function (line, force) { const r = h0.apply(this, arguments); try { if (line && line === ADV_NEWS.cube_arrival) setTimeout(() => { try { h0(ADV_NEWS.cube_throne); } catch (e) {} }, 14000); } catch (e) {} return r; }; } catch (e) {}
  try { const tl = throneLoad; throneLoad = function () { const r = tl.apply(this, arguments); setTimeout(() => { try { const h = thrHold(); if (h && S.ally && h.aid && h.aid !== S.ally && S.thr95 !== h.mo) { S.thr95 = h.mo; dirty(); advHolo(ADV_NEWS.cube_regent_lost); } } catch (e) {} }, 4000); return r; }; } catch (e) {} }, 0);
/* Nivalor (STORY 27) and Vorakh (STORY 28): transmissions while he is awake, his Architect log, the close when it is over */
const PN95 = [["niv", 27], ["vor", 28]];
function pn95Tick() { try { if (!S || typeof pnState !== "function") return; const T = now(), P = pnState(T); S.story = S.story || {};
  for (const [k, c] of PN95) { const t = P.t && P.t[k], D = STORY[c]; if (!t || !D) continue; const id = "pn" + c + ":", seen = S.story[id + "aw"];
    if (t.live) { if (!seen) { S.story[id + "aw"] = T; dirty(); }
      const say = (j) => { const key = id + "chr" + j; if (S.story[key]) return; S.story[key] = 1; dirty(); const [who, l] = D.chr[j]; advLog(`📡 ${who}: ${l}`, "news"); toast(`📡 ${who} on the Lantern channel`, "win"); try { if (chrVo(l)) speak(l); } catch (e) {} };
      say(0); if (T - (S.story[id + "aw"] || T) > 36 * 3600e3) say(1);
      if (!S.story[id + "log"]) { S.story[id + "log"] = 1; dirty(); setTimeout(() => { try { archUnlock("q_" + c, 2); } catch (e) {} }, 21000); }
      if (t.hit && T - t.hit < 60000 && (!S.story[id + "lv"] || T - S.story[id + "lv"] > 3600e3)) { S.story[id + "lv"] = T; dirty(); try { advHolo(ADV_NEWS[k + "_live"]); } catch (e) {} } }
    if (seen && !S.story[id + "close"]) { const held = !!t.dead, over = held || (!t.live && T - seen > 3 * 864e5);
      if (over) { S.story[id + "close"] = held ? "held" : "cracked"; dirty(); const l = D.close[held ? 0 : 1]; advLog(l, "lore"); try { if (held) { advHolo(ADV_NEWS[k + "_fall"]); S.advMem = { k, at: now() }; setTimeout(() => { try { sbSay(l); } catch (e) {} }, 9000); } else sbSay(l); } catch (e) {} } } } } catch (e) {} }
setInterval(pn95Tick, 20000);
"""
rep("function xs3Close() {", JS + "\nfunction xs3Close() {")
open(p, "w", encoding="utf-8").write(s); print("ok v1095")
