"""v1190 THE EXCHANGE AND ROOM UPGRADES (owner: "allow players to buy more galactic selling slots, and find any other smart ways or boosts
we can sell", then "build it all, what is most logical and safe for our game").
Everything here costs Void Shards (◆), the same currency as the shop's speed-ups. Nothing here is loot: no item, cosmetic or power is
for sale, so every reward stays earn-only. Galactic Credits stay earned in battle only.
* Listing slots: buy up to 5 more (◆150 / 250 / 400 / 600 / 900), recorded by the server (xc_perk, xc_perk_slot), on top of the
  5 base slots and the up to 5 earned by sales.
* Featured listing (◆20): one of your listings goes to the top of the Market for 24 hours (xc_feature; 3 at a time), gold-framed.
* 14-day listing (◆10, paid only if the listing goes up).
* Vault: +10 places for ◆60 / 120 / 200 / 300 (30 → 70).
* Sanctuary room: +1 creature for ◆100 / 200 / 300 / 400 (up to +4).
* No forge speed-up: fusion is already instant, and adding waits only to sell skipping them would make the game worse.
GAME_V 1190."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1190;", s); assert k == 1
# 14 days in both duration rows
rep('[[24, "24 hours"], [72, "3 days"], [168, "7 days"]].map(', '[[24, "24 hours"], [72, "3 days"], [168, "7 days"], [336, "14 days ◆10"]].map(', 2)
# pay the 14-day fee only when the listing went up
rep('if (r && (r.ok || r.err === "dupe")) { S.xcOut = S.xcOut.filter(x => x !== o); toast(`Listed for ₵${fmt(pr)}.`, "win"); }',
    'if (r && (r.ok || r.err === "dupe")) { S.xcOut = S.xcOut.filter(x => x !== o); if (o.hours === 336 && r.ok) S.shards = Math.max(0, (S.shards || 0) - 10); toast(`Listed for ₵${fmt(pr)}.`, "win"); }')
rep('xcPost: async () => { const f = fsOf(), P0 = XC.pick; if (!P0) return;',
    'xcPost: async () => { const f = fsOf(), P0 = XC.pick; if (!P0) return; if ((XC.hours || 72) === 336 && (S.shards || 0) < 10) return toast("A 14-day listing costs ◆10.", "warn");')
# own listings: Feature button and badge
rep('''+ `<div class="xcbuy"><button class="btn ghost sm" data-act="xcCancel" data-id="${r.id}">Cancel</button></div>`).join("") || '<p class="note">Nothing listed. Your five slots are free.</p>'}</div>''',
    '''+ `<div class="xcbuy">${r.feat ? '<span class="xcfeat">★ Featured</span>' : `<button class="btn sm" data-act="xcFeat" data-id="${r.id}">${buyArmed("xf" + r.id) ? "Confirm ◆20" : "★ Feature ◆20"}</button>`}<button class="btn ghost sm" data-act="xcCancel" data-id="${r.id}">Cancel</button></div>`).join("") || '<p class="note">Nothing listed. Your slots are free.</p>'}</div>${xcPerkHTML()}''')
rep('XC.rows.map(r => xcCard(r.item, `<small>', 'XC.rows.map(r => (r.feat ? \'<span class="xcfeat xcfeatm">★ Featured</span>\' : "") + xcCard(r.item, `<small>')
rep('slots: "all five listing slots are in use"', 'slots: "all your listing slots are in use"')
# vault
rep('${V.items.length} / ${V.cap} places used.</p>', '${V.items.length} / ${V.cap} places used.</p>${xcVaultBuyHTML()}')
# sanctuary room
rep('xsCap = L => L ? Math.min(14, 2 + L) : 0;', 'xsCap = L => L ? Math.min(14, 2 + L) + xsRoomB() : 0;')
JS = r'''
/* ---------- v1190 the Exchange and room upgrades (◆ only, never loot) ---------- */
const XCP_SLOT = [150, 250, 400, 600, 900], XCP_VAULT = [60, 120, 200, 300], XS_ROOM = [100, 200, 300, 400];
const XCP = { p: null, t: 0, busy: 0 };
function xsRoomB() { try { return G.xsVisit ? 0 : clamp(S.xsRoom | 0, 0, XS_ROOM.length); } catch (e) { return 0; } }
async function xcPerkLoad(force) { if (!xcOn() || !window.udfXc.perkGet || XCP.busy || (!force && Date.now() - XCP.t < 20000)) return; XCP.busy = 1; XCP.t = Date.now(); try { XCP.p = await window.udfXc.perkGet(); } catch (e) {} XCP.busy = 0; if (sheet && sheet.type === "xc") renderSheet(); }
function xcPerkHTML() { if (!xcOn()) return ""; if (!XCP.p) { setTimeout(() => xcPerkLoad(true), 30); return ""; } const n = XCP.p.slots | 0, c = XCP_SLOT[n];
  return `<div class="mcard xcperk"><h3>Seller upgrades</h3><p class="note">Bought slots: <b>${n} / ${XCP_SLOT.length}</b>. They add to your 5 base slots and the slots you earn by selling. You have ◆${fmt(S.shards || 0)}.</p>
    ${c ? `<button class="btn amber wide" data-act="xcSlotBuy" ${(S.shards || 0) >= c ? "" : "disabled"}>${buyArmed("xslot") ? `Confirm: ◆${fmt(c)}` : `+1 listing slot · ◆${fmt(c)}`}</button>` : `<p class="note">All five bought slots are yours.</p>`}
    <p class="note">★ Feature a listing for ◆20 and it sits at the top of the Market for 24 hours, gold-framed (three at a time). A 14-day listing costs ◆10.</p></div>`; }
function xcVaultBuyHTML() { const V = xcVault(), n = Math.round((V.cap - 30) / 10), c = XCP_VAULT[n]; return c ? `<button class="btn ghost wide" data-act="xcVaultBuy" ${(S.shards || 0) >= c ? "" : "disabled"}>${buyArmed("xvault") ? `Confirm: ◆${fmt(c)}` : `+10 Vault places · ◆${fmt(c)}`}</button>` : ""; }
function xsRoomHTML() { const n = S.xsRoom | 0, c = XS_ROOM[n]; if (!xsLvl()) return ""; return `<div class="xsroom"><span>Room for ${xsCap(xsLvl())} creatures${n ? ` (${n} extra bought)` : ""}</span>${c ? `<button class="btn ghost sm" data-act="xsRoomBuy" ${(S.shards || 0) >= c ? "" : "disabled"}>${buyArmed("xsroom") ? `Confirm ◆${fmt(c)}` : `+1 room · ◆${fmt(c)}`}</button>` : ""}</div>`; }
{ const s0 = sanctCard; sanctCard = function () { const h = s0.apply(this, arguments); try { if (!G.xsVisit && xsLvl()) return xsRoomHTML() + h; } catch (e) {} return h; }; }
setTimeout(() => Object.assign(ACT, {
  xcSlotBuy: async () => { const n = (XCP.p && XCP.p.slots) | 0, c = XCP_SLOT[n]; if (!c || (S.shards || 0) < c) return; if (!armBuy("xslot", c)) return;
    try { const r = await window.udfXc.perkSlot(n + 1); if (r && r.ok) { S.shards -= c; vipAdd(c * 10); bump("shopBuys"); dirty(); flush(); XCP.p.slots = r.slots; toast(`+1 listing slot. You have ${r.slots} bought.`, "win"); xcLoad("list"); }
      else { if (r && r.slots != null) XCP.p.slots = r.slots; toast("Couldn't add the slot. Nothing was spent.", "warn"); } } catch (e) { toast("No answer from the Exchange. Nothing was spent.", "warn"); } renderSheet(); },
  xcFeat: async d => { if ((S.shards || 0) < 20) return toast("Featuring costs ◆20.", "warn"); if (!armBuy("xf" + d.id, 20)) return;
    try { const r = await window.udfXc.feature(+d.id); if (r && r.ok) { S.shards -= 20; vipAdd(200); dirty(); flush(); toast("★ Featured at the top of the Market for 24 hours.", "win"); }
      else toast(r && r.err === "max" ? "Three listings can be featured at a time." : r && r.err === "already" ? "It's already featured." : "Couldn't feature it. Nothing was spent.", "warn"); } catch (e) { toast("No answer from the Exchange. Nothing was spent.", "warn"); } xcLoad("list"); },
  xcVaultBuy: () => { const V = xcVault(), n = Math.round((V.cap - 30) / 10), c = XCP_VAULT[n]; if (!c || (S.shards || 0) < c) return; if (!armBuy("xvault", c)) return; act(() => { S.shards -= c; V.cap += 10; vipAdd(c * 10); bump("shopBuys"); }); toast(`The Vault holds ${V.cap} now.`, "win"); renderSheet(); },
  xsRoomBuy: () => { const n = S.xsRoom | 0, c = XS_ROOM[n]; if (!c || (S.shards || 0) < c) return; if (!armBuy("xsroom", c)) return; act(() => { S.shards -= c; S.xsRoom = n + 1; vipAdd(c * 10); bump("shopBuys"); }); toast(`Room for one more creature (${xsCap(xsLvl())}).`, "win"); renderSheet(); }
}), 0);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
CSS = '.xcfeat{display:inline-block;margin-right:auto;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;color:#2a1a00;background:linear-gradient(90deg,#ffd77a,#ffb340)}.xcfeatm{margin:6px 0 -4px 4px}.xcperk{margin-top:10px;border:1px solid rgba(255,200,110,.35)}.xsroom{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:6px 0;padding:8px 12px;border-radius:12px;background:rgba(120,200,255,.07);font-size:13px}'
rep('.xcbuy{display:flex;', CSS + '.xcbuy{display:flex;')
open(p, "w", encoding="utf-8").write(s)
