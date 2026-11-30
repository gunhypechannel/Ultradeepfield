/* ---------- v897 the Firstborn Pantheon: winning against a Titan, its sheet, its look on the map and in battle, the owner's preview ---------- */
const PN_SAY = { /* drafts, not voiced */
  aw_sol: "Commander, a star just woke up inside a cage. Solarion. Its containment anchors are failing; if they all go before we stabilise it, it burns free.",
  aw_ves: "Something huge is swimming between the rifts, Commander. Vespera. Close the rifts and she'll have nowhere left to go.",
  aw_nex: "Nexaris has woken. It's sunk roots into the dead worlds round it, and every root heals it. Cut the roots first.",
  aw_xer: "A flower is opening in the dark, Commander, and reality is opening with it. Xerathis. Its heart stays sealed until most of its petals are broken at once.",
  aw_aur: "The Eternal Bastion has risen to guard the First Seal. Its shield holds while three spires stand. This is a siege, Commander. Bring everyone.",
  aw_shv: "Shivara, the Celestial Arbiter, has come to judge us. Its relics shield it. Strike between its judgments.",
  aw_qtz: "Quetzalcoatl is here, Commander. The storm round it is alive. There are old Architect conductors in the zone: charge them and turn its lightning back on it.",
  aw_tha: "The Worldforger is awake and reshaping worlds again. Its collectors keep it running. Take them out.",
  aw_ifx: "Ifryx, the First Flame. It looks almost holy, Commander. I don't trust it.",
  tr_aur: "The Bastion is standing up. Commander, the whole fortress just stood up.", tr_shv: "It's rearing up, Commander. Onto two legs. Its ivory is cracking, the light is going into its core and coming out red. The Arbiter has fallen into eclipse.",
  tr_qtz: "The storm's turned crimson. Quetzalcoatl is coiling round something dark, and the conductors have gone wrong. Every one we haven't charged now feeds it.", tr_ifx: "The white flame just turned red-black. The Celestial Flame is gone. The Infernal Sovereign is what's left, and its furnaces are heating the whole zone.",
  fa: "It's down, Commander. Everyone who struck it can claim their share." };
function pnSay(k, once) { try { const M = pnS(); if (M.said[once || k]) return; M.said[once || k] = 1; dirty(); setTimeout(() => { try { sbSay(PN_SAY[k]); } catch (e) {} }, 500); } catch (e) {} }
function pnWin(x, rep, T) { const D = PN_BY[x.pnk], M = pnS(), L = pnLoot(x), dmg = Math.max(1, rep && rep.pnDmg || 1);
  for (const k in L) if (k !== "pts") M.inv[k] = (M.inv[k] || 0) + L[k]; dirty(); rep.pnLoot = L;
  pnWrite((cur, T2) => { const t = pnTi(cur, D.k, T2), F = D.forms[t.f || 0], C = F.comp; if (t.dead) return "gone";
    const s = pnState(T2).t[D.k]; t.hp = s.hp; t.rt = T2; if (C && C.role === "heat") { t.heat = s.heat; t.ht = T2; }
    if (x.pnc) { if (!C || x.cj >= C.c) return "gone"; let c = pnCi(t, D, x.cj); if (c.dead && !pnCDown(c, D, T2)) c = t.c[x.cj] = { hp: C.hp };
      if (C.role === "conductor") { c.hp = Math.max(0, (c.hp == null ? C.hp : c.hp) - 1); if (c.hp <= 0) { c.ch = T2; c.hp = C.hp; return "charged"; } return "chit"; }
      if (c.dead) return "gone"; c.hp = Math.max(0, c.hp - 1); t.hit[G.me] = (t.hit[G.me] || 0) + 1; if (c.hp <= 0) { c.dead = T2; return "cfell"; } return "chit"; }
    if (s.sealed) return "sealed";
    t.hp = Math.max(0, t.hp - dmg); t.hit[G.me] = (t.hit[G.me] || 0) + dmg;
    if (t.hp <= 0) { t.dead = T2; return "fell"; }
    if (D.forms.length > 1 && !t.f && t.hp <= D.hp * (D.tr || .5)) { t.f = 1; t.fT = T2; t.ht = T2; t.heat = 0; t.c = {}; return "turn"; } return "hit"; })
    .then(r => { if (r == null) return; const s = pnState(now()).t[D.k], nm = x.name;
      if (r === "hit") note(`${nm}: ${dmg > 1 ? dmg + " sections" : "a section"} broken. ${s.hp}/${s.max} left.`, "win");
      else if (r === "chit") note(`${nm}: ${x.pnc && s.F.comp && s.F.comp.role === "conductor" ? "charging" : "a section broken"}. ${(s.cs[x.cj] || {}).hp || 0} to go.`, "win");
      else if (r === "charged") note(`${nm} is charged for ${Math.round(s.F.comp.ch / PN_H)} hours. ${s.charged} conductor${s.charged > 1 ? "s" : ""} charged now.`, "win");
      else if (r === "cfell") note(`${nm} is down. ${s.clive} ${s.F.comp.n.toLowerCase()}${s.clive === 1 ? "" : "s"} left standing.`, "win");
      else if (r === "turn") { note(`${D.n} is changing. ${s.F.n} has come.`, "win"); pnSay("tr_" + D.k, "tr" + D.k + s.r); pnTurnFx(D.k); }
      else if (r === "fell") { note(`${D.n} has fallen. Everyone who struck it can claim their share on its sheet.`, "win"); pnSay("fa", "fa" + D.k + s.r); }
      else if (r === "sealed") note(s.sealed, "warn"); else note(`${nm} was already gone.`, "warn"); dirty(); try { renderSheet(); } catch (e) {} }); }
function pnClaim(k) { const s = pnState(now()).t[k], D = PN_BY[k], M = pnS(), id = k + s.r; if (!s.dead || !s.hit[G.me] || M.got[id]) return; M.got[id] = now();
  const n = s.hit[G.me], L = { [k]: 10 + n * 2, ess: 8 + n, ["key_" + k]: 1 }; for (const q in L) M.inv[q] = (M.inv[q] || 0) + L[q]; S.shards = (S.shards || 0) + 3; dirty();
  toast(`${D.n}'s share: ${L[k]} ${D.mat[0]}, ${L.ess} Firstborn Essence${M.inv["key_" + k] === 1 ? `, the ${D.key}` : ""} and ◆3.`); renderSheet(); }
const PN_ESS = ["Firstborn Essence", "✧", "#fff2c8"];
const pnMatName = k => k === "ess" ? PN_ESS : /^key_/.test(k) ? [PN_BY[k.slice(4)].key, "⚿", "#ffe08a"] : PN_BY[k] ? PN_BY[k].mat : [k, "•", "#ccc"];
/* ---------- the sheet ---------- */
function pnHeadArt(x) { const s = pnState(now()).t[x.pnk], F = s.F; return `<div class="monart pnart" style="--pc:${F.col || s.D.col}"><img src="art/pn/${F.art}_w.webp" alt="" loading="lazy">${x.pnc ? `<span class="pncomp">${esc(F.comp ? F.comp.n : "")} · ${esc(s.D.n)}</span>` : `<span class="pnform">${s.D.forms.length > 1 ? (s.fi ? "Second form" : "First form") + " · " : ""}${esc(s.D.cls)}</span>`}</div>`; }
function pnBar(s) { return `<div class="pnbar"><i style="width:${s.hp / s.max * 100}%"></i><b style="left:33%"></b><b style="left:66%"></b>${s.D.forms.length > 1 && !s.fi ? `<em style="left:${(s.D.tr || .5) * 100}%"></em>` : ""}</div>`; }
function pnInfo(x, T) { const st = pnState(T), s = st.t[x.pnk], D = s.D, F = s.F, C = F.comp, M = pnS();
  if (!s.aw) return `Not yet awake</dd><dt>Awakens</dt><dd>Chapter ${D.i + 1} of the Pantheon`;
  const telH = s.tel.filter(L => L.ok || L.L.P > 1).map(L => `<div class="pntel${L.on ? (L.L.eff.dmg ? " good" : " bad") : ""}"><b>${esc(L.L.n)}</b><span>${L.on ? (L.L.P > 1 ? "Now · " + ftime(L.end) + " left" : "Now") : L.ok ? "In " + ftime(L.next) : "Not yet"}</span><small>${esc(L.L.d)}</small></div>`).join("");
  if (x.pnc) { const c = s.cs[x.cj] || {}, role = C && C.role; return `${esc(C ? C.n : "")} of ${esc(D.n)}</dd><dt>${role === "conductor" ? "Charge" : "Sections"}</dt><dd>${role === "conductor" ? (c.chg ? `Charged · ${ftime(c.ch + C.ch - T)} left` : `${C.hp - (c.hp == null ? C.hp : c.hp)}/${C.hp} wins to charge`) : `${c.hp}/${C.hp}`}</dd><dt>What it does</dt><dd>${esc(C ? C.d : "")}${D.rg && role !== "conductor" ? `</dd><dt>Grows back</dt><dd>${ftime(D.rg)} after it breaks` : ""}</dd><dt>Its guard</dt><dd>${pnForceTxt(x)}`; }
  const comps = C ? `<div class="pncs">${s.cs.map((c, j) => `<button class="pnc${c.live ? (c.chg ? " chg" : "") : " down"}" data-act="hcGo" data-id="pn_${D.k}_c${j}"><b>${esc(C.nm[j])}</b><small>${C.role === "conductor" ? (c.chg ? "Charged" : "Uncharged") : c.live ? `${c.hp}/${C.hp}` : D.rg ? "Down · regrows" : "Down"}</small></button>`).join("")}</div>` : "";
  const mine = s.hit[G.me] || 0, who = Object.keys(s.hit).length;
  const claim = s.dead && mine ? (M.got[D.k + s.r] ? `<span class="pill">Claimed</span>` : `<button class="btn pri" data-act="pnClaim" data-k="${D.k}">Claim your share</button>`) : "";
  const m = pnMods(x, s);
  return `${esc(D.t)} · Phase ${["", "I", "II", "III"][s.ph]}</dd></dl>
    <div class="pnpanel" style="--pc:${F.col || D.col}">${pnBar(s)}<div class="pnhp"><span>${s.hp}/${s.max} sections</span><span>${s.D.forms.length > 1 && !s.fi ? `Changes form at ${Math.round(s.max * (D.tr || .5))}` : s.fi ? esc(F.n) : ""}</span></div>
    ${s.sealed ? `<p class="pnseal">⛨ ${esc(s.sealed)}</p>` : ""}${m.dmg > 1 ? `<p class="pnexp">✦ Exposed: every win breaks ${m.dmg} sections.</p>` : ""}
    ${C ? `<h3>${esc(C.n)}s</h3><p class="note">${esc(C.d)}</p>${comps}` : ""}${s.heat ? `<p class="pnseal">♨ Heat ${s.heat}/10</p>` : ""}
    <h3>What it does</h3>${telH}${F.always ? `<div class="pntel bad"><b>${esc(F.always.n)}</b><span>Always</span><small>${esc(F.always.d)}</small></div>` : ""}
    <h3>The fight</h3><p class="note">${s.dead ? `Fallen. It wakes again in ${ftime(s.rest - T)}.` : `You have broken ${mine} section${mine === 1 ? "" : "s"}; ${who} commander${who === 1 ? "" : "s"} have struck it.`} ${claim}</p>
    <p class="note pnlore">${esc(D.lore)}</p></div><dl class="kv"><dt>Its guard</dt><dd>${pnForceTxt(x)}`; }
const pnForceTxt = x => Object.entries(pnForce(x)).filter(([k]) => PN_M[k] === "esc").map(([k, v]) => `${v} ${AL[k].n}`).join(" · ") || "none";
/* ---------- the models: sculpted after the paintings (tools/sculpt/pn_*.py -> docs/art/pn/m), the components and the spawn built in code ---------- */
const PN_SC = { pn_sol: ["sol", 1], pn_ves: ["ves", 1], pn_nex: ["nex", 1], pn_xer: ["xer", 1], pn_aur: ["aur", 1], pn_aurs: ["aurs", 1], pn_shv: ["shv_r", 1], pn_shvf: ["shv_f", 1], pn_qtz: ["qtz_r", 1], pn_qtzf: ["qtz_f", 1], pn_tha: ["tha", 1], pn_ifx: ["ifx_r", 1], pn_ifxf: ["ifx_f", 1] }, PN_GEO = {};
const PN_MSC = { pn_sol: 2.6, pn_ves: 2.8, pn_nex: 2.7, pn_xer: 2.6, pn_aur: 3, pn_aurs: 3, pn_shv: 2.8, pn_shvf: 2.8, pn_qtz: 2.8, pn_qtzf: 2.8, pn_tha: 2.8, pn_ifx: 2.8, pn_ifxf: 2.8 };
function pnSculptLoad(k) { const D = PN_SC[k]; if (!D || !TH || typeof fetch !== "function") return; const L = pnSculptLoad.L || (pnSculptLoad.L = {}); if (L[D[0]]) return; L[D[0]] = 1;
  sculptFetch("art/pn/m/", D[0], 1, (a, bg) => { PN_GEO[D[0] + "_g"] = bg; PN_GEO[D[0]] = a; pnSwap(k); }); }
function pnSwap(k) { try { if (STU && STU.cache) for (const key in STU.cache) if (key.startsWith(k + "|")) delete STU.cache[key]; delete MMERGE[k]; if (G3) { if (G3.monMaster) delete G3.monMaster[k];
    if (G3.pirates) for (const [id, o] of [...G3.pirates]) { const x = PB[id]; if (x && x.pnk && x.mon === k) { G3.scene.remove(o.grp); G3.pirates.delete(id); } } } } catch (e) { console.warn("pn swap", e); } }
function pnSculptMat() { if (pnSculptMat.M) return pnSculptMat.M; const b = cntMeshMat(), m = b.clone(); m.onBeforeCompile = b.userData.obc; m.userData.obc = b.userData.obc; m.customProgramCacheKey = () => "pnsculpt"; m.envMapIntensity = .6; return pnSculptMat.M = m; }
const pnColN = c => parseInt(c.slice(1), 16);
function pnGlowSp(col, s, o) { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(hexRgb(col), .9), color: 0xffffff, transparent: true, opacity: o == null ? .5 : o, blending: TH.AdditiveBlending, depthWrite: false })); sp.scale.setScalar(s); return sp; }
function pnBuild(k) { const t = PN_M[k], D = PN_BY[t]; if (t === "esc") return pnEscort(k); const F = D && D.forms.find(F => F.m === k);
  if (F) { pnSculptLoad(k); const S0 = PN_SC[k], g = new TH.Group(), col = F.col || D.col; g.userData.eng = []; g.userData.engCol = [0xffffff, pnColN(col)]; g.userData.keepGeo = 1;
    if (PN_GEO[S0[0]]) { const m = new TH.Mesh(PN_GEO[S0[0]], pnSculptMat()); m.userData.sculpt = 1; g.add(m); sculptGhost(g, PN_GEO[S0[0] + "_g"], 1); }
    else { const m = new TH.Mesh(new TH.IcosahedronGeometry(1.6, 2), new TH.MeshStandardMaterial({ color: 0x222228, emissive: pnColN(col), emissiveIntensity: .35, roughness: .5, metalness: .6 })); g.add(m); }
    const h = pnGlowSp(col, 9, .28); h.userData.sculpt = 1; g.add(h); return g; }
  return pnCompModel(k, D); }
/* the components, in code: each Titan's its own shape */
function pnCompModel(k, D) { const g = new TH.Group(), F = D.forms.find(F => F.comp && F.comp.m === k) || D.forms[0], col = pnColN(F.col || D.col), role = F.comp ? F.comp.role : "";
  const metal = new TH.MeshStandardMaterial({ color: D.k === "aur" || D.k === "shv" && k === "pnc_shv" || D.k === "ifx" && k === "pnc_ifx" ? 0xd8d0bc : D.k === "tha" ? 0xb8c4d0 : 0x3a3430, roughness: .38, metalness: .8 });
  const glow = new TH.MeshBasicMaterial({ color: col, toneMapped: false }), add = (geo, mat, x, y, z) => { const m = new TH.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); g.add(m); return m; };
  if (role === "shield" && D.k === "sol") { add(new TH.TorusGeometry(1.1, .16, 8, 40), metal).rotation.x = Math.PI / 2; add(new TH.CylinderGeometry(.22, .4, 2.4, 8), metal, 0, -.4); add(new TH.SphereGeometry(.32, 16, 12), glow, 0, .9); }
  else if (role === "rift") { const m = add(new TH.TorusGeometry(1.3, .06, 6, 64), glow); m.scale.y = 1.9; add(new TH.PlaneGeometry(2.2, 4.6), new TH.MeshBasicMaterial({ color: 0x08020f, transparent: true, opacity: .85, side: TH.DoubleSide })).scale.set(1, 1, 1); }
  else if (role === "regen") { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; add(new TH.CylinderGeometry(.06, .2, 2.6, 6), metal, Math.cos(a) * .5, -.6, Math.sin(a) * .5).rotation.set(Math.sin(a) * .5, 0, Math.cos(a) * .5); } add(new TH.SphereGeometry(.55, 16, 12), new TH.MeshStandardMaterial({ color: 0x1a2a1a, emissive: col, emissiveIntensity: .8, roughness: .5 }), 0, .6); }
  else if (role === "petal") { const m = add(new TH.OctahedronGeometry(1, 0), new TH.MeshPhysicalMaterial({ color: 0x6a3a9a, emissive: col, emissiveIntensity: .35, roughness: .08, metalness: .1, transmission: .3, transparent: true, opacity: .9 })); m.scale.set(.5, 2.6, .18); }
  else if (role === "matrix") { add(new TH.ConeGeometry(.5, 3.4, 6), metal, 0, .8); add(new TH.CylinderGeometry(.75, .9, .5, 6), metal, 0, -.9); add(new TH.SphereGeometry(.18, 12, 8), glow, 0, 2.6); }
  else if (role === "conductor") { add(new TH.CylinderGeometry(.12, .3, 3.4, 6), metal, 0, 0); for (let i = 0; i < 3; i++) add(new TH.TorusGeometry(.45 - i * .1, .05, 6, 24), glow, 0, .5 + i * .45).rotation.x = Math.PI / 2; }
  else if (role === "drain") { add(new TH.CylinderGeometry(.9, .5, .5, 12), metal); add(new TH.CylinderGeometry(.1, .1, 3, 6), glow, 0, -1.6); add(new TH.TorusGeometry(1.1, .08, 6, 40), glow).rotation.x = Math.PI / 2; }
  else if (role === "heat") { add(new TH.CylinderGeometry(.7, 1, 1.8, 8), metal); add(new TH.SphereGeometry(.5, 12, 10), glow, 0, 1); }
  else { add(new TH.OctahedronGeometry(.8, 0), metal); add(new TH.TorusGeometry(1.1, .05, 6, 48), glow).rotation.x = Math.PI / 2; add(new TH.SphereGeometry(.3, 12, 8), glow); }
  g.add(pnGlowSp(F.col || D.col, 5, .35)); g.userData.eng = []; return g; }
function pnEscort(k) { const c = pnColN(PN_ESC[k][2]), g = new TH.Group(); const m = new TH.Mesh(new TH.ConeGeometry(.35, 1.4, 5), new TH.MeshStandardMaterial({ color: 0x2a2a30, emissive: c, emissiveIntensity: .4, roughness: .4, metalness: .7 })); m.rotation.z = -Math.PI / 2; g.add(m);
  g.add(new TH.Mesh(new TH.SphereGeometry(.18, 10, 8), new TH.MeshBasicMaterial({ color: c, toneMapped: false }))); g.userData.eng = [[-.7, 0, 0, .12]]; g.userData.engCol = [0xffffff, c]; return g; }
/* ---------- the zones on the map ---------- */
function pnMapPose(it, o, t, T) { const D = PN_BY[it.pnk]; if (!D) return; o.pnM = o.pnM || it.mon;
  if (it.pnc) { o.body.position.set(0, Math.sin(t * .0004 + it.cj) * .3, 0); o.body.rotation.set(0, t * .00004 + it.cj, 0); o.body.scale.setScalar(D.k === "aur" ? 2.2 : 2); return; }
  if (!o.pnFx || o.pnFxM !== it.mon) { if (o.pnFx) o.grp.remove(o.pnFx.g); o.pnFx = pnFx(D, it.mon); o.pnFxM = it.mon; o.grp.add(o.pnFx.g); } o.pnFx.g.scale.setScalar(PN_MSC[it.mon] || 2.8); try { o.pnFx.tick(t); } catch (e) {}
  o.body.position.set(0, Math.sin(t * .00025 + D.i) * .4, 0); o.body.rotation.set(0, it.a0 + Math.sin(t * .00003 + D.i) * .25 + (D.k === "sol" || D.k === "xer" ? t * .00002 : 0), 0); o.body.scale.setScalar(PN_MSC[it.mon] || 2.8); }

/* ---------- each Titan's own elements, alive round it on the map (slow, as the owner likes motion) ---------- */
function pnPts(n, col, size, op) { const P = new Float32Array(n * 3), g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(P, 3)); const m = new TH.Points(g, new TH.PointsMaterial({ color: col, size, transparent: true, opacity: op == null ? .85 : op, blending: TH.AdditiveBlending, depthWrite: false, sizeAttenuation: true })); m.frustumCulled = false; return m; }
function pnFx(D, mk) { const g = new TH.Group(), F = D.forms.find(F => F.m === mk) || D.forms[0], col = pnColN(F.col || D.col), r = rnd(hash("fx" + mk)), seeds = [];
  const glow = pnGlowSp(F.col || D.col, 6, .5); g.add(glow); let tick = t => { glow.material.opacity = .35 + .15 * Math.sin(t * .0011); glow.scale.setScalar(6 + .5 * Math.sin(t * .0011)); };
  const add = f => { const t0 = tick; tick = t => { t0(t); f(t); }; };
  const swarm = (n, colr, size, place) => { const m = pnPts(n, colr, size); g.add(m); const S = Array.from({ length: n }, () => [r(), r(), r(), r()]); add(t => { const P = m.geometry.attributes.position.array; for (let i = 0; i < n; i++) place(P, i * 3, S[i], t); m.geometry.attributes.position.needsUpdate = true; }); return m; };
  const k = D.k, form2 = mk !== D.forms[0].m;
  if (k === "sol") { const cor = pnGlowSp("#ff7a2a", 11, .4); g.add(cor); add(t => { cor.material.opacity = .3 + .12 * Math.sin(t * .0007); });
    swarm(90, 0xffb04a, .18, (P, j, s, t) => { const u = (s[0] + t * .00006 * (.5 + s[1])) % 1, a = s[2] * TAU, b = (s[3] - .5) * 2.6, R = 1.6 + u * 2.2; P[j] = Math.cos(a) * Math.cos(b) * R; P[j + 1] = Math.sin(b) * R; P[j + 2] = Math.sin(a) * Math.cos(b) * R; }); }
  if (k === "ves") swarm(120, 0xc49aff, .14, (P, j, s, t) => { const u = (s[0] + t * .00004) % 1; P[j] = 1 - u * 9; P[j + 1] = (s[1] - .5) * 1.2 * (1 + u); P[j + 2] = (s[2] - .5) * 7 * (1 - u * .4); });
  if (k === "nex") swarm(110, 0x7aff9a, .13, (P, j, s, t) => { const u = (s[0] + t * .00003) % 1, a = s[1] * TAU + t * .00005; P[j] = Math.cos(a) * (1 + s[2] * 3); P[j + 1] = -2.5 + u * 7; P[j + 2] = Math.sin(a) * (1 + s[2] * 3); });
  if (k === "xer") { const sh = [], mat = new TH.MeshStandardMaterial({ color: 0x3a1a5a, emissive: 0xb060ff, emissiveIntensity: .7, roughness: .1, metalness: .3 });
    for (let i = 0; i < 16; i++) { const m = new TH.Mesh(new TH.OctahedronGeometry(.25 + r() * .25, 0), mat); m.scale.set(.5, 1.6, .5); g.add(m); sh.push([m, r() * TAU, 3 + r() * 2, (r() - .5) * 4, .00004 + r() * .00004]); }
    add(t => { for (const [m, a, R, y, w] of sh) { const b = a + t * w; m.position.set(Math.sin(b * .5) * 1.2 - .5, y + Math.sin(t * .0004 + a) * .3, 0); m.position.y += Math.sin(b) * R * .6; m.position.z = Math.cos(b) * R; m.rotation.set(t * .0002 + a, t * .0003, 0); } }); }
  if (k === "aur") { const rings = [0, 1, 2].map(i => { const m = new TH.Mesh(new TH.TorusGeometry(1.2 + i * .55, .03, 6, 96), new TH.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: .55, blending: TH.AdditiveBlending, toneMapped: false })); m.rotation.x = Math.PI / 2; m.position.y = 3.6 + i * .25; g.add(m); return m; });
    add(t => rings.forEach((m, i) => { m.rotation.z = t * (i % 2 ? -.00004 : .00005); })); swarm(60, 0x9fd4ff, .12, (P, j, s, t) => { const u = (s[0] + t * .00003) % 1; P[j] = (s[1] - .5) * 2; P[j + 1] = -3.8 + u * 1.5; P[j + 2] = (s[2] - .5) * 2; }); }
  if (k === "shv") { const ec = new TH.Mesh(new TH.CircleGeometry(1.1, 48), new TH.MeshBasicMaterial({ color: form2 ? 0x000000 : 0xcfe6ff, transparent: true, opacity: form2 ? .9 : .25, side: TH.DoubleSide, depthWrite: false, blending: form2 ? TH.NormalBlending : TH.AdditiveBlending }));
    ec.position.set(-1.2, 2.25, 0); ec.rotation.y = Math.PI / 2; g.add(ec); const co = pnGlowSp(form2 ? "#ff3a6a" : "#9fd4ff", 6, .55); co.position.copy(ec.position); g.add(co); add(t => { co.material.opacity = .4 + .2 * Math.sin(t * .0008); });
    swarm(70, form2 ? 0xff5a3a : 0xcfe6ff, .12, (P, j, s, t) => { const a = s[0] * TAU + t * .00004 * (s[1] > .5 ? 1 : -1), R = 1.6 + s[2] * 1.2; P[j] = -1.2; P[j + 1] = 2.25 + Math.sin(a) * R; P[j + 2] = Math.cos(a) * R; }); }
  if (k === "qtz") { const B = new Float32Array(16 * 6), bg = new TH.BufferGeometry(); bg.setAttribute("position", new TH.BufferAttribute(B, 3)); const bl = new TH.LineSegments(bg, new TH.LineBasicMaterial({ color: form2 ? 0xff3a7a : 0xbfe8ff, transparent: true, opacity: .9, blending: TH.AdditiveBlending })); bl.frustumCulled = false; g.add(bl); let last = 0;
    add(t => { if (t - last < 140) return; last = t; let x = (Math.random() - .5) * 4, y = (Math.random() - .5) * 6, z = (Math.random() - .5) * 4; for (let i = 0; i < 16; i++) { B[i * 6] = x; B[i * 6 + 1] = y; B[i * 6 + 2] = z; x += (Math.random() - .5) * .9; y += (Math.random() - .5) * .9; z += (Math.random() - .5) * .9; B[i * 6 + 3] = x; B[i * 6 + 4] = y; B[i * 6 + 5] = z; } bg.attributes.position.needsUpdate = true; bl.visible = Math.random() < .55; });
    swarm(80, form2 ? 0xff5ad0 : 0x9fc8ff, .13, (P, j, s, t) => { const a = s[0] * TAU + t * .00006, R = 2.6 + s[1]; P[j] = Math.cos(a) * R; P[j + 1] = -3 + s[2] * 6; P[j + 2] = Math.sin(a) * R; }); }
  if (k === "tha") swarm(140, 0x9fe0ff, .12, (P, j, s, t) => { const i = Math.floor(s[0] * 6), a = i / 6 * TAU + .26, u = (s[1] + t * .00012) % 1, R = 3.0 + s[2] * .3; P[j] = Math.cos(a) * R; P[j + 1] = -3.4 - u * 3.5; P[j + 2] = Math.sin(a) * R; });
  if (k === "ifx") { const hot = pnGlowSp(form2 ? "#ff3a1a" : "#ffe08a", 9, .3); hot.position.y = -1; g.add(hot);
    swarm(130, form2 ? 0xff5a1a : 0xffe6a0, .14, (P, j, s, t) => { const u = (s[0] + t * .00005 * (.6 + s[1])) % 1, a = s[2] * TAU; P[j] = Math.cos(a) * (1.2 + s[3] * 2.4) + Math.sin(t * .0005 + s[3] * 9) * .2; P[j + 1] = -3.5 + u * 8; P[j + 2] = Math.sin(a) * (1.2 + s[3] * 2.4); }); }
  return { g, tick }; }
let PNZ = null;
function pnMapTick(W, t, T) { if (!W || !W.scene) return; const st = pnState(T);
  if (W.pirates) for (const [id, o] of [...W.pirates]) { const x = PB[id]; if (x && x.pnk && o.pnM && o.pnM !== x.mon) { W.scene.remove(o.grp); W.pirates.delete(id); } } /* a Titan that has changed form is built again */
  if (!W.pnZ) { W.pnZ = PN_DEF.map(D => pnZone(W, D)); }
  for (const z of W.pnZ) { const s = st.t[z.D.k], vis = !!s.live; z.g.visible = vis; if (!vis) continue; const p = pnP(z.D, {}, T); z.g.position.set(p.x, p.y, p.z);
    const bad = s.tel.some(L => L.on && !L.L.eff.dmg), good = s.tel.some(L => L.on && L.L.eff.dmg) || s.sealed === "" && pnMods({ pnk: z.D.k }, s).dmg > 1, col = s.F.col || z.D.col;
    if (z.col !== col) { z.col = col; z.ring.material.color.set(col); z.neb.material.color.set(col); z.pts.material.color.set(col); }
    z.ring.material.opacity = .22 + (bad || good ? .25 * (.5 + .5 * Math.sin(t * .003)) : 0); if (bad) z.ring.material.color.set(0xff4a3a); else if (good) z.ring.material.color.set(0xffe08a); else z.ring.material.color.set(col);
    z.ring.rotation.z = t * .00002; z.pts.rotation.y = t * (z.D.k === "qtz" ? .00008 : .00002); z.neb.material.opacity = .16 + .04 * Math.sin(t * .0005 + z.D.i);
    if (z.bolt) { z.bolt.visible = Math.sin(t * .011 + z.D.i) > .93; if (z.bolt.visible) z.bolt.rotation.y = Math.random() * TAU; } }
  if (!(pnMapTick.n = ((pnMapTick.n || 0) + 1) % 120)) for (const D of PN_DEF) { const s = st.t[D.k]; if (s.live) pnSay("aw_" + D.k, "aw" + D.k + s.r); } }
function pnZone(W, D) { const g = new TH.Group(), col = pnColN(D.col);
  const ring = new TH.Mesh(new TH.RingGeometry(26, 26.8, 128), new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = -D.y + 1; g.add(ring);
  const neb = pnGlowSp(D.col, 80, .16); g.add(neb);
  const n = 260, P = new Float32Array(n * 3), r = rnd(hash("pnz" + D.k)); for (let i = 0; i < n; i++) { const a = r() * TAU, rr = 12 + Math.sqrt(r()) * 20, h = D.k === "nex" || D.k === "tha" ? (r() - .5) * 6 : (r() - .5) * 18; P[i * 3] = Math.cos(a) * rr; P[i * 3 + 1] = h; P[i * 3 + 2] = Math.sin(a) * rr; }
  const pg = new TH.BufferGeometry(); pg.setAttribute("position", new TH.BufferAttribute(P, 3)); const pts = new TH.Points(pg, new TH.PointsMaterial({ color: col, size: D.k === "xer" || D.k === "aur" ? 1.1 : .7, transparent: true, opacity: .7, blending: TH.AdditiveBlending, depthWrite: false })); g.add(pts);
  let bolt = null; if (D.k === "qtz" || D.k === "sol" || D.k === "nex") { const B = []; let x = 0, y = 0, z = 0; for (let i = 0; i < 14; i++) { B.push(x, y, z); x += 2 + Math.random() * 2; y += (Math.random() - .5) * 3; z += (Math.random() - .5) * 3; B.push(x, y, z); } const bg = new TH.BufferGeometry(); bg.setAttribute("position", new TH.Float32BufferAttribute(B, 3)); bolt = new TH.LineSegments(bg, new TH.LineBasicMaterial({ color: D.k === "sol" ? 0xffd890 : D.k === "nex" ? 0xb0ffb8 : 0xe0ffff, transparent: true, opacity: .9, blending: TH.AdditiveBlending })); g.add(bolt); }
  g.visible = false; W.scene.add(g); return { D, g, ring, neb, pts, bolt }; }
function pnTurnFx(k) { try { const W = G3; if (!W || !W.scene) return; const D = PN_BY[k], p = pnP(D, {}, now()), s = pnGlowSp(pnForm(k).col || D.col, 10, 1); s.position.set(p.x, p.y, p.z); W.scene.add(s); const t0 = performance.now();
    const f = () => { const u = (performance.now() - t0) / 4000; if (u >= 1) { W.scene.remove(s); return; } s.scale.setScalar(10 + u * 160); s.material.opacity = 1 - u; requestAnimationFrame(f); }; f(); } catch (e) {} }
/* ---------- the owner's preview, in the Battle Lab ---------- */
function pnLabHTML(row, b) { const p = S.pnPrev || {}, st = pnState(now()), list = PN_DEF.map(D => { const s = st.t[D.k]; return `${D.n}: ${s.live ? `${s.hp}/${s.max}${s.fi ? " (2nd form)" : ""}` : s.dead ? "fallen" : "asleep"}`; }).join(" · ");
  return row("✹", "The Firstborn Pantheon", `Nine Titans, one every 9 days · ${p.on ? `previewing day ${Math.floor(pnClock(now()).e / PN_D)}` : "off"} · switched off for players until version.json carries "pn": 1${p.on ? "<br>" + list : ""}`,
    PN_DEF.map(D => b("pnPrev", String(D.i * 9 + .5), D.n.slice(0, 4))).join("") + b("pnPrev", "80", "All") + b("pnPrev", "0", "Off") + (p.on ? b("pnReset", "1", "Reset") : "")); }
setTimeout(() => Object.assign(ACT, {
  pnPrev: d => { if (!ownerFree() && !duelOwner()) return; const v = +(d.v != null ? d.v : d.k); S.pnPrev = v ? { on: 1, d: v, at: now() } : null; PNL = {}; dirty(); toast(v ? `Previewing day ${Math.floor(v)} of the Firstborn Pantheon (this device only).` : "Pantheon preview off."); render(); },
  pnReset: () => { if (!ownerFree()) return; pnWrite(cur => { cur.t = {}; }).then(() => { PNL = {}; toast("Preview record cleared: every Titan is fresh."); render(); }); },
  pnClaim: d => pnClaim(d.k) }), 0);
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
.pnart{position:relative;background:radial-gradient(ellipse at 50% 60%,color-mix(in srgb,var(--pc) 22%,transparent),rgba(4,4,8,.85) 70%)}.pnart img{object-position:center 40%}
.pnart .pnform,.pnart .pncomp{position:absolute;left:10px;bottom:8px;font:600 11px/1 system-ui;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.55);border:1px solid color-mix(in srgb,var(--pc) 60%,transparent);padding:5px 8px;border-radius:999px}
.pnpanel{margin:8px 0 10px;padding:10px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--pc) 35%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--pc) 10%,transparent),transparent)}
.pnpanel h3{margin:12px 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--pc)}
.pnbar{position:relative;height:10px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden}.pnbar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,color-mix(in srgb,var(--pc) 70%,#fff),var(--pc));box-shadow:0 0 12px var(--pc)}
.pnbar b{position:absolute;top:0;bottom:0;width:1px;background:rgba(0,0,0,.6)}.pnbar em{position:absolute;top:-2px;bottom:-2px;width:2px;background:#fff;box-shadow:0 0 6px #fff}
.pnhp{display:flex;justify-content:space-between;gap:8px;font-size:12px;opacity:.85;margin-top:4px}
.pnseal{margin:8px 0;padding:6px 9px;border-radius:8px;background:rgba(255,80,60,.1);border:1px solid rgba(255,120,90,.35);font-size:12.5px}
.pnexp{margin:8px 0;padding:6px 9px;border-radius:8px;background:rgba(255,224,138,.12);border:1px solid rgba(255,224,138,.45);font-size:12.5px}
.pncs{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px}.pnc{text-align:left;padding:7px 9px;border-radius:9px;border:1px solid color-mix(in srgb,var(--pc) 45%,transparent);background:rgba(255,255,255,.04);color:inherit;font:inherit}
.pnc b{display:block;font-size:12px}.pnc small{opacity:.75}.pnc.down{opacity:.45;border-style:dashed}.pnc.chg{box-shadow:0 0 10px color-mix(in srgb,var(--pc) 60%,transparent);background:color-mix(in srgb,var(--pc) 14%,transparent)}
.pntel{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)}.pntel b{font-size:12.5px}.pntel span{font-size:12px;opacity:.8}.pntel small{grid-column:1/-1;opacity:.7}
.pntel.bad b{color:#ff8a6a}.pntel.good b{color:#ffe08a}.pnlore{font-style:italic;opacity:.7;margin-top:10px}`; document.head.appendChild(st); } catch (e) {} }, 0);
