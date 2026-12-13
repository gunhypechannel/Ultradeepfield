"""v1144 BLUEPRINTS AND NAMED LEGENDARIES (approved: "Named Legendaries", "build it all").
* Every world boss, super boss and the Omega Cube drops a blueprint fragment when your fight brings it (or its segment) down. Five
  fragments complete that boss's blueprint.
* A complete blueprint forges the boss's Named Legendary, one piece per boss in its own slot: "The Leviathan's Wake", "Vaelthar's Wrath"
  and so on. It is an Exotic piece at perfect quality (110%), counts toward the boss's set where it has one, and always carries the trait
  of the boss's element (fire and earth: Sunforged's golden engine flare; water and air: Stormcaller's lightning; spirit and the Omega
  Cube: Gravebound's ghost trail), so it shows in battle. It is stamped "★ Named" and keeps its name and stamp when traded.
* Cost: 300 Forge Essence, the boss's five fragments, and the Mythic recipe of that slot; it forges like any piece (and is tempered).
GAME_V 1144."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1144;", s); assert k == 1
rep('const fsItemName = it => it.set && BSET[it.set]', 'const fsItemName = it => it.nm && typeof nmName === "function" && nmName(it) ? nmName(it) : it.set && BSET[it.set]')
rep('(rec1 ? "" : sug) + queue + fgWorkHTML() + `<div class="fgpad"></div>`; }', '(rec1 ? "" : sug) + queue + nmBpHTML() + fgWorkHTML() + `<div class="fgpad"></div>`; }')
JS = r'''
/* ---------- v1144 blueprints and Named Legendaries ---------- */
const NM_TITLE = { weapon: "Wrath", shield: "Aegis", armor: "Carapace", reactor: "Heart", bridge: "Crown", engine: "Wake", computer: "Mind", artifact: "Relic" };
const NM_EL_AX = { fire: "sun", earth: "sun", water: "storm", air: "storm", spirit: "grave" };
function nmList() { if (nmList.v) return nmList.v; const L = [], slots = FS_SLOTS.map(x => x[0]);
  try { for (const k in WB) { if (/^c\d$/.test(k)) continue; L.push({ k, n: WB[k].n, col: WB[k].col }); } } catch (e) {}
  try { for (const k in SBW) L.push({ k, n: SBW[k].n, col: SBW[k].col }); } catch (e) {}
  L.push({ k: "omega", n: "The Omega Cube", col: "#5dff6a" });
  L.forEach((o, i) => { o.s = slots[i % slots.length]; o.set = (() => { for (const b in BSET) if ((BSET[b].src || []).includes(o.k)) return b; return SBG && SBG[o.k] && FS_SETS[o.k] ? o.k : null; })(); o.ax = NM_EL_AX[BOSS_EL[o.k]] || "grave"; });
  return (nmList.v = L); }
const nmOf = k => nmList().find(o => o.k === k);
function nmName(it) { const o = nmOf(it.nm); if (!o) return ""; const n = o.n.replace(/^The /, ""); return `${/^The /.test(o.n) ? "The " : ""}${n}'s ${NM_TITLE[o.s] || "Relic"}`; }
{ const b0 = lootBadge; lootBadge = function (it) { const r = b0.apply(this, arguments) || ""; try { if (it && it.nm && nmOf(it.nm)) return `<i class="lb-nm">★ Named</i>` + r; } catch (e) {} return r; }; }
{ const k0 = lootKeep; lootKeep = function (dst, src) { const r = k0(dst, src); try { if (src && src.nm && nmOf(src.nm)) dst.nm = src.nm; } catch (e) {} return r; }; }
{ const x0 = xcItemOf; xcItemOf = function (it) { const r = x0.apply(this, arguments); try { if (it && it.nm) r.nm = it.nm; } catch (e) {} return r; }; }
/* a fragment for each boss your fight brings down */
{ const d0 = bsDrop; bsDrop = function (rep) { const r = d0.apply(this, arguments); try { if (rep && !rep.test && S && fsBuilt()) { let key = null;
      if (rep.wb && rep.wbSeg && rep.wbSeg[1] === 0 && rep.wbSeg[0] > 0) key = rep.wb; else if (rep.omega && rep.omSeg && rep.omSeg[1] === 0 && rep.omSeg[0] > 0) key = "omega"; else if (rep.sbk && rep.sbSeg && rep.sbSeg[1] === 0 && rep.sbSeg[0] > 0) key = rep.sbk;
      if (key && /^c\d$/.test(key)) key = "ovl"; const o = key && nmOf(key);
      if (o) { const B = S.bp || (S.bp = {}); B[key] = Math.min(5, (B[key] || 0) + 1); dirty(); setTimeout(() => { try { toast(`📜 Blueprint fragment: ${o.n} (${B[key]}/5)${B[key] >= 5 ? ". The blueprint is complete: forge its Named Legendary in the Forge." : ""}`, "win"); } catch (e) {} }, 3200); } } } catch (e) {} return r; }; }
function nmBpHTML() { if (fgSrv() || !S || !fsDockL()) return ""; const B = S.bp || {}, made = S.nmMade || {}, L = nmList().filter(o => B[o.k] || made[o.k]);
  const row = o => { const n = B[o.k] || 0, it = { s: o.s, t: 7, nm: o.k, set: o.set || undefined, f: facOf(), q: 110, ax: o.ax }, rc = fsRecipe(o.s, 6), ok = n >= 5 && fgEss() >= 300 && fsHasMats(fsOf(), rc.mats) && can(rc.res) && fsOf().q.length < fsQMax();
    return `<div class="nmrow" style="--c:${o.col}"><span class="fsimg ${fsGearCls(it)}"></span><div><b>${esc(nmName(it))}</b><small>${esc(o.n)} · ${esc(FS_SLOT[o.s][1])} · ${esc(LOOT_AX[o.ax][1] + " " + LOOT_AX[o.ax][0])}${made[o.k] ? ` · forged ${made[o.k]}×` : ""}</small><i class="fghb"><b style="width:${n * 20}%"></b></i><small>${n}/5 fragments${n >= 5 ? ` · 300 ✦ + the Mythic ${esc(FS_SLOT[o.s][1])} recipe` : ""}</small></div>${n >= 5 ? `<button class="btn amber sm" data-act="nmForge" data-k="${o.k}" ${ok ? "" : "disabled"}>Forge</button>` : ""}</div>`; };
  return `<h2 class="sec">Blueprints</h2>${L.length ? L.map(row).join("") : `<p class="note">Bring down a world boss, a super boss or the Omega Cube to collect blueprint fragments. Five complete a blueprint for that boss's Named Legendary: a perfect Exotic piece with the boss's own trait.</p>`}`; }
{ const t0 = fsTick; fsTick = function () { if (!S || !S.fs || fgSrv()) return t0.apply(this, arguments); const f = fsOf(), nms = {}; for (const j of f.q) if (j.nm) nms[j.id] = j.nm; const before = new Set(f.inv.map(x => x.id)); const r = t0.apply(this, arguments);
    try { for (const it of f.inv.filter(x => !before.has(x.id) && x.job && nms[x.job])) { const o = nmOf(nms[it.job]); if (!o) continue; it.nm = o.k; it.q = 110; it.ax = o.ax; const M = S.nmMade || (S.nmMade = {}); M[o.k] = (M[o.k] || 0) + 1; dirty();
        setTimeout(() => { try { advHolo(`${nmName(it)}. There is only one way to make that, Commander, and you just did it.`, true); } catch (e) {} try { if (xcOn()) window.udfXc.announce(nmName(it), "a Named Legendary from the forge", 7).catch(() => {}); } catch (e) {} }, 5200); } } catch (e) {} return r; }; }
setTimeout(() => { try { Object.assign(ACT, {
  nmForge: d => { const o = nmOf(d.k); if (!o || fgSrv()) return; const f = fsOf(), B = S.bp || {}, rc = fsRecipe(o.s, 6); if ((B[o.k] || 0) < 5) return; if (fgEss() < 300) return toast("You need 300 Forge Essence.", "warn"); if (f.q.length >= fsQMax()) return toast("The forge queue is full.", "warn");
    if (!fsHasMats(f, rc.mats)) return toast("Not enough materials for the Mythic recipe.", "warn"); if (!pay(rc.res)) return toast("Not enough resources.", "warn");
    fsTakeMats(f, rc.mats); S.fgE = fgEss() - 300; B[o.k] = 0; const T = now(), first = !f.q.length; f.q.push({ id: "fj" + (f.seq++) + "-" + T.toString(36), s: o.s, t: 7, set: o.set || FS_SET_FOR[o.s] || "conq", nm: o.k, f: facOf(), ms: rc.ms, s0: first ? T : null, e: first ? T + rc.ms : 9e15, mats: rc.mats, res: rc.res });
    fsBump(); dirty(); fgForgeFx(); toast(`Forging ${nmName({ nm: o.k, s: o.s })}: ${ftime(rc.ms)}.`, "win"); renderSheet(); } }); } catch (e) {} }, 95);
document.head.insertAdjacentHTML("beforeend", `<style>
.lb-nm{font-style:normal;font-weight:800;font-size:11px;padding:1px 7px;border-radius:99px;color:#1a1204;background:linear-gradient(90deg,#ffd36a,#fff1b8,#ffb347);margin-right:4px;letter-spacing:.03em}
.nmrow{flex-shrink:0;display:flex;gap:10px;align-items:center;margin:6px 0;padding:10px;border-radius:14px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:radial-gradient(80% 120% at 0% 50%,color-mix(in srgb,var(--c) 14%,transparent),transparent 70%),rgba(255,255,255,.02)}
.nmrow>.fsimg{flex:0 0 64px;height:52px;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--c) 50%,transparent))}.nmrow>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.nmrow b{font-size:14px;color:#ffe9a8}.nmrow small{opacity:.75;font-size:11.5px}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1144 ok")
