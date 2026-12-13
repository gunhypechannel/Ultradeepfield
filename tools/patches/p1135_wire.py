"""v1135 FROSTFALL (the first holiday event; owner: "we need holiday loot, rare drops", "Build it all"). Dec 15, 2026 to Jan 5, 2027
(UTC); the owner can preview it any time from its card on the Flagship page.
* Snow drifts slowly over the galaxy map and over battles while it lasts (light: a few dozen flakes, paused off screen and in FX lo).
* The Frostfall set: six pieces (Fleet shields +3% at 2; Fleet hull +3% and Fleet speed +2% at 4; Fleet shields +3% and Fleet attack +3%
  at 6, with the Frostfall shockwave), ice-blue look, part of the Bulwark Path. Every Frostfall piece is stamped "❄ Frostfall 2026".
* Frozen bosses drop it: each world-boss or Omega kill during Frostfall has a 35% chance of a Frostfall piece (Epic, Legendary or
  Mythic; up to 3 a day), revealed through the rift; after 4 kills without one, the next is certain.
* The Winter Capsule: once a day, open a capsule on the Flagship page: materials, Echoes, or (1 in 5) a Frostfall piece.
* The Frostfall Bazaar: the Exchange gets a frosted header and a "❄ Frostfall Bazaar" line in its ticker; Frostfall pieces can be
  traded and keep their 2026 stamp, so they become collectibles once the event ends.
GAME_V 1135."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1135;", s); assert k == 1
rep('${armSetsHTML(f)}${rvCardHTML()}', '${armSetsHTML(f)}${ffCardHTML()}${rvCardHTML()}')
JS = r'''
/* ---------- v1135 Frostfall ---------- */
const FF0 = Date.UTC(2026, 11, 15), FF1 = Date.UTC(2027, 0, 6), FF_TAG = "frost26";
const ffOn = () => { const T = now(); return (T >= FF0 && T < FF1) || !!(S && S.holPrev && bsOwner()); };
setTimeout(() => { try { FS_SETS.frost = ["Frostfall", [[2, { shd: 3 }], [4, { hul: 3, spd: 2 }], [6, { shd: 3, atk: 3 }]]]; FS_LOOK.frost = ["#9fe8ff", "pulse", "Frostfall shockwave"]; FS_PATH.blw[4].push("frost"); FS_PATH_OF.frost = "blw"; } catch (e) {} }, 0); /* after the set tables exist */
HOL_TAG = h => /^frost(\d\d)$/.test(h) ? `<i class="lb-hol">❄ Frostfall 20${h.slice(5)}</i>` : "";
function ffPiece(src) { const f = fsOf(), R = Math.random(), t = R < .1 ? 6 : R < .4 ? 5 : 4, sl = FS_SLOTS[Math.floor(Math.random() * FS_SLOTS.length)][0];
  const it = { id: "fq" + (f.seq++), s: sl, t, set: "frost", hol: FF_TAG, f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src }] }; f.inv.push(it); fsQRoll(it); fsBump(); dirty();
  (G.bsq = G.bsq || []).push({ it, src }); setTimeout(bsNext, 600); return it; }
{ const d0 = bsDrop; bsDrop = function (rep) { const r = d0.apply(this, arguments); try { if (ffOn() && rep && !rep.test && S && fsBuilt()) { let kill = false, key = null; if (rep.wb && rep.wbSeg) { key = rep.wb; kill = rep.wbSeg[1] === 0 && rep.wbSeg[0] > 0; } else if (rep.omega && rep.omSeg) { key = "omega"; kill = rep.omSeg[1] === 0 && rep.omSeg[0] > 0; }
      if (kill) { const d = utcDay(); if (!S.ffd || S.ffd.d !== d) S.ffd = { d, n: 0, dry: (S.ffd && S.ffd.dry) || 0 }; if (S.ffd.n < 3) { if (Math.random() < .35 || S.ffd.dry >= 4) { S.ffd.n++; S.ffd.dry = 0; ffPiece(`the frozen ${bsSrcName(key)}`); } else S.ffd.dry++; dirty(); } } } } catch (e) {} return r; }; }
function ffCardHTML() { if (!S || !fsBuilt()) return ""; const on = ffOn(), own = bsOwner(); if (!on && !own) return ""; const d = utcDay(), opened = S.ffc === d, n = new Set(fsOf().inv.filter(x => x.set === "frost").map(x => x.s)).size, left = FF1 - now();
  return `<div class="ffcard"><div><small>❄ Frostfall${now() < FF0 ? " · preview" : ""}</small><b>${on ? (opened ? "Today's Winter Capsule is open" : "A Winter Capsule waits") : "Frostfall starts Dec 15"}</b><span>${on ? `Frozen bosses drop Frostfall gear · ${n}/8 slots found${now() >= FF0 ? ` · ends in ${ftime(left)}` : ""}` : "Frozen bosses, the Frostfall set and daily Winter Capsules."}</span></div>
    <div class="ffbtns">${on ? `<button class="btn amber sm" data-act="ffOpen" ${opened ? "disabled" : ""}>${opened ? "Opened" : "Open capsule"}</button>` : ""}${own ? `<button class="btn ghost sm" data-act="ffPrev">${S.holPrev ? "End preview" : "Preview"}</button>` : ""}</div></div>`; }
/* snow: slow flakes over the map and battles */
const FFS = { L: null };
function ffSnowEl(host, id) { let el = document.getElementById(id); if (!el || el.parentElement !== host) { if (el) el.remove(); el = document.createElement("canvas"); el.id = id; el.className = "ffsnow"; host.appendChild(el); } return el; }
function ffSnowTick(t) { try { const on = ffOn() && !document.hidden && !(G.lowFx); const hosts = []; if (on) { const m = document.getElementById("mapwrap"); if (m && (view === "galaxy" || view === "base")) hosts.push([m, "ffsm"]); const b = document.getElementById("battle"); if (b && !(battle && battle.lowFx)) hosts.push([b, "ffsb"]); }
    for (const id of ["ffsm", "ffsb"]) if (!hosts.some(h => h[1] === id)) { const e = document.getElementById(id); if (e) e.remove(); }
    for (const [host, id] of hosts) { const c = ffSnowEl(host, id), w = host.clientWidth, h = host.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1); if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      if (!FFS.L) FFS.L = [...Array(46)].map(() => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.6, v: .00004 + Math.random() * .00006, p: Math.random() * 6.28 }));
      const x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); x.fillStyle = "#e8f6ff";
      for (const f of FFS.L) { const yy = ((f.y + t * f.v) % 1.05) - .025, xx = (f.x + Math.sin(t * .0004 + f.p) * .012 + 1) % 1; x.globalAlpha = .28 + f.r * .18; x.beginPath(); x.arc(xx * c.width, yy * c.height, f.r * dpr, 0, 6.283); x.fill(); } } } catch (e) {}
  setTimeout(() => requestAnimationFrame(ffSnowTick), 33); }
requestAnimationFrame(ffSnowTick);
/* the Bazaar */
{ const t0 = xcTickHTML; xcTickHTML = function () { const h = t0.apply(this, arguments); if (!ffOn()) return h; const add = `<span style="--rc:#9fe8ff">❄ Frostfall Bazaar · Frostfall gear keeps its 2026 stamp</span>`; return h ? h.replace(/(<div style="--dur:[^"]*">)/, "$1" + add).replace(/(<\/div><\/div>)$/, add + "$1") : `<div class="xctick" aria-hidden="true"><div style="--dur:40s">${add}${add}</div></div>`; }; }
setTimeout(() => Object.assign(ACT, {
  ffOpen: () => { if (!ffOn() || S.ffc === utcDay()) return; S.ffc = utcDay(); const f = fsOf(), R = Math.random();
    if (R < .2) { ffPiece("a Winter Capsule"); toast("The Winter Capsule held a Frostfall piece!", "win"); }
    else if (R < .5) { const ks = Object.keys(BSET), k = ks[Math.floor(Math.random() * ks.length)], n = 10 + Math.floor(Math.random() * 11); S.bse = S.bse || {}; S.bse[k] = (S.bse[k] || 0) + n; toast(`Winter Capsule: ${n} ${BSET[k].n} Echoes.`, "win"); }
    else { const mt = Object.keys(FS_MATS), m = mt[Math.floor(Math.random() * mt.length)], tt = 3 + Math.floor(Math.random() * 3), mk = fsMatKey(m, tt), n = 6 + Math.floor(Math.random() * 8); f.mats[mk] = (f.mats[mk] || 0) + n; fsBump(); try { if (invOn() && INV.ready) invGain({ [mk]: n }, "reward"); } catch (e) {} toast(`Winter Capsule: ${xcMatName(mk, n)}.`, "win"); }
    dirty(); renderSheet(); },
  ffPrev: () => { if (!bsOwner()) return; S.holPrev = !S.holPrev; dirty(); toast(S.holPrev ? "Frostfall preview on for your account." : "Frostfall preview off.", "info"); renderSheet(); }
}), 90);
document.head.insertAdjacentHTML("beforeend", `<style>
.ffsnow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
.fsseti.fsset-frost{background:radial-gradient(circle,#dff6ff 0 18%,transparent 19%),conic-gradient(from 0deg,transparent 0 10%,#9fe8ff 10% 15%,transparent 15% 27%,#9fe8ff 27% 32%,transparent 32% 43%,#9fe8ff 43% 48%,transparent 48% 60%,#9fe8ff 60% 65%,transparent 65% 77%,#9fe8ff 77% 82%,transparent 82% 93%,#9fe8ff 93% 98%,transparent 98%);border-radius:50%}
.lootb .lb-hol{color:#dff6ff;border-color:rgba(159,232,255,.55);background:linear-gradient(100deg,rgba(60,130,180,.5),rgba(20,40,70,.6));text-shadow:0 0 6px rgba(159,232,255,.7)}
.ffcard{flex-shrink:0;display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:12px 0 4px;padding:12px 14px;border-radius:16px;background:radial-gradient(120% 140% at 0% 0%,rgba(159,232,255,.2),transparent 60%),linear-gradient(110deg,rgba(10,22,36,.96),rgba(14,26,48,.96));border:1px solid rgba(159,232,255,.45)}
.ffcard>div:first-child{flex:1;min-width:180px;display:flex;flex-direction:column;gap:2px}.ffcard small{font:700 10px system-ui;letter-spacing:.2em;text-transform:uppercase;color:#9fe8ff}.ffcard b{font-size:15px;color:#eef8ff}.ffcard span{font-size:12px;color:#a9c3d4}.ffbtns{display:flex;gap:6px}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1135")
