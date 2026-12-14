"""v1187 BEST DRESSED, SERVER-WIDE (from the Locker plan: "a weekly Best Dressed spotlight the whole server sees").
* Your style score goes to the server (lk_style, best of the week; server: lk_style_put / lk_style_top), every 10 minutes while you play.
* Hall of Deeds › Best dressed now shows this week's top ten across the whole galaxy, and last week's winners with a crown.
* Last week's Best Dressed wears a gold crown on their profile card for everyone to see, and earns the title "Best Dressed" (theirs
  for good) plus a Void Cache, once a week.
GAME_V 1187."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1187;", s); assert k == 1
JS = r'''
/* ---------- v1187 Best Dressed across the galaxy ---------- */
const BD = { top: null, t: 0, put: 0 };
async function bdSync(force) { if (G.mode !== "online" || !window.udfBd || !S) return; const T = Date.now();
  try { if (force || T - BD.put > 600000) { BD.put = T; await window.udfBd.put(lkStyle(), G.myName || S.homeName || "Commander"); } } catch (e) {}
  try { if (force || T - BD.t > 300000) { BD.t = T; const r = await window.udfBd.top(); if (r && Array.isArray(r.now)) { BD.top = r; bdReward(); if (sheet && (sheet.type === "lkhall" || sheet.type === "profile")) renderSheet(); } } } catch (e) {} }
setInterval(() => { try { if (!document.hidden) bdSync(); } catch (e) {} }, 60000); setTimeout(() => bdSync(true), 9000);
function bdReward() { const L = BD.top && BD.top.last; if (!L || !L.length || L[0].u !== G.me || S.bdWk === BD.top.wk) return; S.bdWk = BD.top.wk; S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes("Best Dressed")) S.vpTitles.push("Best Dressed"); S.vcV = (S.vcV || 0) + 1; dirty();
  toast("👑 You were last week's Best Dressed in the whole galaxy. The title is yours, and a Void Cache is in your Bag.", "win"); try { advHolo("Best dressed in the whole galaxy, Commander. Everyone saw.", true); } catch (e) {} }
const bdCrown = u => !!(BD.top && BD.top.last && BD.top.last[0] && BD.top.last[0].u === u);
lkBestDressed = function () { if (!BD.top || !BD.top.now) { const L = []; try { for (const [u, P] of Object.entries(G.players || {})) if (P && P.lks != null) L.push([u, +P.lks]); } catch (e) {} try { if (!L.some(x => x[0] === G.me)) L.push([G.me, lkStyle()]); } catch (e) {} return L.sort((a, b) => b[1] - a[1]).slice(0, 5); }
  return BD.top.now.map(x => [x.u, x.s, x.n]); };
{ const h0 = lkHallHTML; lkHallHTML = function () { let h = h0.apply(this, arguments); try { const L = BD.top && BD.top.last; h = h.replace('<small>the most stylish commanders you know of</small>', `<small>${BD.top ? "this week, across the whole galaxy" : "the most stylish commanders you know of"}</small>`);
    if (L && L.length) h += `<div class="bdlast"><small>Last week's Best Dressed</small>${L.map((x, i) => `<span class="${i ? "" : "w"}">${i ? i + 1 + "." : "👑"} ${esc(x.u === G.me ? (G.myName || "You") : (x.n || nameOf(x.u)))} · ${fmt(x.s)}</span>`).join("")}</div>`; } catch (e) {} return h; }; }
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { if (sheet && sheet.type === "profile" && bdCrown(sheet.u || G.me)) { const sc = $("#sheetwrap .sheet"), hd = sc && sc.querySelector("h2, .pname, .hd b"); if (hd && !sc.querySelector(".bdcrown")) hd.insertAdjacentHTML("afterend", `<div class="bdcrown">👑 Best Dressed in the galaxy, last week</div>`); } } catch (e) {} return r; }; }
document.head.insertAdjacentHTML("beforeend", `<style>
.bdcrown{display:inline-block;margin:4px 0;padding:3px 10px;border-radius:999px;border:1px solid #ffd36a;background:linear-gradient(90deg,rgba(255,200,90,.22),rgba(255,236,190,.1));color:#ffe3a3;font-size:.74rem;font-weight:700;box-shadow:0 0 12px rgba(255,190,90,.25)}
.bdlast{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}.bdlast small{width:100%;color:#a99ec4;font-size:.68rem;letter-spacing:.14em;text-transform:uppercase}.bdlast span{padding:4px 10px;border-radius:999px;border:1px solid rgba(201,166,255,.25);color:#e9e1ff;font-size:.78rem}.bdlast span.w{border-color:#ffd36a;color:#ffe3a3;box-shadow:0 0 10px rgba(255,190,90,.2)}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1187 ok")
