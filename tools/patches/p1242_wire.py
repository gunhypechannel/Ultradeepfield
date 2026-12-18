"""v1242 A CALMER SCREEN (owner: "clean our UI up ... avoid clutter and make the overall user experience fast and clean, simple").
1. One voice at a time: the Advisor's welcome-back card now waits for any open panel, the opening and cinematics, and it only greets
   (it listed rewards, the online-bonus timer and a button to Events, all of which now live in the gift icon). It appears only after
   30 minutes away and leaves after 8 s. Her face on the side shows a dot for unread lines, not a number.
2. One place for rewards: a gift icon in the top bar, only when something is ready, with the count. It opens "Ready to claim", one row
   per place (each event with rewards, quests, mastery), each row taking you straight there.
3. One status line at the bottom: an incoming call, a conversation, or the Battle for the Cube, whichever matters most, with a small
   chat button beside it; the chat line on its own only when nothing else is on (and never "chat opens online" while offline).
   The floating Feedback button shows only for the owner (players have it under Menu, Etc., Send feedback).
4. The "Events · My own 0 · Friendly 0 · Hostile 0 · Slots" row is hidden while all three are zero.
5. The game menu no longer repeats the bottom tabs (Quest, Message, Events, Overview, Galaxy, Fleet, Alliance).
6. The galaxy's layer names (L1 The Rim … L6 The Core) show when you zoom or open the map, for 2.5 s, and in the layer view; they
   no longer sit on top of the world names all the time.
7. The base's log line shows only while it is news (20 s) and then fades.
9. Boss and Titan fights: the Advisor's live lines (a boss's signature moves, the Titans' calls) play during the fight again. They were
   routed to the calm-moment queue, which waits for no battle on screen, so they never played in the fight and were dropped afterwards.
8. Notices: one at a time (the rest wait their turn, at most four), and two about the same thing become one card."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1242;", s); assert k == 1
# 1 the welcome-back card
rep('function advWelcome() { try { if (G.wbDone || !S || !S.intro || tutOn() || battle || advFilming() || $("#adv") || $("#celeb")) return; G.wbDone = 1;',
    'function advWelcome() { try { if (G.wbDone || !S || !S.intro || tutOn() || battle || advFilming() || $("#adv") || $("#celeb") || sheet || G.cineOn || document.querySelector("#opn.on, #cine, #chr.on")) return; G.wbDone = 1; /* v1242 waits for panels and films */')
rep('if (!n && away < 30 * 60e3) return;', 'if (away < 30 * 60e3) return; /* v1242 a greeting after a real absence; rewards live in the gift icon */')
rep('${n ? `<ul>${rows.join("")}</ul>` : ""}${nx ? `<div class="wbob">⏱ Online bonus: next reward in ${obLabel(Math.max(1, nx[0] - m))}</div>` : ""}', '')
rep('<div class="wbbt">${n ? `<button class="btn amber sm" data-act="wbGo">🎁 ${n} ready in Events</button>` : ""}<button class="btn ghost sm" data-act="wbX">${n ? "Later" : "Thanks"}</button></div>',
    '<div class="wbbt"><button class="btn ghost sm" data-act="wbX">Thanks</button></div>')
rep('G.wbT = setTimeout(() => { const x = $("#wback"); if (x) x.remove(); advBadge(); }, 22000);', 'G.wbT = setTimeout(() => { const x = $("#wback"); if (x) x.remove(); advBadge(); }, 8000);')
# 4 the empty events row
rep(': `<button class="evbar" data-act="nav" data-v="fleets">', ': own + friendly + hostile === 0 ? "" : `<button class="evbar" data-act="nav" data-v="fleets">')
# 3 one status line
rep('${callBand()}${cubeBand()}${convBand()}${banner}`);', '${trayOne(banner, un)}`);')
# 5 the menu without the bottom tabs
rep('${gi("nav", ic2(MI.q), "Quest", questsReady(), \'data-v="quests"\')', '${""')
rep('${gi("nav", ic2(NAVI.mail), "Message", (() => { try { return mailUnread(); } catch (e) { return 0; } })(), \'data-v="mail"\')}', '')
rep('${gi("events", \'<span style="color:var(--amber);font-size:21px;line-height:1">★</span>\', "Events", eventsBadge(), "")}', '')
rep('<div class="gm-list">${gl("nav", ic2(NAVI.base), "Overview", \'data-v="base"\')}${gl("nav", ic2(NAVI.galaxy), "Galaxy", \'data-v="galaxy"\')}</div>', '')
rep('${gl("nav", ic2(NAVI.fleets), "Fleet", \'data-v="fleets"\')}', '')
rep('${gl("allyOpen", ic2(MI.wings), "Alliance", "", helpN)}', '')
# 6 layer names
rep('if (W.cam.dist > 110 || vmodeNow() === "layer") for (const L of LAYERS) {', 'const lyrOn = vmodeNow() === "layer" || lyrShow(W); if (lyrOn) for (const L of LAYERS) {')
rep('{ V3.set(WELL_R * .71, 0, WELL_R * .71); V3.project(W.camera); if (V3.z < 1) label("L6 · THE CORE · GRAVITY WELL"', 'if (lyrOn) { V3.set(WELL_R * .71, 0, WELL_R * .71); V3.project(W.camera); if (V3.z < 1) label("L6 · THE CORE · GRAVITY WELL"')
# 7 notices
rep('  const el = document.createElement("div"); el.className = "toast " + kind; el.textContent = msg; el.dataset.k = k; box.appendChild(el);\n  setTimeout(() => el.remove(), 3800);',
    '''  /* v1242 two notices about the same thing become one card; one plain notice at a time, the rest wait their turn (four at most) */
  const sj = toastSubj(msg); if (sj) for (const c of box.querySelectorAll(".toast:not(.rmd)")) if (c.dataset.sj === sj && c.dataset.pf) { const pf = toastPf(msg); if (pf && !c.dataset.pf.includes(pf.replace(/^\\S+\\s/, ""))) { c.dataset.pf += " · " + pf.replace(/^\\S+\\s/, ""); c.textContent = c.dataset.pf + ": " + sj; } clearTimeout(+c.dataset.tm); c.dataset.tm = setTimeout(() => toastDone(c), 3800); return; }
  if (box.querySelector(".toast:not(.rmd)")) { G.toastQ = (G.toastQ || []).filter(q => q[0] !== msg).concat([[msg, kind]]).slice(-4); return; }
  const el = document.createElement("div"); el.className = "toast " + kind; el.textContent = msg; el.dataset.k = k; if (sj) { el.dataset.sj = sj; el.dataset.pf = toastPf(msg); } box.appendChild(el);
  el.dataset.tm = setTimeout(() => toastDone(el), 3800);''')
rep('function toast(msg, kind = "info") {', '''const toastSubj = m => { const i = String(m).indexOf(": "); return i > 0 ? String(m).slice(i + 2) : ""; }, toastPf = m => { const i = String(m).indexOf(": "); return i > 0 ? String(m).slice(0, i) : ""; };
function toastDone(el) { try { el.remove(); const q = G.toastQ || []; if (q.length) { const [m, k] = q.shift(); setTimeout(() => toast(m, k), 250); } } catch (e) {} }
function toast(msg, kind = "info") {''')
# 2 the gift icon and its sheet
rep('<button class="bag" data-act="invOpen"', '${giftBtn()}<button class="bag" data-act="invOpen"')
rep('gnn: () => gnnHTML(),', 'gnn: () => gnnHTML(), claimhub: () => giftHTML(),')
rep('/* ---------- views ---------- */', r'''/* v1242 one place for everything that is ready to claim */
function giftRows() { const R = []; if (!S) return R; try {
    for (const e of EVS) { const c = evCount(e[0]); if (c > 0) R.push([e[2], e[1], c, "giftEv", e[0]]); }
    const lg = loginState().claimed ? 0 : 1, so = (() => { const s = soloState(); return SOLO_TIERS.filter(([need], i) => s.pts >= need && !s.claimed.includes(i)).length; })(), mr = masteryReady() || 0, q = Math.max(0, questsReady() - lg - so - mr);
    if (q) R.push(["✓", "Quests", q, "giftQ", ""]); if (mr) R.push(["⬡", "Mastery", mr, "giftM", ""]); } catch (e) {} return R; }
const giftN = () => giftRows().reduce((a, r) => a + r[2], 0);
function giftBtn() { const n = tutOn() ? 0 : giftN(); return n ? `<button class="bag gift" data-act="giftOpen" aria-label="${n} reward${n > 1 ? "s" : ""} ready to claim"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/></svg><i>${n > 99 ? "99+" : n}</i></button>` : ""; }
function giftHTML() { const R = giftRows(); return `<div class="hd"><div><div class="chapter" style="color:var(--amber)">Rewards</div><h2>Ready to claim</h2><p class="note">${R.length ? "Tap a row to go straight there." : "Nothing waiting right now."}</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="gfl">${R.map(([ic, n, c, a, v]) => `<button class="gfr" data-act="${a}" data-v="${v}"><span class="gfi">${ic}</span><b>${esc(n)}</b><i>${c}</i><span class="gfg">›</span></button>`).join("")}</div>`; }
setTimeout(() => { try { Object.assign(ACT, { giftOpen: () => openSheet({ type: "claimhub" }), giftEv: d => { closeSheet(); openSheet({ type: "events" }); evState().ev = d.v; renderSheet(); }, giftQ: () => { closeSheet(); ACT.nav({ v: "quests" }); }, giftM: () => { closeSheet(); ACT.mastery({}); } }); SHEET_NAME.claimhub = "Ready to claim"; } catch (e) {} }, 0);
/* v1242 one status line: a call, a conversation or the Cube battle, whichever matters most, with chat beside it; chat alone otherwise (online) */
function trayOne(banner, un) { const b = [callBand(), convBand(), cubeBand()].filter(Boolean), chatOn = G.mode === "online" || un;
  return b.length ? `<div class="trow">${b[0]}${chatOn ? `<button class="chatmini" data-act="chat" aria-label="Open global chat">💬${un ? `<i class="tb">${un > 9 ? "9+" : un}</i>` : ""}</button>` : ""}</div>` : chatOn ? banner : ""; }
/* v1242 the layer names: when you zoom or open the map, for 2.5 s */
function lyrShow(W) { const d = W.cam.dist, t = performance.now(); if (W.lyrD == null || Math.abs(d - W.lyrD) / W.lyrD > .04) { W.lyrD = d; W.lyrT = t + 2500; } return d > 110 && t < (W.lyrT || 0); }
setInterval(() => { try { document.body.classList.toggle("udfown", !!duelOwner()); } catch (e) {} }, 3000);
document.head.insertAdjacentHTML("beforeend", `<style>
body:not(.udfown) #fbBtn{display:none!important}
#advlogb b{font-size:0!important;min-width:11px!important;width:11px;height:11px!important;padding:0!important;top:0!important;right:0!important}
.gfl{display:flex;flex-direction:column;gap:8px;margin-top:6px}.gfr{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;border:1px solid #e9b85a55;background:linear-gradient(90deg,#211808cc,#0d1522cc);color:#f3e7cf;font:600 15px var(--f-display,sans-serif);text-align:left;cursor:pointer}
.gfr b{flex:1;font-weight:600}.gfr i{font-style:normal;min-width:24px;height:24px;border-radius:12px;background:#ff4d6a;color:#fff;display:grid;place-items:center;font-size:12.5px;padding:0 6px}.gfi{width:26px;text-align:center;color:var(--amber);font-size:18px}.gfg{opacity:.6;font-size:20px}
.trow{display:flex;align-items:stretch;gap:6px}.trow>:first-child{flex:1;min-width:0}.chatmini{position:relative;flex:none;width:44px;border-radius:10px;border:1px solid #2a6f8f;background:rgba(7,24,38,.85);color:#cfe3ec;font-size:17px;cursor:pointer}.chatmini .tb{position:absolute;top:-5px;right:-5px}
.bag.gift{color:#ffcf6a}
.sheet .evx-claim{bottom:calc(60px + env(safe-area-inset-bottom,0px))}
.evx-claim:has(.btn[disabled]){position:static}
@media (max-width:600px){.evs-hero{min-height:104px}.evk-hero{padding:10px 14px 10px}.evs-medal{transform:scale(.72);transform-origin:0 100%;margin-right:-20px}.evs-adv .evs-face{width:48px;height:60px}.evs-adv .evs-say{padding:7px 10px;gap:5px;font-size:13.5px}.evx-hero .vpart{aspect-ratio:5.4/1}}
</style>`);
/* ---------- views ---------- */''')
# 3b the base's log line: only while it is news (20 s), then it fades; a new player still gets the first hint
rep('<div class="ticker" aria-live="polite">${last.map(l => `<div class="${l.kind}"><time>${ago(l.t)}</time> ${esc(l.msg)}</div>`).join("") || "<div>Welcome, Commander. Tap a building to upgrade it.</div>"}</div>',
    '<div class="ticker" aria-live="polite">${last.filter(l => now() - l.t < 20000).map(l => `<div class="${l.kind} tkn"><time>${ago(l.t)}</time> ${esc(l.msg)}</div>`).join("") || (last.length ? "" : "<div>Welcome, Commander. Tap a building to upgrade it.</div>")}</div>')
rep('.trow{display:flex;', '.ticker .tkn{animation:tkfade 1.2s ease 14s forwards}@keyframes tkfade{to{opacity:0;visibility:hidden}}\n.trow{display:flex;')
# 9 the Advisor's lines in boss and Titan fights: her live lines (sbSay: boss signature moves, the Titans' calls) went to the calm-moment
#   queue, which never plays while a battle is on screen, so they were held until after the fight and then dropped. In a battle they now play at once.
rep('if (tutOn() || advTapped() || G.advPass) return base(line, force); /* a reply to what you just did */',
    'if (tutOn() || advTapped() || G.advPass || (battle && force === 1)) return base(line, force); /* a reply to what you just did; v1242 and her live lines in a fight */')
open(p, "w").write(s); print("p1242 ok")
