"""v1160 EVERY HOLIDAY GETS THE SAME CARE (owner: "all holidays need to have an equally enjoyable experience").
* The base dress (v1157) now hangs garlands round each building's roofline (the long strands up masts and beams made white streaks on big
  bases), with a softer glow and no near-white bulbs; every holiday has a centerpiece by the HQ: Frostfall's tree, a red lantern gate
  for Lunar New Year, a blossom tree for Spring, a great glowing gourd for Hollow Night, a gold monument with a turning ring for the
  Anniversary.
* A daily holiday gift on the base for every holiday (Winter Gift before Frostfall's own Winter Capsule starts, Red Envelope, Blossom
  Cache, Hollow Cache, Anniversary Crate): Void Shards, speed-ups or supply crates, once a UTC day.
* The galaxy map gets the holiday's weather too: snow before Frostfall's map snow starts, blossom petals, rising embers, gold sparks,
  confetti (off in low graphics).
GAME_V 1160."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1160;", s); assert k == 1
JS = r'''
/* ---------- v1160 a daily gift and map weather for every holiday ---------- */
const HOLG = { frost: ["🎁", "Winter Gift", "The winter gift is open, Commander. Warm hands, full holds."], lunar: ["🧧", "Red Envelope", "A red envelope for the new year. Fortune favours the bold."],
  spring: ["🌸", "Blossom Cache", "Blossoms on the wind, and something left beneath them."], hollow: ["🎃", "Hollow Cache", "Something was waiting in the dark, Commander. For once it was a gift."],
  anniv: ["🎉", "Anniversary Crate", "Another year in the Void, Commander. Here's to every one of them."] };
function holGOn() { const hk = holBase(); if (!hk || !HOLG[hk]) return null; if (hk === "frost" && ffOn()) return null; return S.holG === utcDay() + hk ? null : hk; }
function holGHTML() { const hk = holGOn(); if (!hk) return ""; const H = HOLG[hk]; return `<button class="holgift" data-act="holGift"><span>${H[0]}</span><b>${esc(H[1])}</b><small>ready</small></button>`; }
setTimeout(() => Object.assign(ACT, { holGift: () => { const hk = holGOn(); if (!hk) return; const H = HOLG[hk], R = Math.random(); let msg = "";
  act(() => { S.holG = utcDay() + hk;
    if (R < .3) { const n = 10 + Math.floor(Math.random() * 16); S.shards = (S.shards || 0) + n; msg = `◆${n} Void Shards`; }
    else if (R < .55) { giveItem("boost5"); giveItem("boost5"); msg = "2 Boost Packs (×5 each)"; }
    else { const c = ["crateM", "crateC", "crateG"][Math.floor(Math.random() * 3)]; giveItem(c); giveItem(c); msg = `2 ${(SHOP[c] && SHOP[c].n) || "supply crates"}`; } });
  toast(`${H[0]} ${H[1]}: ${msg}. Come back tomorrow for another.`, "win"); try { advHolo(H[2], true); WSFX.coins(1, 14); } catch (e) {} render(); } }), 160);
const HOLM = { frost: ["#eef8ff", 1, 34, 1.6], spring: ["#ffb4dc", 1, 26, 2.4], hollow: ["#ff9a3a", -1, 22, 1.4], lunar: ["#ffc860", -1, 22, 1.4], anniv: ["#ffd36a", 1, 24, 1.8] };
function holMapTick(t) { try { const hk = holBase(), D = HOLM[hk], on = D && !(hk === "frost" && ffOn()) && view === "galaxy" && !document.hidden && !G.lowFx, m = document.getElementById("mapwrap"); let c = document.getElementById("holm");
    if (!on || !m) { if (c) c.remove(); } else { if (!c || c.parentElement !== m) { if (c) c.remove(); c = document.createElement("canvas"); c.id = "holm"; c.className = "ffsnow"; m.appendChild(c); }
      const w = m.clientWidth, h = m.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      if (!HOLM.L || HOLM.k !== hk) { HOLM.k = hk; HOLM.L = [...Array(D[2])].map(() => ({ x: Math.random(), y: Math.random(), r: .7 + Math.random() * D[3], v: .00003 + Math.random() * .00005, p: Math.random() * 6.28 })); }
      const x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); x.fillStyle = D[0];
      for (const f of HOLM.L) { const yy = (((f.y + D[1] * t * f.v) % 1.05) + 1.05) % 1.05 - .025, xx = (f.x + Math.sin(t * .0004 + f.p) * (hk === "spring" ? .03 : .012) + 1) % 1; x.globalAlpha = .25 + f.r * .14;
        x.beginPath(); if (hk === "spring") x.ellipse(xx * c.width, yy * c.height, f.r * dpr * 1.6, f.r * dpr * .8, t * .001 + f.p, 0, 6.283); else x.arc(xx * c.width, yy * c.height, f.r * dpr, 0, 6.283); x.fill(); } } } catch (e) {}
  setTimeout(() => requestAnimationFrame(holMapTick), 33); }
requestAnimationFrame(holMapTick);
document.head.insertAdjacentHTML("beforeend", `<style>
.holgift{position:absolute;left:8px;bottom:104px;z-index:6;display:flex;align-items:center;gap:8px;padding:7px 14px 7px 10px;border-radius:999px;border:1px solid rgba(255,207,90,.7);background:linear-gradient(180deg,rgba(60,36,8,.9),rgba(14,10,4,.9));color:#ffe6a8;box-shadow:0 0 14px rgba(255,180,60,.35);animation:holgb 3.6s ease-in-out infinite}
.holgift span{font-size:20px}.holgift b{font:700 13px Oxanium,sans-serif;letter-spacing:.04em}.holgift small{font-size:11px;color:#9fffc0}
@keyframes holgb{0%,100%{box-shadow:0 0 10px rgba(255,180,60,.25)}50%{box-shadow:0 0 22px rgba(255,190,70,.6)}}
@media (prefers-reduced-motion:reduce){.holgift{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
rep('''    ${bsOwner() ? `<div class="holbbar">''', '''    ${holGHTML()}${bsOwner() ? `<div class="holbbar">''')
open(p, "w", encoding="utf-8").write(s)
print("p1160 ok")
