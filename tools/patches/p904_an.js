/* ---------- v904 THE NEVERENDING PUNISHMENT, phase 4: the Breaking of Eternity, and Anima brought to life ----------
   THE LIVE EVENT (Saturday of week 8, 19:00 UTC, 2 hours, the same moment for everyone; the owner previews it at full speed or six
   times faster): 1 The Last Chain Breaks (0-3 min), 2 The Awakening (3-7), 3 The Celestial Siege (7-13: his armour, conduits, anchors
   and chains, each half), 4 The True Form (13-17: the glyph prison shatters, the sealed form gives way to the awakened one), 5 Neverending
   Punishment (60-90: seven Conduits of Punishment at the seven anchors; break all seven before the countdown ends or a catastrophe
   follows), 6 The Final Judgment (90-120: the Astral Heart opens; strike it). During the event every fleet sent at him (and from an hour before) arrives within two
   minutes (the prison's pull). The outcome comes from the galaxy's preparation (anchors, stations, the siege) and the event itself (the
   conduits, the Heart): complete victory, partial victory or defeat, each leaving its mark on the map for good. He cannot die.
   ANIMA ALIVE: a prison of glowing glyph rings orbiting him, light running along his chains, blue-white flame off the judge, embers off the
   beast, and the beast's ultimate: a surge of energy spiralling into its maw, then a hyper beam across the galaxy that leaves a burning
   scar; in battle the same surge and beam across the field, and when it breaks free the glyphs shatter with the chains.
   His lines are the owner's brief's; the Advisor's in-between lines are drafts. Nothing here is voiced yet. */
const AN_LV_PH = [[0, "The Last Chain Breaks", "The chains vibrate, the inscriptions ignite, the stars around him dim. Then the last chain breaks."], [10, "The Awakening", "A portal opens behind him and his prison rises out of it. The galaxy's fleets gather."],
  [25, "The Celestial Siege", "Strike his armour, his conduits and anchors, his chains and both his halves. Every alliance has a target."], [45, "The True Form", "The glyph prison shatters. The sarcophagus opens. The awakened Anima, and the beast below, unchained."],
  [60, "Neverending Punishment", "He charges his ultimate. Break all seven Conduits of Punishment, at the seven anchors, before the countdown ends."], [90, "The Final Judgment", "His Astral Heart is exposed. Every fleet in the galaxy, strike it."], [120, "", ""]];
const AN_LV_LEN = 120 * 6e4, AN_ULT_NEED = 3;
const anLvT0 = () => anT0() + 7 * AN_WK + 5 * 864e5 + 19 * 3600e3; /* the Saturday of week 8, 19:00 UTC */
function anLv(T) { const P = S && S.anPrev; let t0 = anLvT0(), k = 1; if (P && P.lv && anPrevOn()) { t0 = P.lv; k = P.lk || 1; }
  const e = (T - t0) * k; if (e < 0) return { on: false, pre: true, until: (t0 - T), t0, k }; if (e >= AN_LV_LEN) return { on: false, done: true, e, t0, k };
  let ph = 0; while (ph < 5 && e >= AN_LV_PH[ph + 1][0] * 6e4) ph++; const a = AN_LV_PH[ph][0] * 6e4, b = AN_LV_PH[ph + 1][0] * 6e4; return { on: true, e, ph, phE: e - a, phLen: b - a, k, t0 }; }
const anLvKey = () => "lv" + (anPrevOn() ? "p" : "") + anT0(); /* one Breaking a season; the owner's preview has its own, wiped each time it starts */
const anEv = () => { const e = anSt().ev; return e && e.k === anLvKey() ? e : { ult: {}, heart: 0, who: {} }; };
const anLvNear = T => { const L = anLv(T); return L.on || (L.pre && L.until < 60 * 6e4); };
const anAwake = T => { const L = anLv(T); return L.on ? L.ph >= 3 : !!L.done || anWeek(T) >= 9; };
function anIntr() { const ev = anEv(); return !!ev.intAt; } /* the seven conduits all broke in time */
function anCat(T) { const L = anLv(T); return L.on && L.ph === 5 && !anIntr() && L.phE < 6 * 6e4; } /* the catastrophe: six minutes, then the Heart opens anyway */
/* the seven Conduits of Punishment, at the seven anchors */
const AN_LVX = Array.from({ length: 7 }, (_, i) => ({ id: "anu" + i, kind: "pirate", mon: "anultc", hj: i, sgk: "ult" + i, lvl: 50, a0: 0, hvx: 1, ank: "ult", name: `Conduit of Punishment ${["I", "II", "III", "IV", "V", "VI", "VII"][i]}`, get r() { return anRim() * .6; }, mv: (T, o) => anSet(o || {}, AN_ANC()[i], 24) }));
AN_SG.anultc = { sc: 2.6, col: "#ff5a2a" }; AN_M.anultc = 1; AL.anultc = { n: "Conduit of Punishment", atk: 0, sh: 0, hull: 1, val: 1 }; MON.anultc = { n: "Conduit of Punishment", sp: "Conduit of Punishment", ic: "✦", col: "#ff5a2a", rgb: hexRgb("#ff5a2a"), per: 99, d: "Drawing the energy of a whole region into his ultimate.", names: ["Conduit of Punishment"] };
AN_LVX.forEach((x, i) => { AN_SGB[x.sgk] = { k: x.sgk, n: x.name, mon: "anultc", w: 8, need: 0, lv: 1, ult: i, f: { anctd: 2, anccrui: 2, ansent: 1 }, eff: "Break all seven before the countdown ends" }; });
Object.assign(AN_SGB.heart, { lv: 1, f: { anup: 1, anhrt: 1, ansent: 2 }, eff: "Strike it while it is exposed" });
AN_SGU.anhrt = ["The Astral Heart", "#9fd4ff", 9000, 60000, 1800000, "spirit"]; AL.anhrt = { n: "The Astral Heart", atk: 9000, sh: 60000, hull: 1800000, val: 500000, one: 1 };
/* who is out during the event */
function anLvLive(x, T, L) { const o = AN_SGB[x.sgk]; if (!o || !L.on) return false; const ph = L.ph;
  if (o.ult != null) return ph === 4 && (+anEv().ult[o.ult] || 0) < AN_ULT_NEED;
  if (o.k === "heart") return ph === 5 && !anCat(T);
  if (o.k === "up") return ph >= 2; if (o.k === "inf") return ph >= 2;
  return ph >= 2 && ph <= 4 && !(o.need && anObjDown(o.k)); }
/* the event's own rules in a fight */
function anLvMods(o, T, ya, da, tac) { const L = anLv(T); if (!L.on) return; if (anCat(T)) { da.atk *= 1.3; tac.push("The catastrophe: the burst of his ultimate still rages. His guns 30% stronger."); }
  if (o.k === "heart") { const k = anIntr() ? 1 : .75; da.sh *= anIntr() ? .7 : 1; tac.push(anIntr() ? "The conduits are broken and the Heart lies open: its shields 30% weaker." : "The Heart opened after the catastrophe, half shielded."); }
  if (o.ult != null) tac.push(`Conduit of Punishment: ${(+anEv().ult[o.ult] || 0)}/${AN_ULT_NEED} wins against it so far.`);
  if (L.ph >= 3 && (o.k === "up" || o.k === "inf")) { da.atk *= 1.2; tac.push("His true form: 20% stronger than in the siege."); } }
function anLvWin(x, o, T) { anWrite((cur, T2) => { const ev = cur.ev && cur.ev.k === anLvKey() ? cur.ev : (cur.ev = { k: anLvKey(), ult: {}, heart: 0, who: {} }); ev.who[G.me] = 1;
    if (o.ult != null) { ev.ult[o.ult] = (+ev.ult[o.ult] || 0) + 1; const all = [0, 1, 2, 3, 4, 5, 6].every(i => (+ev.ult[i] || 0) >= AN_ULT_NEED); if (all && !ev.intAt) { ev.intAt = T2; anLog(cur, "broke the last Conduit of Punishment: his ultimate is interrupted"); } else anLog(cur, `struck ${o.n}`); }
    if (o.k === "heart") { ev.heart = (+ev.heart || 0) + (anIntr() ? 1.5 : .75); anLog(cur, "struck the Astral Heart"); }
    cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return 1; });
  const M = anS(); M.lv = M.lv || {}; if (o.ult != null) M.lv.ult = (M.lv.ult || 0) + 1; if (o.k === "heart") M.lv.heart = (M.lv.heart || 0) + 1; dirty(); }
function anLvInfo(x, T) { const o = AN_SGB[x.sgk], L = anLv(T), ev = anEv();
  if (o.ult != null) return `One of the seven conduits feeding his ultimate</dd><dt>Broken</dt><dd><div class="anstab"><i style="width:${Math.min(1, (+ev.ult[o.ult] || 0) / AN_ULT_NEED) * 100}%"></i></div>${+ev.ult[o.ult] || 0}/${AN_ULT_NEED} wins, shared by the galaxy</dd><dt>Countdown</dt><dd>${L.on && L.ph === 4 ? ftime((L.phLen - L.phE) / L.k) + " left" : "Not charging"}</dd><dt>Its guard</dt><dd>${anForceTxt(x)}`;
  return `His Astral Heart, exposed</dd><dt>Strikes on it</dt><dd>${(+ev.heart || 0).toFixed(1)} of ${anHeartNeed()} the galaxy needs</dd><dt>Its guard</dt><dd>${anForceTxt(x)}`; }
const anHeartNeed = () => Math.min(60, 6 + 2 * Object.keys(anEv().who || {}).length);
/* the outcome: preparation (up to 40) and the event (up to 60) */
function anScore() { const st = anSt(), ev = anEv(), stab = [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + anStab(i), 0) / 7, half = ((1 - anHpLeft("up")) + (1 - anHpLeft("inf"))) / (2 * (1 - AN_FLOOR)), dn = AN_SGO.filter(o => o.need && anObjDown(o.k)).length;
  const prep = 15 * stab / 100 + 10 * Math.min(1, (+st.def || 0) / 10) + 10 * Math.min(1, half) + 5 * dn / 10, live = (ev.intAt ? 20 : 0) + 40 * Math.min(1, (+ev.heart || 0) / anHeartNeed());
  return { prep: Math.round(prep), live: Math.round(live), tot: Math.round(prep + live) }; }
const anOutOf = sc => sc >= 70 ? "v" : sc >= 40 ? "p" : "d";
const AN_END = { v: ["Complete victory", "Seven new chains, gold, tear out of the dark and close round him. His body is pulled back beyond the veil. A golden monument stands where his prison was, and echoes of him will return to be fought."],
  p: ["Partial victory", "He is contained, but the prison will never be whole again. The region round it stays corrupted: new anomalies, new enemies, new materials."],
  d: ["Defeat", "He tears free and retreats beyond the dimensional veil. The galaxy survives, barely. His corruption stays in the regions he touched. He was never contained."] };
function anOut() { const o = anSt().out; return o && anSt().outK === anLvKey() ? o : null; }
function anLvSettle() { const L = anLv(now()); if (!L.done || anOut() || anLvSettle.busy) return; anLvSettle.busy = 1;
  const sc = anScore(); anWrite(cur => { if (cur.out && cur.outK === anLvKey()) return null; cur.out = anOutOf(sc.tot); cur.outK = anLvKey(); cur.score = sc; anLog(cur, `saw the end: ${AN_END[cur.out][0].toLowerCase()}`); return 1; }).finally(() => { anLvSettle.busy = 0; }); }
/* titles: earned, never bought */
function anAward() { const M = anS(), o = anOut(); if (!o || M.awd) return; const L = M.lv || {}, add = t => { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(t)) S.vpTitles.push(t); }; let n = 0;
  if (L.fought) { add("Witness of Eternity"); n++; } if (L.ult) { add("Guardian of the Seven Seals"); n++; } if (L.heart) { add("Defier of Eternity"); n++; } if (L.fought && (L.cat || o === "d")) { add("Survivor of Judgment"); n++; }
  if (o === "v" && (L.heart || 0) >= 3) { add("Celestial Godslayer"); n++; } if (o === "v" && [1, 2, 3, 4, 5, 6, 7].every(w => (AN_OBJ[w] || []).every(([id]) => (M.got || {})[`w${w}${id}`]))) { add("The Uncondemned"); n++; }
  M.awd = 1; dirty(); if (n) toast(`${n} title${n > 1 ? "s" : ""} of Eternity earned. Find them in your titles.`); }
AN_OBJ[8] = [["lv", "Fight in the Breaking of Eternity", 1, 10, { frag: 20 }], ["ult", "Strike a Conduit of Punishment", 1, 10, { judg: 1 }], ["hrt", "Strike the Astral Heart", 1, 15, { judg: 2, cgold: 3 }]];
/* the band */
function anLvBand(T, L) { const P = AN_LV_PH[L.ph], left = (L.phLen - L.phE) / L.k;
  return `<button class="omb fin anb anlvb" data-act="anOpen"><b>● LIVE · THE BREAKING OF ETERNITY</b><span>${esc(P[1])} · ${L.ph === 4 ? `extinction in <b data-end="${now() + left}">${ftime(left)}</b>` : `${ftime(left)}`}</span></button>`; }
/* the season page during week 8 */
function anLvHTML(T) { const L = anLv(T), ev = anEv(), o = anOut(); if (anWeek(T) !== 8 && !o) return "";
  if (L.pre) return `<div class="anlvpre"><small>The Breaking of Eternity</small><b data-end="${T + L.until}">${ftime(L.until)}</b><p>Saturday of week 8, 19:00 UTC: two hours, everyone at once. From an hour before it, every fleet sent at him arrives within two minutes.</p><div class="anfc"><span>If it began now</span><b>${AN_END[anOutOf(anScore().tot)][0]}</b><small>Preparation ${anScore().prep}/40: steady the anchors, build stations, wear both halves down.</small></div></div>`;
  if (L.on) { const left = (L.phLen - L.phE) / L.k, sc = anScore();
    const steps = AN_LV_PH.slice(0, 6).map(([m, n], i) => `<div class="${i < L.ph ? "past" : i === L.ph ? "on" : ""}"><b>${i + 1}</b><span>${esc(n)}</span></div>`).join("");
    const ult = L.ph === 4 ? `<div class="anult7">${[0, 1, 2, 3, 4, 5, 6].map(i => { const n = Math.min(AN_ULT_NEED, +ev.ult[i] || 0); return `<button class="${n >= AN_ULT_NEED ? "dn" : ""}" data-act="anOpenX" data-id="anu${i}"><i style="--p:${n / AN_ULT_NEED}"></i><span>${["I", "II", "III", "IV", "V", "VI", "VII"][i]}</span></button>`; }).join("")}</div><div class="anext"><small>Extinction</small><b data-end="${T + left}">${ftime(left)}</b></div>` : "";
    const hrt = L.ph === 5 ? `<div class="anmeter"><div><b>${anCat(T) ? "The catastrophe" : "The Astral Heart"}</b><span>${(+ev.heart || 0).toFixed(1)} / ${anHeartNeed()}</span></div><i><em style="width:${Math.min(100, (+ev.heart || 0) / anHeartNeed() * 100)}%"></em></i></div>` : "";
    return `<div class="anlv"><div class="anlvh"><span>● LIVE</span><b>${esc(AN_LV_PH[L.ph][1])}</b><em>${ftime(left)}</em></div><div class="anlvs">${steps}</div><p>${esc(AN_LV_PH[L.ph][2])}</p>${ult}${hrt}<div class="anfc"><span>If it ended now</span><b>${AN_END[anOutOf(sc.tot)][0]}</b><small>Preparation ${sc.prep}/40 · the event ${sc.live}/60</small></div></div>`; }
  if (o) { const sc = anSt().score || anScore(); return `<div class="anend ${o}"><small>The Breaking of Eternity</small><b>${AN_END[o][0]}</b><p>${esc(AN_END[o][1])}</p><span>Preparation ${sc.prep}/40 · the event ${sc.live}/60</span></div>`; }
  return `<div class="anend"><small>The Breaking of Eternity</small><b>The galaxy holds its breath</b><p>The outcome is being decided.</p></div>`; }
function anLvNext(T) { const L = anLv(T), ev = anEv(); if (!L.on) return null;
  if (L.ph <= 1) return { t: AN_LV_PH[L.ph][1], s: "Send your fleets toward him now: during the event they arrive within two minutes. The siege opens at minute 25.", act: "anOpenX", d: `data-id="ans_larm"`, b: "Ready a fleet" };
  if (L.ph === 2 || L.ph === 3) { const k = ["larm", "rarm", "crown", "cond0", "cond1", "cond2", "ganc0", "ganc1", "ganc2", "dcore"].find(k => AN_SGB[k] && !anObjDown(k)); return { t: "Strike his defences", s: k ? `${AN_SGB[k].n}: ${anObjN2(k)}/${AN_SGB[k].need}. Or face either half.` : "His defences are broken. Face either half.", act: "anOpenX", d: `data-id="ans_${k || "up"}"`, b: k ? `Strike ${AN_SGB[k].n}` : "Fight the judge", hot: L.ph === 3 }; }
  if (L.ph === 4) { const i = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => (+ev.ult[b] || 0) - (+ev.ult[a] || 0)).find(i => (+ev.ult[i] || 0) < AN_ULT_NEED); return i == null ? { t: "His ultimate is interrupted", s: "All seven conduits are broken. The Heart opens at minute 90.", act: "anTab", d: `data-t="siege"`, b: "Wait for the Heart" } : { t: "Break the conduits", s: `${7 - [0, 1, 2, 3, 4, 5, 6].filter(j => (+ev.ult[j] || 0) >= AN_ULT_NEED).length} of seven still charging.`, act: "anOpenX", d: `data-id="anu${i}"`, b: `Strike Conduit ${["I", "II", "III", "IV", "V", "VI", "VII"][i]}`, hot: 1 }; }
  return anCat(T) ? { t: "Hold on", s: "The catastrophe passes in moments; then the Heart opens.", act: "anTab", d: `data-t="siege"`, b: "Stand by", hot: 1 } : { t: "Strike the Astral Heart", s: `The galaxy needs ${anHeartNeed()}; it has ${(+ev.heart || 0).toFixed(1)}.`, act: "anOpenX", d: `data-id="ans_heart"`, b: "Strike the Heart", hot: 1 }; }
/* captions: his lines and the Advisor's, at each phase */
const AN_LV_SAY = { 0: [["adv", "Commander… those aren't structures. They're restraints. Whatever is on the other side of them was never supposed to escape."]], 1: [["an", "I have witnessed the birth of your stars. I have endured their deaths. I have suffered through eternities beyond your comprehension. And now… you shall understand."]],
  2: [["adv", "Every alliance, take an objective. His armour, the conduits, the anchors. Don't let him finish waking."]], 3: [["adv", "That wasn't his true form… That was his prison."], ["an", "For eternity, I have endured your punishment. Now eternity shall endure mine."]],
  4: [["an", "Death is your mercy. Eternity is your punishment."], ["adv", "Seven conduits, Commander. Break them all before the countdown ends."]], 5: [["adv", "His Heart is open. Everything we have, now."]],
  v: [["adv", "Seven new chains. Gold. He's going back… Commander, we held him."]], p: [["adv", "He's contained. Barely. That region will never be the same."]], d: [["adv", "He's gone beyond the veil. Not dead. He can't die. We'll see him again."]] };
function anCap(k) { const M = anS(), key = anLvKey() + ":" + k; M.capd = M.capd || {}; if (M.capd[key]) return; M.capd[key] = 1; dirty(); const L = AN_LV_SAY[k] || []; let d = 0;
  L.forEach(([who, line]) => { setTimeout(() => { try { if (who === "adv") { sbSay(line); return; } const el = document.createElement("div"); el.className = "ancap"; el.innerHTML = `<small>Anima</small><p>${esc(line)}</p>`; document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 9000); setTimeout(() => el.remove(), 10500); } catch (e) {} }, d); d += 9500; }); }
/* ---- the map: the glyph prison, light on the chains, elemental life, the beast's surge and hyper beam, the event and its endings ---- */
const AN_RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
function anRuneTex(col) { const k = "rt" + col; if (anRuneTex[k]) return anRuneTex[k]; const c = document.createElement("canvas"); c.width = 2048; c.height = 96; const x = c.getContext("2d"); x.fillStyle = "rgba(0,0,0,0)"; x.fillRect(0, 0, 2048, 96);
  x.font = "64px serif"; x.textBaseline = "middle"; x.shadowColor = col; x.shadowBlur = 16; x.fillStyle = col; for (let i = 0; i < 36; i++) x.fillText(AN_RUNES[(i * 7) % AN_RUNES.length], 20 + i * 56.5, 50);
  x.shadowBlur = 0; x.fillRect(0, 6, 2048, 3); x.fillRect(0, 87, 2048, 3); const t = new TH.CanvasTexture(c); t.wrapS = TH.RepeatWrapping; t.encoding = TH.sRGBEncoding; return anRuneTex[k] = t; }
function anAliveBuild(R) { const A = R.alive = { g: new TH.Group() }; R.p.add(A.g);
  /* the glyph prison: three tilted bands of runes, each in eight arcs so it can shatter */
  A.cage = [0, 1, 2].map(i => { const g = new TH.Group(), arcs = []; for (let j = 0; j < 8; j++) { const geo = new TH.CylinderGeometry(58 + i * 9, 58 + i * 9, 7, 24, 1, true, j * TAU / 8, TAU / 8 * .96), m = new TH.MeshBasicMaterial({ map: anRuneTex(i === 1 ? "#9fd4ff" : "#ffd47a"), transparent: true, opacity: .85, side: TH.DoubleSide, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false });
      m.map = m.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(1 / 8, 1); m.map.offset.set(j / 8, 0); const a = new TH.Mesh(geo, m); a.userData.a = j * TAU / 8 + TAU / 16; g.add(a); arcs.push(a); }
    g.rotation.set((i - 1) * .55, 0, (i - 1) * .3); A.g.add(g); return { g, arcs }; });
  /* light running along each chain, anchor to prison */
  A.glint = AN_ANC().map((a, i) => { const s = pnGlowSp(i % 2 ? "#fff2c8" : "#ffd47a", 22, 0); R.g.add(s); return s; });
  /* elemental life: blue-white flame off the judge, embers off the beast */
  const pts = (n, col, sz) => { const p = new Float32Array(n * 3), g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(p, 3)); const o = new TH.Points(g, new TH.PointsMaterial({ color: col, size: sz, transparent: true, opacity: .85, blending: TH.AdditiveBlending, depthWrite: false })); A.g.add(o); o.userData.s = Array.from({ length: n }, () => [Math.random(), Math.random() * TAU, Math.random()]); return o; };
  A.flame = pts(70, 0x9fd4ff, 2.6); A.ember = pts(90, 0xff7a3a, 2.2);
  /* the beast's surge and beam */
  A.surge = pts(120, 0xffb070, 2.8); A.surge.visible = false;
  A.beam = new TH.Group(); const bm = (r, c, o) => new TH.Mesh(new TH.CylinderGeometry(r, r * .6, 1, 16, 1, true), new TH.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false, side: TH.DoubleSide }));
  A.beam.add(bm(7, 0xff6a2a, .55), bm(3, 0xfff0d0, .9)); A.beam.children.forEach(c => c.position.y = .5); A.beam.visible = false; R.g.add(A.beam);
  A.scar = new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.MeshBasicMaterial({ color: 0xff5a1a, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); A.scar.rotation.x = -Math.PI / 2; R.g.add(A.scar);
  A.sw = new TH.Mesh(new TH.RingGeometry(.96, 1, 128), new TH.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0, blending: TH.AdditiveBlending, side: TH.DoubleSide, depthWrite: false, toneMapped: false })); A.sw.rotation.x = -Math.PI / 2; R.g.add(A.sw);
  A.heart = pnGlowSp("#bfe6ff", 30, 0); A.g.add(A.heart);
  /* the portal behind him: a soft violet glow with a dark heart, always facing you */ A.porR = pnGlowSp("#7a3aff", 1, 0); A.por = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(hexRgb("#ffffff"), .9), color: 0x000000, transparent: true, opacity: 0, depthWrite: false })); A.g.add(A.porR, A.por);
  A.ult = AN_ANC().map(a => { const l = new TH.Mesh(new TH.CylinderGeometry(1.2, 1.2, 1, 8, 1, true), new TH.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); R.g.add(l); return l; });
  A.newch = AN_ANC().map(a => { const g = anChainLinks(null, a, AN_POS(), 30, 0xffe08a); g.visible = false; R.g.add(g); return g; });
  A.mon = new TH.Group(); { const gold = new TH.MeshStandardMaterial({ color: 0x8a6a24, emissive: 0xffc860, emissiveIntensity: .5, metalness: 1, roughness: .25 }); const ob = new TH.Mesh(new TH.ConeGeometry(6, 46, 4), gold); ob.position.y = 23; A.mon.add(ob);
    for (let i = 0; i < 3; i++) { const r = new TH.Mesh(new TH.TorusGeometry(18 + i * 7, .5, 8, 96), gold); r.rotation.x = Math.PI / 2 + (i - 1) * .2; r.position.y = 10 + i * 6; A.mon.add(r); } A.mon.add(pnGlowSp("#ffd47a", 120, .35)); A.mon.visible = false; R.g.add(A.mon); }
  A.corr = new TH.Group(); for (let i = 0; i < 18; i++) { const s = pnGlowSp(i % 3 ? "#7a2aff" : "#ff3a2a", 70 + Math.random() * 90, .0); s.userData.p = [Math.random(), Math.random()]; A.corr.add(s); } A.corr.visible = false; R.g.add(A.corr);
  return A; }
/* the beast's surge and hyper beam on the map: a few seconds of energy spiralling into its maw, then the beam across the galaxy */
function anHyper(A, R, t, dir) { A.hy = { t0: t, dir: dir != null ? dir : Math.random() * TAU }; }
function anHyperTick(A, R, t) { const H = A.hy; A.surge.visible = false; A.beam.visible = false; if (!H) { A.scar.material.opacity *= .995; return; } const e = (t - H.t0) / 1000, P = AN_POS(), m = R.body ? new TH.Vector3(.95 * 13, -2.4 * 13, 0).applyEuler(R.body.rotation).add(new TH.Vector3(P.x, P.y, P.z)) : new TH.Vector3(P.x, P.y - 30, P.z);
  if (e < 4.5) { /* the surge */ A.surge.visible = true; const p = A.surge.geometry.attributes.position.array, k = e / 4.5; A.surge.userData.s.forEach(([u, a, v], i) => { const r = (1 - ((k * 1.6 + u) % 1)) * 70, aa = a + e * 2.2; p[i * 3] = m.x - P.x + Math.cos(aa) * r; p[i * 3 + 1] = m.y - P.y + (v - .5) * r * .5; p[i * 3 + 2] = m.z - P.z + Math.sin(aa) * r; }); A.surge.geometry.attributes.position.needsUpdate = true; A.surge.material.opacity = .4 + .6 * k; A.surge.position.set(0, 0, 0); if (A.surge.parent !== R.p) R.p.add(A.surge); }
  else if (e < 7.5) { /* the beam */ const L = anRim() * 1.3, d = new TH.Vector3(Math.cos(H.dir), -.08, Math.sin(H.dir)).normalize(), k = Math.min(1, (e - 4.5) / .35), f = e > 6.7 ? 1 - (e - 6.7) / .8 : 1;
    A.beam.visible = true; A.beam.position.copy(m); A.beam.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), d); A.beam.scale.set(1 + .15 * Math.sin(t * .05), L * k, 1 + .15 * Math.sin(t * .05)); A.beam.children[0].material.opacity = .55 * f; A.beam.children[1].material.opacity = .9 * f;
    A.scar.position.set(m.x + d.x * L * .5, 1, m.z + d.z * L * .5); A.scar.rotation.z = -H.dir; A.scar.scale.set(L, 9, 1); A.scar.material.opacity = Math.max(A.scar.material.opacity, .5 * k); }
  else { A.hy = null; } }
function anLvTick(W, R, t, T, showP) { const A = R.alive || anAliveBuild(R), L = anLv(T), w = anWeek(T), o = anOut(), P = AN_POS(), aw = anAwake(T), wk = Math.min(8, w);
  const prisonOn = showP && !aw; A.g.visible = showP;
  /* the glyph prison turns slowly; the runes flare as the beast charges; in the True Form it shatters */
  const ch = anCharge(T) / 100, brk = L.on && L.ph === 3 ? Math.min(1, L.phE / (40e3)) : aw ? 1 : 0;
  A.cage.forEach((c, i) => { c.g.visible = showP && brk < 1; c.g.rotation.y = t * .00002 * (i % 2 ? -1 : 1) + i; c.arcs.forEach((a, j) => { const d = brk * brk * 40; a.position.set(Math.cos(a.userData.a) * d, -brk * 30 * (j % 3 + 1) / 3, Math.sin(a.userData.a) * d); a.rotation.x = brk * (j % 2 ? 1 : -1) * .6; a.material.opacity = (1 - brk) * (.55 + .3 * Math.sin(t * .0012 + i) + ch * .3); a.material.map.offset.x = j / 8 + t * .000004 * (i - 1); }); });
  /* light running along the chains */
  const AN = AN_ANC(); A.glint.forEach((s, i) => { const a = AN[i], u = ((t * .00005 + i * .37) % 1); s.position.set(a.x + (P.x - a.x) * u, a.y + (P.y - a.y) * u - Math.sin(u * Math.PI) * 18, a.z + (P.z - a.z) * u); s.material.opacity = wk >= 3 && !(aw && i < 7) && !(o && o !== "v") ? .9 * Math.sin(u * Math.PI) : 0; });
  /* flame off the judge, embers off the beast: slow */
  const fl = A.flame.geometry.attributes.position.array, em = A.ember.geometry.attributes.position.array, S0 = 13, r0 = R.body ? R.body.rotation.y : 0, rot = (x, z) => [x * Math.cos(r0) + z * Math.sin(r0), -x * Math.sin(r0) + z * Math.cos(r0)];
  A.flame.userData.s.forEach(([u, a, v], i) => { const k = (t * .00012 + u) % 1, [x, z] = rot(.4 * S0 + Math.cos(a) * 4 * (1 - k), Math.sin(a) * 4 * (1 - k)); fl[i * 3] = x; fl[i * 3 + 1] = (aw ? 3.2 : 2.6) * S0 + k * 26; fl[i * 3 + 2] = z; });
  A.ember.userData.s.forEach(([u, a, v], i) => { const k = (t * .00008 + u) % 1, [x, z] = rot(1 * S0 + Math.cos(a) * 14, Math.sin(a) * 14); em[i * 3] = x + Math.sin(t * .0004 + i) * 3; em[i * 3 + 1] = -2.6 * S0 + k * 40; em[i * 3 + 2] = z; });
  A.flame.geometry.attributes.position.needsUpdate = true; A.ember.geometry.attributes.position.needsUpdate = true; A.flame.visible = showP && wk >= 5; A.ember.visible = showP && wk >= 6; A.ember.material.opacity = .5 + .4 * Math.max(ch, aw ? 1 : 0);
  /* the beast's surge and hyper beam: now and then in the siege weeks (6-7), in the event's True Form and its ultimate */
  if (showP && wk >= 6 && !A.hy) { const due = L.on ? ((L.ph === 3 && L.phE > 45e3 && !A.hyT3) || (L.ph === 4 && t - (A.hyL || 0) > 120e3)) : t - (A.hyL || 0) > 240e3 && Math.random() < .002; if (due) { if (L.on && L.ph === 3) A.hyT3 = 1; A.hyL = t; anHyper(A, R, t); try { SFX.blast && SFX.blast(1.2, 0); } catch (e) {} } }
  anHyperTick(A, R, t);
  /* the event */
  A.sw.material.opacity = 0; A.heart.material.opacity = 0; A.ult.forEach(l => l.material.opacity = 0);
  if (L.on) { if (G.ready) { anCap(L.ph); if (!A.cam || A.cam !== L.ph) { A.cam = L.ph; if (view === "galaxy" && !sheet && !battle && G3) { G3.cam.follow = null; G3.cam.followFleet = null; G3.cam.goal = { tx: P.x, ty: P.y * .55, tz: P.z, dist: L.ph === 4 ? 950 : 640 }; } } }
    if (L.ph === 0) { const k = L.phE / L.phLen; R.chains.forEach((g, i) => g.children.forEach((c, j) => { c.position.y += Math.sin(t * .03 + j) * .02 * k; })); if (k > .85) { const u = (k - .85) / .15; A.sw.material.opacity = (1 - u) * .8; A.sw.scale.setScalar(20 + u * anRim() * 1.4); A.sw.position.set(P.x, 2, P.z); } }
    if (L.ph >= 1) { const k = L.ph === 1 ? Math.min(1, L.phE / L.phLen) : 1; A.por.material.opacity = .75 * k; A.porR.material.opacity = (.45 + .1 * Math.sin(t * .001)) * k; A.por.scale.setScalar(40 + 150 * k); A.porR.scale.setScalar(80 + 260 * k); A.por.position.set(0, 10, 0); A.porR.position.set(0, 10, 0); }
    if (L.ph === 4) { const ev = anEv(); A.ult.forEach((l, i) => { const a = AN[i], dn = (+ev.ult[i] || 0) >= AN_ULT_NEED, v = new TH.Vector3(P.x - a.x, P.y - a.y, P.z - a.z), len = v.length(); l.position.set((a.x + P.x) / 2, (a.y + P.y) / 2, (a.z + P.z) / 2); l.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), v.normalize()); l.scale.set(1 + .3 * Math.sin(t * .006 + i), len, 1); l.material.opacity = dn ? 0 : .55 + .25 * Math.sin(t * .004 + i); }); }
    if (L.ph === 5) { A.heart.material.opacity = anCat(T) ? .2 : .6 + .3 * Math.sin(t * .004); A.heart.position.set(0, 1.3 * 13, 0); A.heart.scale.setScalar(26 + 8 * Math.sin(t * .004)); }
    R.p.scale.setScalar(L.ph >= 1 ? 1 + .18 * Math.min(1, L.ph === 1 ? L.phE / L.phLen : 1) : 1); }
  else if (L.done) { anLvSettle(); }
  /* the awakened form replaces the sealed one */
  if (aw && showP) { anSculpt("awakened"); if (!R.body2 && AN_GEO.awakened) { const G0 = AN_GEO.awakened, g = new TH.Group(); g.add(new TH.Mesh(G0.a, pnSculptMat())); sculptGhost(g, G0.bg, 1); g.scale.setScalar(13); g.rotation.y = R.body ? R.body.userData.face : 0; R.p.add(g); R.body2 = g; }
    const k = L.on && L.ph === 3 ? Math.min(1, L.phE / 60e3) : 1; if (R.body) R.body.visible = k < 1; if (R.body2) { R.body2.visible = true; R.body2.scale.setScalar(13 * (.6 + .4 * k)); R.body2.rotation.y = (R.body ? R.body.rotation.y : 0); } }
  else if (R.body2) R.body2.visible = false;
  /* the endings, for good */
  const out = o || (w >= 9 ? (anSt().out || null) : null); A.mon.visible = out === "v"; A.corr.visible = out === "p" || out === "d"; A.newch.forEach(g => g.visible = out === "v" && wk >= 8);
  if (out === "v") { A.mon.position.set(P.x, 0, P.z); A.mon.rotation.y = t * .00001; }
  if (out === "p" || out === "d") A.corr.children.forEach((s, i) => { const [u, v] = s.userData.p, c = out === "p" ? P : AN[i % 3 * 2], r = out === "p" ? 90 : 60; s.position.set(c.x + (u - .5) * r * 2, 4 + v * 10, c.z + (v - .5) * r * 2); s.material.opacity = .18 + .08 * Math.sin(t * .0005 + i); });
  if (o && G.ready && L.done && wk === 8) { anCap(o); anAward(); } }
setTimeout(() => Object.assign(ACT, { anLvGo: d => { S.anPrev = { w: 8, at: now() - 864e5, lv: now() + 2000, lk: +d.k || 1 }; const M = anS(); M.lv = null; M.awd = 0; M.capd = {}; dirty(); anWrite(cur => { cur.ev = null; cur.out = null; cur.outK = null; cur.score = null; return 1; }); renderSheet(); toast(`The Breaking of Eternity begins${+d.k > 1 ? ", six times faster" : ""}.`); },
  anLvOff: () => { if (S.anPrev) delete S.anPrev.lv; dirty(); renderSheet(); } }), 0);
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `
.anlv,.anlvpre,.anend{flex:none;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:14px;background:linear-gradient(160deg,rgba(60,14,6,.85),rgba(12,6,14,.92));box-shadow:0 0 0 1px rgba(255,122,58,.6),0 0 40px rgba(255,90,40,.2)}
.anlvh{display:flex;align-items:center;gap:10px}.anlvh span{font:700 11px/1 system-ui;letter-spacing:.16em;color:#ff5a3a;animation:anpulse 2s infinite}.anlvh b{flex:1;font:700 17px/1.2 Cinzel,Georgia,serif;color:#ffe0c0}.anlvh em{font-style:normal;font:700 15px/1 system-ui;color:#fff}
.anlvs{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}.anlvs>div{display:flex;flex-direction:column;align-items:center;gap:3px;opacity:.4;text-align:center}.anlvs b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:11px;box-shadow:0 0 0 1px rgba(255,200,150,.5)}.anlvs span{font-size:9.5px;line-height:1.15}
.anlvs .past{opacity:.7}.anlvs .on{opacity:1}.anlvs .on b{background:#ff7a3a;color:#000;box-shadow:0 0 14px #ff7a3a}
.anlv p,.anend p,.anlvpre p{margin:0;opacity:.85;font-size:13px}
.anult7{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.anult7 button{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:inherit;cursor:pointer;padding:0}.anult7 i{width:30px;height:30px;border-radius:50%;background:conic-gradient(#ff7a3a calc(var(--p)*360deg),rgba(255,255,255,.1) 0);box-shadow:0 0 12px rgba(255,90,40,.6)}.anult7 .dn i{background:#2a2a2a;box-shadow:none}.anult7 span{font-size:10px}
.anext{text-align:center}.anext small{display:block;font:700 10px/1 system-ui;letter-spacing:.2em;color:#ff9a7a}.anext b{font:700 30px/1.1 Cinzel,Georgia,serif;color:#fff;text-shadow:0 0 18px #ff3a2a}
.anfc{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.3)}.anfc span{font-size:10px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}.anfc b{color:#ffd47a}.anfc small{opacity:.6;font-size:11px}
.anlvpre small,.anend small{font:700 10px/1 system-ui;letter-spacing:.2em;text-transform:uppercase;color:#ff9a7a}.anlvpre>b{font:700 28px/1.1 Cinzel,Georgia,serif;color:#fff}.anend>b{font:700 22px/1.2 Cinzel,Georgia,serif;color:#ffe0a0}.anend.v{box-shadow:0 0 0 1px #ffd47a,0 0 40px rgba(255,212,122,.3)}.anend.d{box-shadow:0 0 0 1px #b46aff,0 0 40px rgba(122,42,255,.3)}.anend span{font-size:11px;opacity:.6}
.ancap{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:60;max-width:min(560px,90vw);padding:14px 20px;text-align:center;pointer-events:none;background:radial-gradient(ellipse,rgba(10,4,2,.85),rgba(10,4,2,0) 75%);animation:anin 1.6s both}.ancap.out{transition:opacity 1.4s;opacity:0}
.ancap small{font:700 11px/1 Cinzel,Georgia,serif;letter-spacing:.3em;color:#ffb07a;text-transform:uppercase}.ancap p{margin:8px 0 0;font:italic 400 17px/1.5 Georgia,serif;color:#fff2e0;text-shadow:0 0 18px rgba(255,120,60,.6)}
.anlvb{animation:anpulse 2.6s infinite}`; document.head.appendChild(st); } catch (e) {} }, 0);
