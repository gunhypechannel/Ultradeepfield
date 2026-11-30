/* ---------- v906 THE FIRSTBORN PANTHEON, rebuilt as the owner chose: phases 2-4 ----------
   Season 41, The Firstborn Wake: the five one-form Titans (Solarion, Vespera, Nexaris, Xerathis, Thalassor) wake five days apart and stay
   to the season's end. From season 42, for good, they take turns in the weekly Titan Hunt (Friday 18:00 to Sunday 18:00 UTC).
   Seasons 42-45: one season each for Aurelion, Shivara, Quetzalcoatl and Ifryx, awake all season; on its last Saturday at 19:00 UTC, its
   Ascension, the live event (Ifryx's is the Judgment of the Firstborn): in front of everyone it rises in its second form at full strength
   (if it had fallen it returns), and for two hours every fight against it counts double; from an hour before, fleets sent at it arrive within two minutes; bring it down before the end for the
   Triumph. The Pantheon's page: the nine Titans and their state, the Ascension and the Hunt, your next move; the Pantheon Forge (twelve
   planet skins, nine Titan portraits, the five seasons' banners and frames); the Chronicle, ten chapters that open as the Titans wake.
   All lines and chapters are drafts. */
const PN_ONE = ["sol", "ves", "nex", "xer", "tha"], PN_TWO = ["aur", "shv", "qtz", "ifx"], PN_SEA = 28 * PN_D, PN_WK = 7 * PN_D;
function pnHuntK(E) { if (E < PN_SEA) return null; const w = Math.floor((E - PN_SEA) / PN_WK), off = (E - PN_SEA) % PN_WK; return off >= 4.75 * PN_D && off < 6.75 * PN_D ? PN_ONE[w % 5] : null; }
function pnHuntNext(E) { const base = Math.max(0, E - PN_SEA), w = Math.floor(base / PN_WK), off = base % PN_WK; const n = E < PN_SEA ? 0 : off < 4.75 * PN_D ? w : w + 1; return { k: PN_ONE[n % 5], at: PN_SEA + n * PN_WK + 4.75 * PN_D }; }
function pnAct(D, T, E) { if (E < 0) return false; const i1 = PN_ONE.indexOf(D.k); if (i1 >= 0) return E < PN_SEA ? E >= i1 * 5 * PN_D : pnHuntK(E) === D.k;
  const i2 = PN_TWO.indexOf(D.k), s0 = (i2 + 1) * PN_SEA; return E >= s0 && E < s0 + PN_SEA; }
const pnWake = D => { const i1 = PN_ONE.indexOf(D.k); return i1 >= 0 ? i1 * 5 * PN_D : (PN_TWO.indexOf(D.k) + 1) * PN_SEA; };
/* the Ascensions */
const PN_ASC_LEN = 120 * 6e4, pnAscE = i2 => (i2 + 1) * PN_SEA + 3 * PN_WK + 5 * PN_D + 19 * 3600e3;
function pnAsc(T) { const E = pnClock(T).e; for (let i = 0; i < 4; i++) { const a = pnAscE(i), s0 = (i + 1) * PN_SEA; if (E >= s0 && E < s0 + PN_SEA) { const k = PN_TWO[i]; return E < a ? { k, pre: 1, until: a - E } : E < a + PN_ASC_LEN ? { k, on: 1, e: E - a, left: a + PN_ASC_LEN - E } : { k, done: 1 }; } } return null; }
const pnAscName = k => k === "ifx" ? "Judgment of the Firstborn" : `The Ascension of ${PN_BY[k].n}`;
const pnAscNear = (k, T) => { const A = pnAsc(T); return !!A && A.k === k && (A.on || (A.pre && A.until < 60 * 6e4)); };
const PN_ASC_SAY = { aur: "The Bastion is rising, Commander. Every gun it has, turning on us at once. This is its true form.", shv: "Shivara is standing up out of its own eclipse. Both faces at once. Hit it with everything.",
  qtz: "The storm is falling on us. Quetzalcoatl, fallen and furious. Two hours, Commander.", ifx: "The First Flame and the Infernal Sovereign are one now. This is the judgment of the Firstborn. Every fleet." };
function pnAscTick(T) { const A = pnAsc(T); if (!A || !A.on) return; const st = pnState(T), s = st.t[A.k], M = pnS(), key = "asc" + A.k + pnKey(); if (!s) return;
  if (!(st.st.t[A.k] || {}).asc || st.st.t[A.k].asc !== key) { if (!pnAscTick.busy) { pnAscTick.busy = 1; const D = PN_BY[A.k];
      pnWrite((cur, T2) => { const t = pnTi(cur, A.k, T2); if (t.asc === key) return null; t.asc = key; t.dead = 0; t.f = 1; t.fT = T2; t.hp = Math.max(1, Math.round(D.hp * (D.tr || .5))); t.c = {}; t.heat = 0; t.ht = T2; return 1; }).finally(() => { pnAscTick.busy = 0; }); } }
  if (!M.said["asc" + key] && G.ready) { M.said["asc" + key] = 1; dirty(); try { pnTurnFx(A.k); sbSay(PN_ASC_SAY[A.k]); } catch (e) {} if (view === "galaxy" && !sheet && !battle && G3) { const p = pnP(PN_BY[A.k], {}, T); G3.cam.follow = null; G3.cam.followFleet = null; G3.cam.goal = { tx: p.x, ty: p.y, tz: p.z, dist: 160 }; } } }
/* titles */
function pnTitle(t) { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(t)) { S.vpTitles.push(t); dirty(); toast(`Title earned: ${t}.`, "win"); } }
/* the band */
function pnBand(T) { try { if (!pnOn(T)) return ""; try { pnAscTick(T); } catch (e) {} const E = pnClock(T).e, A = pnAsc(T), hk = pnHuntK(E);
  if (A && A.on) return `<button class="omb fin pnb pnlive" data-act="pnOpen"><b>● LIVE · ${esc(pnAscName(A.k)).toUpperCase()}</b><span>${esc(PN_BY[A.k].n)}, risen · <b data-end="${T + A.left}">${ftime(A.left)}</b> left · every fight counts double</span></button>`;
  if (hk) return `<button class="omb fin pnb" data-act="pnOpen"><b>⚔ TITAN HUNT · ${esc(PN_BY[hk].n).toUpperCase()}</b><span>${esc(PN_BY[hk].t)} · until Sunday 18:00 UTC</span></button>`;
  if (E < 5 * PN_SEA) { const si = Math.floor(E / PN_SEA), nm = VP_SEASONS[22 + si] ? VP_SEASONS[22 + si][0] : "The Firstborn Pantheon"; return `<button class="omb fin pnb" data-act="pnOpen"><b>✹ THE FIRSTBORN PANTHEON</b><span>${esc(nm)}${A && A.pre ? ` · ${esc(pnAscName(A.k))} in ${ftime(A.until)}` : ""}</span></button>`; }
  return ""; } catch (e) { return ""; } }
/* the Pantheon Forge */
const PN_FORGE = [].concat(
  PN_DEF.map(D => ["px_" + D.k, `${{ sol: "Solarion's Forge", ves: "Vespera's Veil", nex: "Nexaris' Root", xer: "Xerathis' Bloom", aur: "Aurelion's Bastion", shv: "Shivara's Ivory", qtz: "Quetzalcoatl's Storm", tha: "Thalassor's Deep", ifx: "Ifryx's Furnace" }[D.k]} planet skin`, `A world in ${D.n}'s image.`, { [D.k]: 30, ess: 2 }, "px", { sol: "solarion", ves: "vespera", nex: "nexaris", xer: "xerathis", aur: "aurelion", shv: "shivara", qtz: "quetzal", tha: "thalassor", ifx: "ifryx" }[D.k]]),
  [["px_aurs", "Aurelion Celestial planet skin", "The Bastion's second form.", { aur: 40, ess: 3 }, "px", "aurs"], ["px_shvf", "Shivara Eclipse planet skin", "The Arbiter in eclipse.", { shv: 40, ess: 3 }, "px", "shvf"], ["px_qtzf", "Quetzalcoatl Fallen planet skin", "The serpent fallen.", { qtz: 40, ess: 3 }, "px", "qtzf"]],
  PN_DEF.map(D => ["av_" + D.k, `${D.n} portrait`, `Lead as ${D.n}, ${D.t}.`, { [D.k]: 20, ess: 1 }, "av", "pn_" + D.k]),
  [22, 23, 24, 25, 26].flatMap(i => [["banner" + i, `${VP_SEASONS[i][0]} banner`, "The season's banner.", { ess: 3 }, "cos", "banner" + i], ["frame" + i, `${VP_SEASONS[i][0]} frame`, "The season's portrait frame.", { ess: 5 }, "cos", "frame" + i]]),
  [["tcore", "Titan Core ⬢", "Pressed out of Firstborn Essence.", { ess: 4 }, "tcore"], ["sh", "Void Shards ◆25", "Firstborn Essence sells high.", { ess: 2 }, "sh"]]);
const pnOwnF = f => f[4] === "px" ? !!(S.pxOwn || {})[f[5]] : f[4] === "av" ? !!(S.avOwn || {})[f[5]] : f[4] === "cos" ? !!((S.cos || {}).own || {})[f[5]] : false;
const pnHaveC = c => Object.entries(c).every(([k, n]) => (pnS().inv[k] || 0) >= n);
const pnCostT = c => Object.entries(c).map(([k, n]) => { const m = pnMatName(k); return `<span style="color:${m[2]}">${m[1]} ${n}</span>`; }).join(" ");
function pnForge(id) { const f = PN_FORGE.find(f => f[0] === id); if (!f || pnOwnF(f) || !pnHaveC(f[3])) return; const I = pnS().inv; for (const k in f[3]) I[k] -= f[3][k];
  if (f[4] === "px") (S.pxOwn = S.pxOwn || {})[f[5]] = 1; else if (f[4] === "av") (S.avOwn = S.avOwn || {})[f[5]] = 1; else if (f[4] === "cos") { try { cosGive(f[5]); } catch (e) {} } else if (f[4] === "tcore") S.tcore = (S.tcore || 0) + 1; else if (f[4] === "sh") S.shards = (S.shards || 0) + 25;
  dirty(); try { anBurst(".pnforge"); } catch (e) {} toast(`${f[1]}: forged.`, "win"); renderSheet(); }
/* the Chronicle: ten chapters, opening as the Titans wake (drafts) */
const PN_CHRON = [["sol", "The Chained Star", "The rings round Solarion have held for longer than our species has existed. Tonight one of them slipped. The star that thinks has noticed us."],
  ["ves", "The Veil Empress", "Something the size of a moon swam out of the space between universes and stopped to look at our galaxy. The Architects learned to fold space by watching her. She remembers them."],
  ["nex", "The Worldroot", "A dead world turned green overnight. Then the next one. Nexaris was built to make life where there was none, and it has decided that we are in the way."],
  ["xer", "The Reality Bloom", "A flower opened in seven places at once, and in each of them the walls between realities thinned. Our scientists saw their own reflections, older, looking back."],
  ["tha", "The Worldforger", "The machine that made oceans has woken without its masters. It is still making oceans. It is making them on inhabited worlds."],
  ["aur", "The Eternal Bastion", "The fortress that guarded the First Seal has turned its thousand guns outward. Aurelion does not believe the Architects are gone. It believes we killed them."],
  ["shv", "The Celestial Arbiter", "Shivara kept the balance of the First Seal on four legs. Now it rises onto two, and its ivory cracks to show the eclipse inside. Balance has been judged, and we were found wanting."],
  ["qtz", "The Celestial Tempest", "The storm round the gateways has a mind and a name. Quetzalcoatl rules the lightning between the stars, and it has fallen from radiance into something furious."],
  ["ifx", "The First Flame", "The Architects found Ifryx in a dimension of burning matter, hunting for power. They should have left it there. It has two faces, and we have only seen one."],
  ["end", "Judgment of the Firstborn", "Nine Titans, nine keys, one First Seal. Whatever the Architects locked behind it, the Firstborn were its jailers. Now they are its judges, and the galaxy stands trial."]];
function pnChronHTML(T) { const E = pnClock(T).e, A = pnAsc(T); return `<div class="pnchron">${PN_CHRON.map(([k, t, d], i) => { const open = k === "end" ? E >= 4 * PN_SEA + 3 * PN_WK + 5 * PN_D + 19 * 3600e3 : E >= pnWake(PN_BY[k]);
  return `<div class="pnch${open ? "" : " shut"}"><img src="art/pn/${k === "end" ? "ifx_f" : PN_BY[k].forms[0].art}_t.webp" alt="" loading="lazy"><div><small>Chapter ${i + 1}</small><b>${esc(t)}</b><p>${open ? esc(d) : "Sealed until " + (k === "end" ? "the Judgment of the Firstborn" : PN_BY[k].n + " wakes") + "."}</p></div></div>`; }).join("")}</div>`; }
/* the page */
let PN_TAB = "titans";
function pnStatus(D, T) { const st = pnState(T), s = st.t[D.k], E = pnClock(T).e, i1 = PN_ONE.indexOf(D.k);
  if (s && s.live) return [s.fi ? "Second form" : "Awake", s.fi ? "f" : "a"]; if (s && s.aw && s.dead) return ["Fallen · resting", "x"];
  if (i1 >= 0 && E >= PN_SEA) { const n = pnHuntNext(E); return n.k === D.k ? [`Hunt in ${ftime(n.at - E)}`, "h"] : ["In the Titan Hunt rotation", "h"]; }
  const wk = pnWake(D); if (E < wk) return [`Wakes in ${ftime(wk - E)}`, "s"]; return ["Sleeps again", "s"]; }
function shPn() { const T = now(), E = pnClock(T).e, A = pnAsc(T), on = pnOn(T), own = ownerFree() || G.owner, si = Math.min(4, Math.floor(Math.max(0, E) / PN_SEA)), nm = E >= 0 && E < 5 * PN_SEA ? VP_SEASONS[22 + si][0] : "The Firstborn Pantheon";
  const live = PN_DEF.filter(D => { const s = pnState(T).t[D.k]; return s && s.live; }).sort((a, b) => (A && A.on ? (b.k === A.k) - (a.k === A.k) : 0)), focus = (A && PN_BY[A.k]) || live[0] || PN_BY[pnHuntNext(Math.max(0, E)).k], fs = pnState(T).t[focus.k], art = (fs && fs.F && fs.F.art) || focus.forms[0].art;
  const head = `<div class="hd pn2h"><div style="flex:1;min-width:0"><div class="chapter">Chapter IV · ${esc(nm)}</div><h2>The Firstborn Pantheon</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <nav class="antabs pntabs">${[["titans", "Titans"], ["forge", "Forge"], ["chron", "Chronicle"]].map(([k, l]) => `<button class="${PN_TAB === k ? "on" : ""}" data-act="pnTab" data-t="${k}">${l}</button>`).join("")}</nav>`;
  let body = "";
  if (PN_TAB === "titans") { const st = pnState(T);
    const asc = A ? A.on ? `<div class="anlv pnasc"><div class="anlvh"><span>● LIVE</span><b>${esc(pnAscName(A.k))}</b><em>${ftime(A.left)}</em></div><p>${esc(PN_BY[A.k].n)} has risen in its second form. Every fight against it counts double. Bring it down before the end for the Triumph.</p></div>` : A.pre ? `<div class="anlvpre pnasc"><small>${esc(pnAscName(A.k))}</small><b data-end="${T + A.until}">${ftime(A.until)}</b><p>The last Saturday of the season, 19:00 UTC: ${esc(PN_BY[A.k].n)} rises in its second form in front of everyone.</p></div>` : `<div class="anend"><small>${esc(pnAscName(A.k))}</small><b>${(st.t[A.k] || {}).dead ? "Triumph" : "It endures"}</b></div>` : "";
    const hk = pnHuntK(E), hn = E >= PN_SEA ? pnHuntNext(E) : null;
    body = `<div class="pnhero" style="--pc:${focus.col}"><img src="art/pn/${art}_w.webp" alt=""><div><small>${esc(focus.t)}</small><b>${esc(focus.n)}</b><span>${esc(pnStatus(focus, T)[0])}</span></div></div>
      ${asc}${hk ? `<div class="pnhunt on"><b>⚔ Titan Hunt: ${esc(PN_BY[hk].n)}</b><span>Until Sunday 18:00 UTC. Shared by the whole galaxy.</span></div>` : hn ? `<div class="pnhunt"><b>Next Titan Hunt: ${esc(PN_BY[hn.k].n)}</b><span>In ${ftime(hn.at - E)} · Friday 18:00 to Sunday 18:00 UTC, the five one-form Titans in turn</span></div>` : ""}
      ${live.length ? `<div class="annext"><small>Your next move</small><b>Strike ${esc(live[0].n)}</b><p>${esc(pnStatus(live[0], T)[0])}. ${A && A.on ? "Every fight counts double now." : "Its components first: they leave it open."}</p><button class="btn pri" data-act="hcGo" data-id="pn_${live[0].k}">Go to ${esc(live[0].n)}</button></div>` : ""}
      <h3>The nine</h3><div class="pngrid">${PN_DEF.map(D => { const [txt, c] = pnStatus(D, T), s = st.t[D.k], a = (s && s.F && s.F.art) || D.forms[0].art; return `<button class="pnc9 ${c}" style="--pc:${D.col}" data-act="hcGo" data-id="pn_${D.k}"><img src="art/pn/${a}_t.webp" alt="" loading="lazy"><b>${esc(D.n)}</b><small>${esc(txt)}</small><em>${PN_ONE.includes(D.k) ? "Rotation" : "Own season"}</em></button>`; }).join("")}</div>`; }
  else if (PN_TAB === "forge") body = `<h3>The Pantheon Forge</h3><p class="note">Each Titan's material, and Firstborn Essence, from every fight and claim.</p><div class="mimforge pnforge">${PN_FORGE.map(f => { const own = pnOwnF(f), ok = !own && pnHaveC(f[3]); return `<div class="mimfr anfr${own ? " done" : ""}"><div><b>${esc(f[1])}</b><small>${esc(f[2])}</small><em>${pnCostT(f[3])}</em></div><button class="btn${ok ? " pri" : ""}" data-act="pnForge" data-k="${f[0]}"${ok ? "" : " disabled"}>${own ? "Owned" : "Forge"}</button></div>`; }).join("")}</div>`;
  else body = `<h3>The Chronicle</h3>${pnChronHTML(T)}`;
  const ow = own ? `<div class="mimown"><small>Owner preview of the Pantheon (this device only).</small><div>${[["Wake", 0], ["Hunt", 32.8], ["Aurelion", 29], ["Shivara", 57], ["Quetzalcoatl", 85], ["Ifryx", 113]].map(([l, d]) => `<button class="btn" data-act="pnPrevD" data-d="${d}">${l}</button>`).join("")}${PN_TWO.map((k, i) => `<button class="btn" data-act="pnPrevD" data-d="${(pnAscE(i) - 20e3) / PN_D}">${PN_BY[k].n}: Ascension</button>`).join("")}<button class="btn" data-act="pnPrevD" data-d="-1">Off</button></div></div>` : "";
  return `<div class="an2 pn2">${head}${body}${ow}</div>`; }
setTimeout(() => Object.assign(ACT, { pnOpen: () => openSheet({ type: "pn" }), pnTab: d => { PN_TAB = d.t; renderSheet(); }, pnForge: d => pnForge(d.k),
  pnPrevD: d => { const v = +d.d; S.pnPrev = v < 0 ? null : { on: 1, d: v, at: now() }; dirty(); renderSheet(); } }), 0);
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
.pn2h .chapter{color:#ffb04a;letter-spacing:.16em}.pn2h h2{color:#fff2c0;font-family:Cinzel,Georgia,serif}
.pnhero{position:relative;flex:none;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px color-mix(in srgb,var(--pc) 60%,transparent),0 0 40px color-mix(in srgb,var(--pc) 25%,transparent)}.pnhero img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;animation:anbreath 14s ease-in-out infinite alternate}
.pnhero>div{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 12px;background:linear-gradient(transparent,rgba(5,4,10,.92))}.pnhero small{font:700 10px/1 system-ui;letter-spacing:.18em;text-transform:uppercase;color:var(--pc)}.pnhero b{display:block;font:700 22px/1.2 Cinzel,Georgia,serif;color:#fff}.pnhero span{font-size:12px;opacity:.8}
.pnhunt{flex:none;display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:11px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,176,74,.3)}.pnhunt.on{background:rgba(255,120,40,.12);box-shadow:inset 0 0 0 1px #ffb04a,0 0 24px rgba(255,140,60,.25)}.pnhunt span{font-size:12px;opacity:.75}
.pngrid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;flex:none}.pnc9{display:flex;flex-direction:column;gap:2px;padding:0 0 7px;border-radius:11px;overflow:hidden;border:0;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pc) 40%,transparent);color:inherit;font:inherit;text-align:center;cursor:pointer}
.pnc9 img{width:100%;aspect-ratio:1;object-fit:cover}.pnc9 b{font-size:12px}.pnc9 small{font-size:10px;opacity:.75;padding:0 4px}.pnc9 em{font-style:normal;font-size:9px;letter-spacing:.12em;text-transform:uppercase;opacity:.5}
.pnc9.s img{filter:brightness(.35) saturate(.5)}.pnc9.x img{filter:grayscale(1) brightness(.5)}.pnc9.a,.pnc9.f{box-shadow:inset 0 0 0 1px var(--pc),0 0 18px color-mix(in srgb,var(--pc) 45%,transparent)}.pnc9.f small{color:#ff7a8a}
.pnchron{display:flex;flex-direction:column;gap:8px;flex:none}.pnch{display:flex;gap:10px;padding:8px;border-radius:11px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,176,74,.2)}.pnch img{width:64px;height:64px;object-fit:cover;border-radius:8px;flex:none}.pnch small{font:700 10px/1 system-ui;letter-spacing:.16em;text-transform:uppercase;color:#ffb04a}.pnch b{display:block;font-family:Cinzel,Georgia,serif}.pnch p{margin:3px 0 0;font:400 13px/1.5 Georgia,serif;opacity:.85}.pnch.shut{opacity:.45}.pnch.shut img{filter:brightness(.3)}
.pnasc{box-shadow:0 0 0 1px rgba(255,176,74,.6),0 0 40px rgba(255,140,40,.2)}.pnlive{animation:anpulse 2.6s infinite}`; document.head.appendChild(st); } catch (e) {} }, 0);
