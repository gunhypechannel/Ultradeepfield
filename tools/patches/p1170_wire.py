"""v1170 THE DEPTHS TOGETHER: ALLIANCE DESCENT AND THE ECHO RAID (owner approved the expansion: "build it all").
* A new Alliance tablet on the Depths page.
* Alliance Descent: every member's deepest floor this week adds to the alliance's total. At 100, 250, 500 and 1,000 combined floors
  each member claims a reward once a week (credits, Void materials, Depth Keys). The members and their floors are listed.
* The Echo raid: each week one Warden's echo rises for every alliance (its painting, a shared hull of 6,000 plus 3,000 per member).
  Each member strikes once a day with their home fleet; the strike's damage comes from the battle and is capped by your deepest floor.
  When the echo falls, everyone who struck it claims the raid reward: ₵5,000, a Depth Key and high-tier materials.
* All on the galaxy's server (dep_ally, dep_ally_claim, dep_raid_hit, dep_raid_claim).
GAME_V 1170."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1170;", s); assert k == 1
rep('["book", "Book"], ["tu", "Forge"], ["top", "Leaders"]]', '["book", "Book"], ["tu", "Forge"], ["ally", "Alliance"], ["top", "Leaders"]]')
rep("book: pydBookHTML, tu: pydTuHTML, top: pydTopHTML })[T](d);", "book: pydBookHTML, tu: pydTuHTML, ally: pydAllyHTML, top: pydTopHTML })[T](d);")
JS = r'''
/* ---------- v1170 Alliance Descent and the Echo raid ---------- */
const PYD_AMS = { 100: "₵1,500 · 4 Void materials", 250: "A Depth Key · 6 Void materials", 500: "₵4,000 · 8 Void materials", 1000: "₵6,000 · a Depth Key · 10 Void materials" };
function pydAlLoad(force) { if (!pydOn() || !window.udfXc.depAlly) return; if (!force && PYD.alAt > now() - 30000) return; PYD.alAt = now();
  window.udfXc.depAlly().then(r => { PYD.al = r || { none: true }; if (sheet && sheet.type === "depths" && PYD.tab === "ally") renderSheet(); }).catch(() => {}); }
function pydAllyHTML(d) { pydAlLoad(); const A = PYD.al; if (!A) return `<p class="note">Calling your alliance down the stair…</p>`;
  if (A.none) return `<div class="depodds"><h3>Alliance Descent</h3><p>Join an alliance to descend together: your floors add to one total for weekly rewards, and once a week a Warden's echo rises for your alliance to bring down.</p></div>`;
  const ms = A.ms || [100, 250, 500, 1000], top = ms[ms.length - 1], R = A.raid || {}, W = PYD_W[R.w] || PYD_W[5], hpP = R.max ? Math.max(0, R.hp / R.max * 100) : 0;
  let h = `<div class="pyenc pyal" style="--img:url(art/pyd/rA.webp)"><div class="pyenc-a" style="${pydT(60)}"></div><div class="pyenc-t"><small>Alliance Descent · this week</small><b>${A.tag ? `[${esc(A.tag)}] ` : ""}${esc(A.name)}</b><i>${fmt(A.total)} floors descended together</i></div></div>
    <div class="pyams"><div class="pyamb"><i style="width:${Math.min(100, A.total / top * 100)}%"></i>${ms.map(m => `<b style="left:${m / top * 100}%" class="${A.total >= m ? "on" : ""}"></b>`).join("")}</div>
    ${ms.map(m => { const got = (A.claimed || []).includes(m), ok = A.total >= m; return `<div class="pyam${ok ? " ok" : ""}${got ? " got" : ""}"><span><b>${fmt(m)}</b><small>combined floors</small></span><i>${PYD_AMS[m] || ""}</i>${got ? `<em>Claimed</em>` : ok ? `<button class="btn amber sm" data-act="pydAlClaim" data-m="${m}" ${PYD.busy ? "disabled" : ""}>Claim</button>` : `<em>${fmt(m - A.total)} to go</em>`}</div>`; }).join("")}</div>
    <h2 class="sec">The echo of this week</h2>
    <div class="pyraid${R.fell ? " fell" : ""}" style="--img:url(art/pyd/w${R.w || 5}.webp)"><div class="pyenc-a" style="${pydT(60)}"></div><div class="pyraidt"><small>Echo raid · floor ${R.w || 5}</small><b>Echo of ${esc(W[0])}</b><i>${R.fell ? "Brought down by your alliance" : esc(W[1])}</i>
      <div class="pyhp" role="meter" aria-valuemin="0" aria-valuemax="${R.max}" aria-valuenow="${R.hp}" aria-label="Echo hull"><i style="width:${hpP}%"></i><span>${fmt(R.hp)} / ${fmt(R.max)}</span></div></div></div>
    <p class="note">One strike a day each, with your home fleet. Your strike: up to ${fmt(R.cap || 0)} damage (it grows with your deepest floor). You have dealt ${fmt(R.mine || 0)} this week.</p>`;
  if (R.fell) h += R.claimed ? `<p class="note" style="text-align:center">Raid reward claimed. A new echo rises on Monday.</p>` : +R.mine > 0 ? `<button class="btn wide amber" data-act="pydRaidClaim" ${PYD.busy ? "disabled" : ""}>Claim the raid reward</button><p class="note" style="text-align:center">₵5,000 · a Depth Key · high-tier materials</p>` : `<p class="note">The echo fell before you struck it. Strike next week's to share the reward.</p>`;
  else h += `<button class="btn wide amber" data-act="pydRaid" ${PYD.busy || R.hitToday ? "disabled" : ""}>${R.hitToday ? "Struck today · back tomorrow" : PYD.busy ? "Striking…" : "Strike the echo"}</button><p class="note" style="text-align:center">When it falls, everyone who struck it claims ₵5,000, a Depth Key and high-tier materials.</p>`;
  if (R.top && R.top.length) h += `<div class="depodds"><h3>Strikes this week</h3>${R.top.map((r, i) => `<div class="deptop"><b>${i + 1}</b><span>${esc(r.n)}</span><i>${fmt(r.d)}</i></div>`).join("")}</div>`;
  h += `<div class="depodds"><h3>Your alliance this week</h3>${(A.members || []).map(m => `<div class="deptop${m.me ? " me" : ""}"><b>${m.f}</b><span>${esc(m.n)}</span><i>${m.f ? `floor ${m.f}` : "not down yet"}</i></div>`).join("")}</div>`;
  return h; }
/* a strike: the home fleet against the echo; damage is the share of the echo's guard destroyed */
function pydRaidDmg(R) { const n = pydFleet(); if (!Object.keys(n).length) return -1; const d = PYD.d, f = Math.min(150, Math.max(10, (d ? d.best : 0) + 10)), A = stacksOf(n, techOf(null), G.me), g = pydForce(f), D = stacksOf(g, pydTech(f), "hive");
  const rs = pydReso(); for (const a of A) { a.atk *= 1 + .04 * rs; a.hull *= 1 + .04 * rs; }
  const res = simulate(A, D), st = res.start ? res.start.d : g, ls = lossesOf(st, res.dLeft || {}), tot = Object.values(st).reduce((a, b) => a + b, 0) || 1, gone = Object.values(ls).reduce((a, b) => a + b, 0), fr = Math.min(1, gone / tot);
  return { dmg: Math.round((R.cap || 1500) * (.35 + .65 * fr) * (res.winner === "a" ? 1 : .9)), res, f }; }
setTimeout(() => Object.assign(ACT, {
  pydAlClaim: dd => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depAllyClaim(+dd.m, xcKey()).then(r => { PYD.busy = false; if (r && r.err) toast(({ notyet: "Not there yet: keep descending.", claimed: "Already claimed this week.", noally: "Join an alliance first." })[r.err] || pydErr(r.err), "warn");
      else { toast(`Alliance reward: ${r.cr ? `₵${fmt(r.cr)} · ` : ""}${r.keys ? "a Depth Key · " : ""}${pydMats(r.mats)}`, "win"); pydSfx("chime", 2); setTimeout(() => pydSfx("chime", 4), 380); pydBal(); pydLoad(true); }
      pydAlLoad(true); renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); }); },
  pydRaid: () => { const R = PYD.al && PYD.al.raid; if (PYD.busy || !R || R.hitToday || R.fell) return; const S0 = pydRaidDmg(R); if (S0 === -1) { toast("Your home fleet has no warships to send down.", "warn"); return; }
    PYD.busy = true; renderSheet(); pydSfx("step");
    const send = () => window.udfXc.depRaidHit(S0.dmg, xcKey()).then(r => { PYD.busy = false; if (r && r.err) toast(({ today: "You've struck today. The echo waits for tomorrow.", fell: "The echo has already fallen.", noally: "Join an alliance first." })[r.err] || pydErr(r.err), "warn");
        else { toast(r.fell ? `Your strike brought the echo down! (${fmt(r.dmg)} damage)` : `You struck the echo for ${fmt(r.dmg)}.`, "win"); if (r.fell) pydSfx("choir"); }
        pydAlLoad(true); renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); });
    if (typeof pydCine === "function" && !G.lowFx) pydCine(R.w || 5, "warden", send); else send(); },
  pydRaidClaim: () => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depRaidClaim(xcKey()).then(r => { PYD.busy = false; if (r && r.err) toast(({ notyet: "The echo still stands.", nohit: "Only those who struck it share the reward.", claimed: "Already claimed." })[r.err] || pydErr(r.err), "warn");
      else { toast(`Raid reward: ₵${fmt(r.cr || 0)} · a Depth Key · ${pydMats(r.mats)}`, "win"); pydSfx("chime", 1); setTimeout(() => pydSfx("chime", 3), 380); setTimeout(() => pydSfx("chime", 5), 760); pydBal(); pydLoad(true); }
      pydAlLoad(true); renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); }); } }), 50);
document.head.insertAdjacentHTML("beforeend", `<style>
.pydx .deptabs{grid-template-columns:repeat(8,minmax(0,1fr))}.pydx .btn.wide.amber{white-space:normal;letter-spacing:.08em;font-size:clamp(.8rem,3.3vw,1.02rem);line-height:1.25;padding:10px 14px}.pydx .deptabs [data-t=ally]::before{content:"⚑"}
@media (max-width:520px){.pydx .deptabs{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pyams{display:grid;gap:6px;margin:8px 0}.pyamb{position:relative;height:10px;margin:6px 4px 10px;border-radius:6px;background:rgba(255,255,255,.06);border:1px solid rgba(232,194,90,.25)}.pyamb i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#9a7420,#ffe08a);box-shadow:0 0 10px rgba(255,200,90,.35)}
.pyamb b{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#1a140c;border:2px solid rgba(232,194,90,.45)}.pyamb b.on{background:#ffe08a;border-color:#fff3cc}
.pyam{display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;border:1px solid rgba(232,194,90,.18);background:linear-gradient(160deg,#16120b,#080604)}.pyam.ok{border-color:rgba(255,220,130,.55)}.pyam.got{opacity:.6}
.pyam span{display:grid}.pyam span b{font:700 1.05rem Georgia,serif;color:#ffe08a}.pyam span small{font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:#a99a72}.pyam i{font-style:normal;font-size:.8rem;color:#e8d7aa}.pyam em{font-style:normal;font-size:.72rem;color:#a99a72}
.pyraid{position:relative;height:clamp(170px,34vw,240px);margin:8px 0;border-radius:12px;overflow:hidden;border:1px solid rgba(255,170,90,.55);background:#070504;box-shadow:0 8px 22px rgba(0,0,0,.55),0 0 22px rgba(255,150,60,.14)}
.pyraid::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,4,3,.92),rgba(5,4,3,.2) 60%,rgba(5,4,3,.35))}.pyraid.fell .pyenc-a{filter:grayscale(.6) brightness(.6)}
.pyraidt{position:absolute;left:14px;right:14px;bottom:12px;z-index:1;display:grid;gap:3px}.pyraidt small{letter-spacing:.24em;text-transform:uppercase;color:#ffb070;font-size:.66rem}.pyraidt b{font:700 clamp(18px,4.4vw,28px)/1.1 Georgia,serif;color:#fff0cc;text-shadow:0 2px 6px #000}.pyraidt i{color:#cbb98e;font-size:.82rem}
.pyhp{position:relative;height:16px;margin-top:6px;border-radius:8px;background:rgba(0,0,0,.6);border:1px solid rgba(255,170,90,.5);overflow:hidden}.pyhp i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#8a2a10,#ff8a40 70%,#ffd08a);transition:width 1.6s ease}.pyhp span{position:relative;display:block;text-align:center;font-size:.7rem;line-height:16px;color:#fff3dc;text-shadow:0 1px 2px #000}
@media (max-width:440px){.pyam{grid-template-columns:84px minmax(0,1fr);}.pyam>em,.pyam>button{grid-column:1 / -1;justify-self:start}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1170 ok")
