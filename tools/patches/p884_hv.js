/* ---------- v884 THE HOLLOW CHOIR, phase III: The Harvest Begins (switched off for players, like the rest of the Choir) ----------
   From week 3 a Star Harvester comes for every Great Star, one every 6 hours, Rim first. It parks beside its star and drains it: 48 hours
   to drink one dry (36 while the Pale Cantor conducts the harvest). A star drained to nothing goes dark for the rest of the season: its
   holders lose its bonus and its starlight, and on the map it is an eclipse. Every living Harvester sends an extraction convoy home every
   3 hours; each one a commander intercepts gives back 3% of its star's light. Break a Harvester (10 sections, two at a time for the star's
   own holders) and its star heals over the next day; everyone who struck it while the star still burned can claim Starsaver.
   The Pale Cantor (from day 2.5 of the week, 30 sections): while it sings every Harvester drains half again as fast.
   The Star Eater (from day 4, 40 sections): it comes for one burning star and swallows it whole 60 hours later unless it is broken.
   Shared record event/hc_hv {k, h: {i: {hp, dead, hit, rf}}, b: {c: {hp, dead, hit}, e: {hp, dead, hit}}} under lock + compare-and-set.
   New units: Star Harvester, Gravity Weaver, the Pale Cantor, the Star Eater; materials Dead Star Core, Gravitational Alloy and the
   Pale Cantor Relic. All lore and Advisor lines are drafts awaiting the owner's approval; none are voiced. */
Object.assign(AL, {
  hcweave: { n: "Gravity Weaver", atk: 900, sh: 2600, hull: 18000, val: 48000, one: 1 },
  hcharv: { n: "Star Harvester", atk: 800, sh: 4200, hull: 70000, val: 120000, one: 1 },
  hccantor: { n: "Pale Cantor", atk: 3200, sh: 9000, hull: 220000, val: 400000, one: 1 },
  hceater: { n: "Star Eater", atk: 4200, sh: 12000, hull: 320000, val: 520000, one: 1 } });
Object.assign(HC_U, { hcweave: 1, hcharv: 1, hccantor: 1, hceater: 1 });
Object.assign(MON, {
  hcharv: { n: "Star Harvester", sp: "Harvester", ic: "✺", col: "#ffcf6a", rgb: "255,207,106", per: 99, d: "A Choir siphon ship the length of a city, its open maw turned toward a Great Star. A river of light runs out of the star and into it.", names: ["Harvester"] },
  hcconv: { n: "Extraction Convoy", sp: "Convoy", ic: "◆", col: "#ffb347", rgb: "255,179,71", per: 99, d: "Canisters of stolen starlight on their way out of the galaxy, guarded by Gravity Weavers. Every one we stop gives a little light back.", names: ["Convoy"] },
  hccantor: { n: "The Pale Cantor", sp: "Pale Cantor", ic: "✧", col: "#f4ead0", rgb: "244,234,208", per: 99, d: "The Choir's conductor: a pale crown of blades with a voice our sensors hear as one held note. While it sings, every Harvester drinks faster.", names: ["Cantor"] },
  hceater: { n: "The Star Eater", sp: "Star Eater", ic: "◎", col: "#ffd27a", rgb: "255,210,122", per: 99, d: "A cage of black-glass rings large enough to close round a star. It does not drain a star. It takes it.", names: ["Star Eater"] } });
Object.assign(HC_M, { hcharv: "hcharv", hcconv: "hcconv", hccantor: "hccantor", hceater: "hceater" });
Object.assign(HC_ART, { hcweave: "c_weaver", hcharv: "c_harvester", hcconv: "c_harvester", hccantor: "b_cantor", hceater: "b_stareater" });
Object.assign(HC_MAT, { deadcore: ["Dead Star Core", "●", "#ffb347"], alloy: ["Gravitational Alloy", "◎", "#d8c8a0"], relic: ["Pale Cantor Relic", "✧", "#f4ead0"] });
Object.assign(HC_ICON, { deadcore: "m_deadcore", alloy: "m_alloy", relic: "m_relic" });
Object.assign(HC_CD, { hcweave: "Rings of black glass turning round a gold core. It bends space round the Harvesters so our fleets arrive tired.", hcharv: "A siphon ship with a maw at the front and a river of starlight running into it.", hccantor: "A pale crown of blades that sings one note. The Harvesters drink in time to it.", hceater: "A cage of rings that closes round a burning star and carries it away." });
Object.assign(HC_CS, { hcweave: "Harvest escort · week 3", hcharv: "Week 3", hccantor: "Boss · week 3", hceater: "Boss · week 3" });
HC_WEEKS[2] = ["The Harvest Begins", "Star Harvesters have come for the Great Stars. Each one drinks its star's light; a star drained dry goes dark. Break the Harvesters, stop their convoys, and silence the Pale Cantor before the Star Eater arrives."];
const HV_H = 3600e3, HV_E0 = 2 * HC_WK, HV_GAP = 6 * HV_H, HV_DUR = 48 * HV_H, HV_HEAL = 24 * HV_H, HV_CP = 3 * HV_H, HV_CD = .5 * HV_H, HV_RF = .03, HV_HP = 10;
const HV_CE = HV_E0 + 60 * HV_H, HV_CHP = 30, HV_EE = HV_E0 + 96 * HV_H, HV_ED = 60 * HV_H, HV_EHP = 40;
const HV_RG = { hcharv: 1.5 * HV_H, hcconv: 2.5 * HV_H, hccantor: 2 * HV_H, hceater: 2 * HV_H };
const HV_M = { hcharv: 1, hcconv: 1, hccantor: 1, hceater: 1 };
const hvArr = i => HV_E0 + i * HV_GAP;
/* where they sit: a Harvester just outside its star, on the side away from the Core; the Eater beside its star; the Cantor high over
   the third layer, where its note carries everywhere */
const hvOut = (i, o, k, y) => { const D = GS_DEF[i], q = GSO[i].mv(0, {}), L = Math.hypot(q.x, q.z) || 1, d = D.R * 2.4 + 9; o.x = q.x + q.x / L * d * k; o.z = q.z + q.z / L * d * k; o.y = y; return o; };
const HV_HARV = GS_DEF.map((D, i) => ({ id: "hv" + i, kind: "pirate", mon: "hcharv", hj: i, lvl: D.lvl + 2, r: D.r * SC / 2.5, a0: Math.PI - D.a, name: `Star Harvester · ${D.n}`, mv: (T, o) => hvOut(i, o || {}, 1, GS_Y + 2.5) }));
const HV_CONV = GS_DEF.map((D, i) => ({ id: "hvc" + i, kind: "pirate", mon: "hcconv", hj: i, lvl: D.lvl, r: D.r * SC / 2.5, a0: -D.a, name: `Extraction Convoy · ${D.n}`,
  mv: (T, o) => { o = hvOut(i, o || {}, 1, GS_Y + 2); const e = hcClock(T).e - hvArr(i) - HV_CD, u = e < 0 ? 0 : (e % HV_CP) / HV_CP, L = Math.hypot(o.x, o.z) || 1, d = 6 + u * 70; o.x += o.x / L * d; o.z += o.z / L * d; o.y += u * 6; return o; } })); /* each convoy flies outward, toward the dark between galaxies, for 3 hours */
const HV_CANT = { id: "hvcant", kind: "pirate", mon: "hccantor", hj: 0, lvl: 36, r: GS_DEF[4].r * SC / 2.5, a0: 2.75, name: "The Pale Cantor",
  mv: (T, o) => { o = o || {}; const r = GS_DEF[4].r * SC / 2.5, a = 2.75 + .05 * Math.sin(T / 9e6); o.x = Math.cos(a) * r; o.z = Math.sin(a) * r; o.y = 14 + Math.sin(T / 4e6) * 1.2; return o; } };
const HV_EAT = { id: "hveat", kind: "pirate", mon: "hceater", hj: 0, lvl: 40, r: GS_DEF[0].r * SC / 2.5, get a0() { return Math.PI / 2 - GS_DEF[hvEatTgt(now())].a; }, name: "The Star Eater",
  mv: (T, o) => { o = o || {}; const i = hvEatTgt(T), D = GS_DEF[i], q = GSO[i].mv(0, {}), L = Math.hypot(q.x, q.z) || 1, d = D.R * 2 + 11; o.x = q.x - q.z / L * d; o.z = q.z + q.x / L * d; o.y = GS_Y + 1; return o; } };
const HV_BOSS = [HV_CANT, HV_EAT], PQH = {}; HV_HARV.concat(HV_CONV, HV_BOSS).forEach(x => x.hvx = 1);
/* the shared record */
const hvDoc = () => "event/hc_hv" + (hcPrevOn() ? "_prev" : "");
function hvRaw() { return G.mode === "online" ? (G.hcDoc || {})[hvDoc()] || null : ((S && S.ldb) || {})[hvDoc()] || null; }
function hvNorm(src) { const k = hcKey(), o = src && src.k === k ? src : { k }; o.h = o.h || {}; o.b = o.b || {}; return o; }
let HVC = {};
function hvSt(T) { const src = hvRaw(), d = hvDoc(); if (HVC.src === src && HVC.d === d && Math.abs(T - HVC.t) < 1500) return HVC.st; HVC = { src, d, t: T, st: hvNorm(src ? jcopy(src) : null) }; return HVC.st; }
const hvOf = (st, i) => st.h[i] || (st.h[i] = { hp: HV_HP, dead: 0, hit: {}, rf: 0 });
const hvBo = (st, k) => st.b[k] || (st.b[k] = { hp: k === "c" ? HV_CHP : HV_EHP, dead: 0, hit: {} });
async function hvWrite(fn) { const T = now(); try { const ref = adb().doc(hvDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = hvNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { if (G.mode === "online") { G.hcDoc = G.hcDoc || {}; G.hcDoc[hvDoc()] = cur; } HVC = {}; GSB = {}; dirty(); try { renderSheet(); } catch (e) {} return out; } } catch (e) {} return null; }
/* the drain, worked out from the record alone so every device agrees: time drunk (half again as fast while the Cantor sings), less the
   light the convoys gave back, healing after the Harvester breaks unless the star had already gone out */
function hvDrain(i, T, st) { const c = hcClock(T), E = c.e, off = T - E, a = hvArr(i); if (E < a || !hcOn(T)) return { d: 0, dark: false, on: false, out: E >= a };
  st = st || hvSt(T); const s = hvOf(st, i), eD = s.dead ? (s.de != null ? s.de : s.dead - off) : 0, end = s.dead ? Math.min(E, eD) : E, cb = hvBo(st, "c"), c0 = Math.max(a, HV_CE), c1 = Math.min(end, cb.dead ? (cb.de != null ? cb.de : cb.dead - off) : end);
  const grow = Math.max(0, end - a) + .5 * Math.max(0, c1 - c0), d0 = grow / HV_DUR - (s.rf || 0);
  if (d0 >= 1) return { d: 1, dark: true, on: false, out: true };
  const d = s.dead ? Math.max(0, d0 - (E - eD) / HV_HEAL) : Math.max(0, d0); return { d, dark: false, on: !s.dead, out: true }; }
/* the Star Eater's quarry: a star picked for the season, or the next one round that still burns when it arrives */
function hvEatTgt(T) { const h = hash("eat" + hcKey()) % 12, off = T - hcClock(T).e, at = off + HV_EE, st = hvSt(T); for (let j = 0; j < 12; j++) { const i = (h + j) % 12; if (!hvDrain(i, at, st).dark) return i; } return h; }
function hvEat(T) { const E = hcClock(T).e; if (E < HV_EE || !hcOn(T)) return { on: false, out: false }; const b = hvBo(hvSt(T), "e"), off = T - E, eD = b.dead ? (b.de != null ? b.de : b.dead - off) : 0, ate = !b.dead && E >= HV_EE + HV_ED || b.dead && eD >= HV_EE + HV_ED;
  return { on: !b.dead && !ate, ate, dead: !!b.dead && !ate, i: hvEatTgt(T), left: HV_EE + HV_ED - E, b }; }
let HVD = {}; /* asked every frame for every star: worked out once a second */
function hvDark(i, T) { try { T = T || now(); const sec = Math.floor(T / 1000), src = hvRaw(), d = hvDoc(); if (HVD.sec !== sec || HVD.src !== src || HVD.d !== d) { HVD = { sec, src, d, v: [] };
      if (hcOn(T) && hcWeek(T) >= 3) { const st = hvSt(T), e = hvEat(T); for (let j = 0; j < 12; j++) HVD.v[j] = hvDrain(j, T, st).dark || !!(e.ate && e.i === j); } }
    return !!HVD.v[i]; } catch (e) { return false; } }
const hvCant = T => { const E = hcClock(T).e; if (E < HV_CE || !hcOn(T)) return { on: false }; const b = hvBo(hvSt(T), "c"); return { on: !b.dead, dead: !!b.dead, b }; };
/* who is out: a Harvester from its hour until it breaks or its star goes dark; a convoy while its Harvester drinks */
function hvLive(x, T) { if (!hcOn(T) || hcWeek(T) < 3) return false; const E = hcClock(T).e;
  if (x.mon === "hcharv") { const r = hvDrain(x.hj, T); return r.on; }
  if (x.mon === "hcconv") { const r = hvDrain(x.hj, T); return r.on && E >= hvArr(x.hj) + HV_CD; }
  if (x.mon === "hccantor") return hvCant(T).on; if (x.mon === "hceater") return hvEat(T).on; return false; }
function hvForce(x) { const n = 1 + Math.floor(x.lvl / 4);
  return x.mon === "hcharv" ? { hcharv: 1, hcweave: 1 + Math.floor(n / 4), hcseek: 2 + (n >> 1) } : x.mon === "hcconv" ? { hcweave: 1, hcseek: 2 + Math.floor(n / 3), hcreav: Math.floor(n / 6) }
    : x.mon === "hccantor" ? { hccantor: 1, hcreav: 4, hclanc: 4, hcweave: 3 } : { hceater: 1, hclanc: 6, hcweave: 4, hcreav: 4 }; }
function hvLoot(x) { return x.mon === "hcharv" ? { deadcore: 2, alloy: 2, pts: 40 + (x.lvl >> 1) } : x.mon === "hcconv" ? { deadcore: 3, resid: 1, pts: 25 + (x.lvl >> 1) } : x.mon === "hccantor" ? { alloy: 3, reson: 1, pts: 80 + x.lvl } : { deadcore: 4, alloy: 3, pts: 100 + x.lvl }; }
function hcLive(x, T) { return HV_M[x.mon] ? hvLive(x, T) : hcLive1(x, T); }
function hcForce(x) { return HV_M[x.mon] ? hvForce(x) : hcForce1(x); }
function hcLoot(x) { return HV_M[x.mon] ? hvLoot(x) : hcLoot1(x); }
const hcObjs = w => w >= 3 ? HC_OBJ3 : w >= 2 ? HC_OBJ2 : HC_OBJ;
const HC_OBJ3 = [["conv", "Intercept 3 extraction convoys", 3, 10, { deadcore: 4 }], ["harv", "Strike a Star Harvester twice", 2, 12, { alloy: 4 }], ["boss", "Strike the Pale Cantor or the Star Eater", 1, 15, { reson: 4 }], ["anc", "Break 2 resonance anchors", 2, 8, { resid: 4 }]];
const hvMine = (i, T) => { const s = gsSt(T).s[i]; return !!(s && s.al && S.ally && s.al === S.ally); };
Object.assign(HC_SAY, { harv: ["Commander, something has latched onto a Great Star. It's drinking the light straight out of it.", "Every Harvester sends its stolen light home in convoys. Stop them and some of it comes back."],
  conv: "Convoy down. Some of that light is finding its way home.", hvbreak: "The Harvester's broken, Commander. The star is breathing again.", dark: "A Great Star just went out, Commander. I watched it happen. There's nothing where it was but a ring of gold.",
  cantor: "Do you hear that? One note, held forever. The Harvesters are drinking in time to it.", cfall: "The note has stopped. The Harvesters have lost their rhythm.",
  eater: "Commander, a ship just arrived that is bigger than the star it's sailing toward. It's opening.", efall: "It's breaking apart, and the star is still burning. Whatever that thing was, it went hungry today." });
/* a win against the harvest: written to the shared record */
function hvWin(x, T, W) { const M = hcS(), i = x.hj;
  if (x.mon === "hcconv") { W.conv = (W.conv || 0) + 1; M.conv = (M.conv || 0) + 1; hcSay("conv"); hvWrite((cur, T2) => { const s = hvOf(cur, i), r = hvDrain(i, T2, cur); if (!r.on) return 0; s.rf = +((s.rf || 0) + HV_RF).toFixed(4); return 1; })
      .then(ok => { if (ok) note(`Convoy intercepted: ${GS_DEF[i].n} has 3% of its light back.`, "win"); try { hcArch3(); } catch (e) {} }); return; }
  const two = x.mon === "hcharv" && hvMine(i, T);
  if (x.mon === "hcharv") hvWrite((cur, T2) => { const s = hvOf(cur, i), r = hvDrain(i, T2, cur); if (!r.on) return "gone"; s.hp = Math.max(0, s.hp - (two ? 2 : 1)); s.hit = s.hit || {}; s.hit[G.me] = 1; if (s.hp <= 0) { s.dead = T2; s.de = hcClock(T2).e; return "fell"; } return "hit"; })
    .then(r => { if (r == null) return; if (r === "fell") { hcSay("hvbreak"); note(`${x.name} is broken. ${GS_DEF[i].n} is healing, and everyone who struck it can claim Starsaver in the invasion hub.`, "win"); } else if (r === "hit") note(`${x.name}: ${two ? "two sections" : "a section"} broken${two ? " (your alliance holds this star)" : ""}.`, "win"); else note(`${x.name} was already gone.`, "warn");
      if (r === "fell" || r === "hit") { W.harv = (W.harv || 0) + 1; M.hvHit = M.hvHit || {}; M.hvHit[i] = 1; dirty(); } try { hcArch3(); } catch (e) {} });
  if (x.mon === "hccantor" || x.mon === "hceater") { const k = x.mon === "hccantor" ? "c" : "e";
    hvWrite((cur, T2) => { const b = hvBo(cur, k); if (b.dead) return "gone"; if (k === "e") { const E = hcClock(T2).e; if (E >= HV_EE + HV_ED) return "gone"; } b.hp = Math.max(0, b.hp - 1); b.hit = b.hit || {}; b.hit[G.me] = 1; if (b.hp <= 0) { b.dead = T2; b.de = hcClock(T2).e; return "fell"; } return "hit"; })
      .then(r => { if (r == null) return; if (r === "fell") { hcSay(k === "c" ? "cfall" : "efall"); note(`${x.name} has fallen. Everyone who struck it can claim their reward in the invasion hub.`, "win"); } else if (r === "hit") note(`${x.name}: a section broken. ${hvBo(hvSt(now()), k).hp} to go.`, "win"); else note(`${x.name} was already gone.`, "warn");
        if (r === "fell" || r === "hit") { W.boss = (W.boss || 0) + 1; dirty(); } try { hcArch3(); } catch (e) {} }); } }
function hvInfo(x, T) { const st = hvSt(T);
  if (x.mon === "hcharv" || x.mon === "hcconv") { const i = x.hj, r = hvDrain(i, T), s = hvOf(st, i), D = GS_DEF[i];
    return (x.mon === "hcharv" ? `Draining ${esc(D.n)}</dd><dt>Its star</dt><dd>${Math.round(r.d * 100)}% of its light taken · dark in ${ftime(hvLeft(i, T))}</dd><dt>Sections</dt><dd>${s.hp}/${HV_HP}${hvMine(i, T) ? " · your alliance holds this star: two per win" : ""}`
      : `Stolen light from ${esc(D.n)}, flying out of the galaxy</dd><dt>Intercept it</dt><dd>Gives ${esc(D.n)} back 3% of its light`) + `</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`; }
  const c = x.mon === "hccantor", b = hvBo(st, c ? "c" : "e"), e = c ? null : hvEat(T);
  return `${c ? "The Choir's conductor" : `Coming for ${esc(GS_DEF[e.i].n)}`}</dd><dt>Sections</dt><dd>${b.hp}/${c ? HV_CHP : HV_EHP}</dd><dt>${c ? "Its song" : "Swallows the star in"}</dt><dd>${c ? "Every Harvester drains half again as fast while it lives" : ftime(e.left)}</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`; }
/* how long until a draining star goes out at the present rate */
function hvLeft(i, T) { const r = hvDrain(i, T); if (!r.on) return 0; const k = hvCant(T).on ? 1.5 : 1; return (1 - r.d) * HV_DUR / k; }
/* ---------- the hub: the harvest as a command list, the bosses as boss rows ---------- */
function hvHTML(T) { const st = hvSt(T), M = hcS(), E = hcClock(T).e, C = hvCant(T), Ea = hvEat(T);
  const rows = GS_DEF.map((D, i) => { const a = hvArr(i), r = hvDrain(i, T, st), s = hvOf(st, i), mine = s.hit && s.hit[G.me], got = M.got["hv" + i], dk = hvDark(i, T), held = hvMine(i, T);
    const sub = !r.out ? `Arrives in ${ftime(a - E)}` : dk ? "Gone dark · its light was taken" : s.dead ? `Saved · healing, ${Math.round(r.d * 100)}% still missing` : `Draining · ${Math.round(r.d * 100)}% taken · dark in ${ftime(hvLeft(i, T))}`;
    const act = !r.out ? "" : s.dead && !dk ? (mine ? (got ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="hvClaim" data-i="${i}">Starsaver</button>`) : "") : r.on ? `<div class="hcbtns"><button class="btn pri" data-act="hcGo" data-id="hv${i}">Strike</button><button class="btn" data-act="hcGo" data-id="hvc${i}">Convoy</button></div>` : "";
    return `<div class="crcboss hcboss hvrow${dk ? " dead dk" : s.dead ? " dead" : !r.out ? " off" : r.d > .7 ? " open" : ""}"><img src="${gsArtSrc(i)}" alt="" loading="lazy" onerror="this.src='art/hc/c_harvester.webp'"><div><b>✺ ${esc(D.n)}${held ? ` <span class="hvown">your alliance's</span>` : ""}</b><small>${sub}${r.on ? ` · Harvester ${s.hp}/${HV_HP}` : ""}</small><div class="mimbar hcbar2 hvbar"><i style="width:${(1 - r.d) * 100}%"></i></div></div>${act}</div>`; }).join("");
  const dark = GS_DEF.filter((D, i) => hvDark(i, T)).length, saved = GS_DEF.filter((D, i) => hvOf(st, i).dead && !hvDark(i, T)).length;
  const boss = (k, img, nm, sub, hp, max, live, out, claim) => `<div class="crcboss hcboss${!out ? " off" : live ? " open" : " dead"}"><img src="art/hc/${img}.webp" alt="" loading="lazy"><div><b>${nm}</b><small>${sub}</small><div class="mimbar hcbar2"><i style="width:${hp / max * 100}%"></i></div></div>${claim || (live ? `<div class="hcbtns"><button class="btn pri" data-act="hcGo" data-id="${k}">Go</button><button class="btn" data-act="hvRally" data-k="${k}">Rally</button></div>` : "")}</div>`;
  const cb = hvBo(st, "c"), eb = hvBo(st, "e"), clm = (b, id, lbl) => b.dead && b.hit && b.hit[G.me] ? (M.got[id] ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="hvBossClaim" data-k="${id}">${lbl}</button>`) : "";
  const bosses = boss("hvcant", "b_cantor", "✧ The Pale Cantor", E < HV_CE ? `Arrives in ${ftime(HV_CE - E)}` : C.on ? `SINGING · every Harvester drains half again as fast · ${cb.hp}/${HV_CHP}` : "Silenced · the harvest has lost its rhythm", cb.hp, HV_CHP, C.on, E >= HV_CE, clm(cb, "bc", "Relic"))
    + boss("hveat", "b_stareater", `◎ The Star Eater${Ea.i != null && E >= HV_EE - 24 * HV_H ? ` · ${esc(GS_DEF[Ea.i != null ? Ea.i : hvEatTgt(T)].n)}` : ""}`, E < HV_EE ? `Arrives in ${ftime(HV_EE - E)}` : Ea.on ? `Swallows ${esc(GS_DEF[Ea.i].n)} in ${ftime(Ea.left)} · ${eb.hp}/${HV_EHP}` : Ea.ate ? `It took ${esc(GS_DEF[Ea.i].n)} and left` : "Broken · the star still burns", eb.hp, HV_EHP, Ea.on, E >= HV_EE, clm(eb, "be", "Eaterbane"));
  return `<h3>The Harvest · ${dark} gone dark · ${saved} saved</h3><p class="note">A Star Harvester comes for every Great Star, one every 6 hours from the Rim inward. It drinks its star dry in 48 hours (36 while the Pale Cantor sings); a star drained to nothing goes dark for the rest of the season and its holders lose its light. Break a Harvester (two sections a win if your alliance holds the star) and its star heals. Every convoy you intercept gives its star back 3%.</p>
  <div class="crcbosses">${bosses}</div><div class="crcbosses hvlist">${rows}</div>`; }
/* the Great Star's own page: what the harvest is doing to it */
function hvStarHTML(i, T) { if (!hcOn(T) || hcWeek(T) < 3) return ""; const r = hvDrain(i, T), s = hvOf(hvSt(T), i), Ea = hvEat(T), eat = Ea.on && Ea.i === i;
  if (hvDark(i, T)) return `<div class="hvst dk"><b>◌ Gone dark</b><span>The Choir took its light${Ea.ate && Ea.i === i ? ": the Star Eater swallowed it whole" : ""}. No bonus, no starlight, until the light returns.</span></div>`;
  if (!r.out) return ""; return `<div class="hvst${r.on || eat ? " on" : ""}"><b>${eat ? "◎ The Star Eater is closing on it" : r.on ? "✺ A Star Harvester is draining it" : "✺ Saved from its Harvester"}</b><span>${Math.round(r.d * 100)}% of its light taken${r.on ? ` · dark in ${ftime(hvLeft(i, T))}` : s.dead ? " · healing" : ""}${eat ? ` · swallowed in ${ftime(Ea.left)}` : ""}</span><div class="mimbar hvbar"><i style="width:${(1 - r.d) * 100}%"></i></div>${r.on || eat ? `<div class="gsrow">${r.on ? `<button class="btn pri sm" data-act="hcGo" data-id="hv${i}">Strike the Harvester</button><button class="btn sm" data-act="hcGo" data-id="hvc${i}">Intercept its convoy</button>` : ""}${eat ? `<button class="btn pri sm" data-act="hcGo" data-id="hveat">Strike the Star Eater</button>` : ""}</div>` : ""}</div>`; }
setTimeout(() => Object.assign(ACT, {
  hvClaim: d => { const i = +d.i, M = hcS(), T = now(), s = hvOf(hvSt(T), i); if (!s.dead || hvDark(i, T) || !(s.hit && s.hit[G.me]) || M.got["hv" + i]) return; M.got["hv" + i] = 1; S.medals = S.medals || {}; S.medals.saver = (S.medals.saver || 0) + 1; S.shards = (S.shards || 0) + 15; M.m.alloy = (M.m.alloy || 0) + 4; dirty();
    toast(`Starsaver · ${GS_DEF[i].n}: +◆15 and 4 Gravitational Alloy`, "win"); try { logReward(`Starsaver · ${GS_DEF[i].n}`, null, { shards: 15, kind: "event" }); } catch (e) {} renderSheet(); },
  hvBossClaim: d => { const k = d.k === "bc" ? "c" : "e", M = hcS(), b = hvBo(hvSt(now()), k); if (!b.dead || !(b.hit && b.hit[G.me]) || M.got[d.k] || (k === "e" && hvEat(now()).ate)) return; M.got[d.k] = 1; S.medals = S.medals || {};
    if (k === "c") { M.m.relic = (M.m.relic || 0) + 1; S.shards = (S.shards || 0) + 30; S.medals.cantor = 1; toast("The Pale Cantor Relic, and ◆30", "win"); } else { M.m.deadcore = (M.m.deadcore || 0) + 8; S.shards = (S.shards || 0) + 40; S.medals.eater = 1; toast("Eaterbane: +◆40 and 8 Dead Star Cores", "win"); }
    dirty(); try { logReward(k === "c" ? "The Pale Cantor silenced" : "Eaterbane", null, { shards: k === "c" ? 30 : 40, kind: "event" }); } catch (e) {} renderSheet(); },
  hvRally: d => { const x = PB[d.k]; if (!x) return; if (!S.ally) return toast("Join an alliance to rally.", "warn"); const at = new Date(Math.ceil((now() + 30 * 60e3) / 300e3) * 300e3), hh = at.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    chatPost("a", null, { u: G.me, x: `${x.mon === "hccantor" ? "✧" : "◎"} RALLY on ${x.name} at ${hh}: every fleet we have. Each win breaks a section.`, t: now() }).then(ok => toast(ok ? `Rally posted to alliance chat for ${hh}.` : "Couldn't post the rally.", ok ? "win" : "warn")); } }), 0);
/* ---------- the map: a river of light from each draining star into its Harvester, the star dimming as it drains, an eclipse where
   a star has gone dark, and the Star Eater's maw drinking its star ---------- */
function hvTick(W, t, T) { if (!W || !W.scene) return; const on = view === "galaxy" && !G.finSim && !G.sbSim && !G.dvSim && hcOn(T) && hcWeek(T) >= 3 && W.gs;
  if (!on) { if (W.hv) hvFree(W); return; }
  if (!W.hv) { const Z = W.hv = { grp: new TH.Group(), R: [], K: [] }; W.scene.add(Z.grp);
    const pm = (rgb, n, sz) => { const g = new TH.BufferGeometry(), P = new Float32Array(n * 3), A = new Float32Array(n); for (let j = 0; j < n; j++) A[j] = j / n + Math.random() * .02; g.setAttribute("position", new TH.BufferAttribute(P, 3)); g.setAttribute("aU", new TH.BufferAttribute(A, 1));
      const m = new TH.ShaderMaterial({ uniforms: { uC: { value: new TH.Color(rgb) }, uS: { value: sz }, uPx: { value: (W.size ? W.size[1] : 800) * (W.renderer ? W.renderer.getPixelRatio() : 1) * .5 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending,
        vertexShader: "uniform float uS, uPx; attribute float aU; varying float vA; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.); vA = sin(aU * 3.14159); gl_PointSize = clamp(uPx * uS / -mv.z, 1.5, 40.); gl_Position = projectionMatrix * mv; }",
        fragmentShader: "uniform vec3 uC; varying float vA; void main() { float r = length(gl_PointCoord - .5), f = smoothstep(.5, 0., r); gl_FragColor = vec4(uC * (f * f * 1.6 + smoothstep(.15, 0., r)), f * vA); }" });
      const p = new TH.Points(g, m); p.frustumCulled = false; p.renderOrder = 3; Z.grp.add(p); return p; };
    for (let i = 0; i < 12; i++) { const D = GS_DEF[i], river = pm(new TH.Color(D.c[1]).lerp(new TH.Color(0xffffff), .35), 110, .9), ecl = new TH.Group(); ecl.renderOrder = 3;
      const disc = new TH.Mesh(new TH.SphereGeometry(D.R * .9, 28, 18), new TH.MeshBasicMaterial({ color: 0x000000 })); ecl.add(disc);
      const cor = gsSpr(W, ecl, "232,212,154", 0xe8d49a, .55, .6); cor.scale.setScalar(D.R * 3.4); const uv = gsSpr(W, ecl, "138,106,216", 0x8a6ad8, .3, .9); uv.scale.setScalar(D.R * 7);
      const ring = new TH.Mesh(new TH.TorusGeometry(D.R * 1.25, D.R * .025, 6, 96), new TH.MeshBasicMaterial({ color: 0xe8d49a, toneMapped: false, transparent: true, opacity: .8 })); ring.rotation.x = Math.PI / 2 - .35; ecl.add(ring);
      ecl.traverse(o => { if (o.material) o.renderOrder = 3; }); ecl.visible = false; Z.grp.add(ecl); Z.R.push({ river, ecl, ring }); }
    Z.maw = pm("#fff2c8", 160, .8); Z.Q = new TH.Vector3(); }
  const Z = W.hv, st = hvSt(T), Ea = hvEat(T), sp = { x: 0, y: 0, z: 0 };
  for (let i = 0; i < 12; i++) { const D = GS_DEF[i], X = W.gs.S[i], R = Z.R[i], r = hvDrain(i, T, st), dk = hvDark(i, T), q = GSO[i].mv(0, {});
    R.ecl.visible = dk; if (dk) { R.ecl.position.set(q.x, q.y, q.z); R.ring.rotation.z = t * .00004 + i; }
    if (X && !dk) { const k = 1 - r.d; for (const B of X.bodies) { B.core.scale.setScalar(.72 + .28 * k); if (k >= 1) continue; B.cor[0].scale.multiplyScalar(.6 + .4 * k); for (let c = 1; c < 4; c++) B.cor[c].material.opacity *= .25 + .75 * k; B.rays.material.opacity *= .3 + .7 * k; } } /* the star dims as it drains (each of these is set afresh by gsTick every frame) */
    R.river.visible = r.on && !dk; if (!R.river.visible) continue; hvOut(i, sp, 1, GS_Y + 2.5); { const dx = q.x - sp.x, dz = q.z - sp.z, l = Math.hypot(dx, dz) || 1, mk = (.6 + (D.lvl + 2) * .0082) * 1.5 * 2.85; sp.x += dx / l * mk; sp.z += dz / l * mk; } /* into its maw */
    const P = R.river.geometry.attributes.position, A = R.river.geometry.attributes.aU, n = P.count, sx = sp.x - q.x, sz = sp.z - q.z, L = Math.hypot(sx, sz) || 1, nx = -sz / L, nz = sx / L;
    for (let j = 0; j < n; j++) { const u = (A.array[j] + t * .00005) % 1, w = Math.sin(u * Math.PI), sw = Math.sin(j * 12.9898 + t * .0007) * D.R * .35 * w + Math.sin(u * 9 + i) * D.R * .2 * w;
      P.setXYZ(j, q.x + sx * u + nx * sw, q.y + (sp.y - q.y) * u + Math.sin(u * Math.PI) * D.R * .6 + Math.cos(j * 4.1 + t * .0009) * .3 * w, q.z + sz * u + nz * sw); }
    P.needsUpdate = true; }
  Z.maw.visible = !!Ea.on; if (Ea.on) { const i = Ea.i, D = GS_DEF[i], q = GSO[i].mv(0, {}), e = HV_EAT.mv(T, {}), P = Z.maw.geometry.attributes.position, A = Z.maw.geometry.attributes.aU, n = P.count, ex = e.x - q.x, ey = e.y - q.y, ez = e.z - q.z;
    for (let j = 0; j < n; j++) { const u = (A.array[j] + t * .00008) % 1, a = j * 2.39996 + t * .0004, rr = D.R * (1 - u) * .9; P.setXYZ(j, q.x + ex * u + Math.cos(a) * rr, q.y + ey * u + Math.sin(a) * rr, q.z + ez * u + Math.sin(a * 1.3) * rr * .6); } P.needsUpdate = true; }
  /* the Advisor, once each: the first Harvester, the Cantor, the Eater, the first star to go out */
  try { if (G.ready && !sheet && !battle) { if (GS_DEF.some((D, i) => hvDrain(i, T, st).on)) hcSay("harv"); if (hvCant(T).on) hcSay("cantor"); if (Ea.on) hcSay("eater"); if (GS_DEF.some((D, i) => hvDark(i, T))) hcSay("dark"); } } catch (e) {} }
function hvFree(W) { const Z = W.hv; if (!Z) return; try { W.scene.remove(Z.grp); Z.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose && !o.isSprite) o.material.dispose(); }); } catch (e) {} W.hv = null; }
/* the harvest brings the Great Stars into view even where they are not open yet: it needs something to drink */
let HVB = {}; function hvBrings() { try { const T = now(), sec = Math.floor(T / 1000); if (HVB.sec !== sec) HVB = { sec, v: hcOn(T) && hcWeek(T) >= 3 }; return HVB.v; } catch (e) { return false; } }
function hvMedals() { const m = S.medals || {}, L = [m.spire ? `🏆 Spirebreaker ×${m.spire}` : "", m.saver ? `✺ Starsaver ×${m.saver}` : "", m.cantor ? "✧ Silenced the Pale Cantor" : "", m.eater ? "◎ Eaterbane" : ""].filter(Boolean);
  return L.length ? `<div class="mimmedal">${L.map(t => `<span>${t}</span>`).join("")}</div>` : ""; }
/* the Forge takes the harvest's materials too */
HC_FORGE.push(["accg", "Null accelerator (gold)", "A gold time accelerator, cut from a broken Harvester's siphon.", { deadcore: 10, alloy: 6 }],
  ["tc2", "Titan Core ⬢ (starlight)", "Pressed out of a dead star's core and the alloy that held it.", { deadcore: 14, alloy: 8 }],
  ["sh60", "Void Shards ◆60", "A Cantor's Relic is worth a fortune to the right buyer.", { relic: 1 }]);
const HC_FG = { accg: { item: "xb_gold" }, tc2: { tcore: 1 }, sh60: { sh: 60 } };
HC_LAB.push(["hch", "Star Harvester", () => ({ hcharv: 1, hcweave: 3, hcseek: 8 })], ["hcc", "The Pale Cantor", () => ({ hccantor: 1, hcreav: 4, hclanc: 4, hcweave: 3 })], ["hce", "The Star Eater", () => ({ hceater: 1, hclanc: 6, hcweave: 4, hcreav: 4 })]);
