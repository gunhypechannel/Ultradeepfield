/* v1298 THE LOOT WORTH GRINDING (owner approved the plan doc "Exchange and loot remaster: plan", section "Making the loot worth grinding":
   drop ceremonies by tier, the Resonance meter on screen, hunt boards on boss and monster pages, the set chase).
   - Ceremonies: every piece the game queues for its reveal (G.bsq) now arrives by tier. Common to Epic: a quick card at the foot of the
     screen that does not stop play. Legendary: the card turns over slowly, gold-edged. Mythic: the screen dims, the piece rises in its own
     colours, and its name is spoken only when a recorded voice clip for it already exists. Exotic and Celestial: a short slow cinematic
     (letterbox, a drifting star field, a light column in the tier's colour), then the card; the galaxy announcement is the one the find
     already sends. Nothing flashes or swells; prefers-reduced-motion shows the final card at once. Inspect, Set Book and Onward stay.
   - Resonance: the misses the game (and the server's inventory) already count per set (S.bsp) are shown as a ten-step meter on set cards,
     in each hunt type's row of the Set Book, on hunt boards, and as a small chip after a fight that found nothing.
   - Hunt boards: world boss, Omega, Great Star and monster / Titan / Cube / pirate pages show their set's loot table: the 8
     pieces (owned or a silhouette), rarity odds, where it drops and your odds for a missing piece.
   - Set chase: in the Set Book a missing piece is the piece's own silhouette in the set's colour, with an 8-step rail and the full set's
     look previewed under the card.
   Hooks for the next parts (Mythic, Exotic, Celestial): LT.card (extra lines on a ceremony card). */
const LT = { card: [], cere: {}, lvOk: false, clOk: false };
const LT_SIG = { lance: "lance", pulse: "shockwave", missiles: "missile swarm" };
const ltSetN = k => (BSET[k] && BSET[k].n) || (FS_SETS[k] && FS_SETS[k][0]) || k;
const ltCol = k => (BSET[k] && BSET[k].col) || (FS_LOOK[k] && FS_LOOK[k][0]) || "#5ff0ff";
const ltFac = () => { try { return FS_FAC[S.faction] ? S.faction : "terran"; } catch (e) { return "terran"; } };
/* Resonance: the misses counted for a set (0-10) and the chance it adds (boss sets 3% a step, the rest 0.5%), as the server's inv_ops does */
const ltResN = k => Math.max(0, Math.min(10, ((S && S.bsp) || {})[k] | 0));
const ltResP = (k, n) => (/^b/.test(k) ? n * 3 : n * .5);
function ltResHTML(k, sm) { const n = ltResN(k), p = ltResP(k, n);
  return `<div class="ltres${sm ? " sm" : ""}${n >= 10 ? " full" : ""}" style="--sc:${ltCol(k)}" title="Resonance builds with every fight that finds nothing from this set"><span>Resonance</span><i>${Array.from({ length: 10 }, (_, i) => `<b class="${i < n ? "on" : ""}"></b>`).join("")}</i><small>${n}/10${n ? ` · +${p % 1 ? p.toFixed(1) : p}% find chance` : ""}</small></div>`; }

/* ---------- the ceremonies ---------- */
function ltPips(it) { const by = it.set ? bsOwned(it.set) : {}; return `<div class="ltpips">${FS_SLOTS.map(([sl, nm]) => { const o = by[sl], me = sl === it.s;
  return `<i class="${o ? "own" : ""}${me ? " me" : ""}" style="${o ? `--rc:${FS_TIER[(me ? it : o).t][1]}` : ""}" title="${esc(nm)}"><span class="fsimg ${o ? fsGearCls(o) : `s-${sl}`}"></span></i>`; }).join("")}</div>`; }
function ltCard(it, src, kind) { const T = FS_TIER[it.t] || FS_TIER[1], own = it.set ? Object.keys(bsOwned(it.set)).length : 0, sl = FS_SLOT[it.s] ? FS_SLOT[it.s][1] : "";
  let ex = ""; for (const f of LT.card) try { ex += f(it, kind) || ""; } catch (e) {}
  return `<div class="ltcard"><div class="ltart"><span class="fsimg ${fsGearCls(it)}"></span></div><div class="lttx"><em style="color:${T[1]}">${esc(T[0])}${sl ? ` · ${esc(sl)}` : ""}</em><b class="ltnm" style="color:${T[1]}">${esc(fsItemName(it))}</b>${lootBadge(it)}
    <small>${it.set && FS_SETS[it.set] ? `${esc(ltSetN(it.set))} set · ${own} of 8 found` : ""}${src ? ` · from ${esc(src)}` : ""}${it.set && it.set === bsHot() ? " · this week's hot set" : ""}</small>${it.set && FS_SETS[it.set] ? ltPips(it) : ""}${ex}
    ${it.t >= 7 && xcOn() ? `<p class="ltann">Announced to the galaxy</p>` : ""}</div><div class="ltbtn"><button class="btn ghost sm" data-lt="ins">Inspect</button>${it.set && BSET[it.set] ? `<button class="btn ghost sm" data-lt="book">Set Book</button>` : ""}<button class="btn amber sm" data-lt="ok">Onward</button></div></div>`; }
function ltCere(q, fin) { const it = q.it, t = it.t | 0, T = FS_TIER[t] || FS_TIER[1], kind = t >= 7 ? "c" : t === 6 ? "m" : t === 5 ? "l" : "q", sc = kind === "c" || !it.set ? T[1] : ltCol(it.set);
  const el = document.createElement("div"); el.id = "ltcer"; el.className = `lt-${kind} lt-t${t}${reduced ? " rm" : ""}`; el.style.setProperty("--rc", T[1]); el.style.setProperty("--sc", sc);
  const card = ltCard(it, q.src, kind);
  if (kind === "q") el.innerHTML = card;
  else if (kind === "l") el.innerHTML = `<div class="ltdim"></div><div class="ltflip"><div class="ltback"><i class="ltseal"></i><small>Legendary</small></div><div class="ltfront">${card}</div></div>`;
  else if (kind === "m") el.innerHTML = `<div class="ltdim"></div><div class="ltcol"></div><div class="ltmotes">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 5) * 1.3}s;--s:${7 + (i % 4) * 1.6}s"></i>`).join("")}</div><div class="ltrise">${card}</div>`;
  else el.innerHTML = `<div class="ltdim"></div><canvas class="ltsky"></canvas><div class="ltbars"><i></i><i></i></div><div class="ltcol"></div><div class="lttitle"><small>${t === 8 ? "A legend is found" : "One of a kind"}</small><b>${esc(T[0])}</b></div><div class="ltrise">${card}</div>`;
  document.body.appendChild(el); let gone = 0, auto = 0;
  const done = go => { if (gone) return; gone = 1; clearTimeout(auto); el.classList.add("out"); setTimeout(() => { el.remove(); LT.cere = {}; fin(go); }, reduced ? 50 : 700); };
  el.addEventListener("click", e => { const b = e.target.closest("[data-lt]"); if (b) { done(b.dataset.lt === "ok" ? null : b.dataset.lt); return; } if (kind === "c" && !el.classList.contains("card") && performance.now() - LT.cere.t0 > 1200) el.classList.add("card", "skip"); });
  LT.cere = { el, t0: performance.now(), it };
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
  try { if (kind === "q") lvxTone("chime"); else if (kind === "l") { lvxTone("rise"); setTimeout(() => { try { lvxTone("chime"); } catch (e) {} }, 1500); }
    else if (kind === "m") { lvxTone("rise"); setTimeout(() => { try { lvxTone("chime"); } catch (e) {} }, 2200); setTimeout(() => { try { speak(fsItemName(it)); } catch (e) {} }, 2600); }
    else { lvxTone("horn"); setTimeout(() => { try { lvxTone("chime"); } catch (e) {} }, 3000); } } catch (e) {}
  if (kind === "c") { ltSky(el.querySelector(".ltsky"), t, sc); setTimeout(() => { if (!gone) el.classList.add("card"); }, reduced ? 0 : 3600); }
  if (kind === "q") auto = setTimeout(() => done(null), 7000); }
/* the cinematic's sky: slow drifting stars; a Celestial's are joined star to star into a chart, an Exotic's drift in its own hue */
function ltSky(cv, t, col) { if (!cv) return; const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; cv.width = W * dpr | 0; cv.height = H * dpr | 0; const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const R = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, N = (typeof WEAK !== "undefined" && WEAK) ? 70 : 150, st = Array.from({ length: N }, (_, i) => [R(i, 1) * W, R(i, 2) * H, .4 + R(i, 3) * 1.4, .25 + R(i, 4) * .7, R(i, 5)]);
  const chart = st.slice(0, 9).map((p, i) => [W * (.14 + .72 * i / 8), H * (.1 + .045 * Math.sin(i * 1.7) + .03 * R(i, 9))]), t0 = performance.now(), rgb = (() => { const h = parseInt(String(col).slice(1), 16); return [h >> 16, h >> 8 & 255, h & 255]; })();
  const loop = () => { if (!cv.isConnected) return; const s = (performance.now() - t0) / 1000; x.clearRect(0, 0, W, H);
    for (const [px, py, r, a, ph] of st) { const yy = (py + s * (6 + r * 5)) % H, tw = .65 + .35 * Math.sin(s * .8 + ph * 9); x.globalAlpha = Math.min(1, s / 1.5) * a * tw; x.fillStyle = ph > .8 ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : "#cfe0ff"; x.beginPath(); x.arc(px, yy, r, 0, 6.283); x.fill(); }
    if (t === 8) { const k = Math.max(0, Math.min(1, (s - .8) / 2.6)) * 8; x.globalAlpha = .55; x.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},.7)`; x.lineWidth = 1; x.beginPath();
      for (let i = 0; i <= k && i < 8; i++) { const a = chart[i], b = chart[i + 1], f = Math.min(1, k - i); if (!i) x.moveTo(a[0], a[1]); x.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } x.stroke();
      for (let i = 0; i <= Math.min(8, Math.floor(k) + 1); i++) { x.globalAlpha = .9; x.fillStyle = "#fff6d8"; x.beginPath(); x.arc(chart[i][0], chart[i][1], 2.2, 0, 6.283); x.fill(); x.globalAlpha = .25; x.beginPath(); x.arc(chart[i][0], chart[i][1], 6, 0, 6.283); x.fill(); } }
    else { x.globalAlpha = .16 * Math.min(1, s / 2); x.strokeStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`; x.lineWidth = 1.2; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(W / 2, H * .42, W * (.18 + i * .12), H * (.05 + i * .035), s * .05 * (i % 2 ? -1 : 1), 0, 6.283); x.stroke(); } }
    x.globalAlpha = 1; requestAnimationFrame(loop); };
  loop(); }
/* the queue: every reveal now goes through the ceremony (the battle view, the Depths' hold and the rift keep their turn) */
{ const n0 = bsNext; bsNext = function () { try { if (G.bsOn || !(G.bsq || []).length) return; if (G.rift27) { setTimeout(bsNext, 800); return; } if ((typeof PYD87 !== "undefined" && PYD87.hold) || document.getElementById("battle")) return n0.apply(this, arguments);
    const q = G.bsq.shift(); if (!q || !q.it) { setTimeout(bsNext, 200); return; } G.bsOn = 1; try { fsQRoll(q.it); } catch (e) {}
    ltCere(q, go => { G.bsOn = 0; try { if (go === "book") ACT.bsBook({ k: q.it.set }); else if (go === "ins") bsInspect(q.it.set, q.it.s, q.it.id); } catch (e) {} setTimeout(bsNext, 350); });
  } catch (e) { console.warn("lt", e); G.bsOn = 0; return n0.apply(this, arguments); } }; }

/* ---------- Resonance after a fight that found nothing ---------- */
function ltSetsOf(rep) { const L = []; try { if (rep.wb && rep.wbSeg) { const k = BSRC[rep.wb]; if (k) L.push(k); } else if (rep.omega && rep.omSeg) { if (BSRC.omega) L.push(BSRC.omega); }
    const m = msKeyOf(rep); if (m && m.set) L.push(m.set); const m2 = typeof ssInvOf === "function" ? ssInvOf(rep) : null; if (m2 && m2.set) L.push(m2.set); } catch (e) {} return [...new Set(L)]; }
function ltResChip(k, n0) { const n = ltResN(k); if (n <= n0 || !n) return; document.querySelectorAll(".ltrchip").forEach(e => e.remove());
  const el = document.createElement("div"); el.className = "ltrchip"; el.style.setProperty("--sc", ltCol(k)); el.innerHTML = `<b>${esc(ltSetN(k))} set</b>${ltResHTML(k, 1)}<small>${n >= 10 ? "Resonance full: the strongest pull a find can have" : "Nothing this time · Resonance grows"}</small>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); el.addEventListener("click", () => { el.remove(); ACT.bsBook({ k }); });
  setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 900); }, 5200); }
setTimeout(() => { if (typeof bsDrop !== "function") return; const d0 = bsDrop; bsDrop = function (rep) { let ks = [], b = {}; try { if (rep && !rep.test && S && fsBuilt()) { ks = ltSetsOf(rep); for (const k of ks) b[k] = ltResN(k); } } catch (e) {}
    const r = d0.apply(this, arguments);
    if (ks.length) { let shown = 0; const look = () => { if (shown) return; for (const k of ks) if (ltResN(k) > b[k]) { shown = 1; const go = () => { if (document.getElementById("battle") || G.bsOn) { setTimeout(go, 1500); return; } ltResChip(k, b[k]); }; go(); return; } };
      setTimeout(look, 2500); setTimeout(look, 9000); }
    return r; }; }, 400);

/* ---------- hunt boards ---------- */
const LT_TO = [[3, .5, .6], [4, .32, .3], [5, .13, .08], [6, .038, .016], [7, .01, .0035], [8, .002, .0005]];
function ltTierOdds(k, kill) { const cap = /^[hf]$/.test(MS_KIND[k] || ""); const o = {}; for (const [t, a, b] of LT_TO) { const tt = cap ? Math.min(t, 6) : t; o[tt] = (o[tt] || 0) + (kill ? a : b); } return o; }
/* one win's chance of a piece from this set, and how it is described */
function ltOdds(k, key) { const kd = MS_KIND[k], hot = k === bsHot() ? 2 : 1, rn = ltResN(k), rp = ltResP(k, rn) / 100; let base, txt;
  if (!kd || /^b/.test(k)) { base = .6; txt = `Each fight 10%, +3% for every segment you break, +50% for the killing blow (at most 85%)${hot > 1 ? ", doubled this week" : ""}`; }
  else { const k2 = key || ""; base = msChance(k, true, false, false, k2);
    txt = kd === "h" ? "5% a win, 12% against an Elite" : kd === "t" ? "22% a win (6% in a Pantheon trial)" : kd === "s" ? "25% for the kill, 5% for damage" : kd === "g" ? "22% a win, 6% if they are hurt but hold" : kd === "i" ? "6% a win, 2% for damage" : "3% a win"; }
  return { p: Math.min(.95, base * hot + rp), txt, rn }; }
function ltSrcList(k) { try { return [...new Set((BSET[k].src || []).map(x => x[0] === "c" && x.length === 2 ? "ovl" : x))].map(bsSrcName).filter(Boolean).slice(0, 4); } catch (e) { return []; } }
function ltBoard(k, key) { if (!k || !BSET[k]) return ""; const by = bsOwned(k), n = Object.keys(by).length, O = ltOdds(k, key), sel = sheet && sheet.ltHb && sheet.ltHb.k === k ? sheet.ltHb.s : null, miss = 8 - n;
  const tiles = FS_SLOTS.map(([sl, nm]) => { const it = by[sl], T = it ? FS_TIER[it.t] : null;
    return `<button class="lthbt${it ? " own" : ""}${sel === sl ? " sel" : ""}" style="${it ? `--rc:${T[1]}` : ""}" data-act="ltHb" data-k="${k}" data-s="${sl}" aria-label="${esc(nm)}${it ? ", " + esc(T[0]) : ", not found yet"}"><span class="fsimg ${it ? fsGearCls(it) : `s-${sl} ltsil`}"></span><small>${it ? esc(T[0]) : esc(nm.split(" ")[0])}</small></button>`; }).join("");
  let det = ""; if (sel) { const it = by[sel], nm = FS_SLOT[sel][1];
    if (it) det = `<div class="lthbd"><b>${esc(fsItemName(it))}</b><small>Yours · ${esc(FS_TIER[it.t][0])}${it.lv ? ` · +${it.lv}` : ""}</small><button class="btn ghost sm" data-act="bsIns" data-k="${k}" data-s="${sel}">Inspect</button></div>`;
    else { const ps = O.p * (.5 / Math.max(1, miss) + .5 / 8), one = ps > 0 ? Math.max(1, Math.round(1 / ps)) : 0;
      det = `<div class="lthbd"><b>${esc(ltSetN(k))} ${esc(nm)}</b><small>Drops from ${esc(ltSrcList(k).join(", ") || "its fights")}. Half of all finds go to a piece you are missing.</small><small class="lthbodd">Your odds: about 1 in ${fmt(one)} wins (${(ps * 100).toFixed(ps < .01 ? 2 : 1)}% a win)</small></div>`; } }
  const TO = ltTierOdds(k, true), pct = v => v >= .1 ? Math.round(v * 100) + "%" : (v * 100).toFixed(v < .01 ? 1 : 1) + "%";
  const d = S && S.bsd && S.bsd.d === utcDay() ? S.bsd.n | 0 : 0;
  return `<section class="lthb" style="--sc:${ltCol(k)}"><div class="lthbh"><div><small>Hunt board</small><b>${esc(ltSetN(k))} set</b></div><span>${n}/8 found</span><button class="btn ghost sm" data-act="bsBook" data-k="${k}">Set Book</button></div>
    ${ltResHTML(k)}<div class="lthbt8">${tiles}</div>${det || `<p class="lthbh2">Tap a piece for where it drops and your odds.</p>`}
    <div class="lthbo"><small>Chance of a piece</small><b>${esc(O.txt)}${O.rn ? ` · Resonance +${ltResP(k, O.rn) % 1 ? ltResP(k, O.rn).toFixed(1) : ltResP(k, O.rn)}%` : ""}</b></div>
    <div class="lthbr"><small>Its rarity on a kill</small><div>${Object.keys(TO).map(t => `<i style="--rc:${FS_TIER[t][1]}"><b>${esc(FS_TIER[t][0])}</b>${pct(TO[t])}</i>`).join("")}</div></div>
    <p class="lthbf">Finds today ${d}/${BS_DAY}</p></section>`; }
/* which set a boss or monster page belongs to */
function ltPageSets() { const s = sheet; if (!s) return []; const out = []; try {
    if (s.type === "pirate") { const x = PB[s.id]; if (!x) return []; try { const q = pos(x, now()); if (!fogSeen(q.x, q.y) && !CNT_BOSS[x.id] && x.aetSg == null && !HC_M[x.mon] && !PN_M[x.mon] && !AN_M[x.mon]) return []; } catch (e) {} /* not charted yet: no board */ const mon = x.mon || (typeof MIM_BOSS !== "undefined" && MIM_BOSS[x.id] ? MIM_BOSS[x.id].mon : null), key = mon ? "m:" + mon : x.boss ? "m:#cube" : "m:#pirate";
      if (BSRC[key]) out.push([BSRC[key], key]); const th = mon && typeof ssThOfMon === "function" ? ssThOfMon(mon) : null; if (th && SS_INV[th] && SS_INV[th][0] !== BSRC[key]) out.push([SS_INV[th][0], "m:#i" + th]); }
    else if (s.type === "wboss") { const k = s.id; if (BSRC[k]) out.push([BSRC[k], k]); }
    else if (s.type === "omega") { if (BSRC.omega) out.push([BSRC.omega, "omega"]); }
    else if (s.type === "gstar") { const key = "m:#gs" + s.id; if (BSRC[key]) out.push([BSRC[key], key]); }
  } catch (e) {} return out; }
function ltBoards() { const L = ltPageSets(); return L.length ? `<div class="lthbs">${L.map(([k, key]) => ltBoard(k, key)).join("")}</div>` : ""; }
const ltHbWrap = f0 => function () { const h = f0.apply(this, arguments); try { if (h && typeof h === "string") { const b = ltBoards(); if (b) return h + b; } } catch (e) { console.warn("lt board", e); } return h; };
shPirate = ltHbWrap(shPirate); shWboss = ltHbWrap(shWboss); shOmega = ltHbWrap(shOmega); shGStar = ltHbWrap(shGStar);
setTimeout(() => Object.assign(ACT, { ltHb: d => { const cur = sheet.ltHb; sheet.ltHb = cur && cur.k === d.k && cur.s === d.s ? null : { k: d.k, s: d.s }; renderSheet(); },
  ltPv: d => { sheet.ltPv = sheet.ltPv === d.k ? null : d.k; renderSheet(); } }), 0);

/* ---------- the Set Book: the meter, each hunt type's Resonance, silhouettes, the rail and the full set's look ---------- */
{ const r0 = bsResHTML; bsResHTML = function (k) { try { return ltResHTML(k); } catch (e) { return r0.apply(this, arguments); } }; }
{ const t0 = msBookTabs; msBookTabs = function () { const h = t0.apply(this, arguments); try { const g = sheet.bsg || "mine", keys = Object.keys(BSET).filter(k => (g === "mine" || msGroupOf(k) === g) && ltResN(k) > 0).sort((a, b) => ltResN(b) - ltResN(a)).slice(0, 4);
    const nm = (MS_GROUPS.find(x => x[0] === g) || [0, "Yours"])[1];
    return h + `<div class="ltrg"><small>Resonance · ${esc(nm)}</small>${keys.length ? keys.map(k => `<button data-act="bsBook" data-k="${k}" style="--sc:${ltCol(k)}"><b>${esc(ltSetN(k))}</b><i>${Array.from({ length: 10 }, (_, i) => `<u class="${i < ltResN(k) ? "on" : ""}"></u>`).join("")}</i></button>`).join("") : `<em>Every fight that finds nothing from a set builds its Resonance.</em>`}</div>`; } catch (e) { return h; } }; }
function ltPvHTML(k) { const B = BSET[k]; let art = null; try { const c = shipArtSoon("flagship", myAcc(), "side"); art = c && c.toDataURL ? (LT.pvArt && LT.pvArt[0] === c ? LT.pvArt[1] : (LT.pvArt = [c, c.toDataURL("image/webp", .85)])[1]) : c; } catch (e) {} if (!art && !LT.pvRe) { LT.pvRe = 1; setTimeout(() => { try { if (sheet && sheet.type === "sets" && sheet.ltPv === k) renderSheet(); } catch (e) {} }, 1800); }
  return `<div class="ltpv" style="--sc:${B.col}"><canvas class="fslkfx" data-lk="${k}3m" aria-hidden="true"></canvas>${art && typeof art === "string" ? `<img src="${esc(art)}" alt="" onerror="this.remove()">` : ""}<small>All 8 worn: glow, aura, motes, Ascension and the ${esc(B.n)} ${LT_SIG[B.sig] || "weapon"}</small></div>`; }
{ const s0 = shSets; shSets = function () { const h = s0.apply(this, arguments); try { if (sheet.tab === "ws" || sheet.tab === "hall" || typeof h !== "string") return h;
    return h.split('<div class="bscard').map((p, i) => { if (!i) return p; const m = /^[^>]*id="bs-(\w+)"/.exec(p); if (!m || !BSET[m[1]]) return p; const k = m[1], by = bsOwned(k), n = Object.keys(by).length;
      p = p.replace(/<span class="bss" ([^>]*data-s="(\w+)")><span class="fsimg s-\w+"><\/span>/g, (_, at, sl) => `<span class="bss ltmiss" ${at}><span class="fsimg s-${sl} ltsil"></span>`);
      const rail = `<div class="ltrail" style="--sc:${BSET[k].col}"><i>${FS_SLOTS.map(([sl]) => `<b class="${by[sl] ? "on" : ""}" style="${by[sl] ? `--rc:${FS_TIER[by[sl].t][1]}` : ""}"></b>`).join("")}</i><small>${n === 8 ? "Set complete" : `${8 - n} to find`}</small><button class="btn ghost sm" data-act="ltPv" data-k="${k}">${sheet.ltPv === k ? "Hide the look" : "Full set look"}</button></div>${sheet.ltPv === k ? ltPvHTML(k) : ""}`;
      return p.replace('<div class="bsact">', rail + '<div class="bsact">'); }).join('<div class="bscard'); } catch (e) { console.warn("lt sets", e); return h; } }; }

(() => { const st = document.createElement("style"); st.textContent = `
.ltres{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;margin:6px 0 8px;font:600 12px Oxanium,sans-serif;color:#cfe2f0}.ltres>span{color:var(--sc);letter-spacing:.04em}
.ltres>i{display:grid;grid-template-columns:repeat(10,1fr);gap:3px;height:9px}.ltres>i b{border-radius:2px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08)}
.ltres>i b.on{background:linear-gradient(180deg,color-mix(in srgb,var(--sc) 90%,#fff 10%),color-mix(in srgb,var(--sc) 60%,#000 40%)),repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 1px,transparent 1px 3px);background-blend-mode:overlay;border-color:color-mix(in srgb,var(--sc) 70%,transparent);box-shadow:0 0 6px color-mix(in srgb,var(--sc) 45%,transparent)}
.ltres>small{font:500 11px system-ui,sans-serif;color:#9fb4c4;white-space:nowrap}.ltres.full>small{color:var(--sc)}.ltres.sm{margin:4px 0;font-size:11px}.ltres.sm>i{height:7px}
#ltcer{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;pointer-events:auto;opacity:0;transition:opacity .7s ease}#ltcer.on{opacity:1}#ltcer.out{opacity:0;transition:opacity .6s ease}
#ltcer .ltcard{position:relative;width:min(92vw,420px);padding:16px 16px 14px;border-radius:16px;background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--rc) 16%,transparent),transparent 60%),linear-gradient(170deg,#121a2c,#070b14 70%);border:1px solid color-mix(in srgb,var(--rc) 50%,transparent);box-shadow:0 18px 50px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.03);color:#e8f2fb;text-align:center}
#ltcer .ltcard::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:.35;background:repeating-linear-gradient(115deg,rgba(255,255,255,.035) 0 1px,transparent 1px 5px)}
#ltcer .ltart{display:flex;justify-content:center;margin:-2px 0 6px}#ltcer .ltart .fsimg{width:96px;height:96px;filter:drop-shadow(0 0 14px color-mix(in srgb,var(--rc) 55%,transparent))}
#ltcer .lttx em{display:block;font:600 11.5px Oxanium,sans-serif;letter-spacing:.14em;text-transform:uppercase;font-style:normal}#ltcer .ltnm{display:block;font:700 19px Oxanium,sans-serif;margin:2px 0 4px;text-shadow:0 0 14px color-mix(in srgb,var(--rc) 40%,transparent)}
#ltcer .lttx small{display:block;font-size:12px;color:#9fb4c4;margin-top:4px}#ltcer .ltann{margin:8px 0 0;font:600 11.5px Oxanium,sans-serif;letter-spacing:.1em;color:var(--rc);text-transform:uppercase}
#ltcer .ltbtn{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}
.ltpips{display:flex;gap:4px;justify-content:center;margin:8px 0 0}.ltpips i{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.08)}
.ltpips i .fsimg{width:22px;height:22px;filter:grayscale(1) brightness(.75) drop-shadow(0 0 1px var(--sc));opacity:.5}.ltpips i.own{border-color:color-mix(in srgb,var(--rc) 55%,transparent)}.ltpips i.own .fsimg{filter:none;opacity:1}
.ltpips i.me{box-shadow:0 0 10px color-mix(in srgb,var(--rc) 60%,transparent);border-color:var(--rc)}
#ltcer.lt-q{inset:auto 0 calc(env(safe-area-inset-bottom,0px) + 92px);align-items:flex-end;pointer-events:none}#ltcer.lt-q .ltcard{pointer-events:auto;display:grid;grid-template-columns:64px 1fr;gap:4px 12px;text-align:left;padding:12px 14px;transform:translateY(24px);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
#ltcer.lt-q.on .ltcard{transform:none}#ltcer.lt-q .ltart{grid-row:span 2;margin:0}#ltcer.lt-q .ltart .fsimg{width:64px;height:64px}#ltcer.lt-q .ltnm{font-size:15.5px}#ltcer.lt-q .ltpips{justify-content:flex-start}#ltcer.lt-q .ltpips i{width:22px;height:22px}#ltcer.lt-q .ltpips i .fsimg{width:18px;height:18px}#ltcer.lt-q .ltbtn{grid-column:2;justify-content:flex-start;margin-top:6px}
#ltcer .ltdim{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--sc) 10%,rgba(2,4,10,.78)),rgba(2,4,10,.9));opacity:0;transition:opacity 1.4s ease}#ltcer.on .ltdim{opacity:1}#ltcer.lt-m .ltdim,#ltcer.lt-c .ltdim{background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--sc) 9%,rgba(1,2,6,.93)),rgba(1,2,6,.97))}#ltcer.lt-c .ltdim{background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--sc) 7%,rgba(1,2,6,.97)),rgba(1,2,6,.99))}
#ltcer.lt-l .ltflip{position:relative;perspective:1100px}#ltcer.lt-l .ltflip>div{backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform 1.8s cubic-bezier(.4,.1,.2,1) .5s}
#ltcer.lt-l .ltfront{transform:rotateY(180deg)}#ltcer.lt-l.on .ltfront{transform:rotateY(0)}#ltcer.lt-l .ltback{position:absolute;inset:0;transform:rotateY(0);border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#ffd27a;font:600 12px Oxanium,sans-serif;letter-spacing:.3em;text-transform:uppercase;
  background:radial-gradient(circle at 50% 42%,rgba(255,200,110,.22),transparent 55%),repeating-conic-gradient(from 0deg at 50% 42%,rgba(255,200,110,.08) 0 4deg,transparent 4deg 12deg),repeating-linear-gradient(45deg,rgba(255,220,150,.05) 0 1px,transparent 1px 6px),linear-gradient(160deg,#2a1d08,#0c0804);border:2px solid #c99a3e;box-shadow:inset 0 0 0 5px rgba(0,0,0,.5),inset 0 0 0 6px rgba(255,210,122,.4)}
#ltcer.lt-l.on .ltback{transform:rotateY(-180deg)}#ltcer.lt-l .ltseal{width:64px;height:64px;border-radius:50%;border:1.5px solid rgba(255,210,122,.7);background:repeating-conic-gradient(rgba(255,210,122,.5) 0 3deg,transparent 3deg 15deg);box-shadow:inset 0 0 0 8px rgba(0,0,0,.45)}
#ltcer.lt-l .ltcard{border:2px solid transparent;background:linear-gradient(170deg,#141a28,#080b13 70%) padding-box,linear-gradient(110deg,#7a5a1e,#ffd27a 30%,#a87c2c 50%,#ffe7a8 70%,#7a5a1e) border-box;background-size:auto,250% 100%;animation:ltGold 9s linear infinite}
@keyframes ltGold{to{background-position:0 0,-250% 0}}
#ltcer .ltcol{position:absolute;left:50%;top:0;bottom:0;width:min(60vw,320px);transform:translateX(-50%);opacity:0;transition:opacity 2s ease .3s;background:radial-gradient(ellipse 50% 70% at 50% 55%,color-mix(in srgb,var(--sc) 30%,transparent),transparent 70%),repeating-linear-gradient(90deg,color-mix(in srgb,var(--sc) 5%,transparent) 0 1px,transparent 1px 13px),repeating-linear-gradient(0deg,rgba(255,255,255,.015) 0 1px,transparent 1px 4px);-webkit-mask:linear-gradient(90deg,transparent,#000 35%,#000 65%,transparent);mask:linear-gradient(90deg,transparent,#000 35%,#000 65%,transparent)}
#ltcer.on .ltcol{opacity:.55}#ltcer .ltrise{position:relative;opacity:0;transform:translateY(70px);transition:opacity 1.6s ease .6s,transform 2.4s cubic-bezier(.2,.7,.2,1) .5s}#ltcer.on .ltrise{opacity:1;transform:none}
#ltcer.lt-m .ltcard{border-color:color-mix(in srgb,var(--sc) 60%,transparent);box-shadow:0 0 40px color-mix(in srgb,var(--sc) 22%,transparent),0 18px 50px rgba(0,0,0,.6)}
#ltcer .ltmotes i{position:absolute;bottom:-10px;left:var(--x);width:3px;height:3px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--sc) 80%,#fff 20%),transparent 70%);box-shadow:0 0 6px var(--sc);opacity:0;animation:ltMote var(--s) linear var(--d) infinite}
@keyframes ltMote{0%{opacity:0;transform:translateY(0)}15%{opacity:.8}100%{opacity:0;transform:translateY(-80vh)}}
#ltcer .ltsky{position:absolute;inset:0;width:100%;height:100%}#ltcer .ltbars i{position:absolute;left:0;right:0;height:11vh;background:#010205;transition:transform 1.2s cubic-bezier(.3,.6,.2,1)}#ltcer .ltbars i:first-child{top:0;transform:translateY(-100%)}#ltcer .ltbars i:last-child{bottom:0;transform:translateY(100%)}
#ltcer.lt-c.on .ltbars i{transform:none}#ltcer.lt-c.card .ltbars i:first-child{transform:translateY(-100%)}#ltcer.lt-c.card .ltbars i:last-child{transform:translateY(100%)}
#ltcer .lttitle{position:absolute;left:0;right:0;top:30%;text-align:center;opacity:0;transition:opacity 1.6s ease .8s,top 1.4s ease}#ltcer.on .lttitle{opacity:1}#ltcer.card .lttitle{opacity:0;transition:opacity .8s ease}
#ltcer .lttitle small{display:block;font:500 12px Oxanium,sans-serif;letter-spacing:.4em;text-transform:uppercase;color:#cfd9e6}#ltcer .lttitle b{display:block;font:700 clamp(30px,7vw,54px) Cinzel,Oxanium,serif;letter-spacing:.32em;color:var(--rc);text-shadow:0 0 22px color-mix(in srgb,var(--rc) 45%,transparent)}
#ltcer.lt-c .ltrise{opacity:0;transform:translateY(90px);transition:opacity 1.4s ease,transform 2s cubic-bezier(.2,.7,.2,1)}#ltcer.lt-c.card .ltrise{opacity:1;transform:none}#ltcer.lt-c.skip .ltrise{transition-duration:.6s}
#ltcer.lt-c .ltcard{border-width:1.5px;box-shadow:0 0 50px color-mix(in srgb,var(--rc) 24%,transparent),0 20px 60px rgba(0,0,0,.7)}
#ltcer.rm,#ltcer.rm *{transition:none!important;animation:none!important}#ltcer.rm .ltrise{opacity:1;transform:none}#ltcer.rm .lttitle{display:none}
.ltrchip{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:9400;width:min(90vw,360px);transform:translate(-50%,16px);opacity:0;transition:opacity .9s ease,transform 1s ease;padding:10px 14px;border-radius:14px;background:linear-gradient(160deg,rgba(14,20,34,.96),rgba(6,9,16,.96));border:1px solid color-mix(in srgb,var(--sc) 45%,transparent);box-shadow:0 10px 30px rgba(0,0,0,.5);cursor:pointer}
.ltrchip.on{opacity:1;transform:translate(-50%,0)}.ltrchip>b{display:block;font:600 13px Oxanium,sans-serif;color:var(--sc)}.ltrchip>small{display:block;font-size:11.5px;color:#9fb4c4}
.lthbs{margin-top:14px}.lthb{margin:10px 0;padding:12px;border-radius:14px;background:linear-gradient(170deg,color-mix(in srgb,var(--sc) 9%,rgba(10,14,24,.9)),rgba(6,9,16,.92));border:1px solid color-mix(in srgb,var(--sc) 32%,transparent)}
.lthbh{display:flex;align-items:center;gap:10px}.lthbh>div{flex:1;min-width:0}.lthbh small{display:block;font:600 10.5px Oxanium,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#8fa6b8}.lthbh b{display:block;font:700 15px Oxanium,sans-serif;color:var(--sc)}.lthbh>span{font:600 12px Oxanium,sans-serif;color:#cfe2f0}
.lthbt8{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin:4px 0 8px}@media (max-width:560px){.lthbt8{grid-template-columns:repeat(4,1fr)}}
.lthbt{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px 5px;border-radius:10px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08)}.lthbt .fsimg{width:40px;height:40px}
.lthbt small{font:500 10.5px system-ui,sans-serif;color:#8fa6b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.lthbt.own{border-color:color-mix(in srgb,var(--rc) 50%,transparent);background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--rc) 14%,transparent),rgba(0,0,0,.3) 70%)}.lthbt.own small{color:var(--rc)}
.lthbt.sel{outline:1.5px solid var(--sc);outline-offset:1px}
.ltsil{filter:grayscale(1) brightness(.75) contrast(1.15) drop-shadow(0 0 1px var(--sc,#9fd4ff))!important;opacity:.55}
.lthbd{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;padding:8px 10px;margin-bottom:8px;border-radius:10px;background:rgba(255,255,255,.04)}.lthbd b{font:600 13px Oxanium,sans-serif;color:#e8f2fb}.lthbd small{grid-column:1;font-size:11.5px;color:#9fb4c4}.lthbd button{grid-column:2;grid-row:1/span 2}.lthbd .lthbodd{color:var(--sc)}
.lthbh2{margin:0 0 8px;font-size:11.5px;color:#7f95a6}.lthbo{display:grid;gap:2px;margin-bottom:8px}.lthbo small,.lthbr small{font:600 10.5px Oxanium,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8fa6b8}.lthbo b{font:500 12.5px system-ui,sans-serif;color:#dbe9f5}
.lthbr>div{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.lthbr i{font-style:normal;display:flex;gap:5px;align-items:baseline;padding:3px 8px;border-radius:999px;font-size:11.5px;color:#cfe2f0;background:color-mix(in srgb,var(--rc) 10%,transparent);border:1px solid color-mix(in srgb,var(--rc) 35%,transparent)}.lthbr i b{font:600 11px Oxanium,sans-serif;color:var(--rc)}
.lthbf{margin:8px 0 0;font-size:11px;color:#7f95a6}
.ltrg{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;margin:-4px 0 10px;padding-bottom:2px}.ltrg::-webkit-scrollbar{display:none}.ltrg>small{flex:none;font:600 10.5px Oxanium,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8fa6b8}.ltrg em{font-size:11.5px;color:#7f95a6;white-space:nowrap}
.ltrg button{flex:none;display:flex;flex-direction:column;gap:3px;padding:5px 9px;border-radius:10px;border:1px solid color-mix(in srgb,var(--sc) 35%,transparent);background:color-mix(in srgb,var(--sc) 7%,transparent);color:#e8f2fb;cursor:pointer}.ltrg button b{font:600 11.5px Oxanium,sans-serif;color:var(--sc)}
.ltrg button i{display:grid;grid-template-columns:repeat(10,6px);gap:2px}.ltrg u{height:5px;border-radius:1px;background:rgba(255,255,255,.1)}.ltrg u.on{background:var(--sc)}
.bss.ltmiss{border-color:color-mix(in srgb,var(--sc) 22%,transparent)!important}.bss.ltmiss .fsimg.ltsil{opacity:.55}.bss.ltmiss{box-shadow:inset 0 0 16px color-mix(in srgb,var(--sc) 14%,transparent)}
.ltrail{display:flex;align-items:center;gap:10px;margin:8px 0}.ltrail>i{flex:1;display:grid;grid-template-columns:repeat(8,1fr);gap:3px}.ltrail>i b{height:6px;border-radius:2px;background:rgba(255,255,255,.08)}.ltrail>i b.on{background:var(--rc);box-shadow:0 0 6px color-mix(in srgb,var(--rc) 50%,transparent)}
.ltrail small{font:500 11.5px system-ui,sans-serif;color:#9fb4c4;white-space:nowrap}
.ltpv{position:relative;height:150px;margin:6px 0 10px;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 50% 60%,color-mix(in srgb,var(--sc) 18%,transparent),transparent 70%),repeating-radial-gradient(circle at 50% 120%,rgba(255,255,255,.03) 0 1px,transparent 1px 9px),#060a12;border:1px solid color-mix(in srgb,var(--sc) 30%,transparent)}
.ltpv canvas{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}.ltpv img{position:absolute;left:18%;top:8%;width:64%;height:78%;object-fit:contain;z-index:1;filter:drop-shadow(0 0 14px color-mix(in srgb,var(--sc) 50%,transparent))}
.ltpv small{position:absolute;left:10px;right:10px;bottom:7px;z-index:3;font-size:11px;color:#cfe2f0;text-shadow:0 1px 3px #000}
@media (prefers-reduced-motion:reduce){.ltrchip{transition:none}#ltcer .ltmotes i{animation:none}#ltcer.lt-l .ltcard{animation:none}}`; document.head.appendChild(st); })();
