"""v1161 EVERY HOLIDAY HAS ITS OWN SET (owner: "all holidays need to have an equally enjoyable experience", "build it all, go all out").
* Four holiday gear sets built like Frostfall's, each named for its (approved) holiday, with its own colour, emblem, Path and set look:
  Lunar New Year (Assault: attack, speed, boss damage; lantern firework volley), Spring (Industry: production, gathering, building,
  research; blossom shockwave), Hollow Night (Hunter: boss damage, shields, attack; hollow lance), Anniversary (Bulwark: hull, shields,
  speed, attack; anniversary starburst). Every piece carries its holiday stamp with the year (e.g. "🧧 Lunar New Year 2027").
* During each holiday: world-boss and Omega kills have a 35% chance of a set piece (Epic, Legendary or Mythic; up to 3 a day; certain after
  4 dry kills), and the daily holiday gift on the base has a 1-in-5 chance of one. On the server (inv_v8: inv_find2 'hol' takes the set
  and checks the server's own holiday calendar, hol_on), the same as Frostfall.
* Fixed: the gear-find reveal crashed for any set that isn't a boss set, Frostfall's included (its colour came from the boss-set table);
  it now falls back to the holiday set's own colour, so Frostfall finds from Dec 15 reveal properly.
* A holiday card on the Flagship page (pieces found, days left; the owner previews any holiday from the base's dress button), a Bazaar
  line in the Exchange ticker, and the holiday's weather over battles too (petals, embers, sparks, confetti; off in low graphics).
GAME_V 1161."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1161;", s); assert k == 1
# the find reveal read BSET[it.set].col and crashed for sets that aren't boss sets (Frostfall included): fall back to the set's own colour
rep('T = FS_TIER[it.t], B = BSET[it.set], f = fsOf()', 'T = FS_TIER[it.t], B = BSET[it.set] || { col: (HSET_BY[it.set] || {}).col || (it.set === "frost" ? "#9fe8ff" : "#5ff0ff"), n: (FS_SETS[it.set] || [it.set])[0] }, f = fsOf()')
rep('${armSetsHTML(f)}${ffCardHTML()}${rvCardHTML()}', '${armSetsHTML(f)}${ffCardHTML()}${hsCardHTML()}${rvCardHTML()}')
JS = r'''
/* ---------- v1161 a gear set for every holiday ---------- */
const HSET = {
  lunar: { set: "lunar", n: "Lunar New Year", ic: "🧧", col: "#ff5a3a", path: "asl", b: [[2, { atk: 3 }], [4, { atk: 2, spd: 2 }], [6, { atk: 3, boss: 3 }]], look: ["#ff3a2a", "missiles", "Lantern firework volley"], src: "the lantern-lit", gift: "a Red Envelope", wx: ["#ffc860", -1] },
  spring: { set: "bloom", n: "Spring", ic: "🌸", col: "#ff9ad8", path: "ind", b: [[2, { prod: 3 }], [4, { gath: 4, bld: 2 }], [6, { prod: 3, rsch: 3 }]], look: ["#ff9ad8", "pulse", "Blossom shockwave"], src: "the blossom-wreathed", gift: "a Blossom Cache", wx: ["#ffb4dc", 1] },
  hollow: { set: "hollow", n: "Hollow Night", ic: "🎃", col: "#ff8a1a", path: "hnt", b: [[2, { boss: 4 }], [4, { boss: 3, shd: 2 }], [6, { boss: 4, atk: 3 }]], look: ["#ff8a1a", "lance", "Hollow lance"], src: "the hollow-eyed", gift: "a Hollow Cache", wx: ["#ff9a3a", -1] },
  anniv: { set: "anniv", n: "Anniversary", ic: "🎉", col: "#ffd36a", path: "blw", b: [[2, { hul: 3 }], [4, { shd: 3, spd: 2 }], [6, { hul: 3, atk: 3 }]], look: ["#ffd36a", "pulse", "Anniversary starburst"], src: "the star-crowned", gift: "an Anniversary Crate", wx: ["#ffd36a", 1] } };
const HSET_BY = Object.fromEntries(Object.values(HSET).map(h => [h.set, h]));
setTimeout(() => { try { for (const h of Object.values(HSET)) { FS_SETS[h.set] = [h.n, h.b]; FS_LOOK[h.set] = h.look; if (FS_PATH[h.path] && !FS_PATH[h.path][4].includes(h.set)) FS_PATH[h.path][4].push(h.set); FS_PATH_OF[h.set] = h.path; } } catch (e) {} }, 0);
{ const t0 = HOL_TAG; HOL_TAG = h => { const m = /^(lunar|bloom|hollow|anniv)(\d\d)$/.exec(h || ""); if (!m) return t0 ? t0(h) : ""; const H = HSET_BY[m[1]]; return `<i class="lb-hol lbh-${m[1]}">${H.ic} ${H.n} 20${m[2]}</i>`; }; }
function hsOn() { const hk = holBase(); return HSET[hk] || null; }
const hsYY = () => String(new Date(now()).getUTCFullYear()).slice(2);
function hsPiece(H, src) {
  if (invOn()) { const key = xcKey(), go = () => { window.udfInv.find2("hol", H.set, null, null, src, key).then(r => { if (r && r.v) invMirror(r.v); if (!r || !r.ok) return; const it = fsOf().inv.find(y => y.sid === r.id); if (it) { (G.bsq = G.bsq || []).push({ it, src }); setTimeout(bsNext, 600); } }).catch(() => invLater(go)); };
    if (!INV.ready) invLater(go); else go(); return null; }
  const f = fsOf(), R = Math.random(), t = R < .1 ? 6 : R < .4 ? 5 : 4, sl = FS_SLOTS[Math.floor(Math.random() * FS_SLOTS.length)][0];
  const it = { id: "hq" + (f.seq++), s: sl, t, set: H.set, hol: H.set + hsYY(), f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src }] }; f.inv.push(it); fsQRoll(it); fsBump(); dirty();
  (G.bsq = G.bsq || []).push({ it, src }); setTimeout(bsNext, 600); return it; }
{ const d0 = bsDrop; bsDrop = function (rep) { const r = d0.apply(this, arguments); try { const H = hsOn(); if (H && rep && !rep.test && S && fsBuilt()) { let kill = false, key = null; if (rep.wb && rep.wbSeg) { key = rep.wb; kill = rep.wbSeg[1] === 0 && rep.wbSeg[0] > 0; } else if (rep.omega && rep.omSeg) { key = "omega"; kill = rep.omSeg[1] === 0 && rep.omSeg[0] > 0; }
      if (kill) { const d = utcDay(); if (!S.hsd || S.hsd.d !== d) S.hsd = { d, n: 0, dry: (S.hsd && S.hsd.dry) || 0 }; if (S.hsd.n < 3) { if (Math.random() < .35 || S.hsd.dry >= 4) { S.hsd.n++; S.hsd.dry = 0; hsPiece(H, `${H.src} ${bsSrcName(key)}`); } else S.hsd.dry++; dirty(); } } } } catch (e) {} return r; }; }
setTimeout(() => { const g0 = ACT.holGift; if (g0) ACT.holGift = d => { const H = hsOn(), ok = !!holGOn(); const r = g0(d); try { if (ok && H && fsBuilt() && Math.random() < .2) setTimeout(() => { hsPiece(H, H.gift); toast(`${H.ic} ${H.gift} held a ${H.n} piece!`, "win"); }, 900); } catch (e) {} return r; }; }, 400);
function hsCardHTML() { if (!S || !fsBuilt()) return ""; const H = hsOn(); if (!H) return ""; const n = new Set(fsOf().inv.filter(x => x.set === H.set).map(x => x.s)).size, own = bsOwner(), pv = own && S.holBPrev != null;
  return `<div class="ffcard hscard" style="--hc:${H.col}"><div><small>${H.ic} ${esc(H.n)}${pv ? " · preview" : ""}</small><b>The ${esc(H.n)} set is dropping</b><span>World bosses and Omega drop ${esc(H.n)} gear · ${n}/8 slots found · the daily gift on your base can hold a piece too</span></div></div>`; }
{ const t0 = xcTickHTML; xcTickHTML = function () { const h = t0.apply(this, arguments); const H = hsOn(); if (!H) return h; const add = `<span style="--rc:${H.col}">${H.ic} ${H.n} Bazaar · ${H.n} gear keeps its ${new Date(now()).getUTCFullYear()} stamp</span>`; return h ? h.replace(/(<div style="--dur:[^"]*">)/, "$1" + add).replace(/(<\/div><\/div>)$/, add + "$1") : `<div class="xctick" aria-hidden="true"><div style="--dur:40s">${add}${add}</div></div>`; }; }
/* the holiday's weather over battles */
function hsBatTick(t) { try { const H = hsOn(), b = document.getElementById("battle"); let c = document.getElementById("hsb"); const on = H && b && !document.hidden && !G.lowFx && !(battle && battle.lowFx);
    if (!on) { if (c) c.remove(); } else { if (!c || c.parentElement !== b) { if (c) c.remove(); c = document.createElement("canvas"); c.id = "hsb"; c.className = "ffsnow"; b.appendChild(c); }
      const w = b.clientWidth, h = b.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      if (!hsBatTick.L || hsBatTick.k !== H.set) { hsBatTick.k = H.set; hsBatTick.L = [...Array(30)].map(() => ({ x: Math.random(), y: Math.random(), r: .7 + Math.random() * 1.6, v: .00003 + Math.random() * .00005, p: Math.random() * 6.28 })); }
      const x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); x.fillStyle = H.wx[0];
      for (const f of hsBatTick.L) { const yy = (((f.y + H.wx[1] * t * f.v) % 1.05) + 1.05) % 1.05 - .025, xx = (f.x + Math.sin(t * .0004 + f.p) * .02 + 1) % 1; x.globalAlpha = .22 + f.r * .12; x.beginPath(); if (H.set === "bloom") x.ellipse(xx * c.width, yy * c.height, f.r * dpr * 1.6, f.r * dpr * .8, t * .001 + f.p, 0, 6.283); else x.arc(xx * c.width, yy * c.height, f.r * dpr, 0, 6.283); x.fill(); } } } catch (e) {}
  setTimeout(() => requestAnimationFrame(hsBatTick), 40); }
requestAnimationFrame(hsBatTick);
document.head.insertAdjacentHTML("beforeend", `<style>
.hscard{background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--hc) 24%,transparent),transparent 60%),linear-gradient(110deg,rgba(22,12,10,.96),rgba(18,14,26,.96));border-color:color-mix(in srgb,var(--hc) 55%,transparent)}
.hscard small{color:var(--hc)}
.fsseti.fsset-lunar{background:radial-gradient(circle at 50% 42%,#ffd36a 0 16%,transparent 17%),radial-gradient(ellipse 34% 42% at 50% 52%,#e0201a 0 98%,transparent 100%);border-radius:50%}
.fsseti.fsset-bloom{background:radial-gradient(circle,#fff0f8 0 14%,transparent 15%),conic-gradient(from 0deg,#ff9ad8 0 14%,transparent 14% 20%,#ff9ad8 20% 34%,transparent 34% 40%,#ff9ad8 40% 54%,transparent 54% 60%,#ff9ad8 60% 74%,transparent 74% 80%,#ff9ad8 80% 94%,transparent 94%);border-radius:50%}
.fsseti.fsset-hollow{background:radial-gradient(ellipse 46% 38% at 50% 56%,#ff7a14 0 96%,transparent 100%),linear-gradient(#3a6a1a,#3a6a1a) 50% 16%/10% 18% no-repeat;border-radius:50%}
.fsseti.fsset-anniv{background:conic-gradient(from 18deg,#ffd36a 0 10%,transparent 10% 20%,#ffd36a 20% 30%,transparent 30% 40%,#ffd36a 40% 50%,transparent 50% 60%,#ffd36a 60% 70%,transparent 70% 80%,#ffd36a 80% 90%,transparent 90%),radial-gradient(circle,#5fe8ff 0 22%,transparent 23%);border-radius:50%}
.lootb .lbh-lunar{color:#ffe0c8;border-color:rgba(255,90,58,.6);background:linear-gradient(100deg,rgba(160,30,20,.55),rgba(60,12,8,.6))}
.lootb .lbh-bloom{color:#ffe8f6;border-color:rgba(255,154,216,.6);background:linear-gradient(100deg,rgba(170,70,130,.5),rgba(60,20,50,.6))}
.lootb .lbh-hollow{color:#ffe2c0;border-color:rgba(255,138,26,.6);background:linear-gradient(100deg,rgba(150,70,10,.55),rgba(40,16,40,.6))}
.lootb .lbh-anniv{color:#fff2c8;border-color:rgba(255,211,106,.6);background:linear-gradient(100deg,rgba(150,110,20,.55),rgba(20,50,60,.6))}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1161 ok")
