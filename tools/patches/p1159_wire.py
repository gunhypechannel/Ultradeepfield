"""v1159 THE GLYPH WHEEL PLAYS LIKE A SLOT MACHINE (owner: "make the holo wheel more addictive like a real slot machine, chance of free games
more lights and flare, x2 and x3 prizes for bigger bets"; "use void shards or galactic credits").
* Bets: x1 / x2 / x3 chips under the lever. A x2 or x3 bet multiplies the prize of the next spin (shards x2/x3, items given 2 or 3 times)
  and costs Galactic Credits (C1,500 / C4,000), charged on the server (xc_wheel_bet, tools/sql/xc_v9.sql: idempotent, 30 bets a day).
  Credits are earned in battle and never bought, so the bet is never real money (Void Shards still buy spins as before, never bets).
* Free Games: every spin has a 6% chance to award 3 free spins, with a gold FREE GAMES banner.
* Lights: a ring of 28 marquee bulbs round the wheel that chase slowly while idle, faster during a spin, and pulse gold on a win
  (no white flashes; brightness only, nothing changes size).
GAME_V 1159."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1159;", s); assert k == 1
JS = r'''
/* ---------- v1159 the Glyph Wheel as a slot machine: bets, free games, marquee lights ---------- */
const WHL_BET = { 2: 1500, 3: 4000 }, WHL_FREE_P = .06;
function whlBetHTML() { const b = G.whlBet || 1, on = xcOn(), cr = (XC.bal && XC.bal.cr) || 0;
  return `<div class="gwbet" role="group" aria-label="Bet">${[1, 2, 3].map(m => `<button class="${b === m ? "on" : ""}" data-act="whlBet" data-m="${m}" ${m > 1 && (!on || (!G.owner && cr < WHL_BET[m])) ? "disabled" : ""}><b>×${m}</b><small>${m === 1 ? "Normal" : "₵" + fmt(WHL_BET[m])}</small></button>`).join("")}</div>${b > 1 ? `<small class="gwbetn">Next spin's prize ×${b} · paid in Galactic Credits</small>` : ""}`; }
{ const h0 = wheelHTML; wheelHTML = function (T) { let h = h0.apply(this, arguments); try {
    const bulbs = `<div class="gwbulbs" aria-hidden="true">${[...Array(28)].map((_, i) => { const a = i / 28 * 6.2832; return `<i style="left:${(50 + 48.6 * Math.sin(a)).toFixed(2)}%;top:${(50 - 48.6 * Math.cos(a)).toFixed(2)}%;--i:${i}"></i>`; }).join("")}</div>`;
    h = h.replace('<div class="gwslot" id="gwslot"></div>', '<div class="gwslot" id="gwslot"></div>' + bulbs);
    if (!G.wheel) { const i = h.indexOf('<div class="gwbuy2">'); if (i >= 0) h = h.slice(0, i) + whlBetHTML() + h.slice(i); else h = h.replace('</b><button class="gwrow', '</b>' + whlBetHTML() + '<button class="gwrow'); }
    if (G.whlMult > 1) h = h.replace('<div class="gwz', `<div class="gwz bet${G.whlMult}`); } catch (e) {} return h; }; }
{ const p0 = wheelPull; wheelPull = function () { const b = G.whlBet || 1; if (G.wheel || S.wheelPend != null || G.whlBetBusy) return;
    if (b > 1 && !G.whlMult) { if (!whlReady() && !G.owner) return p0.apply(this, arguments);
      if (G.owner) { G.whlMult = b; return p0.apply(this, arguments); }
      if (!xcOn() || !window.udfXc || !window.udfXc.wheelBet) return toast("Bets need the online Exchange.", "warn");
      G.whlBetBusy = 1; const args = arguments, self = this;
      window.udfXc.wheelBet(b, xcKey()).then(r => { G.whlBetBusy = 0; if (r && r.ok) { if (XC.bal) XC.bal.cr = r.cr; G.whlMult = b; p0.apply(self, args); }
        else toast(r && r.err === "funds" ? `A ×${b} bet costs ₵${fmt(WHL_BET[b])}. You have ₵${fmt((r && r.cr) || 0)}.` : r && r.err === "cap" ? "That's the most bets for today." : "The bet didn't go through. Try again.", "warn"); })
        .catch(() => { G.whlBetBusy = 0; toast("The bet didn't go through. Try again.", "warn"); }); return; }
    return p0.apply(this, arguments); }; }
{ const g0 = wheelGrant; wheelGrant = function () { const idx = S.wheelPend, W = idx != null ? WHEEL[idx] : null, m = G.whlMult || 1; const r = g0.apply(this, arguments);
    try { if (W && m > 1) { act(() => { if (W.k === "sh") S.shards = (S.shards || 0) + W.n * (m - 1); else for (let i = 1; i < m; i++) giveItem(W.k); });
        setTimeout(() => { toast(`×${m} BET! ${W.k === "sh" ? `◆${W.n * m} in total` : `${wheelName(W)} ×${m}`}.`, "win"); try { WSFX.coins(1, 10 + 6 * m); } catch (e) {} }, 900); }
      G.whlMult = 0; if (G.whlBet > 1 && !G.owner && XC.bal && XC.bal.cr < WHL_BET[G.whlBet]) G.whlBet = 1;
      if (W && Math.random() < WHL_FREE_P) { act(() => { S.whlCr = (S.whlCr || 0) + 3; }); setTimeout(whlFreeShow, W.jack ? 5600 : 1500); }
      const z = document.querySelector(".gwz"); if (z) { z.classList.remove("won"); void z.offsetWidth; z.classList.add("won"); setTimeout(() => z.classList.remove("won"), 4200); } } catch (e) {} return r; }; }
function whlFreeShow() { try { const el = document.createElement("div"); el.className = "gwfree"; el.innerHTML = `<b>FREE GAMES</b><span>3 free spins</span>`; document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 2600); setTimeout(() => el.remove(), 3400);
    toast("FREE GAMES! 3 free spins added.", "win"); advHolo("Free games, Commander. The wheel spins on the house.", true); try { WSFX.coins(1, 16); } catch (e) {} renderSheet(); } catch (e) {} }
setTimeout(() => Object.assign(ACT, { whlBet: d => { const m = +d.m || 1; if (G.wheel) return; G.whlBet = m; try { if (m > 1 && !XC.bal && window.udfXc && window.udfXc.bal) window.udfXc.bal().then(b => { if (b) { XC.bal = b; renderSheet(); } }).catch(() => {}); } catch (e) {} renderSheet(); } }), 150);
document.head.insertAdjacentHTML("beforeend", `<style>
.gwbulbs{position:absolute;left:0;top:0;width:100%;aspect-ratio:1/1;pointer-events:none}
.gwbulbs i{position:absolute;width:11px;height:11px;margin:-5.5px;border-radius:50%;background:#ffcf5a;opacity:.4;box-shadow:0 0 6px #ffb02a;animation:gwchase 2.8s linear infinite;animation-delay:calc(var(--i) * -0.1s)}
.gwz.spin .gwbulbs i{animation-duration:.98s;animation-delay:calc(var(--i) * -0.035s)}
.gwz.won .gwbulbs i{animation:gwglow 1.4s ease-in-out 3;background:#ffd76a}
.gwz.bet2 .gwbulbs i{background:#7af4ff;box-shadow:0 0 7px #3ad8ff}.gwz.bet3 .gwbulbs i{background:#ff7ad8;box-shadow:0 0 8px #ff3ac0}
@keyframes gwchase{0%,100%{opacity:.35}8%{opacity:1}20%{opacity:.35}}
@keyframes gwglow{0%,100%{opacity:.35}50%{opacity:1}}
.gwbet{display:flex;gap:6px;justify-content:center;margin:6px 0 2px}
.gwbet button{display:flex;flex-direction:column;align-items:center;min-width:76px;padding:5px 10px;border-radius:12px;border:1px solid rgba(255,207,90,.35);background:rgba(10,14,24,.75);color:#e8e2cc}
.gwbet button b{font:700 16px Oxanium,sans-serif}.gwbet button small{font-size:10.5px;opacity:.75}
.gwbet button.on{border-color:#ffcf5a;background:linear-gradient(180deg,rgba(255,207,90,.22),rgba(10,14,24,.8));box-shadow:0 0 12px rgba(255,190,60,.35)}
.gwbet button[disabled]{opacity:.38}
.gwbetn{display:block;text-align:center;font-size:11px;color:#ffd77a}
.gwfree{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:9500;display:flex;flex-direction:column;align-items:center;padding:18px 34px;border-radius:18px;background:radial-gradient(120% 120% at 50% 0%,rgba(255,200,80,.28),rgba(14,10,4,.92));border:1px solid rgba(255,207,90,.7);box-shadow:0 0 40px rgba(255,170,40,.35);pointer-events:none;opacity:0;animation:gwfin .7s ease-out forwards}
.gwfree b{font:800 34px Oxanium,sans-serif;letter-spacing:.12em;color:#ffd76a;text-shadow:0 0 18px rgba(255,170,40,.6)}.gwfree span{color:#f4ead0;font-size:14px}
.gwfree.out{animation:gwfout .8s ease-in forwards}
@keyframes gwfin{from{opacity:0}to{opacity:1}}@keyframes gwfout{from{opacity:1}to{opacity:0}}
@media (prefers-reduced-motion:reduce){.gwbulbs i{animation:none;opacity:.6}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1159 ok")
