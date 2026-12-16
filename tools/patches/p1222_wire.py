"""v1222 YOUR HOLD AT MARKET PRICES (owner: "Build it all"; the audit's Exchange gap: a personal portfolio).
My Trades > Earnings opens with what everything in your hold is worth at the Exchange's own prices: each kind of gear (slot, rarity,
set) and each material tier, priced at its 30-day average sale or, failing that, its last sale ever (server: xc_prices, one call for up
to 60 kinds, tools/sql/xc_v10.sql). Kinds that have never sold are counted but not priced, and the card says how many. One request when
the tab opens, at most every 2 minutes. Item provenance already existed (cos_item.pv / inv_item.pv: found by, traded from/to, gifts,
shown by the Record button), so nothing new there. GAME_V 1222."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1222;", s); assert k == 1
JS = r'''
/* ---------- v1222 the portfolio: your hold at the Exchange's own prices ---------- */
const XPF = { at: 0, r: null, k: null, busy: 0, err: 0 };
function xcPfKeys() { const f = fsOf(), M = {};
  for (const it of f.inv || []) { if (!it || !it.s) continue; const id = "g:" + it.s + ":" + it.t + ":" + (it.set || ""); (M[id] = M[id] || { id, cat: "gear:" + it.s, rar: it.t | 0, set: it.set || "", q: 0 }).q++; }
  for (const [k, n] of Object.entries(f.mats || {})) if (n > 0 && /^[a-z]{2,10}[1-8]$/.test(k)) { const t = +k.slice(-1), id = "m:" + t; (M[id] = M[id] || { id, cat: "mat", rar: t, set: "", q: 0 }).q += n; }
  return Object.values(M); }
async function xcPfLoad() { if (XPF.busy || (XPF.at && now() - XPF.at < 120000) || !window.udfXc || !window.udfXc.prices) return; XPF.busy = 1; const K = xcPfKeys().slice(0, 60);
  try { XPF.r = K.length ? await window.udfXc.prices(K.map(({ id, cat, rar, set }) => ({ id, cat, rar, set }))) : {}; XPF.k = K; XPF.err = 0; } catch (e) { XPF.err = 1; }
  XPF.at = now(); XPF.busy = 0; if (sheet && sheet.type === "xc" && sheet.tab === "earn") renderSheet(); }
function xcPfHTML() { if (!window.udfXc || !window.udfXc.prices) return ""; xcPfLoad(); if (!XPF.k) return XPF.err ? "" : `<div class="xcpf"><small>YOUR HOLD AT MARKET PRICES</small><span class="note">Valuing your hold…</span></div>`;
  const R = XPF.r || {}; let tot = 0, priced = 0, items = 0; for (const k of XPF.k) { items += k.q; const p = R[k.id], u = p && (p.av || p.last); if (u) { tot += u * k.q; priced += k.q; } }
  if (!items) return `<div class="xcpf"><small>YOUR HOLD AT MARKET PRICES</small><span class="note">Your hold is empty. Gear and materials you find show their worth here.</span></div>`;
  return `<div class="xcpf"><small>YOUR HOLD AT MARKET PRICES</small><b>${priced ? "₵" + fmt(Math.round(tot)) : "No prices yet"}</b><span class="note">${priced} of ${items} items in your hold have a market price (the 30-day average sale, or the last sale). ${items - priced ? `${items - priced} ${items - priced === 1 ? "has" : "have"} never sold on the Exchange, so ${items - priced === 1 ? "it has" : "they have"} no price yet.` : "Every item has a price."}</span></div>`; }
{ const e0 = xcEarnHTML; xcEarnHTML = function () { let h = ""; try { h = xcPfHTML(); } catch (e) {} return h + e0.apply(this, arguments); }; }
'''
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, JS + mk)
rep("#chr .fmdev.on{opacity:1}", "#chr .fmdev.on{opacity:1}\n.xcpf{display:flex;flex-direction:column;gap:3px;padding:11px 13px;margin:4px 0 12px;border-radius:12px;border:1px solid rgba(255,211,106,.32);background:linear-gradient(120deg,rgba(255,211,106,.12),rgba(8,12,22,.6) 65%)}.xcpf small{font-size:10px;letter-spacing:.12em;opacity:.8}.xcpf b{font:700 22px var(--f-display);color:#ffd36a}.xcpf .note{margin:0;font-size:11.5px}")
open(p, "w").write(s); print("p1222 ok")
