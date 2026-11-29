/* ---------- v889 THE GREAT STARS' WONDERS (owner: "Build it all") ----------
   1. Starfall: in a star's solar storm, and for 20 minutes after, pieces of the Architects' wall fall out of its eruptions; send any ships
      to salvage them (once a storm): shards, resources and a Wall-piece. Wall-pieces unlock the Archive's "The Architects' Wall".
   2. Lightkeeper pilgrimage: every day the Advisor names two stars in different layers; send a scout to each (no battle). Both visited
      pays shards, and each first visit to a star recovers its Architect survey (on its page and in the Archive).
   3. Star alignments: every 14 days two stars in different layers line up for 48 hours, a beam of light between them on the map. An
      alliance that holds both gets both stars' bonuses doubled; holding one, half again.
   4. The invasions come for the wonders: while an invasion runs, it raids its own star every 12 hours (the Mimic brood at the Twins of
      Oru, the Carcinid at Thessaly's Veil, the Continuum at the Loom, the Choir at the Crown of Ash). Anyone can beat a raid; if a raid
      goes unbeaten, the star's holders lose its bonus for the next 12 hours.
   5. Starforge: an alliance that has held a star for 7 days can build a Starforge at it; whoever holds the star from then on gets +1 on
      each of its bonuses, and the forge burns on the map in their colour.
   6. Relighting rite: after the Last Light, the holders of a star the Choir put out can perform its rite, once a season: a permanent +1
      on each of its bonuses, written into its history.
   Lines and lore are drafts awaiting the owner's approval. */
const GW_H = 3600e3, GW_FALL = 20 * 60e3, GW_AL = 14 * 864e5, GW_ALD = 48 * GW_H, GW_RW = 12 * GW_H;
const gwS = () => { S.gw = S.gw || {}; const M = S.gw; M.wall = M.wall || 0; M.fall = M.fall || {}; M.pil = M.pil || {}; M.surv = M.surv || {}; M.said = M.said || {}; return M; };
/* 1. starfall: open through the storm and 20 minutes after it; one salvage per storm per commander */
const gwPh = (i, T) => (T + gsStormOff(i)) % GS_STORM_P;
const gwFall = (i, T) => { const ph = gwPh(i, T); return ph < GS_STORM_L + GW_FALL ? GS_STORM_L + GW_FALL - ph : 0; };
const gwFallId = (i, T) => i + ":" + Math.floor((T + gsStormOff(i)) / GS_STORM_P);
/* 2. the day's pilgrimage: two stars in different layers, the same for a commander all day */
function gwPilStars(T) { const day = Math.floor(T / 864e5), h = hash((G.me || "x") + ":pil:" + day), a = h % 12; let b = (a + 2 + (h >>> 5) % 9) % 12; if (GS_DEF[b].lay === GS_DEF[a].lay) b = (b + 2) % 12; return [a, b]; }
/* 3. alignments */
function gwAlign(T) { const k = Math.floor(T / GW_AL), ph = T - k * GW_AL; if (ph >= GW_ALD) return { on: false, next: (k + 1) * GW_AL - T }; const h = hash("align" + k), a = h % 12; let b = (a + 3 + (h >>> 6) % 7) % 12; if (GS_DEF[b].lay === GS_DEF[a].lay) b = (b + 2) % 12; return { on: true, a, b, left: GW_ALD - ph }; }
/* 4. the invasions' raids: [key, name, is it running, star, force by layer, unit drawn on the map] */
const GW_INV = [["mim", "The Mimic brood", T => { const w = mimWeek(T); return w >= 1 && w <= 4; }, 2, L => ({ mstalk: 6 + 4 * L, mhunt: 3 + 2 * L, mguard: 1 + L }), "mhunt"],
  ["crc", "The Carcinid tide", T => { const w = crcWeek(T); return w >= 1 && w <= 4; }, 4, L => ({ cscut: 6 + 4 * L, cwar: 3 + 2 * L, cguard: 1 + L }), "cwar"],
  ["cnt", "The Continuum", T => cntOn(T), 9, L => ({ cnint: 4 + 3 * L, cnexe: 2 + L, cnasm: 1 + (L >> 1) }), "cnexe"],
  ["hc", "The Hollow Choir", T => hcOn(T), 11, L => ({ hcseek: 4 + 2 * L, hcreav: 2 + L, hclanc: 1 + (L >> 1) }), "hcreav"]];
const GW_RM = {}; GW_INV.forEach(R => { GW_RM["gw" + R[0]] = R[5]; });
const GW_RAIDS = GW_INV.map(([k, nm, on, i, F, u]) => ({ id: "gwr" + k, kind: "pirate", mon: "gw" + k, hj: i, lvl: GS_DEF[i].lvl, r: 1, a0: 0, hvx: 1, gwi: k, name: `${nm} at ${GS_DEF[i].n}`,
  mv: (T, o) => { o = o || {}; const D = GS_DEF[i], q = GSO[i].mv(0, {}), a = Math.atan2(q.z, q.x) + 2.1, d = D.R * 2.2 + 9; o.x = q.x + Math.cos(a) * d; o.z = q.z + Math.sin(a) * d; o.y = GS_Y + 1.5; return o; } }));
GW_INV.forEach(([k, nm, on, i]) => { MON["gw" + k] = { n: nm + " raid", sp: "Wonder raid", ic: "⚔", col: "#ffcf6a", rgb: "255,207,106", per: 99, d: `${nm} has come for ${GS_DEF[i].n}. Beat the raid and the star's light stays with whoever holds it.`, names: ["Raid"] }; HC_M["gw" + k] = "gw" + k; });
const gwRaidW = T => Math.floor(T / GW_RW);
function gwRaidLive(x, T) { if (!gsOn()) return false; const R = GW_INV.find(r => "gw" + r[0] === x.mon); if (!R || !R[2](T)) return false; const s = gsSt(T).s[R[3]] || {}; return !(s.raid && s.raid[R[0]] === gwRaidW(T)); }
/* a raid unbeaten through its 12 hours: the star's holders lose its light for the next 12 */
function gwRaidSup(i, T) { const R = GW_INV.find(r => r[3] === i); if (!R) return false; const pw = gwRaidW(T) - 1; if (!R[2](pw * GW_RW + 60e3)) return false; const s = gsSt(T).s[i] || {}; if (!s.al || (s.since || 0) > pw * GW_RW) return false; return !(s.raid && s.raid[R[0]] >= pw); }
const gwRaidForce = x => { const R = GW_INV.find(r => "gw" + r[0] === x.mon); return R ? R[4](GS_DEF[R[3]].lay) : {}; };
function gwRaidWin(x, rep, T) { const R = GW_INV.find(r => "gw" + r[0] === x.mon); if (!R) return; const i = R[3], D = GS_DEF[i], w = gwRaidW(T), sh = 4 + D.lay * 2;
  S.shards = (S.shards || 0) + sh; S.res.m += 40000 * D.lay; S.res.c += 25000 * D.lay; dirty(); gwSay("raid");
  gsWrite(cur => { const s = gsOf(cur, i); s.raid = s.raid || {}; if (s.raid[R[0]] === w) return 0; s.raid[R[0]] = w; s.raidBy = G.me; return 1; })
    .then(ok => note(`${R[1]} is driven back from ${D.n}: +◆${sh} and resources.${ok ? " Its holders keep the star's light." : ""}`, "win")); try { logReward(`Raid at ${D.n}`, null, { shards: sh, kind: "event" }); } catch (e) {} }
/* the bonus, with everything the wonders add: alignments, raids, forges and rites */
function gwBonus(i, s, T) { if (gwRaidSup(i, T)) return 0; const A = gwAlign(T); let m = 1; if (A.on && (i === A.a || i === A.b)) { const st = gsSt(T), o = i === A.a ? A.b : A.a, both = st.s[o] && st.s[o].al === s.al; m = both ? 2 : 1.5; } return m; }
const gwPlus = s => (s.forge ? 1 : 0) + (s.rite || 0);
/* 5. Starforge */
const GW_FC = { m: 1500000, c: 1000000, g: 500000 };
const gwForgeOk = (s, T) => s.al && s.al === S.ally && !s.forge && T - (s.since || T) >= 7 * 864e5;
/* 6. the rite: the holders of a star the Choir put out, once the Last Light has come */
const gwWasDark = (i, T) => { try { if (!awLit(T)) return false; const e = hvEat(T); return hvDrain(i, T).dark || !!(e.ate && e.i === i); } catch (e) { return false; } };
const gwRiteOk = (i, s, T) => s.al && s.al === S.ally && gwWasDark(i, T) && s.riteK !== hcKey();
/* the Architects' surveys of each star, found on pilgrimage (drafts) */
const GW_SURV = ["Anchor one. Warm, steady, generous. Build the first gate here; they will come for the warmth.", "Anchor two is old and will not last. Mark it, and do not grieve it when it goes.",
  "Anchors three and four, a pair. They pass light between them like a conversation. Do not interrupt.", "Anchor five spins too fast to approach. It keeps time for the others.", "Anchor six is still being born. Leave the cloud alone; it is a nursery.",
  "Anchor seven is the calmest light we found. We built nothing here. Some places should be left as they are.", "We caged anchor eight ourselves. It was trying to leave.", "Anchor nine bends the light around it into loops. Its field is a lock. We have not found the key.",
  "Anchor ten is dying, slowly, and singing as it does. The whales come to listen.", "We began a shell around anchor eleven and stopped. We were not sure what we would be keeping in.",
  "Anchor twelve is being eaten by something we cannot see. We have watched it for a thousand years. It has not finished.", "Anchor thirteen. The last and largest. If the wall falls, this is where it will fall from."];
const GW_SAY = { fall: "Commander, the storm is throwing off more than fire. Those are pieces of something built. The Architects' wall, I think.", pil: "Two stars for your pilgrimage today, Commander. Send a scout and see them with your own eyes.",
  align: "Two of the Great Stars have lined up, Commander. Look at the light running between them.", raid: "The raid's broken. The star keeps its light.", forge: "The Starforge is lit. That star is ours in a way it wasn't before.",
  rite: "We relit it, Commander. Not just the light. Something older than the light." };
function gwSay(k) { try { const M = gwS(); const id = k + (k === "pil" ? Math.floor(now() / 864e5) : k === "align" ? Math.floor(now() / GW_AL) : ""); if (M.said[id]) return; M.said[id] = 1; dirty(); sbSay(GW_SAY[k]); } catch (e) {} }
/* the scouts' arrival: a salvage or a pilgrimage, no battle */
function gwPilResolve(f, home) { const i = f.gs, D = GS_DEF[i], T = f.arrive, M = gwS();
  if (f.pil === "fall") { const id = f.fid; if (!gwFall(i, T) || gwFallId(i, T) !== id) return home(`The starfall at ${D.n} had cooled and drifted off by the time our ships arrived. Fleet returning.`);
    if (M.fall[id]) return home(`We already salvaged this storm's starfall at ${D.n}. Fleet returning.`); M.fall[id] = 1; for (const k in M.fall) if (+k.split(":")[1] < Math.floor((T + gsStormOff(+k.split(":")[0])) / GS_STORM_P) - 3) delete M.fall[k];
    const sh = 2 + D.lay; S.shards = (S.shards || 0) + sh; S.res.m += 30000 * D.lay; S.res.c += 20000 * D.lay; S.res.g += 8000 * D.lay; M.wall++; dirty(); try { gwArch(); } catch (e) {}
    note(`Starfall salvaged at ${D.n}: +◆${sh}, resources and a piece of the Architects' wall (${M.wall} recovered).`, "win"); try { logReward(`Starfall at ${D.n}`, null, { shards: sh, kind: "event" }); } catch (e) {} return home(); }
  const day = Math.floor(T / 864e5), P = gwPilStars(T), V = M.pil[day] = M.pil[day] || {}; for (const k in M.pil) if (+k < day - 2) delete M.pil[k];
  const first = !M.surv[i]; M.surv[i] = 1; let msg = first ? `Our scouts surveyed ${D.n} and recovered the Architects' notes on it.` : `Our scouts paid their respects at ${D.n}.`;
  if (P.includes(i) && !V[i]) { V[i] = 1; if (P.every(j => V[j]) && !V.paid) { V.paid = 1; S.shards = (S.shards || 0) + 8; msg += " The day's pilgrimage is complete: +◆8."; try { logReward("Lightkeeper pilgrimage", null, { shards: 8, kind: "event" }); } catch (e) {} } else msg += " One more star on today's pilgrimage."; }
  dirty(); try { gwArch(); } catch (e) {} note(msg, "win"); return home(); }
/* ---------- on the star's page ---------- */
function gwStarHTML(i, T) { if (!gsOn()) return ""; const st = gsSt(T), s = st.s[i] || {}, M = gwS(), D = GS_DEF[i], out = [], A = gwAlign(T), P = gwPilStars(T), day = Math.floor(T / 864e5), V = M.pil[day] || {};
  const fall = gwFall(i, T); if (fall) { const done = M.fall[gwFallId(i, T)]; out.push(`<div class="gsw fall"><b>☄ Starfall</b><p class="gswt">${done ? "You salvaged this storm's starfall." : `Pieces of the Architects' wall are falling out of the storm. Send any ships to salvage them: ◆${2 + D.lay}, resources and a Wall-piece. They drift off in ${ftime(fall)}.`}</p>${done ? "" : `<button class="btn pri sm" data-act="gwSend" data-i="${i}" data-k="fall">Salvage the starfall</button>`}</div>`); }
  if (P.includes(i)) out.push(`<div class="gsw pil"><b>✧ Today's pilgrimage</b><p class="gswt">${V[i] ? "Visited today." : `One of your two stars today (${P.map(j => GS_DEF[j].n).join(" and ")}). Send a scout: no battle, ◆8 when both are visited.`}</p>${V[i] ? "" : `<button class="btn sm" data-act="gwSend" data-i="${i}" data-k="pil">Send a scout</button>`}</div>`);
  else if (!M.surv[i]) out.push(`<div class="gsw"><b>✧ Architect survey</b><p class="gswt">Nobody has surveyed this star yet. Send a scout to recover the Architects' notes on it.</p><button class="btn sm" data-act="gwSend" data-i="${i}" data-k="pil">Send a scout</button></div>`);
  if (M.surv[i]) out.push(`<div class="gsw surv"><b>✧ The Architects' survey</b><p class="gswt">“${esc(GW_SURV[i])}”</p></div>`);
  if (A.on && (A.a === i || A.b === i)) { const o = A.a === i ? A.b : A.a, both = s.al && st.s[o] && st.s[o].al === s.al; out.push(`<div class="gsw al"><b>✦ Aligned with ${esc(GS_DEF[o].n)}</b><p class="gswt">For ${ftime(A.left)} more. ${both ? "One alliance holds both: both bonuses doubled." : "Its holders get half again; hold both and they double."}</p></div>`); }
  const R = GW_INV.find(r => r[3] === i); if (R && R[2](T)) { const live = gwRaidLive(GW_RAIDS.find(x => x.mon === "gw" + R[0]), T), sup = gwRaidSup(i, T); out.push(`<div class="gsw raid${live ? " on" : ""}"><b>⚔ ${esc(R[1])} raids this star</b><p class="gswt">${sup ? "Last raid went unbeaten: its holders have lost its light until the next raid is beaten. " : ""}${live ? `A raid is here now. Beat it in the next ${ftime(GW_RW - T % GW_RW)} or the holders lose the star's light for 12 hours.` : "This window's raid has been driven off."}</p>${live ? `<button class="btn pri sm" data-act="hcGo" data-id="gwr${R[0]}">Break the raid</button>` : ""}</div>`); }
  if (s.forge) out.push(`<div class="gsw forge"><b>⚒ The Starforge</b><p class="gswt">Built ${new Date(s.forge.at).toLocaleDateString([], { month: "short", day: "numeric" })} by [${esc(s.forge.tag || "")}]: whoever holds the star gets +1 on each of its bonuses.</p></div>`);
  else if (s.al && s.al === S.ally) { const ok = gwForgeOk(s, T), held = T - (s.since || T); out.push(`<div class="gsw forge"><b>⚒ Starforge</b><p class="gswt">${ok ? `Your alliance has held ${esc(D.n)} for a week. Build a Starforge: ${fmt(GW_FC.m)} metal, ${fmt(GW_FC.c)} crystal, ${fmt(GW_FC.g)} gas. Whoever holds the star from then on gets +1 on each of its bonuses.` : `Hold it for 7 days to build a Starforge (${ftime(Math.max(0, 7 * 864e5 - held))} to go).`}</p>${ok ? `<button class="btn sm${can(GW_FC) ? " pri" : ""}" data-act="gwForge" data-i="${i}"${can(GW_FC) ? "" : " disabled"}>Build the Starforge</button>` : ""}</div>`); }
  if (gwRiteOk(i, s, T)) out.push(`<div class="gsw rite"><b>☀ The Relighting Rite</b><p class="gswt">The Choir put this star out, and the Last Light brought it back. Perform its rite: a permanent +1 on each of its bonuses, written into its history.</p><button class="btn pri sm" data-act="gwRite" data-i="${i}">Perform the rite</button></div>`);
  else if (s.rite) out.push(`<div class="gsw rite"><b>☀ Relit ${s.rite > 1 ? s.rite + " times" : ""}</b><p class="gswt">Its rite has been performed: +${s.rite} on each of its bonuses, for good.</p></div>`);
  return out.length ? `<div class="gsws">${out.join("")}</div>` : ""; }
setTimeout(() => Object.assign(ACT, {
  gwSend: d => act(() => { const i = +d.i, O = GSO[i], D = GS_DEF[i], T = now(); if (!O || !canPlay() || !gsOn()) return; if (slotsFull()) return; if (d.k === "fall" && !gwFall(i, T)) return toast("The starfall has drifted off.", "warn");
    const av = originAvail(), k = Object.keys(av).filter(k => av[k] > 0 && SH[k] && k !== "spyProbe").sort((a, b) => (SH[b].bs || 0) - (SH[a].bs || 0))[0]; if (!k) return toast("No ships here to send.", "warn"); const n = { [k]: 1 }; /* one fast ship: a scout, not the fleet */
    const f = sendFleet(O, n, "attack", { gs: i, pil: d.k, fid: d.k === "fall" ? gwFallId(i, T) : null }); if (!f) return; closeSheet(); toast(`${d.k === "fall" ? "Salvage ships" : "A scout"} launched to ${D.n}. Arrival in ${ftime(f.tt)}.`); }),
  gwForge: d => { const i = +d.i, T = now(), s = gsSt(T).s[i] || {}; if (!gwForgeOk(s, T)) return; if (!pay(GW_FC)) return toast("Not enough resources yet.", "warn"); const A0 = myAlly();
    gsWrite(cur => { const c = gsOf(cur, i); if (c.forge || c.al !== S.ally) return 0; c.forge = { at: now(), by: G.me, tag: A0 ? A0.tag : "" }; return 1; }).then(ok => { if (!ok) { S.res.m += GW_FC.m; S.res.c += GW_FC.c; S.res.g += GW_FC.g; dirty(); return toast("Couldn't build it. Resources returned.", "warn"); } gwSay("forge"); toast(`The Starforge at ${GS_DEF[i].n} is lit.`, "win"); renderSheet(); }); },
  gwRite: d => { const i = +d.i, T = now(), s = gsSt(T).s[i] || {}; if (!gwRiteOk(i, s, T)) return; const A0 = myAlly();
    gsWrite(cur => { const c = gsOf(cur, i); if (c.riteK === hcKey() || c.al !== S.ally) return 0; c.riteK = hcKey(); c.rite = (c.rite || 0) + 1; c.hist.push({ tag: A0 ? A0.tag : "", at: now(), rite: 1 }); return 1; }).then(ok => { if (!ok) return; gwSay("rite"); toast(`${GS_DEF[i].n} is relit for good: +1 on each of its bonuses.`, "win"); renderSheet(); }); } }), 0);
/* ---------- on the map: the alignment beam, starfall embers round a storm, a forge by its star ---------- */
function gwTick(W, t, T) { if (!W || !W.scene) return; const on = gsOn() && view === "galaxy" && W.gs && !G.finSim && !G.sbSim && !G.dvSim; if (!on) { if (W.gw) { W.scene.remove(W.gw.grp); W.gw = null; } return; }
  if (!W.gw) { const Z = W.gw = { grp: new TH.Group(), F: [] }; W.scene.add(Z.grp);
    const bm = new TH.Mesh(new TH.CylinderGeometry(1.1, 1.1, 1, 8, 1, true), new TH.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: .35, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); bm.renderOrder = 3; Z.beam = bm; Z.grp.add(bm);
    const bg = new TH.Mesh(new TH.CylinderGeometry(4, 4, 1, 10, 1, true), bm.material.clone()); bg.material.opacity = .1; bg.renderOrder = 3; Z.beamG = bg; Z.grp.add(bg);
    /* motes of light running along the beam, a few pixels wide at any zoom, so the line reads across the whole galaxy */
    const n = 90, P = new Float32Array(n * 3), A = new Float32Array(n); for (let j = 0; j < n; j++) A[j] = j / n; const pg = new TH.BufferGeometry(); pg.setAttribute("position", new TH.BufferAttribute(P, 3)); pg.setAttribute("aU", new TH.BufferAttribute(A, 1));
    Z.mo = new TH.Points(pg, new TH.ShaderMaterial({ uniforms: { uT: HC_TU, uA: { value: new TH.Vector3() }, uB: { value: new TH.Vector3() } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending,
      vertexShader: "uniform float uT; uniform vec3 uA, uB; attribute float aU; varying float vA; void main() { float u = fract(aU + uT * .015); vec3 p = mix(uA, uB, u); vec4 mv = modelViewMatrix * vec4(p, 1.); vA = sin(u * 3.14159); gl_PointSize = clamp(2400. / -mv.z, 3., 16.); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "varying float vA; void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(1., .9, .65) * smoothstep(.5, 0., d) * 1.4, vA); }" })); Z.mo.frustumCulled = false; Z.mo.renderOrder = 4; Z.grp.add(Z.mo);
    for (let i = 0; i < 12; i++) { const g = new TH.Group(); const f = new TH.Mesh(new TH.OctahedronGeometry(1, 0), new TH.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); g.add(f); const r = new TH.Mesh(new TH.TorusGeometry(2, .08, 6, 40), f.material); r.rotation.x = Math.PI / 2; g.add(r); g.visible = false; Z.grp.add(g); Z.F.push(g); } }
  const Z = W.gw, A = gwAlign(T), st = gsSt(T);
  Z.beam.visible = Z.beamG.visible = Z.mo.visible = A.on; if (A.on) { const p = GSO[A.a].mv(0, {}), q = GSO[A.b].mv(0, {}), dx = q.x - p.x, dz = q.z - p.z, L = Math.hypot(dx, dz); const dir = new TH.Vector3(dx / L, 0, dz / L); for (const m of [Z.beam, Z.beamG]) { m.position.set((p.x + q.x) / 2, GS_Y, (p.z + q.z) / 2); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), dir); } Z.beam.material.opacity = .28 + .12 * Math.sin(t * .0012); Z.mo.material.uniforms.uA.value.set(p.x, GS_Y, p.z); Z.mo.material.uniforms.uB.value.set(q.x, GS_Y, q.z); }
  for (let i = 0; i < 12; i++) { const s = st.s[i] || {}, g = Z.F[i]; g.visible = !!s.forge && !gsDark(i, T); if (!g.visible) continue; const D = GS_DEF[i], q = GSO[i].mv(0, {}), a = Math.atan2(q.z, q.x) - 1.2, d = D.R * 2.4 + 6; g.position.set(q.x + Math.cos(a) * d, GS_Y + 3, q.z + Math.sin(a) * d); g.rotation.y = t * .0002; g.children[0].material.color.set(s.al ? gsCol(s.al) : "#ffd27a"); }
  try { if (G.ready && !sheet && !battle) { gwSay("pil"); if (A.on) gwSay("align"); if (GS_DEF.some((D, i) => gsStorm(i, T) > GS_STORM_L - 5 * 60e3)) gwSay("fall"); } } catch (e) {} }
/* the Archive: the Architects' wall, pieced together from the starfall, with the surveys found on pilgrimage */
function gwArch() { const M = gwS(); if (!archLv("x_wall") && (M.wall >= 1 || Object.keys(M.surv).length)) archUnlock("x_wall", 1); if (archLv("x_wall") === 1 && M.wall >= 5) archUnlock("x_wall", 2); }
function gwRaidInfo(x, T) { const R = GW_INV.find(r => "gw" + r[0] === x.mon), D = GS_DEF[R[3]]; return `${esc(R[1])} raiding ${esc(D.n)}</dd><dt>If it goes unbeaten</dt><dd>The star's holders lose its light for the next 12 hours</dd><dt>Beat it</dt><dd>◆${4 + D.lay * 2} and resources · the raid is over for everyone until the next one, in ${ftime(GW_RW - T % GW_RW)}</dd><dt>The raiders</dt><dd>${hcForceTxt(x)}`; }
