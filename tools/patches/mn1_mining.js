
/* ---------- v1263 PROSPECTING (owner: "make mining more strategic and rewarding"; chose all four): gathering from resource fields gets
   - Rich veins: each week (Monday 00:00 UTC) about 1 field in 11 turns Rich (x2 gather speed), Pristine (x3) or Void-touched (x4). They
     glint on the map. Each vein pays its bonus for 2 loads per commander per day, then it is a plain field for you until tomorrow.
   - Loot: every full load rolls for extra flagship materials and build / research / shipyard boosts; better veins and deeper zones roll
     more often, and Void-touched veins can give gold boosts. All earned, nothing sold.
   - Risk and reward: the Middle Reach, the Inner Belt and the Core are danger zones (+15% / +25% / +35% speed). Pirates may ambush a
     gathering fleet there or at a vein (more often at richer ones); win and the haul is yours with their stash, lose and the fleet limps
     home empty. An escorted fleet (a third of its value in warships) halves the ambush chance. The alliance holding the Cube gathers 15%
     faster everywhere.
   - Prospector mastery: every resource you gather counts toward ten mastery levels (+3% gather speed each, with boosts at each level);
     fleets that are at least half cargo ships gather 20% faster; three daily contracts pay boosts and materials.
   The simulation, prices and every other source of resources are untouched. ---------- */
const PV_N = ["", "Rich", "Pristine", "Void-touched"], PV_M = [1, 2, 3, 4], PV_COL = ["", "#ffd36b", "#9ff0ff", "#c9a6ff"], PV_USES = 2;
const PV_LV = [0, 250e3, 1e6, 3e6, 8e6, 20e6, 50e6, 120e6, 300e6, 750e6, 2e9];
const pvWeek = T => Math.floor(((T || now()) / 864e5 - 4) / 7);
function pvQ(n, T) { if (!n || n.res === "s" || n.kind === "empty") return 0; const h = hash("pv" + n.id + ":" + pvWeek(T)) % 1000; return h < 6 ? 3 : h < 26 ? 2 : h < 92 ? 1 : 0; }
const pvDay = () => utcDay();
function pvUse() { S.pvU = S.pvU && S.pvU.d === pvDay() ? S.pvU : { d: pvDay(), u: {} }; return S.pvU; }
const pvLeft = n => Math.max(0, PV_USES - (pvUse().u[n.id] || 0));
const pvQe = (n, T) => { const q = pvQ(n, T); return q && pvLeft(n) > 0 ? q : 0; }; /* the vein's bonus, if you have loads left on it today */
const pvZone = n => { try { const L = layerOf(n.r).n; return L >= 6 ? 3 : L === 5 ? 2 : L === 4 ? 1 : 0; } catch (e) { return 0; } };
const PV_ZN = ["", "Danger zone · Middle Reach", "Danger zone · Inner Belt", "Danger zone · The Core"], PV_ZM = [1, 1.15, 1.25, 1.35];
function pvM() { S.pm = S.pm || { tot: 0, lv: 0 }; return S.pm; }
const pvLvOf = tot => { let l = 0; while (l < PV_LV.length - 1 && tot >= PV_LV[l + 1]) l++; return l; };
const pvCubeAlly = () => { try { const a = myAlly(), h = nexusNow(now()).holder; return !!(a && h && h === S.ally); } catch (e) { return false; } };
const pvProsp = ships => { let c = 0, t = 0; for (const k in ships) { const n = ships[k] || 0; t += n; if (CLASS_OF[k] === "utility" && SH[k] && SH[k].cargo > 0) c += n; } return t > 0 && c / t >= .5; };
const pvEscort = ships => { let w = 0, t = 0; for (const k in ships) { const n = ships[k] || 0, v = SH[k] && SH[k].c ? ((SH[k].c.m || 0) + (SH[k].c.c || 0) + (SH[k].c.g || 0)) * n : n; t += v; if (CLASS_OF[k] !== "utility") w += v; } return t > 0 && w / t >= 1 / 3; };
function pvMult(n, ships, T) { const q = pvQe(n, T), z = pvZone(n), l = pvM().lv; return PV_M[q] * PV_ZM[z] * (1 + .03 * l) * (pvCubeAlly() ? 1.15 : 1) * (ships && pvProsp(ships) ? 1.2 : 1); }
function pvAmbushP(n, ships, T) { const q = pvQ(n, T), z = pvZone(n); let p = [0, .08, .12, .18][z] + [0, .08, .15, .3][q]; p = Math.min(.4, p); if (ships && pvEscort(ships)) p /= 2; return p; }
/* the daily contracts */
function pvC() { const d = pvDay(); if (S.pc && S.pc.d === d) return S.pc; const r = ["m", "c", "g"][hash("pcr" + d + G.me) % 3], L = Math.max(1, (S.b && S.b.metalMine) || 1);
  S.pc = { d, c: [{ k: "amt", r, need: Math.round(clamp(L * 40000, 150000, 4e6) / 10000) * 10000, got: 0 }, { k: "vein", need: 1, got: 0 }, { k: "zone", need: 2, got: 0 }] }; return S.pc; }
const PV_CN = c => c.k === "amt" ? `Gather ${fmt(c.need)} ${RES_N[c.r].toLowerCase()}` : c.k === "vein" ? "Fill a load at a Rich, Pristine or Void-touched vein" : `Fill ${c.need} loads in a danger zone`;
const PV_CR = ["xb_silver", "xr_silver", "xs_silver"];
function pvCDone(c, i) { if (c.done) return; c.done = 1; const it = PV_CR[i % 3]; giveItem(it); fsDrop([["alloy", 2, 2], ["crystal", 2, 2]], "a prospecting contract", { nocap: 1 }); logReward("Prospecting contract", null, { item: it }); toast(`⛏ Contract done: ${PV_CN(c)}. +${SHOP[it] ? SHOP[it].n : "boost"} and materials.`, "win"); }
function pvProgress(n, h, f) { try { const C = pvC(); C.c.forEach((c, i) => { if (c.done) return; if (c.k === "amt" && h.res === c.r) c.got += h.amt; if (c.k === "vein" && f.pvq) c.got += 1; if (c.k === "zone" && f.pvz) c.got += 1; if (c.got >= c.need) pvCDone(c, i); });
    const M = pvM(), l0 = M.lv; M.tot += h.amt; M.lv = pvLvOf(M.tot); for (let l = l0 + 1; l <= M.lv; l++) { const it = l >= 10 ? "xb_gold" : l % 5 === 0 ? "xr_gold" : PV_CR[l % 3]; giveItem(it); toast(`⛏ Prospector mastery ${l}: gather ${3 * l}% faster. +${SHOP[it] ? SHOP[it].n : "boost"}.`, "win"); logReward("Prospector mastery", null, { item: it }); } } catch (e) {} }
/* loot for a full load */
function pvLoot(n, h, f) { try { if (!n || !(h.amt > 0) || n.res === "s") return; const q = f.pvq || 0, z = f.pvz || 0, got = [];
    if (q || z) fsDrop(lootRoll(LOOT.gather((n.lvl || 1) + q + z, h.amt * (q + z) * .5, n.res)), n.name);
    const pB = .04 + .07 * q + .04 * z; if (Math.random() < pB) { const it = (q === 3 && Math.random() < .25 ? ["xb_gold", "xr_gold", "xs_gold"] : PV_CR)[Math.floor(Math.random() * 3)]; giveItem(it); got.push(SHOP[it] ? SHOP[it].n : it); logReward(`Gathered · ${n.name}`, null, { item: it }); }
    if (got.length) toast(`⛏ ${n.name}: ${got.join(", ")} turned up in the haul.`, "win"); } catch (e) {} }
/* the pirates' ambush, on arrival */
function pvAmbush(f, n) { const lvl = Math.min(30, layerOf(n.r).pir[1] + 2 * pvQ(n, f.arrive)), base = pirateForce(lvl), k = 1 + .35 * pvQ(n, f.arrive), force = {}; for (const s in base) force[s] = Math.max(1, Math.round(base[s] * k));
  const mine0 = Object.assign({}, f.n), res = simulate(stacksOf(f.n, techOf(null), G.me), stacksOf(force, pirTech(lvl), "pirates"));
  const rep = mkRep({ at: f.arrive, kind: "attack", title: `Pirate ambush at ${n.name} (Lv.${n.lvl})`, aUids: [G.me], aName: S.homeName + " Fleet", dName: "Void Raiders", lvl, ptype: "desert", fortL: 0, alien: false,
    start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  f.n = Object.assign({}, res.aLeft); try { fieldRepair(f, mine0, rep); repairDocks(rep, lossesOf(mine0, f.n)); } catch (e) {}
  addReport(rep); try { mapClash(n, rep); } catch (e) {}
  if (res.winner === "a") { f.pvStash = 1; note(`Pirates ambushed our gatherers at ${n.name}. We beat them off and took their stash.`, "win"); return true; }
  note(`Pirates ambushed our gatherers at ${n.name}. Our survivors are limping home empty.`, "loss"); return false; }
setTimeout(() => { try {
  const hp0 = haulPlan; haulPlan = function (n, ships) { const p = hp0.apply(this, arguments); try { if (!n || n.res === "s" || n.kind === "empty" || !ships) return p;
      const cap = cargoOf(ships), rate = gatherRate(n) * (1 + fsB("gath") / 100) * pvMult(n, ships), amt = Math.floor(Math.min(cap, rate * 20)); return { amt, ms: Math.max(10000, amt / rate * 60000) }; } catch (e) { return p; } };
  const gs0 = gatherStart; gatherStart = function (f) { try { const n = NB[f.nid]; if (n && n.res !== "s" && n.kind !== "empty" && f.phase !== "gather") {
        const oc = occOf(n.id, f.arrive, f.id);
        if (!oc && sumShips(f.n) && Math.random() < pvAmbushP(n, f.n, f.arrive)) { if (!pvAmbush(f, n)) { f.phase = "back"; f.back = f.arrive + (f.tt || 60000); if (!sumShips(f.n)) S.fleets = S.fleets.filter(x => x !== f); return; } }
        const q = pvQe(n, f.arrive); f.pvq = q; f.pvz = pvZone(n); } } catch (e) {}
    const r = gs0.apply(this, arguments);
    try { if (f.phase === "gather" && f.haul) { const n = NB[f.nid]; if (f.pvq) { const U = pvUse(); U.u[n.id] = (U.u[n.id] || 0) + 1; } if (f.pvStash) { f.haul.amt = Math.min(fCargo(f), Math.round(f.haul.amt * 1.1)); f.pvStash = 0; } } } catch (e) {}
    return r; };
  const ge0 = gatherEnd; gatherEnd = function (f) { const n = NB[f.nid], h = Object.assign({}, f.haul || {}); const r = ge0.apply(this, arguments); try { if (n && n.kind !== "empty" && h.amt > 0) { pvLoot(n, h, f); pvProgress(n, h, f); } } catch (e) {} return r; };
  const sn0 = shNode; shNode = function () { const h = sn0.apply(this, arguments); try { const n = NB[sheet.id]; if (!n || n.res === "s" || n.kind === "empty") return h;
      const T = now(), q = pvQ(n, T), qe = pvQe(n, T), z = pvZone(n), M = pvM(), C = pvC(), sel = selected(), ap = Math.round(pvAmbushP(n, sel, T) * 100), nx = PV_LV[M.lv + 1];
      const tags = [q ? `<b style="color:${PV_COL[q]}">✦ ${PV_N[q]} vein · ×${PV_M[q]}${qe ? ` · ${pvLeft(n)} load${pvLeft(n) > 1 ? "s" : ""} left today` : " · spent for you today"}</b>` : "", z ? `<b style="color:#ff9a5a">⚠ ${PV_ZN[z]} · +${Math.round((PV_ZM[z] - 1) * 100)}%</b>` : "", pvCubeAlly() ? `<b style="color:#7dffa0">⬡ Your alliance holds the Cube · +15%</b>` : "", Object.keys(sel).length && pvProsp(sel) ? `<b style="color:#9fd4ff">⛏ Prospector crews · +20%</b>` : ""].filter(Boolean).join("<br>");
      const card = `<div class="card pvcard" style="border-color:${q ? PV_COL[q] : "#4a6a88"}"><b style="font-family:var(--f-display);letter-spacing:.08em">⛏ PROSPECTING</b>${tags ? `<p style="margin:6px 0">${tags}</p>` : ""}
        <dl class="kv"><dt>Ambush risk</dt><dd style="color:${ap >= 20 ? "var(--red)" : ap ? "var(--amber)" : "var(--green)"}">${ap ? ap + "%" + (Object.keys(sel).length && pvEscort(sel) ? " (escorted, halved)" : " · a third of the fleet's value in warships halves it") : "none here"}</dd>
        <dt>Mastery</dt><dd>Level ${M.lv} · +${3 * M.lv}% speed${nx ? ` · ${fmt(nx - M.tot)} to level ${M.lv + 1}` : " · mastered"}</dd></dl>
        <p class="note" style="margin:4px 0 2px">Today's contracts</p>${C.c.map(c => `<div style="font-size:12.5px;opacity:${c.done ? .55 : 1}">${c.done ? "✓" : "○"} ${esc(PV_CN(c))}${c.done ? "" : ` · ${fmt(Math.min(c.got, c.need))}/${fmt(c.need)}`}</div>`).join("")}
        <p class="note" style="margin-top:6px">Veins move every Monday. Rich veins glint on the map; each pays its bonus for ${PV_USES} loads a day.</p></div>`;
      const i = h.indexOf('<div class="card"'); return i >= 0 ? h.slice(0, i) + card + h.slice(i) : h + card; } catch (e) { return h; } };
  /* the veins glint on the map: a small diamond over each one near the camera, slow and still */
  const ov0 = overlay3D; overlay3D = function (W, fx, w, h, dpr, t, T) { const r = ov0.apply(this, arguments); try { if (!W || W.cam.cine || W.cam.live) return r;
      const wk = pvWeek(T); if (!pvGlint.L || pvGlint.wk !== wk) { pvGlint.wk = wk; pvGlint.L = Object.values(NB).filter(n => pvQ(n, T) > 0); }
      const ctx = fx.getContext("2d"), cp = W.camera.position, V = pvGlint.V || (pvGlint.V = new TH.Vector3()); let drawn = 0;
      for (const n of pvGlint.L) { if (drawn > 80) break; const q = pvQ(n, T), p = typeof P3 === "function" ? P3(n, T) : null; if (!p) continue; V.set(p.x, p.y + 2.5, p.z); const d = V.distanceTo(cp); if (d > 520) continue; V.project(W.camera); if (V.z >= 1 || Math.abs(V.x) > 1.05 || Math.abs(V.y) > 1.05) continue;
        const x = (V.x * .5 + .5) * w, y = (-V.y * .5 + .5) * h, s = clamp(1400 / d, 6, 12), a = clamp((520 - d) / 200, 0, 1) * (.75 + .25 * Math.sin(t * .0012 + (hash("g" + n.id) % 100)));
        ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = PV_COL[q]; ctx.shadowColor = PV_COL[q]; ctx.shadowBlur = 8; ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore(); drawn++; } pvGlint.n = drawn; } catch (e) { pvGlint.err = String(e); } return r; };
} catch (e) {} }, 0);
function pvGlint() {}
