/* ---------- v878 INVASION IV: THE HOLLOW CHOIR, phase I: The Silent Stars (the owner's master prompt, built in phases) ----------
   Owner: master prompt "Invasion Season IV — The Hollow Choir, Season of the Dead Stars", then "In phases", "You'll send paintings",
   "Fit into 4 weeks", "Next free slot". An extradimensional intelligence from beyond the Aetherion network that harvests stars. It
   heard the reopened gateway. Runs in seaCyc 9 from the first year after the Aetherion saga (the gateway opens Feb 2028), so the first
   run is the season of 6 Nov 2028; never next to another invasion. Players see nothing until docs/version.json carries "f": {"hc": 1};
   the owner previews any week (S.hcPrev, the hub or the Battle Lab). Phase I builds week 1: Silent Stars to investigate (no combat:
   each yields an intercepted transmission), Null Fragment drifts guarded by Null Seekers, Choir scout patrols (Seekers and an Eclipse
   Reaver), the week's investigation orders, Null Fragments and Dimensional Residue, two Archive records and the first Advisor lines.
   The ships are built in code (obsidian, bone-white ceramic, weathered silver, pale white-gold light, a little ultraviolet) until the
   owner's paintings arrive. All Choir lore and lines here are drafts for the owner's approval; none are voiced yet. */
const HC_COL = "#e8d49a", HC_UV = "#b89aff";
const HC_U = { hcseek: 1, hcreav: 1, hcfrag: 1, hcanom: 1 };
Object.assign(AL, {
  hcseek: { n: "Null Seeker", atk: 720, sh: 420, hull: 6200, val: 26000, one: 1 },
  hcreav: { n: "Eclipse Reaver", atk: 1350, sh: 950, hull: 14500, val: 50000, one: 1 },
  hcfrag: { n: "Null Fragment Cluster", atk: 320, sh: 2200, hull: 30000, val: 42000, one: 1 },
  hcanom: { n: "Silent Star", atk: 0, sh: 0, hull: 1, val: 0, one: 1 } });
Object.assign(MON, {
  hcfrag: { n: "Null Fragment Drift", sp: "Null Drift", ic: "◇", col: HC_COL, rgb: "232,212,154", per: 99, d: "Black shards of something that was never built in this galaxy, drifting where a star used to be. Null Seekers circle them like they are listening for something.", names: ["Drift"] },
  hcpat: { n: "Choir Scout Patrol", sp: "Choir Scouts", ic: "◇", col: "#fff2c8", rgb: "255,242,200", per: 99, d: "Crescent-hulled scouts that move without engines, following an Eclipse Reaver from one dying star to the next. They are mapping something.", names: ["Scouts"] },
  hcanom: { n: "Silent Star", sp: "Silent Star", ic: "◌", col: "#9a8a6a", rgb: "154,138,106", per: 99, d: "A star that went out. Not collapsed, not exploded: out, as if its light had been taken somewhere else.", names: ["Silent Star"] } });
const HC_M = { hcfrag: "hcfrag", hcpat: "hcpat", hcanom: "hcanom" };
const HC_NF = 36, HC_NP = 12, HC_NA = 16, HC_WK = 7 * 864e5, HC_LEN = 28 * 864e5, HC_REGROW = 10 * 3600e3, HC_WAVES = 1; /* phase I: week 1 */
const HC_WEEKS = [["The Silent Stars", "Stars are going out across the galaxy, one at a time. Navigation arrays fail near them, and something is answering a signal nobody sent on purpose."],
  ["The Spires Descend", "Not built yet: colossal Null Spires and their suppression fields."], ["The Harvest Begins", "Not built yet: the Star Harvesters."], ["The Choir Awakens", "Not built yet: the breach, the Choir Sovereign and The Last Light."]];
const hcSpiral = (n, seed, lo0, hi0, f) => { const out = [], GOLD = Math.PI * (3 - Math.sqrt(5)), lo = Math.max(LAYERS[LAYERS.length - 1].r0, 18 * SC) + lo0, hi = LAYERS[0].r1 - hi0;
  for (let j = 0; j < n; j++) { const u = (j + .5) / n, rad = Math.sqrt(lo * lo + u * (hi * hi - lo * lo)), a = (seed + j * GOLD * 1.3) % TAU, lvl = (layerOf(rad).n - 1) * 5 + 2 + (j * 7) % 4; out.push(f(j, +rad.toFixed(2), +a.toFixed(4), lvl)); } return out; };
const HC_FRAGS = hcSpiral(HC_NF, 4.2, 8, 8, (j, r, a0, lvl) => ({ id: "hf" + j, kind: "pirate", mon: "hcfrag", hj: j, lvl, r, a0, name: `Null Drift ${["Ae", "Ou", "Ix", "Ul", "Eo", "Ya"][j % 6]}-${200 + j * 7}` }));
const HC_PATS = hcSpiral(HC_NP, 1.3, 12, 12, (j, r, a0, lvl) => ({ id: "hp" + j, kind: "pirate", mon: "hcpat", hj: j, lvl, r, a0, name: `Choir Scouts ${["Pale", "Hollow", "Quiet", "Ashen", "Silver", "Thin"][j % 6]} ${j + 1}` }));
const HC_ANOMS = hcSpiral(HC_NA, 5.9, 6, 6, (j, r, a0, lvl) => ({ id: "ha" + j, kind: "pirate", mon: "hcanom", hj: j, lvl, r, a0, name: `Silent Star ${["Merak", "Tureis", "Alhena", "Sadal", "Kaus", "Nunki", "Zaniah", "Aludra"][j % 8]} ${["I", "II", "III", "IV"][j >> 3 & 3] || ""}`.trim() }));
/* the clock: seaCyc 9, but only once the Aetherion gateway has opened (the year after the saga) */
const HC_RUN = k => k >= PRO + 14 && seaCyc(k) === 9;
function hcT0(T = now()) { const c = vpSeason(T); for (let k = Math.max(0, c - 1); k <= c + 24; k++) if (HC_RUN(k) && VP_BASE + k * VP_LEN + HC_LEN > T) return VP_BASE + k * VP_LEN; return VP_BASE + (PRO + 23) * VP_LEN; }
const hcPrevOn = () => !!(S && S.hcPrev && S.hcPrev.w && ownerFree());
function hcClock(T) { T = T || now(); if (hcPrevOn()) { const p = S.hcPrev; return { e: (p.w - 1) * HC_WK + 3 * 864e5 + Math.max(0, T - p.at), prev: 1 }; } return { e: T - hcT0(T), prev: 0 }; }
const hcFlag = () => !!(G.flags && G.flags.hc);
const hcWeek = T => { const e = hcClock(T).e; return e < 0 ? 0 : e >= HC_LEN ? 5 : 1 + Math.floor(e / HC_WK); };
const hcOn = T => { const w = hcWeek(T); return w >= 1 && w <= 4 && (hcPrevOn() || hcFlag()); };
const hcEm = x => x.mon === "hcpat" ? x.hj * 4 * 3600e3 : x.mon === "hcanom" ? x.hj * 3.5 * 3600e3 : x.hj * 1.8 * 3600e3;
function hcLive(x, T) { if (!hcOn(T)) return false; const e = hcClock(T).e; return e >= hcEm(x) && e < Math.min(HC_LEN, HC_WAVES * HC_WK + (HC_WAVES < 4 ? 3 * HC_WK : 0)); }
const hcHid = (x, T) => !hcLive(x, T);
function hcForce(x) { const n = 1 + Math.floor(x.lvl / 4); return x.mon === "hcpat" ? { hcseek: 3 + (n >> 1), hcreav: 1 + Math.floor(n / 4) } : x.mon === "hcfrag" ? { hcfrag: 1, hcseek: 2 + (n >> 1) } : {}; }
const hcForceTxt = x => Object.entries(hcForce(x)).filter(([k]) => k !== "hcfrag").map(([k, v]) => `${v} ${AL[k].n}`).join(" · ");
/* the materials (the rest of the set comes with the later phases) */
const HC_ART = { hcseek: "c_seeker", hcreav: "c_reaver", hcpat: "c_reaver", hcanom: "s_silent" }, HC_ICON = { nullf: "m_null", resid: "m_residue" }; /* the owner's paintings (art/hc; the rest of the set waits for the later phases) */
const HC_MAT = { nullf: ["Null Fragment", "◇", "#e8d49a"], resid: ["Dimensional Residue", "◌", "#b89aff"] };
const hcKey = () => (hcPrevOn() ? "p" : "") + String(hcT0());
function hcS() { const k = hcKey(); if (!S.hc || S.hc.k !== k) S.hc = { k, m: {}, pts: 0, wk: {}, got: {}, inv: {}, sig: [], dec: {}, said: {} }; return S.hc; }
const hcWk = (M, w) => { M.wk = M.wk || {}; return M.wk[w] || (M.wk[w] = { anom: 0, frag: 0, pat: 0, sig: 0 }); };
function hcLoot(x) { return x.mon === "hcpat" ? { nullf: 1 + Math.floor(x.lvl / 12), resid: 2 + Math.floor(x.lvl / 7), pts: 18 + (x.lvl >> 1) } : { nullf: 4 + Math.floor(x.lvl / 5), resid: 0, pts: 22 + x.lvl }; }
/* the intercepted transmissions: one comes back from every Silent Star you investigate, in order. Decoding them reveals the season's
   first threads, never the whole story */
const HC_SIG = [
  ["A carrier wave with no source", "It repeats one pattern, over and over. Our engineers recognised it at once: it is the Aetherion gateway's own handshake. Someone out there is answering our door."],
  ["The hives went quiet", "At the moment this transmission arrived, every Mimic hive on the map fell silent for four seconds. All of them, at once, as if the whole swarm had turned its head."],
  ["A Carcinid warning", "A glyph scratched into a drowned Carcinid ruin, drifting near the dead star: “Where the stars go quiet, do not sing.”"],
  ["A corrupted Continuum record", "One of the Continuum's broken archives woke when the signal passed through it. Most of it is gone. What is left reads: “HARVESTERS. ENTRY ZERO. DO NOT ANSWER.”"],
  ["The Cube held its breath", "When the star went out, the Cube's count skipped a beat. As though something inside it had stopped, and was listening, and hoped not to be heard."],
  ["The Wyrm turned", "Gravity readings from the door at the galaxy's heart: the Event Horizon Wyrm uncoiled, turned toward the silent star, and has not looked away since."]];
const HC_SAY = {
  intro: ["Commander, stars are going out. Not dying. Going out, as if someone switched them off.", "Our navigation arrays fail near every one of them, and there's a signal in the dark where they used to be.", "Something answered the Aetherion gateway when we opened it. I think it has found us."],
  inv: "There's nothing left of that star, Commander. Not even a corpse. Just a hole the shape of its light.",
  frag: "These fragments aren't debris. They were made. And they're still warm.",
  pat: "Their scouts don't fight like soldiers, Commander. They fight like they're taking measurements.",
  dec: "I've decoded it. I don't like what it says, and I like even less that it was meant to be heard." };
function hcSay(k, i) { try { const M = hcS(); if (M.said[k]) return; M.said[k] = 1; dirty(); const L = HC_SAY[k]; const a = Array.isArray(L) ? L : [L]; a.forEach((l, j) => setTimeout(() => { try { sbSay(l); } catch (e) {} }, 400 + j * 6500)); } catch (e) {} }
/* the opening: the owner's key art, slowly closing in, with the Advisor's three lines; a tap moves on, and the hub opens after */
function hcCine() { if (document.getElementById("hccine")) return; const L = HC_SAY.intro, el = document.createElement("div"); el.id = "hccine"; el.innerHTML = `<img src="art/hc/key.webp" alt=""><div class="cap"></div>`; document.body.appendChild(el);
  const cap = el.querySelector(".cap"); let i = -1, t = 0; const next = () => { clearTimeout(t); i++; if (i >= L.length) { el.classList.remove("on"); setTimeout(() => { el.remove(); try { ACT.hcOpen(); } catch (e) {} }, 1400); return; }
    cap.style.opacity = 0; setTimeout(() => { cap.innerHTML = `${esc(L[i])}<small>Tap to continue</small>`; cap.style.opacity = 1; try { sbSay(L[i]); } catch (e) {} }, 500); t = setTimeout(next, 8000); };
  el.addEventListener("click", next); requestAnimationFrame(() => el.classList.add("on")); setTimeout(next, 1400); }
function hcWin(x, rep, T) { const M = hcS(), L = hcLoot(x), w = Math.max(1, Math.min(4, hcWeek(T))), W = hcWk(M, w);
  for (const k of ["nullf", "resid"]) if (L[k]) M.m[k] = (M.m[k] || 0) + L[k]; M.pts += L.pts; if (x.mon === "hcpat") { W.pat++; M.pat = (M.pat || 0) + 1; hcSay("pat"); } else { W.frag++; M.frag = (M.frag || 0) + 1; hcSay("frag"); }
  rep.hc = { nullf: L.nullf, resid: L.resid, pts: L.pts }; dirty(); try { hcArch(); } catch (e) {}
  const got = [L.nullf ? `${L.nullf} Null Fragment${L.nullf > 1 ? "s" : ""}` : "", L.resid ? `${L.resid} Dimensional Residue` : ""].filter(Boolean).join(", ");
  note(x.mon === "hcpat" ? `${x.name} destroyed. Recovered ${got} · +${L.pts} invasion points.` : `${x.name} salvaged. Recovered ${got} · +${L.pts} invasion points.`, "win"); }
/* a Silent Star is investigated, not fought: open it and run the scan once */
function hcInvestigate(x) { const T = now(), M = hcS(), w = hcWeek(T); if (!hcLive(x, T) || M.inv[x.id]) return false; M.inv[x.id] = 1; const W = hcWk(M, w); W.anom++; M.m.nullf = (M.m.nullf || 0) + 2; M.pts += 12;
  const i = M.sig.length; if (i < HC_SIG.length) M.sig.push(i); dirty(); hcSay("inv"); try { hcArch(); } catch (e) {} return i < HC_SIG.length ? i : -1; }
function hcDecode(i) { const M = hcS(), w = Math.max(1, hcWeek(now())); if (!M.sig.includes(i) || M.dec[i]) return; M.dec[i] = 1; hcWk(M, w).sig++; M.pts += 8; M.m.resid = (M.m.resid || 0) + 1; dirty(); hcSay("dec"); try { hcArch(); } catch (e) {} }
/* the week's investigation orders: [id, text, need, shards, {material: n}] */
const HC_OBJ = [["anom", "Investigate 3 Silent Stars", 3, 6, { nullf: 4 }], ["frag", "Salvage 3 Null Fragment drifts", 3, 10, { nullf: 10 }], ["pat", "Destroy 2 Choir scout patrols", 2, 8, { resid: 4 }], ["sig", "Decode 2 intercepted transmissions", 2, 8, { resid: 3 }]];
const hcObjN = (w, id) => hcWk(hcS(), w)[id] || 0;
function hcNearest(T, mon) { const h = originPlanet() || myPlanets()[0]; if (!h) return null; const hp = pos(h, T), M = hcS(); let best = null, bd = 1e9;
  for (const x of mon === "hcpat" ? HC_PATS : mon === "hcanom" ? HC_ANOMS : HC_FRAGS) { if (!hcLive(x, T) || pirDown(x) > T || (mon === "hcanom" && M.inv[x.id])) continue; const q = pos(x, T), d = Math.hypot(q.x - hp.x, q.y - hp.y) * (fogSeen(q.x, q.y) ? 1 : 3); if (d < bd) { bd = d; best = x; } } return best; }
function hcBand(T) { try { if (!hcOn(T)) return ""; const w = hcWeek(T); { const M = hcS(); if (!M.intro && G.ready && w === 1 && view === "galaxy" && !battle && !sheet) { M.intro = 1; dirty(); setTimeout(() => { try { hcCine(); } catch (e) {} }, 600); } }
  return `<button class="omb fin hcb" data-act="hcOpen"><b>◇ THE HOLLOW CHOIR</b><span>Week ${w} · ${HC_WEEKS[w - 1][0]}</span></button>`; } catch (e) { return ""; } }
function hcInfo(x, T) { if (x.mon === "hcanom") return `A star that went out</dd><dt>Investigation</dt><dd>${hcS().inv[x.id] ? "Done" : "Open it to scan what is left"}`; const L = hcLoot(x);
  return (x.mon === "hcpat" ? `Scout patrol</dd><dt>The patrol</dt><dd>${hcForceTxt(x)}` : `A drift of Null Fragments</dd><dt>Its guard</dt><dd>${hcForceTxt(x)}`) + `</dd><dt>Recovered</dt><dd>${[L.nullf ? `${L.nullf} Null Fragments` : "", L.resid ? `${L.resid} Dimensional Residue` : ""].filter(Boolean).join(" · ")} · +${L.pts} invasion points`; }
/* a Silent Star's own page: no fleet to send, a scan to run */
function shHcAnom(x) { const T = now(), M = hcS(), done = !!M.inv[x.id], live = hcLive(x, T);
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:${HC_COL}">The Hollow Choir · anomaly</div><h2>◌ ${esc(x.name)}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="monart hcart"><img src="art/hc/s_silent.webp" alt=""></div>
  <p class="note">${MON.hcanom.d} Our arrays lose their fix within a light-hour of it. Whatever took its light left something behind in the dark: a transmission, still repeating.</p>
  ${done ? `<p class="note" style="color:${HC_COL}">Investigated. Its transmission is in the invasion hub, ready to decode.</p><button class="btn" data-act="hcOpen">Open the invasion</button>` : live ? `<button class="btn pri" data-act="hcInv" data-id="${x.id}">◌ Investigate the silence</button><p class="note">No battle: your sensors sweep what is left. You recover 2 Null Fragments and an intercepted transmission.</p>` : `<p class="note">The silence here has closed again.</p>`}`; }
/* the hub */
const HC_CD = { hcseek: "A crescent scout that moves on gravity alone, its pale-gold sensor core always turned toward the nearest star.", hcreav: "The scouts' escort: a hollow core between two floating crescent wings that fire white-gold beams.", hcfrag: "A cluster of black shards round a warm gold core, guarded wherever it drifts." },
  HC_CS = { hcseek: "Drifts · patrols", hcreav: "Patrols", hcfrag: "Null Drifts" };
function shHc() { const T = now(), M = hcS(), w = hcWeek(T), c = hcClock(T), own = ownerFree() && G.mode !== "offline" || G.owner, on = w >= 1 && w <= 4;
  const when = w === 0 ? `Begins in ${ftime(-c.e)}` : w === 5 ? "The Choir has gone quiet" : w === 4 ? `Ends in ${ftime(HC_LEN - c.e)}` : `Week ${w + 1} in ${ftime(w * HC_WK - c.e)}`;
  const weeks = HC_WEEKS.map(([t], i) => `<div class="mimwk hcwk${i + 1 === w ? " on" : i + 1 < w ? " past" : ""}"><b>Week ${i + 1}</b><span>${t}</span></div>`).join("");
  const n = k => (k === "hcanom" ? HC_ANOMS.filter(x => hcLive(x, T) && !M.inv[x.id]) : (k === "hcpat" ? HC_PATS : HC_FRAGS).filter(x => hcLive(x, T) && pirDown(x) <= T)).length;
  const obj = on && w <= HC_WAVES ? `<h3>Investigation orders · week ${w}</h3>` + HC_OBJ.map(([id, t, need, sh, mt]) => { const k = Math.min(need, hcObjN(w, id)), done = k >= need, got = M.got[`w${w}${id}`];
    return `<div class="mimobj hcobj"><div><b>${t}</b><div class="bar"><i style="width:${k / need * 100}%"></i></div><small>${k}/${need} · reward ◆${sh} and ${Object.entries(mt).map(([m, v]) => `${v} ${HC_MAT[m][0]}`).join(", ")}</small></div>${got ? `<span class="pill">Claimed</span>` : `<button class="btn${done ? " pri" : ""}" data-act="hcClaim" data-w="${w}" data-id="${id}"${done ? "" : " disabled"}>Claim</button>`}</div>`; }).join("") : "";
  const sig = M.sig.length ? `<h3>Intercepted transmissions</h3>` + M.sig.map(i => { const [t, d] = HC_SIG[i]; return M.dec[i] ? `<div class="hcsig dec"><b>${esc(t)}</b><p>${esc(d)}</p></div>` : `<div class="hcsig"><b>Transmission ${i + 1} · encrypted</b><p class="hcnoise">${"▮▯◇▯▮◌▯▮▯◇".repeat(4)}</p><button class="btn pri" data-act="hcDec" data-i="${i}">Decode</button></div>`; }).join("")
    : on ? `<h3>Intercepted transmissions</h3><p class="note">Investigate a Silent Star to recover the transmission repeating in its silence.</p>` : "";
  const mats = Object.entries(HC_MAT).map(([k, [nm, ic, col]]) => `<div class="mimmat"><img class="hcmi" src="art/hc/${HC_ICON[k]}.webp" alt="" style="--c:${col}"><b>${fmt(M.m[k] || 0)}</b><small>${nm}</small></div>`).join("");
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:${HC_COL}">Invasion IV · Season of the Dead Stars</div><h2>◇ The Hollow Choir</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="mimban hcban"><img src="art/hc/banner.webp" alt=""><div><b>${on ? `Week ${w} · ${HC_WEEKS[w - 1][0]}` : w === 0 ? "The stars are still lit" : "The Choir has gone quiet"}</b><span>${when}${c.prev ? " · owner preview" : ""}</span></div></div>
  <details class="hclore"${on && !M.loreSeen ? " open" : ""}><summary>The stars are going out</summary><p>When we reopened the Aetherion gateway, we did more than open a door. We sent a signal through the old network, and something on the far side of it heard.</p><p>Now stars are going out across the galaxy, one at a time. Navigation fails near them. Black-glass ships hang in the dark where their light used to be, taking measurements, and our sensors hear them as a low chord, like a choir singing far away.</p></details>
  <p class="note">${on ? HC_WEEKS[w - 1][1] : w === 0 ? "Long-range arrays report nothing unusual. The stars are where they should be." : "The silent stars stay dark. The Choir is gone, for now."}</p>
  <div class="mimwks">${weeks}</div>
  ${on ? `<div class="mimst hcst"><div><b>${n("hcanom")}</b><small>Silent Stars<br>to investigate</small></div><div><b>${n("hcfrag")}</b><small>Null Drifts</small></div><div><b>${n("hcpat")}</b><small>Scout patrols</small></div><div><b>${fmt(M.pts)}</b><small>Invasion<br>points</small></div></div>
  <div class="crcfind"><button class="btn pri" data-act="hcFind" data-m="hcanom"${n("hcanom") ? "" : " disabled"}>Nearest Silent Star</button><button class="btn" data-act="hcFind" data-m="hcfrag"${n("hcfrag") ? "" : " disabled"}>Nearest Null Drift</button><button class="btn" data-act="hcFind" data-m="hcpat"${n("hcpat") ? "" : " disabled"}>Nearest scouts</button></div>` : ""}
  ${obj}${sig}
  <h3>Season materials</h3><div class="mimmats">${mats}</div><p class="note" style="margin-top:6px">Null Fragments come from every drift and silent star; Choir scouts carry Dimensional Residue, and so does every transmission you decode. Keep them: what they're for comes later in the invasion.</p>
  <h3>The Hollow Choir</h3><div class="mimcls">${["hcseek", "hcreav", "hcfrag"].map(k => `<div class="mimcl hccl">${HC_ART[k] ? `<img src="art/hc/${HC_ART[k]}.webp" alt="" loading="lazy">` : `<canvas data-ship="${k}" width="224" height="144"></canvas>`}<div><b>${AL[k].n}</b><small>${HC_CD[k]}</small><em>${HC_CS[k]}</em></div></div>`).join("")}</div>
  ${own ? `<div class="mimown"><small>Owner preview: see the invasion as it will look in a given week (this device only). Switched off for players until version.json carries "hc": 1.</small><div>${[0, 1, 2, 3, 4].map(k => `<button class="btn${((S.hcPrev || {}).w || 0) === k ? " pri" : ""}" data-act="hcPrev" data-w="${k}">${k ? "Week " + k : "Off"}</button>`).join("")}</div></div>` : ""}`; }
/* the Battle Lab */
const HC_LAB = [["hc1", "Null Fragment drift", () => ({ hcfrag: 1, hcseek: 4 })], ["hcp", "Choir scout patrol", () => ({ hcseek: 5, hcreav: 2 })]];
function hcLabFight(k) { const L = HC_LAB.find(x => x[0] === k); if (!L) return; const D0 = L[2](), A0 = { battleship: 20, destroyer: 20, fighter: 60, corvette: 20 }, lvl = 20;
  const res = simulate(stacksOf(A0, techOf(null), G.me), stacksOf(D0, { mon: lvl }, "monster"));
  const rep = mkRep({ at: now(), kind: "attack", test: 1, title: `Battle Lab · ${L[1]}`, aUids: [G.me], aName: S.homeName + " Fleet", dName: L[1], mon: k === "hcp" ? "hcpat" : "hcfrag", lvl, ptype: "void", fortL: 0, alien: true, pirate: true,
    start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  closeSheet(); playBattle(rep); }
function hcLabHTML(row0, b) { const p = S.hcPrev || {}, row = (ic, n, sub, btns) => `<div class="strow" style="flex-wrap:wrap"><div style="flex:1 1 100%;min-width:0"><b>${ic} ${esc(n)}</b>${sub ? `<div class="note">${sub}</div>` : ""}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${btns}</div></div>`;
  return row("◇", "The invasion, week by week", `Silent Stars, drifts, scouts and the hub · ${p.w ? `previewing week ${p.w}` : "off"} · phase I builds week 1`, [1, 2, 3, 4].map(w => b("hcPrev", String(w), "W" + w)).join("") + b("hcPrev", "0", "Off") + b("hcOpen", "", "Hub"))
    + HC_LAB.map(([k, n]) => row0("◇", n, "A small fleet against it", b("hcLabFight", k, "⚔ Watch"))).join(""); }
setTimeout(() => Object.assign(ACT, {
  hcOpen: () => { openSheet({ type: "hc" }); setTimeout(() => { try { const M = hcS(); if (hcOn(now()) && !M.loreSeen) { M.loreSeen = 1; dirty(); } } catch (e) {} }, 3000); },
  hcFind: d => { const x = hcNearest(now(), d.m); if (x) mimGo(x); else toast("Nothing of the Choir's within reach right now."); },
  hcInv: d => { const x = HC_ANOMS.find(a => a.id === d.id); if (!x) return; const i = hcInvestigate(x); if (i === false) return; toast(i >= 0 ? "Scan complete: +2 Null Fragments and an intercepted transmission." : "Scan complete: +2 Null Fragments.", "win"); renderSheet(); },
  hcDec: d => { hcDecode(+d.i); renderSheet(); },
  hcPrev: d => { if (!ownerFree() && !duelOwner()) return; const w = +(d.w != null ? d.w : d.k); S.hcPrev = w ? { w, at: now() } : null; dirty(); toast(w ? `Previewing week ${w} of the Hollow Choir (this device only).` : "Hollow Choir preview off."); renderSheet(); },
  hcClaim: d => { const w = +d.w, o = HC_OBJ.find(x => x[0] === d.id), M = hcS(), id = `w${w}${d.id}`; if (!o || M.got[id] || hcObjN(w, o[0]) < o[2]) return; M.got[id] = 1; S.shards = (S.shards || 0) + o[3];
    for (const [m, v] of Object.entries(o[4])) M.m[m] = (M.m[m] || 0) + v; dirty(); toast(`+◆${o[3]} and ${Object.entries(o[4]).map(([m, v]) => `${v} ${HC_MAT[m][0]}`).join(", ")}`, "win"); try { logReward(`The Hollow Choir · week ${w} order`, null, { shards: o[3], kind: "event" }); } catch (e) {} renderSheet(); },
  hcLabFight: d => { if (!duelOwner()) return; labReset(); hcLabFight(d.k); } }), 0);
/* the look of the invasion: pale gold over black, a thin ultraviolet edge */
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `.omb.hcb{border-color:#e8d49a;background:rgba(6,6,8,.94);color:#fff6e0;box-shadow:0 0 16px rgba(232,212,154,.28),inset 0 0 10px rgba(184,154,255,.14)}.omb.hcb b{color:#f0dca0}
.hcban{border-color:rgba(232,212,154,.4);box-shadow:0 0 24px rgba(184,154,255,.14);background:radial-gradient(ellipse at 50% 60%,rgba(232,212,154,.14),rgba(4,4,6,.95) 70%)}.hcban canvas{width:100%;height:100%;object-fit:cover}
.hcban div{background:linear-gradient(transparent,rgba(4,4,6,.92))}.hcban b{color:#fff6e0;text-shadow:0 0 12px rgba(232,212,154,.6)}.hcban span{color:#cdbdff}
.hclore{flex:none;margin:2px 0 8px;padding:8px 10px;border-radius:10px;border:1px solid rgba(232,212,154,.25);background:rgba(8,8,10,.6)}.hclore summary{cursor:pointer;font-weight:700;color:#f0dca0}.hclore p{margin:6px 0 0;font-size:13px;line-height:1.45;color:#e6e2d8}
.hcwk{border-color:rgba(232,212,154,.2)}.hcwk.on{border-color:#e8d49a;background:rgba(232,212,154,.08);box-shadow:inset 0 0 12px rgba(232,212,154,.12)}.hcwk b{color:#f0dca0}
.hcst{grid-template-columns:repeat(4,1fr)}.hcst div{background:rgba(10,10,14,.6);border-color:rgba(232,212,154,.18)}.hcst b{color:#fff2cc}
.hcobj{border-color:rgba(232,212,154,.25);background:rgba(8,8,12,.6)}.hcobj .bar i{background:linear-gradient(90deg,#e8d49a,#b89aff)}
.hcsig{flex:none;margin:0 0 6px;padding:8px 10px;border-radius:10px;border:1px solid rgba(184,154,255,.25);background:rgba(10,8,18,.6)}.hcsig b{color:#f0dca0;font-size:13px}.hcsig p{margin:4px 0 6px;font-size:13px;line-height:1.45;color:#e6e2d8}
.hcsig.dec{border-color:rgba(232,212,154,.35)}.hcnoise{font-family:monospace;letter-spacing:2px;color:#7a6aa0!important;overflow:hidden;white-space:nowrap}
.hccl{border-color:rgba(232,212,154,.14);background:rgba(8,8,12,.6)}.hccl canvas{width:112px;height:72px;flex:none;border-radius:7px;background:radial-gradient(ellipse,rgba(232,212,154,.12),#050506 70%)}.hccl em{color:#e8d49a}
.hcmi{display:block;width:44px;height:44px;border-radius:9px;margin:0 auto 2px;object-fit:cover;border:1px solid var(--c);box-shadow:0 0 10px color-mix(in srgb,var(--c) 45%,transparent)}.hcban img{width:100%;height:100%;object-fit:cover;object-position:50% 45%}.hccl img{width:112px;height:72px;flex:none;border-radius:7px;object-fit:cover}.hcart img{width:100%;height:100%;object-fit:cover}
#hccine{position:fixed;inset:0;z-index:9000;background:#000;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;opacity:0;transition:opacity 1.6s ease;cursor:pointer}#hccine.on{opacity:1}#hccine img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:hcZoom 40s linear forwards}@keyframes hcZoom{from{transform:scale(1.0)}to{transform:scale(1.12)}}
#hccine .cap{position:relative;box-sizing:border-box;width:calc(100% - 32px);max-width:640px;margin:0 16px calc(28px + env(safe-area-inset-bottom,0px));padding:12px 16px;border-radius:12px;background:rgba(0,0,0,.66);border:1px solid rgba(232,212,154,.35);color:#f4ecd8;font-size:15px;line-height:1.5;text-align:center;min-height:3em;transition:opacity .8s}#hccine .cap small{display:block;margin-top:6px;color:#b8a888;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
.hcart{background:radial-gradient(ellipse at 50% 60%,rgba(184,154,255,.16),rgba(4,4,6,.8) 70%)}`; document.head.appendChild(st); } catch (e) {} }, 0);
