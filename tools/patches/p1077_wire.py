"""v1077 (owner: "Build it ALL"): competition
* Arena: register an arena fleet (a snapshot of your home warships; nothing is ever lost), then fight other commanders' arena fleets
  (8 a day). Ranked with Elo, divisions Bronze, Silver, Gold, Platinum and Judge's Gold, a weekly half-reset toward 1000 and a weekly
  reward by division. When fewer than six human rivals are near your rating, AI rivals (marked AI) fill the list.
* Alliance League: alliances score each week from arena wins (+3), seal patrols (+2) and Throne assaults (+2); AI alliances
  (marked AI) race them. Last week's final table pays everyone who scored: 1st ◆200, 2nd-3rd ◆100, 4th-10th ◆50, the rest ◆20.
* The Throne War: on the first three days of every month alliances assault the Throne at the Core (one assault every 30 minutes
  per commander, up to 100 points each). The top alliance's leader claims the Throne for the month: every member gets +5%
  production, and the Regent can give four titles to any commanders: Warden of the Rim (+5%), Quartermaster (+5%), Herald (+3%)
  or Exile (-5%).
* Three new tiles on the Commander page open them. Server: arena_*, league_*, throne_* tables and RPCs.
* GAME_V 1077."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1077;", s); assert k == 1

rep('${tl("settings", ic(MI.grid), "Save, sound and account")}',
    '${compTiles()}${tl("settings", ic(MI.grid), "Save, sound and account")}')
rep('(typeof sealHold === "function" ? sealHold() : 0)', '(typeof sealHold === "function" ? sealHold() : 0) + (typeof throneProd === "function" ? throneProd() : 0)')
rep('S.sealW[R.key] = (S.sealW[R.key] | 0) + 1; dirty();', 'S.sealW[R.key] = (S.sealW[R.key] | 0) + 1; dirty(); try { leagueAdd(2); } catch (e) {}')
rep("aetsaga: shAetSaga,", "aetsaga: shAetSaga, arena: shArena, league: shLeague, throne: shThrone,")

JS = r"""/* ---------- v1077 COMPETITION: the Arena, the Alliance League and the Throne War ---------- */
const COMP_ON = () => G.mode === "online" && window.udfArena;
function compTiles() { const t = (act, ic0, col, b, sm) => `<button class="ctile" style="--c:${col}" data-act="${act}"><span class="ctic">${ic0}</span><b>${b}</b><small>${sm}</small></button>`;
  const a = AR.me && AR.me.rating != null ? `${arenaDiv(AR.me.rating)[1]} · ${AR.me.rating}` : "Ranked fleet battles", th = thrLive() ? "● The war is on" : `Next war in ${ftime(thrNext() - now())}`;
  return t("arenaOpen", "⚔", "#ff7a5a", "Arena", a) + t("leagueOpen", "🏆", "#7dffa0", "Alliance League", S.ally ? "This week's table" : "Join an alliance to score") + t("throneOpen", "♛", "#ffd27a", "Throne War", th); }
/* --- the Arena --- */
const ARENA_DIV = [[1600, "Judge's Gold", "#ffd27a", 150], [1400, "Platinum", "#bfe8ff", 100], [1250, "Gold", "#ffcf5a", 70], [1100, "Silver", "#d8e2ee", 40], [0, "Bronze", "#d08a4a", 20]];
const arenaDiv = r => ARENA_DIV.find(d => r >= d[0]) || ARENA_DIV[4];
const AR = { me: null, list: null, t: 0, busy: 0 };
function arenaLoad(force) { if (!COMP_ON() || AR.busy) return; if (!force && Date.now() - AR.t < 45000 && AR.me) return; AR.busy = 1; AR.t = Date.now();
  Promise.all([window.udfArena.me(), window.udfArena.list()]).then(([m, l]) => { AR.me = m || {}; AR.list = Array.isArray(l) ? l : [];
    /* the weekly reward, for the division you finished last week in */ if (AR.me.wkNow != null) { if (S.arWk != null && AR.me.wkNow > S.arWk && S.arLastR != null && !(S.arPaid || {})[S.arWk]) { const d = arenaDiv(S.arLastR); S.arPaid = S.arPaid || {}; S.arPaid[S.arWk] = 1; grantRw({ shards: d[3] }, `Arena week reward · ${d[1]}`); toast(`⚔ Arena week over: you finished in ${d[1]}. ◆${d[3]}.`, "win"); }
      S.arWk = AR.me.wkNow; if (AR.me.rating != null) S.arLastR = AR.me.rating; dirty(); } }).catch(() => {}).finally(() => { AR.busy = 0; if (sheet && sheet.type === "arena") renderSheet(); }); }
function arenaFleetNow() { const o = {}; for (const k in S.ships) if (S.ships[k] > 0 && SH[k] && SH[k].atk > 0 && k !== "spyProbe" && k !== "ark") o[k] = Math.floor(S.ships[k]); return o; }
function arenaRivals() { const me = AR.me || {}, r0 = me.rating != null ? me.rating : 1000, L = (AR.list || []).map(x => Object.assign({}, x)), mine = me.fleet || arenaFleetNow();
  const day = Math.floor(Date.now() / 864e5), R = rnd(day * 7919 + 17); let i = 0;
  while (L.length < 6 && i < 12) { const b = BOTS[Math.floor(R() * BOTS.length)], sc = .7 + R() * .6, f = {}; for (const k in mine) f[k] = Math.max(1, Math.round(mine[k] * sc * (.8 + R() * .4)));
    if (!Object.keys(f).length) f.fighter = 20; L.push({ u: "00000000-0000-4000-8000-" + String(day % 1e6 * 10 + i).padStart(12, "0"), name: b.name, fleet: f, tech: null, rating: Math.max(0, Math.round(r0 + (R() - .5) * 180)), ai: 1 }); i++; }
  return L.sort((a, b) => b.rating - a.rating); }
function shArena() { const hd = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">RANKED</div><h2>⚔ The Arena</h2><p class="note">Your arena fleet against other commanders'. Nothing is ever lost here. 8 fights a day; the week ends Monday.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!COMP_ON()) return hd + `<p class="note">The Arena needs the shared galaxy. Sign in to fight.</p>`; arenaLoad();
  const me = AR.me; if (!me) return hd + `<p class="note">Loading…</p>`;
  const has = me.fleet && Object.keys(me.fleet).length, d = arenaDiv(me.rating != null ? me.rating : 1000), now0 = arenaFleetNow(), left = Math.max(0, 8 - (me.today | 0));
  const top = `<div class="arhd" style="--dc:${d[2]}"><div><small>DIVISION</small><b>${d[1]}</b></div><div><small>RATING</small><b>${me.rating != null ? me.rating : 1000}</b></div><div><small>RECORD</small><b>${me.w | 0}–${me.l | 0}</b></div><div><small>TODAY</small><b>${left}/8</b></div></div>
    <div class="ardivs">${ARENA_DIV.slice().reverse().map(x => `<span class="${x === d ? "on" : ""}" style="--dc:${x[2]}">${x[1]}<em>${x[0]}+ · ◆${x[3]}/wk</em></span>`).join("")}</div>`;
  const reg = `<div class="arreg"><span><b>Your arena fleet</b><small>${has ? `${fmt(sumShips(me.fleet))} ships registered` : "Not registered yet"}. Registering copies your home warships (${fmt(sumShips(now0))} now); they stay home.</small></span><button class="btn ${has ? "ghost" : "amber"} sm" data-act="arenaReg" ${sumShips(now0) ? "" : "disabled"}>${has ? "Update" : "Register"}</button></div>`;
  const rows = has ? arenaRivals().map((x, i) => { const dd = arenaDiv(x.rating); return `<div class="arrow"><span><b>${esc(x.name || "Commander")}${x.ai ? ' <i class="aitag">AI</i>' : ""}</b><small style="color:${dd[2]}">${dd[1]} · ${x.rating}</small><small>${fmt(sumShips(x.fleet || {}))} ships</small></span><button class="btn sm ${left ? "amber" : "ghost"}" data-act="arenaFight" data-i="${i}" ${left ? "" : "disabled"}>Fight</button></div>`; }).join("") : `<p class="note">Register your fleet to see your rivals.</p>`;
  return hd + top + reg + `<h2 class="sec">Rivals near your rating</h2><div class="arrows">${rows}</div>`; }
function arenaFight(i) { const me = AR.me, o = arenaRivals()[i]; if (!me || !me.fleet || !o) return; if ((me.today | 0) >= 8) return toast("That's all 8 arena fights for today.", "info");
  const A = stacksOf(me.fleet, techOf(null), G.me), D = stacksOf(o.fleet, o.tech && Object.keys(o.tech).length ? o.tech : techOf(null), "pduelD"), res = simulate(A, D), win = res.winner === "a";
  const rep = mkRep({ at: now(), kind: "attack", test: 1, title: `Arena · ${G.myName || "You"} vs ${o.name}`, aUids: [G.me], aName: (G.myName || "You") + " · Arena", dName: o.name + (o.ai ? " (AI)" : ""), lvl: 25, ptype: "gas", fortL: 0, start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  me.today = (me.today | 0) + 1; closeSheet(); playBattle(rep);
  window.udfArena.fight(o.u, win).then(r => { if (r && r.ok) { me.rating = r.rating; if (win) { me.w = (me.w | 0) + 1; leagueAdd(3); } else me.l = (me.l | 0) + 1; setTimeout(() => toast(`⚔ Arena ${win ? "victory" : "defeat"}: ${r.d >= 0 ? "+" : ""}${r.d} rating (${r.rating}).`, win ? "win" : "info"), 4000); } else if (r && r.why === "limit") toast("That's all 8 arena fights for today.", "info"); AR.t = 0; }).catch(() => {}); }
/* --- the Alliance League --- */
const LG_AI = ["Iron Covenant", "Nova Syndicate", "Rim Wardens", "Void Lancers", "Ember Fleet", "Lantern Watch"];
const LG = { b: null, prev: null, t: 0, busy: 0 };
function leagueAdd(p) { if (!COMP_ON() || !window.udfLeague || !S.ally) return; window.udfLeague.add(S.ally, p).catch(() => {}); }
function lgAI(wk, frac) { const R = rnd(wk * 104729 + 3); return LG_AI.map(n => ({ a: "ai:" + n, n, p: Math.round((30 + R() * 150) * frac), ai: 1 })); }
function lgWkFrac(wk, now0) { const w0 = (wk * 604800 + 345600) * 1000; return clamp((now0 - w0) / 604800e3, 0, 1); }
function lgRows(B, final) { if (!B) return []; const rows = (B.rows || []).map(x => ({ a: x.a, n: ((G.alliances || {})[x.a] || {}).name || "An alliance", tag: ((G.alliances || {})[x.a] || {}).tag, p: x.p })); return rows.concat(lgAI(B.wk, final ? 1 : lgWkFrac(B.wk, Date.now()))).sort((a, b) => b.p - a.p); }
function leagueLoad(force) { if (!COMP_ON() || !window.udfLeague || LG.busy) return; if (!force && Date.now() - LG.t < 45000 && LG.b) return; LG.busy = 1; LG.t = Date.now();
  window.udfLeague.board(null).then(b => { LG.b = b; return window.udfLeague.board((b.now | 0) - 1); }).then(pb => { LG.prev = pb; }).catch(() => {}).finally(() => { LG.busy = 0; if (sheet && sheet.type === "league") renderSheet(); }); }
const lgPay = rank => rank === 1 ? 200 : rank <= 3 ? 100 : rank <= 10 ? 50 : 20;
function shLeague() { const hd = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">WEEKLY</div><h2>🏆 Alliance League</h2><p class="note">Alliances score from arena wins (+3), seal patrols (+2) and Throne assaults (+2). The week ends Monday; everyone in a scoring alliance is paid by its final place.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!COMP_ON()) return hd + `<p class="note">The League needs the shared galaxy.</p>`; leagueLoad(); if (!LG.b) return hd + `<p class="note">Loading…</p>`;
  const rows = lgRows(LG.b, false), mineI = rows.findIndex(x => x.a === S.ally);
  const tbl = L => `<ol class="lgt">${L.slice(0, 12).map((x, i) => `<li class="${x.a === S.ally ? "me" : ""}"><span>${i + 1}. ${x.tag ? `[${esc(x.tag)}] ` : ""}${esc(x.n)}${x.ai ? ' <i class="aitag">AI</i>' : ""}</span><b>${x.p}</b></li>`).join("")}</ol>`;
  let pay = ""; if (LG.prev && S.ally) { const pr = lgRows(LG.prev, true), j = pr.findIndex(x => x.a === S.ally), wk = LG.prev.wk; if (j >= 0 && pr[j].p > 0) { const got = (S.lgPaid || {})[wk]; pay = `<div class="lgpay"><span><b>Last week: ${j + 1}${j === 0 ? "st" : j === 1 ? "nd" : j === 2 ? "rd" : "th"} place</b><small>${pr[j].p} points</small></span>${got ? "<em>◆ claimed</em>" : `<button class="btn amber sm" data-act="lgClaim" data-w="${wk}" data-r="${j + 1}">Claim ◆${lgPay(j + 1)}</button>`}</div>`; } }
  return hd + (S.ally ? `<p class="note">${mineI >= 0 ? `Your alliance is ${mineI + 1}${mineI === 0 ? "st" : mineI === 1 ? "nd" : mineI === 2 ? "rd" : "th"} this week.` : "Your alliance hasn't scored yet this week."}</p>` : `<p class="note">Join an alliance to score for it.</p>`) + pay + `<h2 class="sec">This week</h2>${tbl(rows)}` + `<p class="note">Rewards: 1st ◆200 · 2nd–3rd ◆100 · 4th–10th ◆50 · every other scoring alliance ◆20.</p>`; }
/* --- the Throne War: days 1-3 of every month (UTC) --- */
const THRS = { st: null, t: 0, busy: 0 };
const thrLive = (T = now()) => new Date(T).getUTCDate() <= 3;
function thrNext(T = now()) { const d = new Date(T); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + (d.getUTCDate() <= 3 ? 0 : 1), d.getUTCDate() <= 3 ? d.getUTCDate() : 1); }
const thrEnd = (T = now()) => { const d = new Date(T); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 4); };
const THR_T = { rim: ["Warden of the Rim", 5], quarter: ["Quartermaster", 5], herald: ["Herald", 3], exile: ["Exile", -5] };
function throneLoad(force) { if (!COMP_ON() || !window.udfThrone || THRS.busy) return; if (!force && Date.now() - THRS.t < 30000 && THRS.st) return; THRS.busy = 1; THRS.t = Date.now();
  window.udfThrone.state().then(s => { THRS.st = s; }).catch(() => {}).finally(() => { THRS.busy = 0; if (sheet && sheet.type === "throne") renderSheet(); }); }
function thrHold() { const h = THRS.st && THRS.st.hold; if (!h) return null; const d = new Date(now()), mo = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`; const [y, m] = h.mo.split("-").map(Number), [y2, m2] = mo.split("-").map(Number); return (y2 * 12 + m2) - (y * 12 + m) <= 1 ? h : null; }
function throneProd() { try { if (!S || G.mode !== "online") return 0; const now0 = Date.now(); if (!THRS.st || now0 - THRS.t > 600000) throneLoad(); const h = thrHold(); if (!h) return 0; let v = 0; if (S.ally && h.ally === S.ally) v += 5; const t = (h.titles || {})[G.me]; if (t && THR_T[t]) v += THR_T[t][1]; return v; } catch (e) { return 0; } }
function shThrone() { const T = now(), live = thrLive(T), hd = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">MONTHLY · THE CORE</div><h2>♛ The Throne War</h2><p class="note">On the first three days of every month alliances assault the Throne at the Core. The alliance with the most points holds it for the month: every member gets +5% production, and its leader, the Regent, gives out four titles.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!COMP_ON()) return hd + `<p class="note">The Throne War needs the shared galaxy.</p>`; throneLoad(); const st = THRS.st; if (!st) return hd + `<p class="note">Loading…</p>`;
  const h = thrHold(), L = st.board || [], nm = a => ((G.alliances || {})[a] || {}).name || "An alliance", nx = st.last ? st.last + 30 * 60e3 : 0;
  const stat = live ? `<div class="thlive"><b>● THE WAR IS ON</b><span>ends in <b data-end="${thrEnd(T)}">${ftime(thrEnd(T) - T)}</b></span></div>` : `<div class="thlive off"><b>Next war</b><span>in <b data-end="${thrNext(T)}">${ftime(thrNext(T) - T)}</b></span></div>`;
  const can = live && S.ally && (!nx || nx <= T);
  const btn = live ? (S.ally ? `<button class="btn amber wide" data-act="throneHit" ${can ? "" : "disabled"}>${can ? "⚔ Assault the Throne" : `Next assault in ${ftime(nx - T)}`}</button><p class="note">Each assault is a battle against the Throne's guard with your home warships (nothing is lost). Up to 100 points; one every 30 minutes.</p>` : `<p class="note">Join an alliance to fight for the Throne.</p>`) : "";
  const board = `<ol class="lgt">${L.length ? L.map((x, i) => `<li class="${x.a === S.ally ? "me" : ""}"><span>${i + 1}. ${esc(nm(x.a))}</span><b>${x.p}</b></li>`).join("") : "<li><span>No assaults yet this month.</span></li>"}</ol>`;
  let hold = ""; if (h) { const lead = h.leader === G.me, tl = h.titles || {}; hold = `<div class="thhold"><small>HOLDS THE THRONE · ${esc(h.mo)}</small><b>♛ ${esc(nm(h.ally))}</b><span>Regent: ${esc(nameOf(h.leader))}</span><div class="thtl">${Object.keys(THR_T).map(k => { const u = Object.keys(tl).find(x => tl[x] === k); return `<span>${THR_T[k][0]} (${THR_T[k][1] > 0 ? "+" : ""}${THR_T[k][1]}%): <b>${u ? esc(nameOf(u)) : "—"}</b></span>`; }).join("")}</div>${(tl[G.me] && THR_T[tl[G.me]]) ? `<p class="note">You carry the title <b>${THR_T[tl[G.me]][0]}</b>.</p>` : ""}${lead ? thrRegentHTML(tl) : ""}</div>`; }
  let claim = ""; if (!live && S.ally && L.length && L[0].a === S.ally && (!h || h.mo !== (st.mo || "")) && myAlly() && myAlly().leader === G.me) claim = `<button class="btn amber wide" data-act="throneClaim">♛ Claim the Throne for ${esc(nm(S.ally))}</button>`;
  return hd + stat + btn + claim + hold + `<h2 class="sec">This month's assaults</h2>${board}`; }
function thrRegentHTML(tl) { const cand = Object.keys(G.players || {}).filter(u => u !== G.me && !isBot(u)).sort((a, b) => ((G.players[b] || {}).score || 0) - ((G.players[a] || {}).score || 0)).slice(0, 15);
  return `<h2 class="sec">Give titles (Regent)</h2><div class="thcand">${cand.map(u => `<div class="refr"><span><b>${esc(nameOf(u))}</b><small>${tl[u] && THR_T[tl[u]] ? THR_T[tl[u]][0] : "No title"}</small></span><button class="btn ghost sm" data-act="throneTitle" data-u="${esc(u)}">Change</button></div>`).join("")}</div>`; }
function throneHit() { if (!thrLive() || !S.ally) return; const mine = arenaFleetNow(); if (!sumShips(mine)) return toast("You need warships at home to assault the Throne.", "warn");
  const pw = Math.max(1, Math.round(Math.sqrt(sumShips(mine)))), lvl = Math.min(30, 8 + Math.floor((myCmdLv() || 1) / 2)), D = stacksOf({ battleship: pw * 2, destroyer: pw * 3, fighter: pw * 18, plasma: Math.max(1, Math.round(pw / 2)) }, { mon: lvl }, "monster");
  const res = simulate(stacksOf(mine, techOf(null), G.me), D), d0 = sumShips(res.start.d || {}), dl = sumShips(res.dLeft || {}), pts = clamp(Math.round(10 + 90 * (d0 ? 1 - dl / d0 : 0)), 10, 100);
  const rep = mkRep({ at: now(), kind: "attack", test: 1, title: "The Throne War · assault", aUids: [G.me], aName: S.homeName + " Fleet", dName: "The Throne's guard", lvl, ptype: "gas", fortL: 0, alien: true, start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  closeSheet(); playBattle(rep);
  window.udfThrone.hit(S.ally, pts).then(r => { if (r && r.ok) { leagueAdd(2); setTimeout(() => toast(`♛ Throne assault: +${r.pts} points for your alliance.`, "win"), 4000); } else if (r && r.why === "wait") toast("Your next assault is ready in a few minutes.", "info"); THRS.t = 0; }).catch(() => {}); }
"""
anchor = "function shFriends() {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)

ACTS = """  arenaOpen: () => openSheet({ type: "arena" }), leagueOpen: () => openSheet({ type: "league" }), throneOpen: () => openSheet({ type: "throne" }),
  arenaReg: () => { const f = arenaFleetNow(); if (!sumShips(f) || !window.udfArena) return; const t = techOf(null), tt = {}; for (const k of ["weapons", "shields", "armor"]) if (t && t[k] != null) tt[k] = t[k];
    window.udfArena.set(G.myName || "Commander", f, tt, S.ally || "").then(() => { toast("⚔ Arena fleet registered.", "win"); arenaLoad(true); }).catch(() => toast("Couldn't reach the server.", "warn")); },
  arenaFight: d => arenaFight(+d.i),
  lgClaim: d => { const w = +d.w, r = +d.r; S.lgPaid = S.lgPaid || {}; if (S.lgPaid[w]) return; S.lgPaid[w] = 1; const n = lgPay(r); grantRw({ shards: n }, `Alliance League · week ${w}`); toast(`🏆 League reward: ◆${n}.`, "win"); dirty(); renderSheet(); },
  throneHit: () => throneHit(),
  throneClaim: () => { if (!window.udfThrone || !S.ally) return; window.udfThrone.claim(S.ally).then(r => { toast(r && r.ok ? "♛ The Throne is yours this month, Regent." : "The Throne can't be claimed right now.", r && r.ok ? "win" : "info"); throneLoad(true); }).catch(() => {}); },
  throneTitle: d => { const h = thrHold(); if (!h || h.leader !== G.me) return; const cur = (h.titles || {})[d.u] || "", ks = ["", "rim", "quarter", "herald", "exile"], nx = ks[(ks.indexOf(cur) + 1) % ks.length];
    window.udfThrone.title(d.u, nx).then(r => { if (r && r.ok) { h.titles = r.titles; renderSheet(); toast(nx ? `${nameOf(d.u)} is now ${THR_T[nx][0]}.` : `${nameOf(d.u)} no longer carries a title.`, "info"); } }).catch(() => {}); },
  nameSave: () => {"""
rep("  nameSave: () => {", ACTS)

CSS = """.arhd{flex-shrink:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.arhd div{display:grid;place-items:center;padding:10px 4px;border-radius:10px;background:#0a0f1c;border:1px solid rgba(160,180,220,.15)}.arhd small{font-size:.6rem;letter-spacing:.16em;opacity:.7}.arhd b{font-size:1.05rem}.arhd div:first-child b{color:var(--dc)}
.ardivs{flex-shrink:0;display:flex;gap:4px;overflow-x:auto;margin-bottom:10px}.ardivs span{flex:0 0 auto;display:grid;padding:6px 8px;border-radius:8px;border:1px solid rgba(160,180,220,.15);font-size:.74rem;color:var(--dc)}.ardivs span.on{border-color:var(--dc);box-shadow:0 0 10px color-mix(in srgb,var(--dc) 40%,transparent)}.ardivs em{font-style:normal;font-size:.62rem;opacity:.7;color:#cfe0ff}
.arreg,.lgpay{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:#0c1224;border:1px solid rgba(255,122,90,.3);margin-bottom:10px}.arreg span,.lgpay span{display:grid;min-width:0}.arreg small,.lgpay small{font-size:.74rem;opacity:.75}.lgpay em{font-style:normal;color:#ffd27a}
.arrows{display:grid;gap:6px;margin-bottom:12px}.arrow{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:#0a0f1c;border:1px solid rgba(160,180,220,.12)}.arrow span{display:grid;min-width:0}.arrow small{font-size:.72rem;opacity:.8}
.aitag{font-style:normal;font-size:.6rem;letter-spacing:.1em;padding:1px 5px;border-radius:4px;background:rgba(160,180,220,.18);color:#cfe0ff;vertical-align:middle}
.lgt{flex-shrink:0;list-style:none;margin:0 0 12px;padding:0;display:grid;gap:4px}.lgt li{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:#0a0f1c;font-size:.84rem}.lgt li.me{border:1px solid #7dffa0;background:#0c1a12}
.thlive{flex-shrink:0;display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:linear-gradient(120deg,#2a1d06,#120c02);border:1px solid #ffd27a;margin:8px 0}.thlive b{color:#ffd27a}.thlive.off{background:#0c1224;border-color:rgba(160,180,220,.2)}.thlive.off b{color:#cfe0ff}
.thhold{flex-shrink:0;display:grid;gap:4px;padding:12px 14px;border-radius:12px;background:#140f04;border:1px solid rgba(255,210,122,.4);margin:10px 0}.thhold small{letter-spacing:.2em;font-size:.62rem;color:#ffd27a}.thhold>b{font-size:1.15rem}.thtl{display:grid;gap:2px;font-size:.8rem;margin-top:4px}.thcand{display:grid;gap:6px}
</style></head><body>"""
i = s.find("</style></head><body>"); assert 0 < i < 100000
s = s[:i] + CSS + s[i + len("</style></head><body>"):]
open(p, "w", encoding="utf-8").write(s)
print("ok")
