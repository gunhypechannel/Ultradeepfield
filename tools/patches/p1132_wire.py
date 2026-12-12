"""v1132 THE OWNER'S TOOLS (tools/sql/xc_v5.sql, migration xc_v5_freeze_and_econ):
* Economy report (owner only, "📊 Economy" in the Exchange header): credits in circulation, credits earned and spent this week, listings,
  sales, trading volume and fees this week, open listings, commanders on the server inventory, the ten richest wallets, and flags for a
  closer look (hitting the daily credit cap five days of seven, selling to the same buyer five times in a week, a sale far above the
  going price, and who is frozen), each with a Freeze button.
* Freeze (owner only, on a commander's profile and in the report): freezes a commander's trading for 7 days (tap twice to confirm), or
  lifts it. A frozen commander can't buy, sell, list, trade, earn Galactic Credits or change the server inventory; others can still pay
  them. They see "trading is frozen on this account".
GAME_V 1132."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1132;", s); assert k == 1
rep('${invBadge()}</div>${xcTickHTML()}', '${bsOwner() && xcOn() ? `<button class="btn ghost sm" data-act="xcEcon">📊 Economy</button>` : ""}${invBadge()}</div>${xcTickHTML()}')
rep('data-act="xcStore" data-u="${uid}">₵ Storefront</button></div>', 'data-act="xcStore" data-u="${uid}">₵ Storefront</button></div>${bsOwner() && xcOn() ? `<div class="row2"><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="7">Freeze trading 7 days</button><button class="btn ghost wide" data-act="xcFreeze" data-u="${uid}" data-d="0">Lift freeze</button></div>` : ""}')
rep('const XC_ERR = { funds:', 'const XC_ERR = { frozen: "trading is frozen on this account", funds:')
JS = r'''
/* ---------- v1132 the owner's tools ---------- */
setTimeout(() => { try { const X = window.udfXc; if (X && !X.w32) { X.w32 = 1; for (const k of Object.keys(X)) { const f = X[k]; if (typeof f !== "function") continue; X[k] = function () { return f.apply(this, arguments).catch(e => { if (/frozen/i.test(String(e && (e.message || e)))) return { err: "frozen" }; throw e; }); }; } } } catch (e) {} }, 500);
async function xcEconOpen() { const old = document.getElementById("xceco"); if (old) old.remove(); const el = document.createElement("div"); el.id = "xceco"; el.innerHTML = `<div class="xeb"><div class="xeh"><b>Economy report</b><button class="btn ghost sm" data-xex="1">Close</button></div><p class="note">Loading…</p></div>`; document.body.appendChild(el);
  el.addEventListener("click", e => { if (e.target === el || e.target.closest("[data-xex]")) el.remove(); });
  let R; try { R = await window.udfXc.econ(); } catch (e) { el.querySelector(".note").textContent = "Couldn't load the report: " + (e && e.message || "no answer"); return; }
  const n = v => fmt(+v || 0), fz = (u, nm) => `<button class="btn ghost sm" data-act="xcFreeze" data-u="${esc(u)}" data-d="7" data-n="${esc(nm || "")}">Freeze 7d</button>`;
  el.querySelector(".xeb").innerHTML = `<div class="xeh"><b>Economy report</b><button class="btn ghost sm" data-xex="1">Close</button></div><small class="note">As of ${new Date(R.at).toLocaleString()}</small>
    <div class="xeg">${[["Credits in circulation", "₵ " + n(R.credits)], ["Wallets", n(R.wallets)], ["Earned this week", "₵ " + n(R.earned7)], ["Spent this week", "₵ " + n(R.spent7)], ["Listed this week", n(R.listed7)], ["Sold this week", n(R.sold7)], ["Volume this week", "₵ " + n(R.volume7)], ["Fees this week", "₵ " + n(R.fees7)], ["Open listings", n(R.open)], ["On the server inventory", n(R.inv_users)]].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join("")}</div>
    <h3>Worth a closer look</h3>${(R.flags || []).length ? (R.flags || []).map(f => `<div class="xer"><span><b>${esc(f.name)}</b><small>${esc(f.why)}</small></span>${/^frozen/.test(f.why) ? `<button class="btn ghost sm" data-act="xcFreeze" data-u="${esc(f.uid)}" data-d="0">Lift</button>` : fz(f.uid, f.name)}</div>`).join("") : `<p class="note">Nothing unusual this week.</p>`}
    <h3>Richest wallets</h3>${(R.rich || []).map((r, i) => `<div class="xer"><span><b>${i + 1}. ${esc(r.name)}</b><small>₵ ${n(r.cr)}</small></span>${r.uid === G.me ? "" : fz(r.uid, r.name)}</div>`).join("") || `<p class="note">No wallets yet.</p>`}`; }
setTimeout(() => Object.assign(ACT, {
  xcEcon: () => { if (bsOwner()) xcEconOpen(); },
  xcFreeze: async (d, el) => { if (!bsOwner() || !d.u) return; const days = +d.d || 0, k = d.u + ":" + days; if (days > 0 && G.fz32 !== k) { G.fz32 = k; setTimeout(() => { if (G.fz32 === k) G.fz32 = null; }, 4000); toast("Tap Freeze again within 4 seconds to freeze this commander's trading for 7 days.", "warn"); return; } G.fz32 = null;
    try { const r = await window.udfXc.ban(d.u, days, days ? "frozen by the owner" : ""); if (r && r.ok) { toast(days ? `Trading frozen for 7 days${d.n ? " for " + d.n : ""}.` : "Freeze lifted.", "info"); if (document.getElementById("xceco")) xcEconOpen(); } else toast("Couldn't change the freeze.", "warn"); } catch (e) { toast("Couldn't change the freeze: " + (e && e.message || "no answer"), "warn"); } }
}), 80);
document.head.insertAdjacentHTML("beforeend", `<style>
#xc .xchd2,.xchd2{flex-wrap:wrap;row-gap:6px}
#xceco{position:fixed;inset:0;z-index:99980;background:rgba(2,4,10,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) 24px max(16px,env(safe-area-inset-left,0px))}
#xceco .xeb{width:min(720px,100%);background:linear-gradient(160deg,#0c1626,#0a0f1c);border:1px solid rgba(95,240,255,.3);border-radius:16px;padding:16px;color:#dfe9f2;display:flex;flex-direction:column;gap:8px}
#xceco .xeh{display:flex;align-items:center;justify-content:space-between}#xceco .xeh b{font:700 18px var(--f-display,system-ui)}
#xceco .xeg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}#xceco .xeg div{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}#xceco .xeg small{font-size:11px;color:#8fa0b0}#xceco .xeg b{font-size:16px;color:#f2f6fa}
#xceco h3{margin:10px 0 2px;font:700 12px system-ui;letter-spacing:.16em;text-transform:uppercase;color:#7fd8ff}
#xceco .xer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)}#xceco .xer span{display:flex;flex-direction:column;min-width:0}#xceco .xer small{color:#9fb0c0;font-size:12px}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1132")
