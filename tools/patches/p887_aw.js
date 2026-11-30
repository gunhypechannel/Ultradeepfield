/* ---------- v887 THE HOLLOW CHOIR, phase IV: The Choir Awakens, and The Last Light (switched off for players, like the rest) ----------
   Week 4. An Eclipse Gate tears open beyond the Rim. Oblivion Arks come through it, one every 8 hours, and sail for the Core (40 hours);
   every Ark that makes it makes the whole Choir 4% stronger for the rest of the season. Day 1: the First Silence comes through and holds the
   Gate open; while it stands the Gate can't be touched. Break it, then break the Gate (30 sections) and no more Arks come.
   Day 3.5: the Choir Sovereign arrives. Its shields feed on the dark: the less of the galaxy's light is relit, the harder it is to break.
   When the Sovereign falls, The Last Light: every dead star relights (Silent Stars and harvested Great Stars), the Choir withdraws, and
   everyone who struck it claims a Sovereign Heart Fragment and a Nullbreaker Equipment Cache.
   Shared record event/hc_aw {k, ark: {j: {hp, dead, de, hit}}, b: {fs|gate|sov: {hp, dead, de, hit}}} under lock + compare-and-set.
   All lore and Advisor lines are drafts awaiting the owner's approval; none are voiced. */
Object.assign(AL, {
  hcark: { n: "Oblivion Ark", atk: 1600, sh: 5600, hull: 95000, val: 170000, one: 1 },
  hcfs: { n: "The First Silence", atk: 4600, sh: 14000, hull: 380000, val: 640000, one: 1 },
  hcgate: { n: "Eclipse Gate", atk: 2200, sh: 16000, hull: 300000, val: 500000, one: 1 },
  hcsov: { n: "The Choir Sovereign", atk: 6800, sh: 20000, hull: 620000, val: 1000000, one: 1 } });
Object.assign(HC_U, { hcark: 1, hcfs: 1, hcgate: 1, hcsov: 1 });
Object.assign(MON, {
  hcark: { n: "Oblivion Ark", sp: "Oblivion Ark", ic: "⟁", col: "#e8d49a", rgb: "232,212,154", per: 99, d: "A carrier of black glass as long as a moon is wide, sailing from the Gate toward the Core. Whatever it carries, it means to set down there.", names: ["Ark"] },
  hcfs: { n: "The First Silence", sp: "First Silence", ic: "◉", col: "#f4ead0", rgb: "244,234,208", per: 99, d: "A cathedral the size of a world with a black sun for a heart. It came through first, and it holds the Gate open behind it.", names: ["First Silence"] },
  hcgate: { n: "The Eclipse Gate", sp: "Eclipse Gate", ic: "◯", col: "#b89aff", rgb: "184,154,255", per: 99, d: "A ring of black glass round a hole in everything. Through it, the Choir's own sky: no stars at all.", names: ["Gate"] },
  hcsov: { n: "The Choir Sovereign", sp: "Choir Sovereign", ic: "♛", col: "#fff2c8", rgb: "255,242,200", per: 99, d: "The voice the whole Choir sings with. Its crown is a ring of horns round an eclipse, and its shields drink the dark.", names: ["Sovereign"] } });
Object.assign(HC_M, { hcark: "hcark", hcfs: "hcfs", hcgate: "hcgate", hcsov: "hcsov" });
Object.assign(HC_ART, { hcark: "c_ark", hcfs: "b_firstsilence", hcgate: "c_gate", hcsov: "b_sovereign" });
Object.assign(HC_MAT, { circuit: ["Hollow Choir Circuit", "⌬", "#cdbdff"], reactor: ["Eclipse Reactor Cell", "▮", "#ffd27a"], heart: ["Sovereign Heart Fragment", "♦", "#fff2c8"] });
Object.assign(HC_ICON, { circuit: "m_circuit", reactor: "m_reactor", heart: "m_heart" });
Object.assign(HC_CD, { hcark: "A carrier of black glass that sails from the Gate for the Core.", hcfs: "The first through the Gate: a cathedral with a black sun for a heart.", hcgate: "A ring round a hole in everything.", hcsov: "The voice of the Choir, crowned with horns round an eclipse." });
Object.assign(HC_CS, { hcark: "Week 4", hcfs: "Boss · week 4", hcgate: "Week 4", hcsov: "Final boss · week 4" });
HC_WEEKS[3] = ["The Choir Awakens", "An Eclipse Gate has opened beyond the Rim. Oblivion Arks are sailing for the Core, the First Silence holds the Gate, and behind it the Choir Sovereign is coming. Break them, and bring back the light."];
setTimeout(() => Object.assign(HC_MSC, { hcark: 2.6, hcfs: 5, hcgate: 2.4, hcsov: 6.5 }), 0); /* HC_MSC and HC_SC are declared further down the script */
const AW_H = 3600e3, AW_E0 = 3 * HC_WK, AW_AN = 18, AW_AG = 8 * AW_H, AW_AF = 40 * AW_H, AW_AHP = 5, AW_FE = AW_E0 + 24 * AW_H, AW_FHP = 40, AW_GHP = 30, AW_SE = AW_E0 + 84 * AW_H, AW_SHP = 60, AW_K = .04;
const AW_RG = { hcark: 2 * AW_H, hcfs: 2 * AW_H, hcgate: 2 * AW_H, hcsov: 2 * AW_H }, AW_M = { hcark: 1, hcfs: 1, hcgate: 1, hcsov: 1 };
/* where: the Gate stands beyond the Rim; the Arks sail from it toward the Core, each on its own line; the First Silence and the Sovereign
   hold station in front of the Gate */
const AW_GA = 3.55, awGR = () => LAYERS[0].r1 + 26, awCR = () => GS_DEF[10].r * SC / 2.5 + 6;
const awGP = (o, d, y) => { const r = awGR() - (d || 0); o.x = Math.cos(AW_GA) * r; o.z = Math.sin(AW_GA) * r; o.y = y; return o; };
const AW_GATE = { id: "hgt", kind: "pirate", mon: "hcgate", hj: 0, lvl: 40, r: 1, a0: AW_GA + Math.PI / 2, name: "The Eclipse Gate", hvx: 1, mv: (T, o) => awGP(o || {}, 0, 24) };
const AW_FS = { id: "hfs", kind: "pirate", mon: "hcfs", hj: 0, lvl: 40, r: 1, a0: Math.PI - AW_GA, name: "The First Silence", hvx: 1, mv: (T, o) => { o = awGP(o || {}, 48, 9); const a = AW_GA + Math.PI / 2, s = Math.sin(T / 7e6) * 3; o.x += Math.cos(a) * s; o.z += Math.sin(a) * s; return o; } };
const AW_SOV = { id: "hsv", kind: "pirate", mon: "hcsov", hj: 0, lvl: 40, r: 1, a0: Math.PI - AW_GA, name: "The Choir Sovereign", hvx: 1, mv: (T, o) => awGP(o || {}, 82, 16 + Math.sin(T / 5e6) * 1.5) };
const AW_ARKS = Array.from({ length: AW_AN }, (_, j) => ({ id: "hk" + j, kind: "pirate", mon: "hcark", hj: j, lvl: 32 + (j % 4) * 2, r: 1, a0: 0, hvx: 1, name: `Oblivion Ark ${["Vigil", "Lament", "Requiem", "Threnody", "Elegy", "Dirge"][j % 6]} ${["I", "II", "III"][Math.floor(j / 6)]}`,
  mv: (T, o) => { o = o || {}; const g = awGP({}, 30, 10), a = AW_GA + ((j * 7) % 9 - 4) * .32, c = { x: Math.cos(a) * awCR(), z: Math.sin(a) * awCR() }, e = hcClock(T).e, u = Math.max(0, Math.min(1, (e - awArkL(j)) / AW_AF));
    o.x = g.x + (c.x - g.x) * u; o.z = g.z + (c.z - g.z) * u; o.y = 8 + Math.sin(u * Math.PI) * 6; return o; },
  get a0() { const g = awGP({}, 30, 10), a = AW_GA + ((j * 7) % 9 - 4) * .32; return Math.atan2(-(Math.sin(a) * awCR() - g.z), Math.cos(a) * awCR() - g.x); } }));
const AW_ALL = AW_ARKS.concat([AW_GATE, AW_FS, AW_SOV]);
const awArkL = j => AW_E0 + j * AW_AG;
/* the shared record */
const awDoc = () => "event/hc_aw" + (hcPrevOn() ? "_prev" : "");
function awRaw() { return G.mode === "online" ? (G.hcDoc || {})[awDoc()] || null : ((S && S.ldb) || {})[awDoc()] || null; }
function awNorm(src) { const k = hcKey(), o = src && src.k === k ? src : { k }; o.ark = o.ark || {}; o.b = o.b || {}; return o; }
let AWC = {};
function awSt(T) { const src = awRaw(), d = awDoc(); if (AWC.src === src && AWC.d === d && Math.abs(T - AWC.t) < 1500) return AWC.st; AWC = { src, d, t: T, st: awNorm(src ? jcopy(src) : null) }; return AWC.st; }
const awArk = (st, j) => st.ark[j] || (st.ark[j] = { hp: AW_AHP, dead: 0, hit: {} });
const awBo = (st, k) => st.b[k] || (st.b[k] = { hp: k === "fs" ? AW_FHP : k === "gate" ? AW_GHP : AW_SHP, dead: 0, hit: {} });
async function awWrite(fn) { const T = now(); try { const ref = adb().doc(awDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = awNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { if (G.mode === "online") { G.hcDoc = G.hcDoc || {}; G.hcDoc[awDoc()] = cur; } AWC = {}; AWL = {}; HVD = {}; GSB = {}; dirty(); try { renderSheet(); } catch (e) {} return out; } } catch (e) {} return null; }
/* the state of the awakening, worked out from the record alone (deaths kept in the Choir's own clock, as the harvest's) */
let AWL = {};
function awState(T) { T = T || now(); const sec = Math.floor(T / 1000), src = awRaw(); if (AWL.sec === sec && AWL.src === src && AWL.d === awDoc()) return AWL.v;
  const c = hcClock(T), E = c.e, off = T - E, st = awSt(T), on = hcOn(T) && E >= AW_E0, eOf = b => b.dead ? (b.de != null ? b.de : b.dead - off) : Infinity;
  const fs = awBo(st, "fs"), gate = awBo(st, "gate"), sov = awBo(st, "sov"), fsE = eOf(fs), gE = eOf(gate), sE = eOf(sov), lit = on && E >= sE;
  let landed = 0; const arks = AW_ARKS.map(x => { const j = x.hj, a = awArk(st, j), L = awArkL(j), dE = eOf(a), out = E >= L && L < gE && L < sE, land = out && !a.dead && E >= L + AW_AF && L + AW_AF < sE; if (land) landed++;
    return { out, live: on && out && !a.dead && !land && E < sE, land, dead: !!a.dead, hp: a.hp, u: Math.max(0, Math.min(1, (E - L) / AW_AF)), L }; });
  const v = { on, E, lit, landed, arks, fs: { out: on && E >= AW_FE, live: on && E >= AW_FE && !fs.dead && E < sE, dead: !!fs.dead, hp: fs.hp }, gate: { out: on, open: on && !gate.dead, live: on && !!fs.dead && !gate.dead && E < sE, dead: !!gate.dead, hp: gate.hp },
    sov: { out: on && E >= AW_SE, live: on && E >= AW_SE && !sov.dead, dead: !!sov.dead, hp: sov.hp }, st };
  AWL = { sec, src, d: awDoc(), v }; return v; }
const awLit = T => { try { return awState(T).lit; } catch (e) { return false; } };
/* the Choir grows stronger with every Ark that makes it, and the Sovereign's shields drink the dark */
const awStrength = T => { try { const s = awState(T); return 1 + AW_K * s.landed; } catch (e) { return 1; } };
function awLive(x, T) { const s = awState(T); if (!s.on) return false; if (x.mon === "hcark") { const a = s.arks[x.hj]; return a && a.live; } return x.mon === "hcfs" ? s.fs.live : x.mon === "hcgate" ? s.gate.live : s.sov.live; }
function awForce(x) { return x.mon === "hcark" ? { hcark: 1, hcweave: 3, hcreav: 3, hcseek: 6 } : x.mon === "hcfs" ? { hcfs: 1, hclanc: 8, hcreav: 6, hcweave: 4 } : x.mon === "hcgate" ? { hcgate: 1, hcspire: 1, hcanc: 3, hclanc: 6 } : { hcsov: 1, hcfs: 1, hclanc: 10, hcreav: 8, hcweave: 6 }; }
function awLoot(x) { return x.mon === "hcark" ? { circuit: 3, nullf: 4, pts: 50 + x.lvl } : x.mon === "hcfs" ? { reactor: 2, circuit: 2, pts: 120 + x.lvl } : x.mon === "hcgate" ? { reactor: 3, reson: 2, pts: 110 + x.lvl } : { reactor: 3, circuit: 3, pts: 160 + x.lvl }; }
const HC_OBJ4 = [["ark", "Strike 3 Oblivion Arks", 3, 12, { circuit: 4 }], ["fs", "Strike the First Silence or the Gate", 2, 15, { reactor: 3 }], ["sov", "Strike the Choir Sovereign", 1, 20, { reson: 6 }], ["conv", "Intercept 2 extraction convoys", 2, 10, { deadcore: 4 }]];
Object.assign(HC_SAY, { gate: ["Commander, something has torn open beyond the Rim. A ring, and through it... no stars. None at all.", "Ships are coming through it. Big ones. They're heading for the Core."],
  ark: "An Ark made it to the Core, Commander. I can feel the whole Choir get a little louder.", fs: "The First Silence is through the Gate. It's holding it open. Nothing else gets closed while that thing stands.",
  fsfall: "The First Silence is breaking up. The Gate is exposed. We can close it.", gfall: "The Gate is closing. No more Arks, Commander. Whatever's on the other side stays there.",
  sov: "Commander... it's here. The Sovereign. Everything the Choir has ever sung, it sings at once. Its shields are drinking the dark. The more light we bring back, the weaker they get.",
  sovfall: "It's falling. Commander, look at the stars." });
const HC_TAC2 = { ark: ["The Arks made landfall", "Every Ark that reached the Core makes the Choir stronger."], dark: ["The Sovereign drinks the dark", "Its shields are stronger the less light the galaxy has relit."] };
function awWin(x, T, W) { const M = hcS();
  if (x.mon === "hcark") { const j = x.hj; awWrite((cur, T2) => { const a = awArk(cur, j); if (a.dead) return "gone"; a.hp = Math.max(0, a.hp - 1); a.hit = a.hit || {}; a.hit[G.me] = 1; if (a.hp <= 0) { a.dead = T2; a.de = hcClock(T2).e; return "fell"; } return "hit"; })
      .then(r => { if (r == null) return; if (r === "fell") note(`${x.name} is breaking up short of the Core.`, "win"); else if (r === "hit") note(`${x.name}: a section broken. ${awArk(awSt(now()), j).hp} to go before it reaches the Core.`, "win"); else note(`${x.name} was already gone.`, "warn");
        if (r === "fell" || r === "hit") { W.ark = (W.ark || 0) + 1; M.arkHit = M.arkHit || {}; M.arkHit[j] = 1; dirty(); } try { hcArch4(); } catch (e) {} }); return; }
  const k = x.mon === "hcfs" ? "fs" : x.mon === "hcgate" ? "gate" : "sov";
  awWrite((cur, T2) => { const b = awBo(cur, k); if (b.dead) return "gone"; if (k === "gate" && !awBo(cur, "fs").dead) return "shut"; b.hp = Math.max(0, b.hp - 1); b.hit = b.hit || {}; b.hit[G.me] = 1; if (b.hp <= 0) { b.dead = T2; b.de = hcClock(T2).e; return "fell"; } return "hit"; })
    .then(r => { if (r == null) return; if (r === "fell") { hcSay(k === "fs" ? "fsfall" : k === "gate" ? "gfall" : "sovfall"); note(`${x.name} has fallen.${k === "sov" ? " The Last Light: every dead star is coming back." : " Everyone who struck it can claim their reward in the invasion hub."}`, "win"); if (k === "sov") setTimeout(() => { try { awFinale(); } catch (e) {} }, 2500); }
      else if (r === "hit") note(`${x.name}: a section broken. ${awBo(awSt(now()), k).hp} to go.`, "win"); else if (r === "shut") note("The First Silence still holds the Gate open. Break it first.", "warn"); else note(`${x.name} was already gone.`, "warn");
      if (r === "fell" || r === "hit") { if (k === "sov") W.sov = (W.sov || 0) + 1; else W.fs = (W.fs || 0) + 1; dirty(); } try { hcArch4(); } catch (e) {} }); }
function awInfo(x, T) { const s = awState(T);
  if (x.mon === "hcark") { const a = s.arks[x.hj]; return `Sailing for the Core</dd><dt>Its voyage</dt><dd>${Math.round(a.u * 100)}% · lands in ${ftime((1 - a.u) * AW_AF)}</dd><dt>Sections</dt><dd>${a.hp}/${AW_AHP}</dd><dt>If it lands</dt><dd>The whole Choir is ${Math.round(AW_K * 100)}% stronger for the rest of the season (${s.landed} landed so far)</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`; }
  if (x.mon === "hcgate") return `${s.fs.dead ? "Exposed" : "Held open by the First Silence"}</dd><dt>Sections</dt><dd>${s.gate.hp}/${AW_GHP}</dd><dt>Close it</dt><dd>No more Oblivion Arks come through</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`;
  if (x.mon === "hcfs") return `Holding the Gate open</dd><dt>Sections</dt><dd>${s.fs.hp}/${AW_FHP}</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`;
  return `The voice of the Choir</dd><dt>Sections</dt><dd>${s.sov.hp}/${AW_SHP}</dd><dt>Its shields</dt><dd>${Math.round((awSovK() - 1) * 100)}% stronger while ${Math.round((1 - hcLight()) * 100)}% of the galaxy is still dark</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`; }
const awSovK = () => { try { return 1.6 - .6 * hcLight(); } catch (e) { return 1.6; } };
/* ---------- the hub ---------- */
function awHTML(T) { const s = awState(T), M = hcS(), E = s.E;
  const boss = (id, img, nm, sub, hp, max, live, out, claim, rally) => `<div class="crcboss hcboss${!out ? " off" : live ? " open" : " dead"}"><img src="art/hc/${img}.webp" alt="" loading="lazy"><div><b>${nm}</b><small>${sub}</small><div class="mimbar hcbar2"><i style="width:${hp / max * 100}%"></i></div></div>${claim || (live ? `<div class="hcbtns"><button class="btn pri" data-act="hcGo" data-id="${id}">Go</button>${rally ? `<button class="btn" data-act="hvRally" data-k="${id}">Rally</button>` : ""}</div>` : "")}</div>`;
  const clm = (k, b, lbl) => { const B = awBo(s.st, k); return B.dead && B.hit && B.hit[G.me] ? (M.got["aw" + k] ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="awClaim" data-k="${k}">${lbl}</button>`) : ""; };
  const lit = s.lit;
  const head = lit ? `<div class="awlit"><b>☀ The Last Light</b><span>The Sovereign has fallen. Every dead star has been relit, and the Choir has gone back through the dark.</span><button class="btn" data-act="awFinale">Watch it again</button></div>` : "";
  const bosses = boss("hsv", "b_sovereign", "♛ The Choir Sovereign", !s.sov.out ? `Arrives in ${ftime(AW_SE - E)}` : s.sov.live ? `Its shields are ${Math.round((awSovK() - 1) * 100)}% stronger while the galaxy is dark · ${s.sov.hp}/${AW_SHP}` : "Fallen · The Last Light", s.sov.hp, AW_SHP, s.sov.live, s.sov.out, clm("sov", 0, "Heart & Cache"), 1)
    + boss("hfs", "b_firstsilence", "◉ The First Silence", !s.fs.out ? `Comes through in ${ftime(AW_FE - E)}` : s.fs.live ? `Holding the Gate open · ${s.fs.hp}/${AW_FHP}` : s.fs.dead ? "Broken · the Gate is exposed" : "Gone", s.fs.hp, AW_FHP, s.fs.live, s.fs.out, clm("fs", 0, "Reactor Cells"), 1)
    + boss("hgt", "c_gate", "◯ The Eclipse Gate", s.gate.dead ? "Closed · no more Arks" : s.gate.live ? `Exposed · close it · ${s.gate.hp}/${AW_GHP}` : "Held open by the First Silence", s.gate.hp, AW_GHP, s.gate.live, s.gate.out, clm("gate", 0, "Gatebreaker"), 1);
  const arks = s.arks.map((a, j) => ({ a, x: AW_ARKS[j] })).filter(o => o.a.out).map(({ a, x }) => `<div class="crcboss hcboss awark${a.live ? " open" : " dead"}"><img src="art/hc/c_ark.webp" alt="" loading="lazy"><div><b>⟁ ${esc(x.name)}</b><small>${a.dead ? "Broken short of the Core" : a.land ? "Landed at the Core · the Choir is stronger" : `${Math.round(a.u * 100)}% of the way · lands in ${ftime((1 - a.u) * AW_AF)} · ${a.hp}/${AW_AHP}`}</small><div class="mimbar hvbar"><i style="width:${a.u * 100}%"></i></div></div>${a.live ? `<div class="hcbtns"><button class="btn pri" data-act="hcGo" data-id="${x.id}">Strike</button></div>` : ""}</div>`).reverse().join("");
  return `<h3>The Awakening · ${s.landed} Ark${s.landed === 1 ? "" : "s"} landed${s.landed ? ` · the Choir is ${Math.round(AW_K * 100 * s.landed)}% stronger` : ""}</h3>${head}<p class="note">An Oblivion Ark comes through the Gate every 8 hours and sails 40 hours for the Core: five wins break one. Every Ark that lands makes the whole Choir 4% stronger for the rest of the season. Break the First Silence and the Gate is exposed; close the Gate and no more Arks come. The Sovereign's shields drink the dark: relight the galaxy to weaken them.</p>
  <div class="crcbosses">${bosses}</div>${arks ? `<div class="crcbosses awarks">${arks}</div>` : ""}`; }
setTimeout(() => Object.assign(ACT, {
  awClaim: d => { const k = d.k, M = hcS(), b = awBo(awSt(now()), k); if (!b.dead || !(b.hit && b.hit[G.me]) || M.got["aw" + k]) return; M.got["aw" + k] = 1; S.medals = S.medals || {};
    if (k === "sov") { M.m.heart = (M.m.heart || 0) + 1; S.medals.sov = 1; awOpenCache(); }
    else if (k === "fs") { M.m.reactor = (M.m.reactor || 0) + 4; S.shards = (S.shards || 0) + 30; S.medals.fs = 1; toast("+◆30 and 4 Eclipse Reactor Cells", "win"); }
    else { M.m.reactor = (M.m.reactor || 0) + 3; S.shards = (S.shards || 0) + 25; S.medals.gate = 1; toast("Gatebreaker: +◆25 and 3 Eclipse Reactor Cells", "win"); }
    dirty(); try { logReward(k === "sov" ? "The Choir Sovereign" : k === "fs" ? "The First Silence" : "Gatebreaker", null, { shards: k === "fs" ? 30 : k === "gate" ? 25 : 0, kind: "event" }); } catch (e) {} renderSheet(); },
  awFinale: () => { try { awFinale(1); } catch (e) {} } }), 0);
/* the Nullbreaker Equipment Cache, opened on the spot: ◆80, two gold accelerators, a Titan Core and Choir materials */
function awOpenCache() { S.shards = (S.shards || 0) + 80; giveItem("xb_gold", 2); S.tcore = (S.tcore || 0) + 1; const M = hcS(); M.m.reson = (M.m.reson || 0) + 10; M.m.circuit = (M.m.circuit || 0) + 6; dirty();
  toast("A Sovereign Heart Fragment, and the Nullbreaker Equipment Cache: ◆80, 2 gold accelerators, a Titan Core and Choir materials", "win"); try { logReward("Nullbreaker Equipment Cache", null, { shards: 80, kind: "event" }); } catch (e) {} }
/* ---------- The Last Light: the finale, once on every device that sees it, and again from the hub ---------- */
const AW_FIN = [["art/hc/s_finale.webp", "Every fleet in the galaxy came to the Gate. Some of them had been at war with each other the day before."], ["art/hc/b_sovereign_tall.webp", "The Sovereign's song broke on the last note. It didn't sound like anger. It sounded like surprise."],
  [null, "And then the stars came back. All of them, at once, like a city with the power restored."], [null, "The Choir is gone. The Gate is a ring of cold glass. And somewhere beyond it, something is still listening."]]; /* the last two over the living map, its stars relit */
function awFinale(again) { const M = hcS(); if (!again && M.fin) return; M.fin = 1; dirty(); if (document.getElementById("hccine")) return; const el = document.createElement("div"); el.id = "hccine"; el.className = "awfin";
  el.innerHTML = `<img alt=""><div class="hcchap"><small>The Hollow Choir</small><b>The Last Light</b></div><div class="cap"></div>`; document.body.appendChild(el); const img = el.querySelector("img"), cap = el.querySelector(".cap"); let i = -1, t = 0;
  const next = () => { clearTimeout(t); i++; if (i >= AW_FIN.length) { el.classList.remove("on"); setTimeout(() => el.remove(), 1400); return; } img.style.opacity = 0; cap.style.opacity = 0;
    setTimeout(() => { const src = AW_FIN[i][0]; el.classList.toggle("see", !src); if (src) { img.src = src; img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; img.style.opacity = 1; } cap.innerHTML = `${esc(AW_FIN[i][1])}<small>Tap to continue</small>`; cap.style.opacity = 1; try { sbSay(AW_FIN[i][1]); } catch (e) {} }, 700); t = setTimeout(next, 9000); };
  el.addEventListener("click", next); requestAnimationFrame(() => el.classList.add("on")); setTimeout(next, 900); }
/* the Advisor, once each, as the awakening goes on; the finale for anyone who wasn't there when the Sovereign fell */
function awTick(T) { try { if (!G.ready || sheet || battle) return; const s = awState(T); if (!s.on) return; hcSay("gate"); if (s.fs.live) hcSay("fs"); if (s.sov.live) hcSay("sov"); if (s.landed) hcSay("ark"); if (s.lit && !hcS().fin && view === "galaxy") awFinale(); } catch (e) {} }
/* the sculpts for the awakening's ships (v887), and the hole through the Gate: a black disc with a slow violet swirl */
setTimeout(() => Object.assign(HC_SC, { hcark: { s: .8, eng: [[-4.0, 0, 0, .3]] }, hcfs: { s: 1, eng: [[-3.3, .1, .9, .3], [-3.3, .1, -.9, .3]] }, hcsov: { s: 1, eng: [] }, hcgate: { s: 1, eng: [] } }), 0);
function awGateHole(g) { const d = new TH.Mesh(new TH.CircleGeometry(8.1, 64), new TH.MeshBasicMaterial({ color: 0x000000, side: TH.DoubleSide })); d.rotation.y = Math.PI / 2; g.add(d);
  const sw = new TH.Mesh(new TH.RingGeometry(1.5, 8.0, 64, 1), hcMats().uv.clone()); sw.material.opacity = .22; sw.material.side = TH.DoubleSide; sw.rotation.y = Math.PI / 2; g.add(sw); hcSpin(sw, 0, 0, 0, 0, .05); }
