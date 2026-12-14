"""v1188 TRADE SANCTUARY CREATURES (owner: "build it all", from the Sanctuary plan: list spare creatures on a market or gift them).
Server: xs_tr (migration xs_tr_creature_trading): xs_tr_list / browse / buy / cancel / gift / mine / collect.
* Every creature card has Trade: gift it to a friend (friends only, five a day), or list it on the Creature Market for Void Tokens
  (10 to 500, five listings at a time). It leaves your dome when it goes; a cancelled listing comes back.
* The Creature Market (in the Sanctuary): every commander's listings with species, quality, variant and shine; buy with Void Tokens.
  When yours sells, collect the tokens there. Gifts from friends wait there until you accept them into your dome.
* Prices are Void Tokens only, which are earned in play, never bought.
GAME_V 1188."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1188;", s); assert k == 1
rep('<div class="xscb">${xsCrExtra(c)}', '<div class="xscb">${xsCrExtra(c)}${G.xsVisit ? "" : `<button class="btn ghost sm" data-act="xsTrade" data-id="${c.id}">Trade</button>`}')
JS = r'''
/* ---------- v1188 creature trading ---------- */
const XTR = { br: null, mine: null, t: 0, busy: 0 };
const xtrOn = () => G.mode === "online" && window.udfXtr;
function xtrPack(c) { return { sp: c.sp, g: c.g | 0, pr: c.pr ? 1 : 0, tr: c.tr || "", rq: c.rq | 0, vr: c.vr | 0, sh: c.sh ? 1 : 0, vs: c.vs | 0 }; }
function xtrUnpack(d) { if (!d || !XS[d.sp] || XS[d.sp][3]) return null; return { id: "c" + (S.seq++), sp: d.sp, at: 1, g: clamp(+d.g || 0, 0, 2), pr: d.pr ? 1 : 0, tr: XS_TR[d.tr] ? d.tr : "", rq: clamp(+d.rq || 0, 0, 6), vr: clamp(+d.vr || 0, 0, 5), sh: d.sh ? 1 : 0, vs: +d.vs || 0 }; }
function xtrRoom() { const X = xsOf(); return X.hab.length + X.inc.filter(Boolean).length < xsCap(xsLvl()); }
function xtrName(d) { const q = XQ[clamp(+d.rq || 0, 0, 6)], v = XQ_V[clamp(+d.vr || 0, 0, 5)]; return `${d.sh ? "✨ " : d.pr ? "✦ " : ""}${xsName(d.sp)}`; }
function xtrSub(d) { const q = XQ[clamp(+d.rq || 0, 0, 6)], v = XQ_V[clamp(+d.vr || 0, 0, 5)]; return `<small style="color:${q[1]}">${q[0]}${+d.vr ? " · " + v[0] : ""}${d.sh ? " · Shiny" : ""}${d.pr ? " · Prismatic" : ""} · ${XS_GROW[clamp(+d.g || 0, 0, 2)][0]}</small>`; }
function xtrTake(id) { const X = xsOf(), i = X.hab.findIndex(c => c.id === id); if (i < 0) return null; const c = X.hab.splice(i, 1)[0]; if (X.comp === id) X.comp = ""; G.xsSel = (G.xsSel || []).filter(x => x !== id); dirty(); return c; }
async function xtrLoad(force) { if (!xtrOn() || XTR.busy) return; if (!force && Date.now() - XTR.t < 30000) return; XTR.busy = 1; XTR.t = Date.now();
  try { const [b, m] = await Promise.all([window.udfXtr.browse(), window.udfXtr.mine()]); XTR.br = Array.isArray(b) ? b : []; XTR.mine = m && m.list ? m : { list: [], gifts: [] }; } catch (e) {} XTR.busy = 0;
  if (sheet && sheet.type === "detail" && sheet.k === "sanct") renderSheet(); }
function xtrHTML() { if (!xtrOn()) return ""; if (!XTR.br) { setTimeout(() => xtrLoad(true), 50); return `<div class="xtr"><h3>Creature Market</h3><p class="note">Loading…</p></div>`; } setTimeout(() => xtrLoad(), 50);
  const M = XTR.mine || { list: [], gifts: [] }, card = (d, extra, by) => `<div class="xtrc" style="--c:${xsCol(d.sp)}"><img src="${xsImg(d.sp)}" alt="" loading="lazy" style="${+d.vr && XQ_V[+d.vr] && XQ_V[+d.vr][1] ? `filter:${XQ_V[+d.vr][1]}` : ""}"><div><b>${esc(xtrName(d))}</b>${xtrSub(d)}${by ? `<em>${esc(by)}</em>` : ""}</div>${extra}</div>`;
  return `<div class="xtr"><h3>Creature Market <small>Void Tokens only · you have ${VT}${fmt(S.vtok || 0)}</small></h3>
    ${M.gifts.length ? `<h4>Gifts for you</h4>${M.gifts.map(g => card(g.d, `<button class="btn amber sm" data-act="xtrGet" data-i="${g.id}">Accept</button>`, "from " + (g.an || nameOf(g.a)))).join("")}` : ""}
    ${M.list.length ? `<h4>Your listings</h4>${M.list.map(l => card(l.d, l.st === "sold" ? `<button class="btn amber sm" data-act="xtrCol" data-i="${l.id}">Collect ${VT}${l.p}</button>` : `<span class="xtrp">${VT}${l.p}</span><button class="btn ghost sm" data-act="xtrCan" data-i="${l.id}">Cancel</button>`)).join("")}` : ""}
    <h4>On the market <button class="btn ghost sm" data-act="xtrRef">↻</button></h4>${XTR.br.length ? XTR.br.map(l => card(l.d, `<button class="btn ${(S.vtok || 0) >= l.p ? "amber" : "ghost"} sm" data-act="xtrBuy" data-i="${l.id}" data-p="${l.p}"${(S.vtok || 0) >= l.p ? "" : " disabled"}>Buy ${VT}${l.p}</button>`, "from " + (l.an || nameOf(l.a)))).join("") : `<p class="note">Nothing listed right now. List a spare creature with Trade on its card.</p>`}</div>`; }
{ const s0 = sanctCard; sanctCard = function () { const h = s0.apply(this, arguments); try { if (!G.xsVisit && xsLvl()) return h + xtrHTML(); } catch (e) {} return h; }; }
function xtrOpen(id) { const X = xsOf(), c = X.hab.find(x => x.id === id); if (!c) return; if (!xtrOn()) return toast("Trading needs you to be online.", "warn"); G.xtrId = id; const d = xtrPack(c), fr = (S.friends || []).filter(u => !isBot(u));
  lkModal(`<div class="xtrm"><h3 class="lkh3">Trade ${esc(xtrName(d))}</h3>${xtrSub(d)}
    <h4>List on the Creature Market</h4><p class="note">Pick a price in Void Tokens. It leaves your dome while it is listed; cancel to bring it back.</p><div class="xtrps">${[10, 25, 50, 100, 200, 500].map(p => `<button class="btn ghost sm" data-act="xtrList" data-p="${p}">${VT}${p}</button>`).join("")}</div>
    <h4>Gift it to a friend</h4>${fr.length ? `<div class="lknwl">${fr.map(u => `<div><span><b>${esc(nameOf(u))}</b><small>Friend</small></span><button class="btn amber sm" data-act="xtrGift" data-u="${esc(u)}">Gift</button></div>`).join("")}</div>` : `<p class="note">Add friends (they accept) to give them creatures.</p>`}</div>`, "xtrmd"); }
const xtrErr = { many: "Five listings at a time: cancel or wait for one to sell.", price: "Pick a price from 10 to 500.", friend: "You can only gift to friends.", today: "Five gifts a day: try again tomorrow.", gone: "That one is gone.", data: "That creature can't be traded." };
setTimeout(() => Object.assign(ACT, {
  xsTrade: d => xtrOpen(d.id),
  xtrList: async d => { const c = xsOf().hab.find(x => x.id === G.xtrId); if (!c) return; document.querySelectorAll(".lkmd").forEach(e => e.remove());
    try { const r = await window.udfXtr.list(xtrPack(c), +d.p, G.myName || S.homeName || ""); if (r && r.ok) { xtrTake(c.id); toast(`${xsName(c.sp)} is on the Creature Market for ${VT}${d.p}.`, "win"); } else toast(xtrErr[r && r.err] || "Couldn't list it. Please try again.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } await xtrLoad(true); renderSheet(); },
  xtrGift: async d => { const c = xsOf().hab.find(x => x.id === G.xtrId); if (!c) return; document.querySelectorAll(".lkmd").forEach(e => e.remove());
    try { const r = await window.udfXtr.gift(d.u, xtrPack(c), G.myName || S.homeName || ""); if (r && r.ok) { xtrTake(c.id); toast(`${xsName(c.sp)} is on its way to ${nameOf(d.u)}.`, "win"); } else toast(xtrErr[r && r.err] || "Couldn't send the gift.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } renderSheet(); },
  xtrCan: async d => { try { const r = await window.udfXtr.cancel(+d.i); if (r && r.ok) { const c = xtrUnpack(r.d); if (c) { xsOf().hab.push(c); dirty(); toast(`${xsName(c.sp)} is back in your dome.`, "win"); } } else toast(xtrErr[r && r.err] || "Couldn't cancel.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } await xtrLoad(true); },
  xtrBuy: async d => { const p = +d.p; if ((S.vtok || 0) < p) return toast("Not enough Void Tokens.", "warn"); if (!xtrRoom()) return toast("Your dome is full. Release a creature or raise the Sanctuary first.", "warn");
    try { const r = await window.udfXtr.buy(+d.i); if (r && r.ok) { const c = xtrUnpack(r.d); S.vtok = Math.max(0, (S.vtok || 0) - (+r.p || p)); if (c) { xsOf().hab.push(c); try { xsQDex(c); } catch (e) {} } dirty(); toast(`${c ? xsName(c.sp) : "The creature"} is yours. ${VT}${r.p || p} paid.`, "win"); } else toast(xtrErr[r && r.err] || "Couldn't buy it.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } await xtrLoad(true); },
  xtrCol: async d => { try { const r = await window.udfXtr.collect(+d.i); if (r && r.ok && r.k === "paid") { S.vtok = (S.vtok || 0) + (+r.p || 0); dirty(); toast(`Sold: ${VT}${r.p} Void Tokens collected.`, "win"); } else toast(xtrErr[r && r.err] || "Nothing to collect.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } await xtrLoad(true); },
  xtrGet: async d => { if (!xtrRoom()) return toast("Your dome is full. Release a creature or raise the Sanctuary first.", "warn");
    try { const r = await window.udfXtr.collect(+d.i); if (r && r.ok && r.k === "gift") { const c = xtrUnpack(r.d); if (c) { xsOf().hab.push(c); try { xsQDex(c); } catch (e) {} dirty(); toast(`${xsName(c.sp)} from ${r.an || "a friend"} is in your dome.`, "win"); } } else toast(xtrErr[r && r.err] || "That gift is gone.", "warn"); } catch (e) { toast("Couldn't reach the market.", "warn"); } await xtrLoad(true); },
  xtrRef: () => xtrLoad(true) }), 180);
document.addEventListener("click", e => { const t = e.target.closest && e.target.closest(".lkmd [data-act^=xtr]"); if (!t) return; e.preventDefault(); e.stopPropagation(); const f = ACT[t.dataset.act]; if (f) f(Object.assign({}, t.dataset)); }, true);
document.head.insertAdjacentHTML("beforeend", `<style>
.xtr{margin-top:14px;padding:12px;border-radius:16px;border:1px solid rgba(255,211,106,.25);background:linear-gradient(170deg,#161224,#08060f)}.xtr h3{margin:0 0 6px;font:700 1rem Georgia,serif;color:#fff2d8}.xtr h3 small{font:500 .72rem system-ui,sans-serif;color:#b6abd2;margin-left:6px}
.xtr h4,.xtrm h4{margin:12px 0 6px;font:700 .78rem system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#cfc4ea;display:flex;align-items:center;gap:8px}
.xtrc{display:grid;grid-template-columns:48px minmax(0,1fr) auto auto;gap:10px;align-items:center;padding:8px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c) 30%,transparent);background:#0f0b1b;margin-bottom:6px}
.xtrc img{width:48px;height:48px;object-fit:contain}.xtrc b{display:block;color:#fff;font-size:.86rem}.xtrc small{font-size:.68rem;font-weight:700}.xtrc em{display:block;font-style:normal;color:#8e84aa;font-size:.66rem}.xtrp{color:#ffe3a3;font-weight:700;font-size:.8rem}
.xtrps{display:flex;flex-wrap:wrap;gap:6px}
@media (max-width:480px){.xtrc{grid-template-columns:40px minmax(0,1fr) auto}.xtrc img{width:40px;height:40px}.xtrc .xtrp{display:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1188 ok")
