/* ---------- v901 THE NEVERENDING PUNISHMENT: the season page remastered ----------
   Three tabs. SIEGE: Anima himself as the hero of the page (the nine objectives are glowing points on his body; the beast's chains glow
   hotter as its ultimate charges; each half's strength runs down its side), one gold "your next move" card worked out from the moment,
   his attack as a timeline with a personal ✓ (you are covered) or ✕ (you are exposed), your share of the galaxy's effort, and a slow
   live pulse of what other commanders just did. ORDERS: the week's orders, the season's reward track (Fragments of Eternity earned fill
   it; a chest at every milestone), wards, anchors, transmissions, defense stations, materials. CODEX: his twelve attacks, the eight weeks,
   the lore. Calm: gold hairlines, a serif display face, one accent per half, motion slow (the portrait breathes, light runs along the
   chains, bars fill and numbers count up when they change). All names, rewards and lines are drafts. */
let AN_TAB = "siege";
/* where the objectives are on the sealed painting (fractions of its width and height) */
const AN_HOT = { crown: [.53, .065], heart: [.45, .215], larm: [.37, .27], rarm: [.58, .25], chains: [.66, .34], up: [.44, .41], dcore: [.63, .55], inf: [.31, .63],
  cond0: [.22, .17], cond1: [.81, .095], cond2: [.86, .37], ganc0: [.1, .46], ganc1: [.84, .66], ganc2: [.62, .9] };
/* the season's reward track: Fragments of Eternity earned (not what is left to spend) */
const AN_TRK = [[25, { sh: 20 }, "20 Void Shards"], [60, { mat: { chain: 3, astral: 2 } }, "Chain and crystal"], [110, { sh: 40 }, "40 Void Shards"], [175, { title: "Chainbreaker" }, "Title: Chainbreaker"], [260, { mat: { cgold: 3, temporal: 4 } }, "Celestial Gold"],
  [360, { vest: "Vestige Gauntlets" }, "Vestige Gauntlets"], [480, { sh: 80 }, "80 Void Shards"], [620, { vest: "Vestige Crown" }, "Vestige Crown"], [800, { outfit: "Eternity attire" }, "Advisor: Eternity attire"], [1000, { title: "Witness of Eternity", vest: "Vestige Heart" }, "Witness of Eternity"]];
const anEarned = () => { const M = anS(); return ((M.inv || {}).frag || 0) + (M.fragSp || 0); };
function anTrk(i) { const M = anS(), [need, R] = AN_TRK[i] || []; M.trk = M.trk || {}; if (!need || M.trk[i] || anEarned() < need) return; M.trk[i] = 1; M.inv = M.inv || {};
  if (R.sh) S.shards = (S.shards || 0) + R.sh; for (const k in R.mat || {}) M.inv[k] = (M.inv[k] || 0) + R.mat[k]; if (R.title) (M.titles = M.titles || {})[R.title] = 1; if (R.vest) (M.vest = M.vest || {})[R.vest] = 1; if (R.outfit) M.outfit = R.outfit;
  dirty(); anBurst(`.antrk .n${i}`); toast(`${AN_TRK[i][2]}: claimed.`); renderSheet(); }
/* a claim: a soft chime, and a little burst of light at what was claimed */
function anBurst(sel) { try { WSFX.coins(.5, 14); } catch (e) {} setTimeout(() => { try { const el = document.querySelector(sel) || document.querySelector(".antrk"); if (!el) return; const r = el.getBoundingClientRect(), w = document.createElement("div"); w.className = "anburst"; w.style.left = r.left + r.width / 2 + "px"; w.style.top = r.top + r.height / 2 + "px";
  for (let i = 0; i < 14; i++) { const s = document.createElement("i"), a = i / 14 * 6.283; s.style.setProperty("--x", Math.cos(a) * (40 + i % 3 * 14) + "px"); s.style.setProperty("--y", Math.sin(a) * (40 + i % 3 * 14) + "px"); w.appendChild(s); } document.body.appendChild(w); setTimeout(() => w.remove(), 1600); } catch (e) {} }, 60); }
/* the pulse: what other commanders did (kept in event/an) */
function anLog(cur, x) { cur.log = (cur.log || []).concat([{ t: now(), u: G.me, x }]).slice(-14); }
function anPulse(T) { const L = (anSt().log || []).slice().reverse().slice(0, 6); if (!L.length) return `<p class="note">Nothing yet. Be the first to strike.</p>`;
  return `<ul class="anpulse">${L.map((e, i) => `<li style="--i:${i}"><b>${esc(nameOf(e.u))}</b> ${esc(e.x)}<small>${ftime(Math.max(0, T - e.t))} ago</small></li>`).join("")}</ul>`; }
/* are you covered against an attack? */
function anGuard(k) { const M = anS(), st = anSt(), wd = M.ward || 0;
  switch (k) { case "chains": { const a = [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + anStab(i), 0) / 7; return [a >= 50, `Anchors ${Math.round(a)}% / 50%`]; }
    case "collapse": return [wd >= 5, `Wards ${wd}/5`]; case "eye": return [null, "Avoid him: strike the objectives"]; case "reverse": return [anDownN("cond") >= 3, `Conduits ${anDownN("cond")}/3 down`];
    case "soul": { const n = Object.keys(M.dec || {}).length; return [n >= 6, `Transmissions ${n}/6`]; } case "extinct": return [(+st.def || 0) >= 10, `Stations ${+st.def || 0}/10`];
    case "agony": { const n = (M.fx || []).filter(t => now() - t < 2 * 3600e3).length; return [n === 0, n ? `${n} recent fight${n > 1 ? "s" : ""}: rest` : "Fresh"]; } case "judge": return [null, "Keep fleets under 600 ships"];
    case "face": return [anHpLeft("inf") < .75, `The beast at ${Math.round(anHpLeft("inf") * 100)}%`]; case "invert": return [null, "Hurts him too"]; case "weight": return [anDownN("ganc") >= 3, `Anchors ${anDownN("ganc")}/3 down`]; }
  return [null, ""]; }
/* your next move: one recommendation, from what is happening now */
function anNext(T) { const w = anWeek(T), M = anS(), A0 = anAtkNow(T), ak = A0 && A0.a[0], fr = anFree(), ch = anCharge(T);
  const ready = (AN_OBJ[w] || []).find(([id, , need]) => anObjN(w, id) >= need && !(M.got || {})[`w${w}${id}`]); if (ready) return { t: "Your orders are complete", s: `${ready[1]}: claim ◆${ready[3]} and its materials.`, act: "anClaim", d: `data-w="${w}" data-id="${ready[0]}"`, b: "Claim" };
  const open = k => { const o = AN_SGB[k]; return o && w >= o.w && o.k !== "heart" && !(o.need && anObjDown(k)); }, best = ks => ks.filter(open).sort((a, b) => (anObjN2(b) / (AN_SGB[b].need || 99)) - (anObjN2(a) / (AN_SGB[a].need || 99)))[0];
  if (w >= 5 && w <= 7) {
    if (w >= 7 && !fr && ch >= 100) return { t: "The beast's ultimate is charged", s: "The next fight against it is the one where it screams and breaks its chains. Drain it at the Seven Containment Chains first, or face it with everything you have.", act: "anOpenX", d: `data-id="ans_chains"`, b: "Hold the Containment Chains", hot: 1 };
    if (w >= 7 && !fr && ch >= 70) return { t: "Hold the beast back", s: `Its ultimate is ${Math.round(ch)}% charged. A win against it drains the charge before its chains break.`, act: "anOpenX", d: `data-id="ans_inf"`, b: "Fight the Infernal Manifestation", hot: 1 };
    if (ak === "weight" && open("ganc0") + open("ganc1") + open("ganc2")) { const k = best(["ganc0", "ganc1", "ganc2"]); return { t: "Break the Weight of Eternity", s: `Your guns are 30% weaker against him now. ${AN_SGB[k].n} is ${anObjN2(k)}/${AN_SGB[k].need}.`, act: "anOpenX", d: `data-id="ans_${k}"`, b: `Strike ${AN_SGB[k].n}` }; }
    if (ak === "reverse" && best(["cond0", "cond1", "cond2"])) { const k = best(["cond0", "cond1", "cond2"]); return { t: "Stop the Reversal of Fate", s: `Wins against him count for less until the conduits fall. ${AN_SGB[k].n} is ${anObjN2(k)}/${AN_SGB[k].need}.`, act: "anOpenX", d: `data-id="ans_${k}"`, b: `Strike ${AN_SGB[k].n}` }; }
    if (ak === "collapse" && (M.ward || 0) < 5 && ((M.inv || {}).gcore || 0) >= AN_WARD) return { t: "Raise a Gravity Ward", s: "The singularity weakens your shields. You have the Cores for another Ward.", act: "anWard", d: "", b: "Raise it" };
    const k = best(["larm", "rarm", "crown", "dcore", "cond0", "cond1", "cond2", "ganc0", "ganc1", "ganc2"]);
    if (ak === "eye" && k) return { t: "The Eye is charging", s: `Don't face him for ${ftime(A0.end - T)}. Strike ${AN_SGB[k].n} instead (${anObjN2(k)}/${AN_SGB[k].need}).`, act: "anOpenX", d: `data-id="ans_${k}"`, b: `Strike ${AN_SGB[k].n}` };
    if (w >= 6 && anHpLeft("up") > AN_FLOOR + .001 && (ak !== "agony" || !(M.fx || []).some(t => T - t < 2 * 3600e3))) return { t: "Strike the judge", s: `The Upper Manifestation is at ${Math.round(anHpLeft("up") * 100)}%. ${A0 ? `His attack now: ${A0.a[1]}.` : ""}`, act: "anOpenX", d: `data-id="ans_up"`, b: "Fight the Upper Manifestation" };
    if (k) return { t: `Break ${AN_SGB[k].n}`, s: `${anObjN2(k)}/${AN_SGB[k].need} wins, shared by the galaxy. ${AN_SGB[k].eff}.`, act: "anOpenX", d: `data-id="ans_${k}"`, b: "Strike it" }; }
  const o = (AN_OBJ[w] || []).find(([id, , need]) => anObjN(w, id) < need);
  if (o) { const m = { obs: "anobs", frac: "anfrac", anc: "ananc", give: "ananc", cond: "ancond", port: "anport", exec: "anexec", obj: null }[o[0]];
    if (o[0] === "dec") return { t: o[1], s: "A transmission is waiting on the Orders tab.", act: "anTab", d: `data-t="orders"`, b: "Decode it" };
    if (o[0] === "ward") return { t: o[1], s: `Costs ${AN_WARD} Gravitational Cores. Fractured beasts drop them.`, act: ((M.inv || {}).gcore || 0) >= AN_WARD ? "anWard" : "anFind", d: `data-m="anfrac"`, b: ((M.inv || {}).gcore || 0) >= AN_WARD ? "Raise it" : "Find a Fractured beast" };
    if (o[0] === "def") return { t: o[1], s: `The whole galaxy has built ${+anSt().def || 0} of 10.`, act: "anDef", d: "", b: "Build a station" };
    if (m) return { t: o[1], s: `${Math.min(o[2], anObjN(w, o[0]))}/${o[2]} so far. Reward: ◆${o[3]}.`, act: "anFind", d: `data-m="${m}"`, b: "Take me there" }; }
  return { t: "The galaxy holds", s: "Every order is done. Fight on for Fragments of Eternity and the reward track.", act: "anTab", d: `data-t="orders"`, b: "See the track" }; }
/* the hero: the sealed painting with the objectives on his body */
function anHero(T) { const w = anWeek(T), fr = anFree(), ch = anCharge(T) / 100, uh = anHpLeft("up"), ih = anHpLeft("inf");
  const dots = Object.entries(AN_HOT).map(([k, [x, y]]) => { const o = AN_SGB[k]; if (!o) return ""; const half = k === "up" || k === "inf", open = w >= o.w && k !== "heart", dn = o.need && anObjDown(k), n = anObjN2(k);
    return `<button class="anhot${half ? " half " + k : ""}${dn ? " dn" : ""}${open ? "" : " shut"}" style="left:${x * 100}%;top:${y * 100}%" data-act="anOpenX" data-id="ans_${k}"${open && !dn ? "" : " disabled"} aria-label="${esc(o.n)}"><i></i><span>${esc(o.n.replace(/^The /, "").replace(/^Anima, the /, ""))}${o.need && open && !dn ? ` <em>${n}/${o.need}</em>` : dn ? " <em>broken</em>" : !open && k !== "heart" ? ` <em>week ${o.w}</em>` : ""}</span></button>`; }).join("");
  return `<div class="anhero${fr ? " free" : ""}" style="--ch:${ch.toFixed(3)}"><div class="anhimg"><img src="art/an/anima_sealed.webp" alt="Anima, sealed"></div>
    <svg class="anhch" viewBox="0 0 100 133" preserveAspectRatio="none" aria-hidden="true">${fr ? "" : `<path d="M8 70 Q30 78 52 72 T96 68"/><path d="M14 100 Q34 88 52 92 T90 84"/><path d="M20 58 Q34 70 46 80"/>`}</svg>
    <div class="anhbar up"><i style="height:${uh * 100}%" data-anv="up:${uh.toFixed(3)}"></i><span>Judge ${Math.round(uh * 100)}%</span></div>
    <div class="anhbar inf"><i style="height:${ih * 100}%" data-anv="inf:${ih.toFixed(3)}"></i><span>Beast ${Math.round(ih * 100)}%</span></div>
    ${dots}${w >= 7 ? `<div class="anhult${fr ? " free" : ""}">${fr ? "The beast is unchained" : `Beast's ultimate <b data-ancnt="${Math.round(ch * 100)}">${Math.round(ch * 100)}</b>%`}</div>` : ""}</div>`; }
function anStrip(T) { const A0 = anAtkNow(T); if (!A0) return ""; const cyc = anPrevOn() ? 6e5 : AN_CYC, L = [A0.a]; for (let i = 1; i < 4; i++) { const n = anAtkNow(A0.end + (i - 1) * cyc + 1); if (n) L.push(n.a); }
  return `<div class="anstrip">${L.map((a, i) => { const [ok, txt] = anGuard(a[0]); return `<div class="${i ? "" : "now"}"><small>${i ? `in ${ftime(A0.end - T + (i - 1) * cyc)}` : `now · <b data-end="${A0.end}">${ftime(A0.end - T)}</b>`}</small><b>${esc(a[1])}</b><span class="g ${ok === true ? "ok" : ok === false ? "no" : "na"}">${ok === true ? "✓" : ok === false ? "✕" : "•"} ${esc(txt)}</span>${i ? "" : `<p>${esc(a[2])}</p>`}</div>`; }).join("")}</div>`; }
function anMine() { const h = anSt().hit || {}, me = +h[G.me] || 0, all = Object.values(h).map(Number), tot = all.reduce((s, v) => s + v, 0), above = all.filter(v => v > me).length;
  return `<div class="anmine"><div><b data-ancnt="${me}">${me}</b><small>your strikes</small></div><div><b data-ancnt="${tot}">${tot}</b><small>the galaxy's</small></div><div><b>${me ? `top ${Math.max(1, Math.round((above + 1) / Math.max(1, all.length) * 100))}%` : "–"}</b><small>of ${all.length || 0} commanders</small></div></div>`; }
function anTrackHTML() { const M = anS(), e = anEarned(), got = M.trk || {}, nx = AN_TRK.findIndex(([n], i) => !got[i] && e < n), max = AN_TRK[AN_TRK.length - 1][0];
  return `<div class="antrkh"><b>The reward track</b><span><b data-ancnt="${e}">${e}</b> Fragments of Eternity earned${nx >= 0 ? ` · next chest in ${AN_TRK[nx][0] - e}` : ""}</span></div>
  <div class="antrkw"><div class="antrk"><div class="rail"><i style="width:${anTrkFill(e) * 100}%" data-anv="trk:${anTrkFill(e).toFixed(3)}"></i></div>${AN_TRK.map(([n, , lab], i) => { const ok = e >= n, c = got[i];
    return `<button class="node n${i}${c ? " got" : ok ? " ready" : ""}" style="left:${(i + .5) / AN_TRK.length * 100}%" data-act="anTrk" data-i="${i}"${ok && !c ? "" : " disabled"}><i>${c ? "✓" : ok ? "✦" : "◇"}</i><span>${n}</span><em>${esc(lab)}</em></button>`; }).join("")}</div></div>`; }
function anTrkFill(e) { const N = AN_TRK.length, i = AN_TRK.findIndex(([n]) => e < n); if (i < 0) return 1; const lo = i ? AN_TRK[i - 1][0] : 0, u = (e - lo) / (AN_TRK[i][0] - lo); return i ? (i - .5 + u) / N : .5 * u / N; }
function anCodexHTML(T) { const w = anWeek(T);
  return `<h3>His twelve attacks</h3><div class="anatks">${AN_ATK.map(a => { const [ok, txt] = anGuard(a[0]); return `<div class="${a[4] > w ? "shut" : ""}"><b>${esc(a[1])}</b><p>${esc(a[2])}</p><small>Counter: ${esc(a[3])}</small>${a[4] <= 7 && a[4] <= w ? `<span class="g ${ok === true ? "ok" : ok === false ? "no" : "na"}">${ok === true ? "✓" : ok === false ? "✕" : "•"} ${esc(txt)}</span>` : `<span class="g na">${a[4] > 8 ? "The Breaking" : `From week ${a[4]}`}</span>`}</div>`; }).join("")}</div>
  <h3>The eight weeks</h3><div class="anwks">${AN_WEEKS.map(([t, d], i) => `<div class="anwk${i + 1 === w ? " on" : i + 1 < w ? " past" : ""}"><b>${i + 1}</b><span>${t}</span></div>`).join("")}</div>
  ${w >= 1 && w <= 8 ? `<h3>This week in the galaxy</h3><ul class="anlist">${anMapNotes(w).map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
  <h3>Who is Anima?</h3><div class="anlore2">${AN_LORE.map(p => `<p>${esc(p)}</p>`).join("")}</div>`; }
function shAn2() { const T = now(), w = anWeek(T), c = anClock(T), M = anS(), own = ownerFree() || G.owner, on = w >= 1 && w <= 8, siege = w >= 5 && w <= 7;
  const fin = anT0() + 7 * AN_WK, toFin = c.prev ? 7 * AN_WK - c.e : fin - T, tab = on ? AN_TAB : "siege";
  setTimeout(anAnim, 30);
  const head = `<div class="hd an2h"><div style="flex:1;min-width:0"><div class="chapter">Chapter II · ${on ? `Week ${w} of 8` : "The Neverending Punishment"}</div><h2>${on ? esc(AN_WEEKS[w - 1][0]) : "The Neverending Punishment"}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    ${on ? `<nav class="antabs">${[["siege", w >= 5 ? "Siege" : "Season"], ["orders", "Orders"], ["codex", "Codex"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-act="anTab" data-t="${k}">${l}</button>`).join("")}</nav>` : ""}`;
  let body = "";
  if (tab === "siege") { const nx = on ? anNext(T) : null, stage = Math.min(8, Math.max(1, w));
    body = (siege ? anHero(T) : `<div class="anhero2 s${stage}"><img src="art/an/${w >= 8 ? "anima_awakened" : "anima_sealed"}.webp" alt="Anima"><div><b>${w >= 8 ? "Anima, the Neverending Punishment" : "Anima, the Eternal Prisoner"}</b><small>${w < 1 ? "A signal older than the stars." : w < 5 ? "Unseen. Only his chains are visible." : w >= 8 ? "Unbound." : ""}</small></div></div>`)
      + (siege ? `<p class="anhint">Tap a light on his body to strike it.</p>` : "") + (on ? `<p class="anlead">${esc(AN_WEEKS[w - 1][1])}</p>` : `<p class="anlead">${w === 0 ? "Long-range arrays report nothing unusual." : "The seven chains hold. For now."}</p>`)
      + (nx ? `<div class="annext${nx.hot ? " hot" : ""}"><small>Your next move</small><b>${esc(nx.t)}</b><p>${esc(nx.s)}</p><button class="btn pri" data-act="${nx.act}" ${nx.d}>${esc(nx.b)}</button></div>` : "")
      + (siege ? anStrip(T) : "")
      + (on ? `<div class="anrow2"><div class="anmeter"><div><b>Celestial corruption</b><span>${anCorr(T)}%</span></div><i><em style="width:${anCorr(T)}%"></em></i></div>${w < 8 ? `<div class="ancount"><small>The Breaking of Eternity</small><b data-end="${T + toFin}">${ftime(toFin)}</b></div>` : ""}</div>` : "")
      + (on && w >= 3 ? `<h3>Your part</h3>${anMine()}` : "")
      + (on ? `<h3>The galaxy, just now</h3>${anPulse(T)}` : ""); }
  else if (tab === "orders") body = anPlayHTML(T) + (w >= 6 ? `<h3>Celestial Defense Stations</h3><div class="anstat"><div class="anstab"><i style="width:${(+anSt().def || 0) * 10}%" data-anv="def:${((+anSt().def || 0) / 10).toFixed(2)}"></i></div><span>${+anSt().def || 0}/10 built by the galaxy</span></div><button class="btn" data-act="anDef"${(+anSt().def || 0) >= 10 ? " disabled" : ""}>Build one: ${costHTML(AN_DEFC)}</button>` : "") + `<h3>Season rewards</h3>` + anTrackHTML();
  else body = anCodexHTML(T);
  return `<div class="an2">${head}${body}${own ? `<div class="mimown"><small>Owner preview (this device only). Switched off for players until version.json carries "an": 1.</small><div>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button class="btn${(S.anPrev ? S.anPrev.w : 0) === k ? " pri" : ""}" data-act="anPrev" data-w="${k}">${k === 0 ? "Off" : k === 9 ? "After" : "W" + k}</button>`).join("")}</div>${siege ? `<div><button class="btn" data-act="anCharge">Charge the beast</button><button class="btn" data-act="anUnchain">Chain it again</button></div>` : ""}</div>` : ""}</div>`; }
/* bars fill from where they were, numbers count up from where they were (slowly) */
const ANV = {};
function anAnim() { try { document.querySelectorAll("[data-anv]").forEach(el => { const [k, v] = el.dataset.anv.split(":"), to = +v, from = ANV[k]; ANV[k] = to; if (from == null || Math.abs(from - to) < .001) return; const vert = el.closest(".anhbar"), p = vert ? "height" : "width", fin = el.style[p];
      el.style.transition = "none"; el.style[p] = (from * 100) + "%"; void el.offsetWidth; el.style.transition = `${p} 1.4s cubic-bezier(.2,.7,.2,1)`; el.style[p] = fin; });
    document.querySelectorAll("[data-ancnt]").forEach(el => { const k = "c" + (el.closest("[class]") || el).className + el.parentNode.textContent.length, to = +el.dataset.ancnt, from = ANV[k]; ANV[k] = to; if (from == null || from === to) return; const t0 = performance.now();
      const step = t => { const u = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - u, 3); el.textContent = Math.round(from + (to - from) * e); if (u < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }); } catch (e) {} }
/* the halves' own head on their sheet: the painting full width, its state over it */
function anHalfArt(x) { const up = x.mon === "anupx", h = anHpLeft(up ? "up" : "inf"), fr = anFree(), ch = anCharge(now()), A0 = anAtkNow(now());
  return `<div class="anhalfart ${up ? "up" : "inf"}${!up && !fr ? " chained" : ""}" style="--ch:${(ch / 100).toFixed(3)}"><img src="art/an/${anWeek(now()) >= 8 ? (up ? "anima_upper_manifestation" : "anima_infernal_manifestation") : up ? "anima_sealed_upper" : fr ? "anima_infernal_manifestation" : "anima_sealed_lower"}.webp" alt="">${!up && !fr ? `<svg viewBox="0 0 100 72" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 8 Q30 30 54 36"/><path d="M102 6 Q70 28 46 40"/><path d="M0 52 Q40 40 100 50"/></svg>` : ""}
    <div class="anhaltxt"><small>${up ? "The Upper Manifestation · the judge" : fr ? "The Infernal Manifestation · unchained" : "The Infernal Manifestation · in chains"}</small><div class="anstab"><i style="width:${h * 100}%"></i></div><span>${Math.round(h * 100)}% strength${!up && !fr ? ` · ultimate ${Math.round(ch)}%` : ""}${A0 ? ` · ${esc(A0.a[1])} now` : ""}</span></div></div>`; }
setTimeout(() => Object.assign(ACT, { anTab: d => { AN_TAB = d.t; renderSheet(); try { document.querySelector(".sheet .body, #sheet .bd, .sheet") && (document.querySelector(".an2") || {}).scrollIntoView && document.querySelector(".an2").scrollIntoView({ block: "start" }); } catch (e) {} },
  anOpenX: d => openSheet({ type: "pirate", id: d.id }), anTrk: d => anTrk(+d.i), anClaim: d => { anClaim(+d.w, d.id); anBurst(".annext, .anobj"); } }), 0);
setTimeout(() => { try { if (!document.querySelector('link[href*="Cinzel"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&display=swap"; document.head.appendChild(l); }
  const st = document.createElement("style"); st.textContent = `
.an2{--g:#e8c26a;--g2:#f6e2a8;--ink:#0b0a12;--em:#ff7a3a;display:flex;flex-direction:column;gap:12px}
.an2 h2,.an2 h3,.an2 .annext b,.an2 .antrkh>b{font-family:Cinzel,Georgia,"Times New Roman",serif;letter-spacing:.02em}
.an2h .chapter{color:var(--g);letter-spacing:.16em}.an2h h2{color:var(--g2);font-weight:700}
.an2 h3{margin:10px 0 0;font-size:13px;font-weight:700;color:var(--g2);letter-spacing:.12em;text-transform:uppercase;display:flex;align-items:center;gap:10px}.an2 h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(232,194,106,.5),transparent)}
.antabs{display:flex;gap:0;border-bottom:1px solid rgba(232,194,106,.25);flex:none}.antabs button{flex:1;background:none;border:0;color:rgba(246,226,168,.55);font:600 12px/1 Cinzel,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;padding:11px 0;cursor:pointer;border-bottom:2px solid transparent}.antabs button.on{color:var(--g2);border-bottom-color:var(--g)}
.anhero{position:relative;flex:none;border-radius:14px;overflow:hidden;aspect-ratio:640/853;max-height:72vh;margin:0 auto;width:100%;max-width:calc(72vh*640/853);box-shadow:0 0 0 1px rgba(232,194,106,.35),0 20px 60px rgba(0,0,0,.6)}
.anhimg{position:absolute;inset:0;overflow:hidden}.anhimg img{width:100%;height:100%;object-fit:cover;animation:anbreath 14s ease-in-out infinite alternate;transform-origin:50% 40%}
@keyframes anbreath{from{transform:scale(1)}to{transform:scale(1.035)}}
.anhero::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 31% 63%,rgba(255,90,40,calc(var(--ch)*.45)),transparent 30%),linear-gradient(180deg,transparent 70%,rgba(5,4,10,.7))}
.anhero.free::after{background:radial-gradient(ellipse at 31% 63%,rgba(255,90,40,.5),transparent 34%),linear-gradient(180deg,transparent 70%,rgba(5,4,10,.7))}
.anhch{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.anhch path{fill:none;stroke:rgba(255,207,106,.85);stroke-width:.9;stroke-dasharray:1.6 1.1;filter:drop-shadow(0 0 calc(2px + var(--ch)*6px) rgba(255,120,60,calc(.3 + var(--ch)*.7)));animation:anglint 9s linear infinite}
.anhch path:nth-child(2){animation-duration:12s}.anhch path:nth-child(3){animation-duration:15s}@keyframes anglint{to{stroke-dashoffset:-27}}
.anhot{position:absolute;transform:translate(-50%,-50%);background:none;border:0;padding:0;cursor:pointer;color:#fff;display:flex;align-items:center;gap:6px}
.anhot i{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#fff 0 25%,var(--g) 40%,rgba(232,194,106,0) 72%);box-shadow:0 0 0 1px rgba(255,236,190,.8);animation:anpulse 3.2s ease-in-out infinite;flex:none}
.anhot.half i{width:20px;height:20px}.anhot.inf i{background:radial-gradient(circle,#fff 0 25%,var(--em) 40%,rgba(255,122,58,0) 72%)}
@keyframes anpulse{0%,100%{box-shadow:0 0 0 1px rgba(255,236,190,.8),0 0 0 0 rgba(232,194,106,.5)}50%{box-shadow:0 0 0 1px rgba(255,236,190,.8),0 0 0 9px rgba(232,194,106,0)}}
.anhot span{font:600 10px/1.2 system-ui,sans-serif;letter-spacing:.04em;white-space:nowrap;padding:3px 7px;border-radius:20px;background:rgba(8,6,14,.72);border:1px solid rgba(232,194,106,.35);opacity:0;transform:translateX(-4px);transition:opacity .5s,transform .5s}
.anhot.half span,.anhot:hover span,.anhot:focus-visible span{opacity:1;transform:none}.anhot em{font-style:normal;color:var(--g)}
.anhot.dn i{background:radial-gradient(circle,#555 0 30%,transparent 70%);animation:none;box-shadow:0 0 0 1px #666}.anhot.dn span{opacity:.8;text-decoration:line-through;color:#aaa}.anhot.shut i{opacity:.35;animation:none}.anhot.shut{cursor:default}
.anhot:nth-of-type(odd) span{order:-1}
.anhbar{position:absolute;top:8%;bottom:30%;width:5px;border-radius:3px;background:rgba(0,0,0,.45);box-shadow:0 0 0 1px rgba(255,255,255,.12)}.anhbar.up{right:9px;top:6%;bottom:52%}.anhbar.inf{left:9px;top:52%;bottom:12%}
.anhbar i{position:absolute;left:0;right:0;bottom:0;border-radius:3px;background:linear-gradient(0deg,#b8860b,var(--g2))}.anhbar.inf i{background:linear-gradient(0deg,#a3260f,var(--em))}
.anhbar span{position:absolute;white-space:nowrap;font:700 9px/1 system-ui;letter-spacing:.1em;text-transform:uppercase;color:var(--g2);text-shadow:0 1px 3px #000}.anhbar.up span{right:10px;top:0}.anhbar.inf span{left:10px;bottom:0;color:#ffc2a0}
.anhult{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);padding:6px 14px;border-radius:20px;background:rgba(20,6,2,.75);border:1px solid rgba(255,122,58,.6);font:600 12px/1 system-ui;color:#ffc2a0;white-space:nowrap;box-shadow:0 0 calc(var(--ch)*24px) rgba(255,90,40,calc(var(--ch)*.8))}.anhult b{color:#fff;font-size:14px}.anhult.free{border-color:var(--em);color:#fff;background:rgba(120,20,6,.8)}
.anhero2{position:relative;flex:none;border-radius:14px;overflow:hidden;height:min(54vh,460px);box-shadow:0 0 0 1px rgba(232,194,106,.35)}.anhero2 img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;animation:anbreath 14s ease-in-out infinite alternate}
.anhero2>div{position:absolute;left:0;right:0;bottom:0;padding:40px 14px 12px;background:linear-gradient(transparent,rgba(5,4,10,.92))}.anhero2 b{font:700 17px/1.2 Cinzel,Georgia,serif;color:var(--g2)}.anhero2 small{display:block;opacity:.75;margin-top:3px}
.anhero2.s1 img,.anhero2.s2 img,.anhero2.s3 img,.anhero2.s4 img{filter:brightness(.22) blur(2px) saturate(.5)}.anhero2.s8 img{filter:drop-shadow(0 0 10px #ff6a3a)}
.anhint{margin:-4px 0 0;text-align:center;font-size:11px;letter-spacing:.08em;opacity:.55}.anlead{margin:0;font:400 14px/1.55 Georgia,serif;color:rgba(246,236,214,.86);font-style:italic}
.annext{flex:none;position:relative;padding:14px 14px 12px;border-radius:14px;background:linear-gradient(135deg,rgba(58,40,10,.85),rgba(18,12,6,.9));box-shadow:0 0 0 1px rgba(232,194,106,.55),0 10px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:5px}
.annext small{font:700 10px/1 system-ui;letter-spacing:.2em;text-transform:uppercase;color:var(--g)}.annext b{font-size:17px;color:var(--g2)}.annext p{margin:0 0 4px;opacity:.85}.annext .btn{align-self:stretch;font-size:14px;padding:12px}
.annext.hot{background:linear-gradient(135deg,rgba(90,22,6,.9),rgba(24,8,4,.92));box-shadow:0 0 0 1px rgba(255,122,58,.7),0 0 34px rgba(255,90,40,.25)}.annext.hot small{color:var(--em)}
.anstrip{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:6px;flex:none}.anstrip>div{padding:8px;border-radius:10px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);display:flex;flex-direction:column;gap:3px;min-width:0}
.anstrip>div.now{background:rgba(232,194,106,.08);box-shadow:inset 0 0 0 1px rgba(232,194,106,.5)}.anstrip small{font-size:10px;opacity:.65}.anstrip b{font-size:12px;line-height:1.2}.anstrip p{margin:2px 0 0;font-size:11px;opacity:.75;line-height:1.35}
.g{font:600 10px/1.25 system-ui}.g.ok{color:#8fe8a6}.g.no{color:#ff8a7a}.g.na{color:rgba(255,255,255,.55)}
@media(max-width:520px){.anstrip{grid-template-columns:1fr 1fr 1fr}.anstrip>div.now{grid-column:1/-1}}
.anrow2{display:flex;gap:8px;flex-wrap:wrap;flex:none}.anrow2>*{flex:1 1 160px}
.anmine{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;flex:none}.anmine>div{text-align:center;padding:10px 4px;border-radius:10px;background:rgba(255,255,255,.03);box-shadow:inset 0 0 0 1px rgba(232,194,106,.2)}.anmine b{display:block;font:700 20px/1 Cinzel,Georgia,serif;color:var(--g2)}.anmine small{font-size:10px;opacity:.65;letter-spacing:.06em}
.anpulse{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;flex:none}.anpulse li{padding:7px 2px;border-bottom:1px solid rgba(255,255,255,.06);font-size:12.5px;animation:anin .9s both;animation-delay:calc(var(--i)*.12s)}.anpulse b{color:var(--g2)}.anpulse small{float:right;opacity:.5;font-size:10px}
@keyframes anin{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.antrkh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex:none;flex-wrap:wrap}.antrkh>b{color:var(--g2)}.antrkh span{font-size:12px;opacity:.8}.antrkh span b{color:var(--g2)}
.antrkw{overflow-x:auto;flex:none;margin:6px -4px 0;padding-bottom:4px;scrollbar-width:thin}.antrk{position:relative;height:92px;width:max(100%,660px)}.antrk .rail{position:absolute;left:0;right:0;top:16px;height:4px;border-radius:2px;background:rgba(255,255,255,.08)}.antrk .rail i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:linear-gradient(90deg,#8a6a1a,var(--g2));box-shadow:0 0 10px rgba(232,194,106,.6)}
.antrk .node{position:absolute;top:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:inherit;padding:0;width:56px;cursor:default}
.antrk .node i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:14px;background:#14101c;box-shadow:0 0 0 1px rgba(232,194,106,.35);color:rgba(232,194,106,.6)}
.antrk .node span{font-size:10px;opacity:.6}.antrk .node em{font-style:normal;font-size:9.5px;line-height:1.2;text-align:center;opacity:.75;max-width:60px}
.antrk .node.ready{cursor:pointer}.antrk .node.ready i{background:radial-gradient(circle,#5a3f0a,#1c1408);color:#fff;box-shadow:0 0 0 1px var(--g),0 0 16px rgba(232,194,106,.7);animation:anpulse 2.4s ease-in-out infinite}.antrk .node.got i{background:#2a2110;color:var(--g)}
.anstat{display:flex;align-items:center;gap:10px;flex:none}.anstat .anstab{flex:1}.anstat span{font-size:12px;opacity:.8}
.anatks p{margin:3px 0;font-size:11.5px;opacity:.8;line-height:1.35}.anatks>div{display:flex;flex-direction:column;gap:2px}
.anlore2 p{font:400 14px/1.6 Georgia,serif;color:rgba(246,236,214,.85);margin:0 0 10px}
.anburst{position:fixed;z-index:9999;pointer-events:none;width:0;height:0}.anburst i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff6d8;box-shadow:0 0 10px 2px #e8c26a;animation:anbu 1.4s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes anbu{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}
.anhalfart{position:relative;overflow:hidden;border-radius:12px;box-shadow:0 0 0 1px rgba(232,194,106,.4);flex:none}.anhalfart img{display:block;width:100%;aspect-ratio:16/11;object-fit:cover;animation:anbreath 14s ease-in-out infinite alternate}.anhalfart.inf{box-shadow:0 0 0 1px rgba(255,122,58,.5)}
.anhalfart svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.anhalfart svg path{fill:none;stroke:rgba(255,207,106,.9);stroke-width:1.2;stroke-dasharray:2 1.4;filter:drop-shadow(0 0 calc(2px + var(--ch)*8px) rgba(255,110,50,calc(.3 + var(--ch)*.7)));animation:anglint 10s linear infinite}
.anhaltxt{position:absolute;left:0;right:0;bottom:0;padding:30px 12px 10px;background:linear-gradient(transparent,rgba(5,4,10,.9))}.anhaltxt small{font:700 10px/1 system-ui;letter-spacing:.16em;text-transform:uppercase;color:var(--g,#e8c26a)}.anhalfart.inf .anhaltxt small{color:#ff9a6a}.anhaltxt span{font-size:12px;opacity:.85}
@media (prefers-reduced-motion:reduce){.anhimg img,.anhero2 img,.anhalfart img,.anhch path,.anhalfart svg path,.anhot i,.anpulse li{animation:none}}`; document.head.appendChild(st); } catch (e) {} }, 0);
