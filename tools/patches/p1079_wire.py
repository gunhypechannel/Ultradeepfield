"""v1079 (owner: "Real money (Google Play billing)"): real purchases in the Android app
* In the Play Store app (Digital Goods API + Payment Request with Google Play billing), every shop pack whose product exists in Play
  Console shows its local price and a Buy button. A purchase is sent to the server (Edge Function play_verify), which checks it with
  Google, grants the pack (and, through the existing trigger, the alliance-wide gifts) and acknowledges it; the game then delivers it
  the usual way. Repeatable packs are consumed after delivery so they can be bought again.
* Until the owner adds the Google Play service-account secret, purchases are recorded and granted on the next check once it's there
  ("Purchase received: it arrives as soon as Google confirms it"). Outside the Play app, packs keep showing "Coming soon".
* GAME_V 1079."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1079;", s); assert k == 1
rep('  return can ? `<button class="btn amber ${big ? "wide" : "sm"}" data-act="packClaim"',
    '  { const pd = PLAY.det[p.id]; if (!can && pd) return PLAY.buying === p.id ? `<button class="btn amber ${big ? "wide" : "sm"}" disabled>Opening Google Play…</button>` : `<button class="btn amber ${big ? "wide" : "sm"}" data-act="playBuy" data-k="${esc(p.id)}">Buy · ${esc(pd.price)}</button>`; } /* v1079 */\n  return can ? `<button class="btn amber ${big ? "wide" : "sm"}" data-act="packClaim"')

JS = r"""/* v1079 Google Play billing (in the Play Store app only): Digital Goods API for prices, Payment Request to buy, the server to verify */
const PLAY = { svc: null, det: {}, ok: false, buying: null, t: 0 };
async function playInit() { if (PLAY.svc || !("getDigitalGoodsService" in window)) return; try { PLAY.svc = await window.getDigitalGoodsService("https://play.google.com/billing"); PLAY.ok = !!PLAY.svc; } catch (e) { PLAY.svc = null; } }
async function playPrices() { if (!PLAY.svc || !G.packs || !G.packs.length || Date.now() - PLAY.t < 300000) return; PLAY.t = Date.now();
  try { const ids = G.packs.map(p => p.id), out = await PLAY.svc.getDetails(ids); for (const d of out || []) { let price = ""; try { price = new Intl.NumberFormat(navigator.language || "en", { style: "currency", currency: d.price.currency }).format(+d.price.value); } catch (e) { price = d.price.value + " " + d.price.currency; } PLAY.det[d.itemId] = { price, title: d.title }; }
    if (sheet && (sheet.type === "pack" || sheet.type === "shop")) renderSheet(); } catch (e) {} }
async function playRedeem() { if (!PLAY.svc || !window.udfPlay || G.mode !== "online") return; try { const L = await PLAY.svc.listPurchases(); for (const x of L || []) { const r = await window.udfPlay.verify(x.itemId, x.purchaseToken); if (r && r.ok) { const pk = (G.packs || []).find(q => q.id === x.itemId); if (!(pk && pk.once)) { try { await PLAY.svc.consume(x.purchaseToken); } catch (e) {} } packsLoad(true); } } } catch (e) {} }
async function playBuy(id) { const pk = (G.packs || []).find(q => q.id === id); if (!PLAY.svc || !pk || PLAY.buying) return; if (G.mode !== "online") return toast("Purchases need the online game.", "warn");
  PLAY.buying = id; renderSheet(); let resp = null;
  try { const req = new PaymentRequest([{ supportedMethods: "https://play.google.com/billing", data: { sku: id } }], { total: { label: "Total", amount: { currency: "USD", value: "0" } } }); resp = await req.show(); }
  catch (e) { PLAY.buying = null; renderSheet(); return; }
  const token = resp && resp.details && resp.details.purchaseToken; let r = null; try { r = await window.udfPlay.verify(id, token); } catch (e) {}
  try { await resp.complete("success"); } catch (e) {} PLAY.buying = null;
  if (r && r.ok) { if (!pk.once) { try { await PLAY.svc.consume(token); } catch (e) {} } toast(`✓ ${pk.name} purchased. Thank you, Commander!`, "win"); packsLoad(true); }
  else toast("Purchase received: it arrives as soon as Google confirms it.", "info");
  renderSheet(); }
setTimeout(() => { try { playInit().then(() => { if (PLAY.svc) { setInterval(() => { try { playPrices(); } catch (e) {} }, 5000); setTimeout(playRedeem, 8000); setInterval(playRedeem, 600000); } }); } catch (e) {} }, 1500);
"""
anchor = "function pkBtn(p, big) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
rep("  nameSave: () => {", "  playBuy: d => playBuy(d.k),\n  nameSave: () => {")
open(p, "w", encoding="utf-8").write(s)
print("ok")
