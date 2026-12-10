"""v1089 (owner: merge the Throne War into the Cube fight, every other week): ONE event, the Battle for the Cube, every other weekend
(Friday 18:00 UTC for 48 hours; the next on Dec 18). The Throne War is retired as its own event; its two parts join the Cube:
* Cube assaults (the old Throne assaults): one battle against the Cube's guard every 30 minutes during the event, up to 100 points,
  for anyone who can't be there live. Each point counts as a minute of holding the Cube in the standings.
* The Regent: when the battle ends, the crowned alliance's leader claims the Regency and gives out the four titles (Warden of the Rim,
  Quartermaster, Herald, Exile) until the next battle. The crown's production bonus now lasts the two weeks between battles.
Server: throne_* RPCs keyed by the two-week Cube period (cube_period / cube_live). GAME_V 1089."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1089;", s); assert k == 1
rep('const evWeek = T => Math.floor((T - EV_BASE) / WEEK), evStart = w => EV_BASE + w * WEEK',
    'const evWeek = T => Math.floor((T - EV_BASE) / (2 * WEEK)), evStart = w => EV_BASE + w * 2 * WEEK /* v1089 every other weekend */')
rep('const thrLive = (T = now()) => new Date(T).getUTCDate() <= 3;', 'const thrLive = (T = now()) => evActive(T); /* v1089 the Cube assaults run during the Battle for the Cube */')
rep('function thrNext(T = now()) { const d = new Date(T); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + (d.getUTCDate() <= 3 ? 0 : 1), d.getUTCDate() <= 3 ? d.getUTCDate() : 1); }',
    'function thrNext(T = now()) { return evStart(evWeek(T) + 1); }')
rep('const thrEnd = (T = now()) => { const d = new Date(T); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 4); };', 'const thrEnd = (T = now()) => evStart(evWeek(T)) + EV_DUR;')
rep('function thrHold() { const h = THRS.st && THRS.st.hold; if (!h) return null; const d = new Date(now()), mo = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`; const [y, m] = h.mo.split("-").map(Number), [y2, m2] = mo.split("-").map(Number); return (y2 * 12 + m2) - (y * 12 + m) <= 1 ? h : null; }',
    'function thrHold() { const h = THRS.st && THRS.st.hold; if (!h || !/^P\\d+$/.test(h.mo || "")) return null; const w = evWeek(now()), hw = +h.mo.slice(1); return hw === w || hw === w - 1 ? h : null; }')
rep('if (S.ally && h.ally === S.ally) v += 5;', '/* v1089 the crown gives the alliance its production; the Regent\'s titles stay */')
rep('<div class="chapter">MONTHLY · THE CORE</div><h2>♛ The Throne War</h2><p class="note">On the first three days of every month alliances assault the Throne at the Core. The alliance with the most points holds it for the month: every member gets +5% production, and its leader, the Regent, gives out four titles.</p>',
    '<div class="chapter">EVERY OTHER WEEKEND · THE CUBE</div><h2>♛ Cube assaults &amp; the Regent</h2><p class="note">During the Battle for the Cube (every other Friday 18:00 UTC, for 48 hours) you can assault the Cube\'s guard once every 30 minutes, even when you can\'t be there live: each point counts as a minute of holding the Cube. When the battle ends, the crowned alliance\'s leader becomes Regent and gives out four titles until the next battle.</p>')
rep('>The Throne War needs the shared galaxy.</p>', '>Cube assaults need the shared galaxy.</p>')
rep('title: "The Throne War · assault"', 'title: "Cube assault"')
rep('dName: "The Throne\'s guard"', 'dName: "The Cube\'s guard"')
rep('t("throneOpen", "♛", "#ffd27a", "Throne War", th)', 't("throneOpen", "♛", "#ffd27a", "Cube Regent", th)')
rep("if (!live && S.ally && L.length && L[0].a === S.ally && (!h || h.mo !== (st.mo || \"\")) && myAlly() && myAlly().leader === G.me)",
    "if (!live && S.ally && (() => { try { const r = cubeResult(now()); return r && r.ranks && r.ranks[0] && r.ranks[0].aid === S.ally; } catch (e) { return false; } })() && (!h || h.mo !== (st.mo || \"\")) && myAlly() && myAlly().leader === G.me)")
# the standings: hold time plus assault points (a point = a minute)
rep('  const cur = nexusNow(T), pts = Object.assign({}, cur.points);\n  if (cur.holder && evActive(T)) pts[cur.holder] = (pts[cur.holder] || 0) + Math.max(0, T - cur.since);',
    '  const cur = nexusNow(T), pts = Object.assign({}, cur.points);\n  if (cur.holder && evActive(T)) pts[cur.holder] = (pts[cur.holder] || 0) + Math.max(0, T - cur.since);\n  try { if (typeof THRS !== "undefined" && THRS.st && THRS.st.mo === "P" + evWeek(T)) for (const x of THRS.st.board || []) pts[x.a] = (pts[x.a] || 0) + (+x.p || 0) * 60000; } catch (e) {} /* v1089 Cube assaults */')
rep('GLORY_GIVES = { 15: "+15% production and +10% fleet damage for a week', 'GLORY_GIVES = { 15: "+15% production and +10% fleet damage for two weeks')
s = s.replace('10: "+10% production for a week", 5: "+5% production for a week" }', '10: "+10% production for two weeks", 5: "+5% production for two weeks" }')
rep("+${r.bonus}% production until next week's battle", "+${r.bonus}% production until the next battle")
rep('The Battle for the Cube runs for 48 hours every weekend.', 'The Battle for the Cube runs for 48 hours every other weekend.')
s = s.replace('the Cube that every alliance fights for each weekend.', 'the Cube that every alliance fights for every other weekend.')
open(p, "w", encoding="utf-8").write(s); print("ok v1089")
