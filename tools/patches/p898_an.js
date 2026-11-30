/* ---------- v898 THE NEVERENDING PUNISHMENT, phase 1: the season of Anima (switched off for players until version.json carries "an": 1) ----------
   The owner's brief ("U.D.F. — CHAPTER II: THE NEVERENDING PUNISHMENT", two paintings in tools/art_src/an). An eight-week season in the
   latter half of Chapter II on its own clock, like the Hollow Choir: golden chains appear across the galaxy (week 1), gravity bends round
   them (2), the seven anchors stand (3), the Condemned come through (4), the prisoner is revealed (5), the stars die (6), six chains have
   failed and the last one shines (7), and in week 8 eternity breaks. Phase 1 builds the clock, the owner's preview of every week, the
   galaxy changing week by week, Anima's sealed form in the sky above the Core, the season page and its band. The fights, the siege, the
   live finale and the rewards come in the phases after.
   Anima's lore and every line are drafts for the owner's approval. */
const AN_WK = 7 * 864e5, AN_LEN = 8 * AN_WK, AN_COL = "#e8c26a";
const anT0 = () => VP_BASE + (PRO + 17) * VP_LEN; /* the latter half of Chapter II */
const anPrevOn = () => !!(S && S.anPrev && S.anPrev.w != null && ownerFree());
const anFlag = () => !!(G.flags && G.flags.an);
function anClock(T) { T = T || now(); if (anPrevOn()) { const p = S.anPrev; return { e: p.w >= 9 ? AN_LEN + 864e5 : (p.w - 1) * AN_WK + 2 * 864e5 + Math.max(0, T - p.at), prev: 1 }; } return { e: T - anT0(), prev: 0 }; }
const anWeek = T => { const e = anClock(T).e; return e < 0 ? 0 : e >= AN_LEN ? 9 : 1 + Math.floor(e / AN_WK); };
const anOn = T => (anPrevOn() || anFlag()) && anWeek(T) >= 1;
const anLive = T => anOn(T) && anWeek(T) <= 8;
const AN_WEEKS = [["The Forgotten Signal", "Golden chains have appeared in the far sectors, and a signal older than any civilisation we know is coming from somewhere beyond them. Ancient observatories are waking up."],
  ["The First Fracture", "Space is bending round the chains. Blue lightning crawls along them, small fractures are opening, and the beasts near them have started to behave strangely."],
  ["The Seven Seals", "Seven anchors have risen across the galaxy, each holding one chain. Something beyond our space is held by all seven. The old pyramids are answering them."],
  ["Legion of the Condemned", "Portals have opened along the chains. Ghost fleets are coming through: the Condemned, what is left of the civilisations trapped in the prison."],
  ["The Prisoner Revealed", "We can see him now. Above the Core, a sarcophagus the size of a star system, bound in gold. Anima. Even chained, he is the largest thing we have ever seen."],
  ["The Dying Stars", "Stars near the chains are losing their light. Black anomalies are opening, travel is failing, and he has started to strike across the sectors."],
  ["The Final Chain", "Six chains have failed. One holds him. The galaxy is growing dark, his flames show through the prison, and the countdown has begun."],
  ["The Breaking of Eternity", "The last chain is breaking. Every fleet in the galaxy is needed."]];
const AN_SAY = { /* drafts, not voiced */
  1: "Commander, I'm picking up a signal. It's older than the Concord, older than the Architects. Older than anything we have records of. And there are chains out there. Golden chains, in empty space.",
  2: "The chains are bending space round them. Whatever they're holding is pulling against them.",
  3: "Seven anchors, Commander. Seven chains, and they all lead to the same place. This isn't a structure. It's a prison.",
  4: "Ships are coming out of the fractures. Old ships, ghosts of them. I think they were prisoners too.",
  5: "Commander... look above the Core. Those aren't structures. They're restraints. Whatever is on the other side of them was never supposed to escape.",
  6: "The stars near him are going dark. He's drinking them, Commander, through the chains.",
  7: "Six chains are gone. One left. Every fleet we have needs to be ready when it breaks.",
  8: "This is it. The last chain is breaking." };
const AN_LORE = ["Before the first civilisation learned to cross between stars, before the oldest empire we know of, before the earliest records that survive, Anima existed. He kept the balance between creation and destruction, death and rebirth.",
  "For eternities he watched civilisations rise, make war, destroy themselves and begin again, and in the end he decided that existence itself was the root of all suffering. He tried to end creation.",
  "A civilisation older than any we know stopped him. They sealed him in a sarcophagus beyond our space, held by seven chains anchored across the stars. His punishment was not death. It was eternity: to watch existence end and begin, over and over, and never be allowed to die.",
  "Over ages beyond counting his suffering took a shape of its own, a second face bound to his body. The god above is judgment. The beast below is suffering. They are one being."];
/* where: his prison hangs above the Core; the seven anchors stand round the galaxy */
const anRim = () => LAYERS[0].r1;
const AN_POS = () => ({ x: Math.cos(2.2) * anRim() * .16, y: 62, z: Math.sin(2.2) * anRim() * .16 });
const AN_ANC = () => Array.from({ length: 7 }, (_, i) => { const a = .5 + i / 7 * TAU, r = anRim() * (.58 + (i % 3) * .1); return { x: Math.cos(a) * r, y: 6 + (i % 2) * 6, z: Math.sin(a) * r, a }; });
function anS() { const k = (anPrevOn() ? "p" : "") + anT0(); if (!S.an || S.an.k !== k) S.an = { k, said: {}, seen: {} }; return S.an; }
function anSay(w) { try { const M = anS(); if (M.said[w] || !AN_SAY[w]) return; M.said[w] = 1; dirty(); setTimeout(() => { try { sbSay(AN_SAY[w]); } catch (e) {} }, 1200); } catch (e) {} }
/* ---------- the galaxy, week by week ---------- */
let AN_GEO = {};
function anSculpt(k) { if (AN_GEO[k] || !TH || typeof fetch !== "function") return AN_GEO[k]; const L = anSculpt.L || (anSculpt.L = {}); if (L[k]) return null; L[k] = 1; sculptFetch("art/an/m/", k, 1, (a, bg) => { AN_GEO[k] = { a, bg }; }); return null; }
function anChainLinks(W, A, B, n, col) { const g = new TH.Group(), m = new TH.MeshStandardMaterial({ color: 0x6a4a18, emissive: col, emissiveIntensity: .55, metalness: 1, roughness: .3 }), geo = new TH.TorusGeometry(1.1, .32, 6, 14);
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, sag = Math.sin(u * Math.PI) * -18, p = new TH.Vector3(A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u + sag, A.z + (B.z - A.z) * u); const k = new TH.Mesh(geo, m); k.position.copy(p); k.lookAt(B.x, B.y, B.z); k.rotateY(Math.PI / 2); if (i % 2) k.rotateX(Math.PI / 2); k.scale.set(1.6, 1, 1); g.add(k); }
  g.userData.u0 = 0; return g; }
function anBuild(W) { const R = { g: new TH.Group() }, P = AN_POS(), A = AN_ANC(), gold = 0xffc860; W.scene.add(R.g);
  /* the seven chains, from each anchor to the prison; a chain is shown from its anchor end inward as the weeks pass */
  R.chains = A.map((a, i) => { const g = anChainLinks(W, a, P, 70, gold); R.g.add(g); return g; });
  /* the seven anchors: a pylon in a golden ring */
  R.anc = A.map((a, i) => { const g = new TH.Group(); g.position.set(a.x, a.y, a.z);
    const py = new TH.Mesh(new TH.ConeGeometry(2.4, 14, 6), new TH.MeshStandardMaterial({ color: 0x1a1410, emissive: 0x3a2a10, metalness: .8, roughness: .35 })); g.add(py);
    const rg = new TH.Mesh(new TH.TorusGeometry(6, .25, 8, 96), new TH.MeshBasicMaterial({ color: gold, transparent: true, opacity: .8, blending: TH.AdditiveBlending, toneMapped: false })); rg.rotation.x = Math.PI / 2; g.add(rg);
    const r2 = rg.clone(); r2.scale.setScalar(1.35); r2.rotation.x = Math.PI / 2 + .5; g.add(r2); const gl = pnGlowSp ? pnGlowSp("#ffc860", 26, .4) : null; if (gl) g.add(gl); g.userData = { rg, r2 }; R.g.add(g); return g; });
  /* the observatories (week 1): six old domes near the rim, waking */
  R.obs = Array.from({ length: 6 }, (_, i) => { const a = 1.1 + i * 1.05, r = anRim() * .86, g = new TH.Group(); g.position.set(Math.cos(a) * r, 4, Math.sin(a) * r);
    g.add(new TH.Mesh(new TH.SphereGeometry(2.2, 16, 8, 0, TAU, 0, Math.PI / 2), new TH.MeshStandardMaterial({ color: 0x8a7a5a, metalness: .6, roughness: .4 })));
    const b = new TH.Mesh(new TH.CylinderGeometry(.15, .15, 30, 6), new TH.MeshBasicMaterial({ color: 0x9fd4ff, transparent: true, opacity: .5, blending: TH.AdditiveBlending })); b.position.y = 15; g.add(b); g.userData = { b }; R.g.add(g); return g; });
  /* the fractures and portals (weeks 2, 4): rings of violet along the chains */
  R.por = []; A.forEach((a, i) => { for (let j = 0; j < 2; j++) { const u = .3 + j * .3, p = new TH.Vector3(a.x + (P.x - a.x) * u, a.y + (P.y - a.y) * u - Math.sin(u * Math.PI) * 18, a.z + (P.z - a.z) * u);
    const m = new TH.Mesh(new TH.TorusGeometry(4, .3, 8, 64), new TH.MeshBasicMaterial({ color: 0xb46aff, transparent: true, opacity: .7, blending: TH.AdditiveBlending, toneMapped: false })); m.position.copy(p); m.lookAt(P.x, P.y, P.z);
    const d = new TH.Mesh(new TH.CircleGeometry(3.8, 40), new TH.MeshBasicMaterial({ color: 0x050010, transparent: true, opacity: .85, side: TH.DoubleSide })); m.add(d); R.g.add(m); R.por.push(m); } });
  /* blue lightning along the chains (week 2 on) */
  { const B = new Float32Array(7 * 12 * 6), bg = new TH.BufferGeometry(); bg.setAttribute("position", new TH.BufferAttribute(B, 3)); R.bolt = new TH.LineSegments(bg, new TH.LineBasicMaterial({ color: 0x9fd4ff, transparent: true, opacity: .85, blending: TH.AdditiveBlending })); R.bolt.frustumCulled = false; R.g.add(R.bolt); }
  /* black anomalies (week 6): discs of nothing with a lensing ring */
  R.bh = Array.from({ length: 5 }, (_, i) => { const a = i * 1.3 + .4, r = anRim() * (.35 + i * .08), g = new TH.Group(); g.position.set(Math.cos(a) * r, 18, Math.sin(a) * r);
    g.add(new TH.Mesh(new TH.SphereGeometry(4, 20, 14), new TH.MeshBasicMaterial({ color: 0x000000 }))); const l = new TH.Mesh(new TH.TorusGeometry(6.5, .5, 8, 64), new TH.MeshBasicMaterial({ color: 0xff9a5a, transparent: true, opacity: .55, blending: TH.AdditiveBlending, toneMapped: false })); l.rotation.x = 1.2; g.add(l); g.userData = { l }; R.g.add(g); return g; });
  /* the prisoner himself (week 5 on): the sealed sculpt, vast, above the Core, with a storm and turning rings round him */
  R.p = new TH.Group(); R.p.position.set(P.x, P.y, P.z); R.g.add(R.p);
  R.halo = pnGlowSp("#5a3aff", 220, .25); R.p.add(R.halo); R.halo2 = pnGlowSp("#ffc860", 120, .2); R.p.add(R.halo2);
  R.rings = [0, 1, 2].map(i => { const m = new TH.Mesh(new TH.TorusGeometry(70 + i * 16, .9, 8, 160), new TH.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: .45, blending: TH.AdditiveBlending, toneMapped: false })); m.rotation.set(Math.PI / 2 + (i - 1) * .35, 0, i * .7); R.p.add(m); return m; });
  { const n = 400, Pp = new Float32Array(n * 3), r = rnd(4242); for (let i = 0; i < n; i++) { const a = r() * TAU, rr = 40 + r() * 90; Pp[i * 3] = Math.cos(a) * rr; Pp[i * 3 + 1] = (r() - .5) * 120; Pp[i * 3 + 2] = Math.sin(a) * rr; }
    const sg = new TH.BufferGeometry(); sg.setAttribute("position", new TH.BufferAttribute(Pp, 3)); R.storm = new TH.Points(sg, new TH.PointsMaterial({ color: 0x9fb8ff, size: 1.6, transparent: true, opacity: .7, blending: TH.AdditiveBlending, depthWrite: false })); R.p.add(R.storm); }
  R.g.visible = false; return R; }
function anBody(R) { const G0 = AN_GEO.sealed; if (R.body || !G0) return; const g = new TH.Group(), m = new TH.Mesh(G0.a, pnSculptMat()); g.add(m); sculptGhost(g, G0.bg, 1); g.scale.setScalar(13); const P = AN_POS(); g.userData.face = Math.atan2(P.z, -P.x); g.rotation.y = g.userData.face; R.p.add(g); R.body = g; } /* he faces the Core */
function anMapTick(W, t, T) { if (!W || !W.scene) return; const on = anOn(T), w = on ? anWeek(T) : 0;
  if (!W.anR) { if (!on) return; W.anR = anBuild(W); }
  const R = W.anR, after = w >= 9; R.g.visible = on; if (!on) return;
  if (G.ready && view === "galaxy" && !battle && !sheet && w <= 8) anSay(w);
  const e = anClock(T).e, wk = Math.min(8, w), fw = after ? 1 : ((e % AN_WK) / AN_WK); /* how far into this week */
  /* chains: week 1 shows each chain's anchor end, faint; they reach the prison by week 3; in week 7 six are broken, drifting */
  R.chains.forEach((g, i) => { const n = g.children.length, reach = wk <= 1 ? .15 + .15 * fw : wk === 2 ? .3 + .4 * fw : 1, broken = (wk >= 7 && i < 6) || (after && !anHeld()), op = wk <= 1 ? .35 : 1;
    g.children.forEach((k, j) => { const u = j / n; k.visible = u < reach && !(broken && u > .45 && u < .62); if (broken && u >= .62) k.position.y -= .0005 * (u - .6); });
    g.children[0].material.emissiveIntensity = (wk === 7 && i === 6 ? 1.6 + .6 * Math.sin(t * .002) : .5) * op; });
  R.anc.forEach((g, i) => { g.visible = wk >= 3; g.userData.rg.rotation.z = t * .00008 * (i % 2 ? 1 : -1); g.userData.r2.rotation.z = -t * .00005; g.scale.setScalar(wk >= 7 && i < 6 ? .7 : 1); });
  R.obs.forEach((g, i) => { g.visible = wk >= 1 && wk <= 4; g.userData.b.material.opacity = .25 + .25 * Math.sin(t * .0015 + i); });
  R.por.forEach((m, i) => { m.visible = wk === 2 ? i % 3 === 0 : wk >= 4 && wk <= 8; m.rotation.z = t * .0001; m.scale.setScalar(wk === 2 ? .5 : 1); });
  R.bh.forEach((g, i) => { g.visible = wk >= 6 && wk <= 8; g.userData.l.rotation.z = t * .0002; });
  /* lightning along a few chains (week 2 on), slowly re-striking */
  { const B = R.bolt.geometry.attributes.position.array, A = AN_ANC(), P = AN_POS(); R.bolt.visible = wk >= 2 && Math.sin(t * .004) > .2; if (R.bolt.visible && (!R.lb || t - R.lb > 220)) { R.lb = t; let o = 0;
    for (let i = 0; i < 7; i++) { const a = A[i], u0 = Math.random() * .6 + .2; let x = a.x + (P.x - a.x) * u0, y = a.y + (P.y - a.y) * u0 - Math.sin(u0 * Math.PI) * 18, z = a.z + (P.z - a.z) * u0;
      for (let j = 0; j < 12; j++) { B[o++] = x; B[o++] = y; B[o++] = z; x += (Math.random() - .5) * 8; y += (Math.random() - .5) * 8; z += (Math.random() - .5) * 8; B[o++] = x; B[o++] = y; B[o++] = z; } } R.bolt.geometry.attributes.position.needsUpdate = true; } }
  /* the prisoner (week 5 on), turning very slowly; his rings turn; from week 7 his flames show through */
  const showP = wk >= 5 && !(after && !anHeld()); R.p.visible = showP; if (showP) { anSculpt("sealed"); anBody(R);
    R.rings.forEach((m, i) => { m.rotation.z = i * .7 + t * .000025 * (i % 2 ? -1 : 1); });
    R.halo.material.opacity = .2 + .06 * Math.sin(t * .0006); R.halo2.material.color.set(wk >= 7 ? 0x9fd4ff : 0xffc860); R.halo2.material.opacity = wk >= 7 ? .35 + .15 * Math.sin(t * .0012) : .18;
    R.storm.rotation.y = t * .00002; if (R.body) R.body.rotation.y = R.body.userData.face + Math.sin(t * .00004) * .12; } }
/* after the season: did the galaxy hold him? (phase 4 writes the outcome; until then the prison holds) */
function anHeld() { try { const o = ((G.anDoc || {})["event/an"] || {}).out; return o !== "d"; } catch (e) { return true; } }
/* ---------- the season page and its band ---------- */
function anBand(T) { try { if (!anLive(T)) return ""; const w = anWeek(T); return `<button class="omb fin anb" data-act="anOpen"><b>✦ THE NEVERENDING PUNISHMENT</b><span>Week ${w} · ${AN_WEEKS[w - 1][0]}</span></button>`; } catch (e) { return ""; } }
function anCorr(T) { const e = anClock(T).e; return Math.max(0, Math.min(100, Math.round(e / AN_LEN * 100))); }
function shAn() { const T = now(), w = anWeek(T), c = anClock(T), M = anS(), own = ownerFree() || G.owner, on = w >= 1 && w <= 8;
  const fin = anT0() + 7 * AN_WK, toFin = c.prev ? 7 * AN_WK - c.e : fin - T;
  const when = w === 0 ? `Begins in ${ftime(-c.e)}` : w === 9 ? "Eternity is quiet, for now" : w === 8 ? "The Breaking of Eternity" : `Week ${w + 1} in ${ftime(w * AN_WK - c.e)}`;
  const weeks = AN_WEEKS.map(([t], i) => `<div class="anwk${i + 1 === w ? " on" : i + 1 < w ? " past" : ""}"><b>${i + 1}</b><span>${t}</span></div>`).join("");
  const art = w >= 8 ? "anima_awakened" : "anima_sealed", stage = Math.min(8, Math.max(1, w));
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:${AN_COL}">Chapter 2 · Celestial Deity · Astronomical Extinction Event</div><h2>✦ The Neverending Punishment</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="anban"><img src="art/an/season_anima_banner.webp" alt=""><div><b>${on ? `Week ${w} · ${AN_WEEKS[w - 1][0]}` : w === 0 ? "A signal older than the stars" : "The prison stands"}</b><span>${when}${c.prev ? " · owner preview" : ""}</span></div></div>
  <div class="anpor s${stage}"><img src="art/an/${art}.webp" alt="Anima"><i class="ancr"></i><div><b>${w >= 8 ? "Anima, the Neverending Punishment" : "Anima, the Eternal Prisoner"}</b><small>${w < 5 ? "Unseen. Only his chains are visible." : w >= 8 ? "Unbound." : "Sealed, and straining against his chains."}</small></div></div>
  <p class="note">${on ? AN_WEEKS[w - 1][1] : w === 0 ? "Long-range arrays report nothing unusual." : "The seven chains hold. For now."}</p>
  <div class="anwks">${weeks}</div>
  ${on ? `<div class="anmeter"><div><b>Celestial corruption</b><span>${anCorr(T)}%</span></div><i><em style="width:${anCorr(T)}%"></em></i></div>` : ""}
  ${on && w < 8 ? `<div class="ancount"><small>The Breaking of Eternity</small><b data-end="${T + toFin}">${ftime(toFin)}</b></div>` : ""}
  ${on ? `<h3>This week in the galaxy</h3><ul class="anlist">${anMapNotes(w).map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
  ${on ? `<h3>Orders</h3><p class="note">The season's orders, fights and the Celestial Siege are being built (phases 2 and 3). For now, watch the galaxy change week by week.</p>` : ""}
  <details class="anlore"><summary>Who is Anima?</summary>${AN_LORE.map(p => `<p>${esc(p)}</p>`).join("")}</details>
  ${own ? `<div class="mimown"><small>Owner preview: see the season as it will look in any week (this device only). Switched off for players until version.json carries "an": 1.</small><div>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button class="btn${(S.anPrev ? S.anPrev.w : 0) === k ? " pri" : ""}" data-act="anPrev" data-w="${k}">${k === 0 ? "Off" : k === 9 ? "After" : "W" + k}</button>`).join("")}</div></div>` : ""}`; }
function anMapNotes(w) { return [["Golden chains in the far sectors", "Six ancient observatories, lit again"], ["The chains reach further in", "Blue lightning along them", "Small fractures opening"], ["The seven anchors, each in its golden rings", "The chains now meet above the Core"],
  ["Portals along every chain", "The Condemned coming through"], ["Anima's prison above the Core, ringed and stormed", "The chains holding him"], ["Black anomalies near the chains", "Stars losing their light"],
  ["Six chains broken, drifting", "The last chain blazing", "His flames showing through the prison"], ["The last chain is breaking"]][w - 1] || []; }
setTimeout(() => Object.assign(ACT, {
  anOpen: () => openSheet({ type: "an" }),
  anPrev: d => { if (!ownerFree() && !duelOwner()) return; const w = +(d.w != null ? d.w : d.k); S.anPrev = w ? { w, at: now() } : null; dirty(); toast(w ? (w === 9 ? "Previewing the season after it ends (this device only)." : `Previewing week ${w} of the Neverending Punishment (this device only).`) : "Anima preview off."); render(); try { renderSheet(); } catch (e) {} } }), 0);
function anLabHTML(row, b) { const p = S.anPrev || {}; return row("✦", "The Neverending Punishment", `Anima's eight weeks, and after · ${p.w ? `previewing ${p.w === 9 ? "after the season" : "week " + p.w}` : "off"} · phase 1: the galaxy week by week and the season page`,
  [1, 2, 3, 4, 5, 6, 7, 8].map(w => b("anPrev", String(w), "W" + w)).join("") + b("anPrev", "9", "After") + b("anPrev", "0", "Off") + b("anOpen", "", "Page")); }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
.omb.anb{border-color:rgba(232,194,106,.6);background:linear-gradient(90deg,rgba(10,8,24,.92),rgba(40,26,8,.85));box-shadow:0 0 18px rgba(232,194,106,.25)}.omb.anb b{color:#e8c26a}
.anban{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:2/1;margin:4px 0 10px;border:1px solid rgba(232,194,106,.45);box-shadow:0 0 26px rgba(90,58,255,.25)}.anban img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.anban>div{position:absolute;left:0;right:0;bottom:0;padding:10px 12px;background:linear-gradient(transparent,rgba(4,3,12,.92));display:flex;flex-direction:column}.anban b{color:#f4dc9a;letter-spacing:.04em}.anban span{font-size:12px;opacity:.8}
.anpor{position:relative;display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;border:1px solid rgba(232,194,106,.35);background:radial-gradient(ellipse at 20% 50%,rgba(90,58,255,.18),rgba(4,3,10,.6))}
.anpor img{width:84px;height:112px;object-fit:cover;border-radius:8px;border:1px solid rgba(232,194,106,.5)}.anpor b{color:#f4dc9a}.anpor small{display:block;opacity:.75}
.anpor.s1 img,.anpor.s2 img,.anpor.s3 img,.anpor.s4 img{filter:brightness(.25) blur(1.5px) saturate(.6)}.anpor.s5 img{filter:brightness(.8)}.anpor.s6 img{filter:brightness(.9) saturate(1.2)}
.anpor.s7 img{filter:brightness(1.05) saturate(1.3) drop-shadow(0 0 8px #9fd4ff)}.anpor.s8 img{filter:drop-shadow(0 0 10px #ff6a3a)}
.anpor .ancr{position:absolute;left:10px;top:10px;width:84px;height:112px;border-radius:8px;pointer-events:none}.anpor.s7 .ancr{background:repeating-linear-gradient(115deg,transparent 0 13px,rgba(159,212,255,.55) 13px 14px,transparent 14px 31px)}
.anwks{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:10px 0}.anwk{padding:6px 6px;border-radius:8px;border:1px solid rgba(232,194,106,.18);background:rgba(255,255,255,.03);min-width:0}
.anwk b{color:#e8c26a;font-size:11px}.anwk span{display:block;font-size:11px;line-height:1.2;opacity:.75}.anwk.on{border-color:#e8c26a;box-shadow:0 0 10px rgba(232,194,106,.35)}.anwk.past{opacity:.5}
.anmeter{margin:8px 0}.anmeter div{display:flex;justify-content:space-between;font-size:12px}.anmeter i{display:block;height:8px;border-radius:5px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:4px}
.anmeter em{display:block;height:100%;background:linear-gradient(90deg,#5a3aff,#b46aff,#ff6a3a);box-shadow:0 0 10px #b46aff}
.ancount{text-align:center;padding:10px;margin:8px 0;border-radius:12px;border:1px solid rgba(255,106,58,.4);background:linear-gradient(rgba(40,8,8,.5),rgba(10,4,20,.6))}.ancount small{display:block;letter-spacing:.12em;text-transform:uppercase;opacity:.75;font-size:11px}.ancount b{font-size:22px;color:#ffb08a}
.anlist{margin:4px 0 8px 18px;padding:0}.anlist li{font-size:13px;margin:2px 0}.anlore p{font-size:13px;opacity:.85}`; document.head.appendChild(st); } catch (e) {} }, 0);
