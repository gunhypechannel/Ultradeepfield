"""v1327 Alliance gifts open again, and shared replays put the boss far and your fleet near.
Gifts (owner: "Alliance gifts not opening"): every alliance gift's Open button (Events > Alliance Gifts, Alliance > Gifts > Victory gifts)
calls ACT.giftOpen with the gift's id, but v1242 re-used the name giftOpen for the HUD's gift button and replaced the action after load,
so tapping Open showed the "Ready to claim" list instead of opening the gift (only "Open all" worked). giftOpen now opens the gift when
it is given an id and the Ready-to-claim list otherwise. A claim is now kept with the gift's time, so a gift id used again later (the
Cube battle's "cw<week>" gift after the fortnight renumbering) is not taken as already opened; each gift still pays out exactly once.
The Ready-to-claim row "Alliance Gifts" (and the other daily rows) now lands on Events > Daily Rewards' Rewards list at that section,
not on the How to Play page.
Replays (owner: "when I send a battle to a friend of me attacking orbital devourer that battle is flipped, we want the orbital devourer
to be further and for our fleet our allies fleet to be closer to us"): rp1_side.js bt27Flip decides which side is near: a viewer in the
fight sees their own side near; otherwise a world boss, monster, Cube or other non-player side is always far and the players near, and a
shared PvP fight is seen from the sharer's side (else the attacker's). The panels and the anchored layout follow the same side."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1327;", s); assert k == 1
rep('Object.assign(ACT, { giftOpen: () => openSheet({ type: "claimhub" }),',
    'Object.assign(ACT, { giftOpen: (o => d => d && d.id && o ? o(d) : openSheet({ type: "claimhub" }))(ACT.giftOpen), /* v1327 an alliance gift\'s Open (with its id) opens it again */')
# the Ready-to-claim row for a daily reward (Alliance Gifts among them) lands on the Rewards list, at that section, not on How to Play
rep('giftEv: d => { closeSheet(); openSheet({ type: "events" }); evState().ev = d.v; renderSheet(); },',
    'giftEv: d => { closeSheet(); openSheet({ type: "events" }); const E = evState(); E.ev = d.v; if (EVX_DAILY.some(e => e[0] === d.v)) { S.evHow = S.evHow || {}; S.evHow.rw = 1; E.evTab = "ov"; } renderSheet(); if (d.v === "gifts") setTimeout(() => { const s = document.querySelector(\'.evc[data-ev="gifts"]\'); if (s) s.scrollIntoView({ block: "center" }); }, 150); }, /* v1327 */')
# a claim is kept with the gift's time: claimed when the stored value is that time (or the old flag 1)
rep("const T = now(), got = S.giftC || {}; return Object.entries(a.gifts || {}).filter(([id, g]) => g.at > T - 864e5 && !got[id])",
    "const T = now(), got = S.giftC || {}; if (!S.giftCv) S.giftCv = T; /* v1327 claims before this version were kept as 1 */ return Object.entries(a.gifts || {}).filter(([id, g]) => g && GIFT_T[g.t] && g.at > T - 864e5 && !(got[id] === 1 ? g.at < S.giftCv + 3 * 864e5 : got[id] === g.at))")
rep("giftOpen: d => act(() => { const a = myAlly(), g = a && (a.gifts || {})[d.id]; if (!g || (S.giftC || {})[d.id]) return; S.giftC = S.giftC || {}; S.giftC[d.id] = 1;",
    "giftOpen: d => act(() => { const a = myAlly(), g = a && (a.gifts || {})[d.id]; if (!g || !giftsOpen().some(([i]) => i === d.id)) return; S.giftC = S.giftC || {}; S.giftC[d.id] = g.at; /* v1327 */")
rep("giftAll: () => act(() => { const list = giftsOpen(); S.giftC = S.giftC || {}; for (const [id, g] of list) { S.giftC[id] = 1;",
    "giftAll: () => act(() => { const list = giftsOpen(); S.giftC = S.giftC || {}; for (const [id, g] of list) { S.giftC[id] = g.at; /* v1327 */")
# the replay's near side
rep('battle.flip = !battle.notMine && !!mine && mine.side === "a";', 'battle.flip = bt27Flip(battle, R, r, mine); /* v1327 */')
rep('low = vert ? (ca[1] <= cd[1] ? "a" : "d") : (ca[0] <= cd[0] ? "a" : "d");', 'low = vert ? (ca[1] <= cd[1] ? "a" : "d") : bt27Low(b, Q, ca[0] <= cd[0] ? "a" : "d"); /* v1327 the near side on the left */')
# the "you" tag on the panels: the side you have ships on (a report shared with you by the commander who attacked you was marked as yours)
rep('const youA = !(r.kind === "defense" || r.kind === "raid"),', 'const youA = (() => { const m = b.Q.find(q => q && q.own === G.me); return m ? m.side === "a" : !(r.kind === "defense" || r.kind === "raid"); })(), /* v1327 */')
rep('r.kind === "defense" || r.kind === "raid" ? r.dName + " (You)" :', '(r.kind === "defense" || r.kind === "raid") && !b.notMine ? r.dName + " (You)" : (r.kind === "defense" || r.kind === "raid") && r.shBy && G.players[r.shBy] && b.Q.some(q => q && q.side === "d" && q.own === r.shBy) ? `${r.dName} (${nameOf(r.shBy)})` : /* v1327 a shared defence is not "you" */')
a = "function pnFight(x, f) {"
rep(a, open(os.path.join(D, "rp1_side.js")).read() + "\n" + a)
open(p, "w").write(s); print("p1327 ok")
