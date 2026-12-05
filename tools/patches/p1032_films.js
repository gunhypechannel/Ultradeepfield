/* ---------- the season films: every season arc the Ten Seals films don't cover (the Omens prologue, the Hollow Choir, the Firstborn
   Pantheon), told from its own record. The Architect log that opens it, the galaxy week by week with the Advisor's voiced line, the
   Lantern and fleet transmissions in their own voices, how it ended, and the next season. Canon only: every word is already in the game. ---------- */
const FM_SEA = { 100: ["The Prologue · Part 1", "Omens", "comets and a ring of lights", 102], 102: ["The Prologue · Part 2", "The Signal", "a pulse from Nhal and Sora", 101], 101: ["The Prologue · Part 3", "The Countdown", "a clock round the Void", 0],
  14: ["The Hollow Choir", "The Stars Go Out", "the Choir sings the light away", 22], 22: ["The Firstborn Pantheon · I", "The Firstborn Wake", "the oldest Wardens open their eyes", 23],
  23: ["The Firstborn Pantheon · II", "Aurelion", "the wall before the wall", 24], 24: ["The Firstborn Pantheon · III", "Shivara", "the Arbiter's two faces", 25],
  25: ["The Firstborn Pantheon · IV", "Quetzalcoatl", "the storm round the aperture", 26], 26: ["The Firstborn Pantheon · V", "Judgment of the Firstborn", "the First Flame asks its question", null] };
function fmSeason(cyc, good) { const meta = FM_SEA[cyc]; if (!meta || !MARC[cyc] || !STORY[cyc]) return null; const base = fmChapter(0, "held"), M = MARC[cyc].say || {}, S2 = STORY[cyc], st = S2.chr || [], al = S2.alog, cl = S2.close || [];
  const vo = l => (Array.isArray(l) ? l : [l]).filter(x => typeof x === "string" && chrVo(x)), nx = meta[3] != null ? (FM_SEA[meta[3]] || (meta[3] === 0 ? ["The Ten Seals · Chapter 1", "The Wall Breaks"] : null)) : null;
  const a0 = (cyc * 1.37) % TAU, cams = [u => ({ p: opnLerp(chrP(1300, 900, a0), chrP(820, 520, a0 + .4), chrE(u)), l: [0, 0, 0], fov: 44 }), u => ({ p: chrP(640 - u * 60, 260, a0 + 1.3 - u * .35), l: chrP(180, 0, a0 + 1.6 - u * .3), fov: 46 }),
    u => ({ p: opnLerp(chrP(300, 180, a0 + 2.2), chrP(760, 760, a0 + 2.5), chrE(u)), l: [0, 0, 0], fov: 44 }), u => ({ p: chrP(980 - u * 120, 420, a0 - .7 + u * .35), l: chrP(120, 0, a0 - .4), fov: 44 }), u => ({ p: chrP(520 + u * 80, 340 - u * 60, a0 + 3.4 + u * .25), l: chrP(240, 0, a0 + 3.2), fov: 46 })];
  const tx = L => L ? [[L[0], L[0] === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", L[1]]] : null, shots = [];
  shots.push({ id: "device", min: 11000, enter: (O) => { rmVeil(.6, .01); G.chrArc = { cyc, w: 0 }; fmDevice(`<div class="hd">ARCHITECT RECORD · ${esc((al && al[0] || "").toUpperCase())}</div><div class="fr big" data-t="${esc(al ? al[1] : "")}"></div>`); O.au && O.au.padOn(.12); chrFx(O.au, "pulse"); rmAt(O, 5000, () => rmVeil(.25, 2.5)); },
    tick: (O, u) => { const f = $("#chr .fmdev .fr"); if (f && f.dataset.t) { const t = f.dataset.t; f.textContent = t.slice(0, Math.round(t.length * clamp(u * 1.4, 0, 1))); } }, lines: () => vo(al ? al[1] : ""), cam: cams[0] });
  shots.push({ id: "title", min: 6500, bl: .3, enter: (O) => { fmDevice(null); rmVeil(0, 1.2); chrTitle(meta[0], meta[1], meta[2]); chrFx(O.au, "boom"); O.au && O.au.padOn(.4); rmAt(O, 5200, () => chrTitle("", "", "")); }, cam: cams[3] });
  for (let w = 0; w <= 8; w++) shots.push({ id: "w" + w, min: 9800, bl: .45, enter: (O) => { fmDevice(null); G.chrArc = { cyc, w }; fmCard("", `Week ${w + 1}`); rmAt(O, 2200, () => chrTitle("", "", "")); fmTx(w === 2 ? tx(st[0]) : w === 6 ? tx(st[1]) : null); if (w === 8) { chrFx(O.au, "rumble"); O.kick = .4; } },
    tick: (O, u) => fmTxType(u), lines: () => vo(M[w] || "").concat(w === 2 && st[0] ? vo(st[0][1]) : w === 6 && st[1] ? vo(st[1][1]) : []), cam: cams[w % cams.length] });
  shots.push({ id: "end", min: 11000, bl: .4, enter: (O) => { fmTx(null); G.chrArc = { cyc, w: 8 }; O.au && O.au.padTo(base.pal.pad.map(f => f * .9), .45); }, lines: () => vo(cl[good === false ? 1 : 0] || ""), cam: cams[2] });
  shots.push({ id: "close", min: 6500, enter: (O) => { rmVeil(.9, 1); fmDevice(`<div class="ttl"><small>${esc(meta[0])}</small><h1>${esc(meta[1])}</h1><h2>${esc(meta[2])}</h2>${nx ? `<p class="nx">Next · ${esc(nx[1])}</p>` : ""}</div>`); chrFx(O.au, "chime"); }, cam: cams[0] });
  const b0 = base.build; base.build = (W, O) => { b0(W, O); try { O.g.visible = false; } catch (e) {} };
  base.shots = shots; return base; }
function fmSeaPlay(cyc, good) { try { closeSheet(); } catch (e) {} const F = fmSeason(+cyc, good); return F ? !!chrPlay(F) : false; }
/* the season films on the Boss Lab's Films & videos tab, in story order: the Prologue before the Ten Seals, the Choir and the
   Pantheon after them; the jump index rebuilt to match */
setTimeout(() => { try { const l0 = labAllHTML; labAllHTML = function (T) { const html = l0(T); if (!/class="labtabs"/.test(html) || ((sheet && sheet.labTab) || "films") !== "films") return html;
    const d = document.createElement("div"); d.innerHTML = html; const row = (c, m) => `<div class="strow"><div style="flex:1;min-width:0"><b>🎬 ${esc(m[0])} · ${esc(m[1])}</b><div class="note">${esc(m[2])} · about 2½ min</div></div><button class="btn ghost" data-act="fmSeaLab" data-k="${c}:won">▶ Won</button><button class="btn ghost" data-act="fmSeaLab" data-k="${c}:lost">▶ Lost</button></div>`;
    const sec = (t, cs) => { const h = document.createElement("h2"); h.className = "sec"; h.textContent = t; const w = document.createElement("div"); w.className = "strows"; w.innerHTML = cs.map(c => row(c, FM_SEA[c])).join(""); return [h, w]; };
    const hs = [...d.querySelectorAll("h2.sec")], find = re => hs.find(h => re.test(h.textContent)), ins = (before, els) => { if (!before) return; for (const e of els) before.parentNode.insertBefore(e, before); };
    ins(find(/^The Proto-Molecule/), sec("The Prologue", [100, 101, 102])); ins(find(/^Season finale reels/), sec("After the Seals", [14, 22, 23, 24, 25, 26]));
    const H = [...d.querySelectorAll("h2.sec")].filter(h => h.closest(".labtabs") == null); H.forEach((h, i) => h.id = "lab-f" + i);
    const idx = d.querySelector(".labidx"); if (idx) idx.innerHTML = H.map((h, i) => `<button class="btn ghost sm" data-act="labJump" data-k="${i}">${esc(h.textContent.replace(/ · .*$/, ""))}</button>`).join("");
    const tb = d.querySelector('.labtabs [data-k="films"] small'); if (tb) tb.textContent = d.querySelectorAll(".strow").length;
    return d.innerHTML; };
  ACT.fmSeaLab = d => { if (!duelOwner()) return; const [c, e] = String(d.k || "").split(":"); fmSeaPlay(+c, e !== "lost"); }; } catch (e) {} }, 0);
/* ---------- the Anima film: The Neverending Punishment, from its own record. Who he was (the Archives' lore), the eight weeks with the
   Advisor's voiced line over his paintings, the Breaking of Eternity, and the end. ---------- */
function fmAnima(good) { const base = fmChapter(0, "held"), vo = l => (Array.isArray(l) ? l : [l]).filter(x => typeof x === "string" && chrVo(x)), shots = [], A = "art/an/";
  const ART = ["anima_sealed.webp", "anima_sealed_upper.webp", "anima_sealed_lower.webp", "anima_celestial_crown.webp", "anima_upper_manifestation.webp", "anima_infernal_manifestation.webp", "anima_sealed_upper.webp", "anima_awakened.webp"];
  const KB = [[[1.08, 0, 2], [1.22, 0, -2]], [[1.2, -2, 0], [1.08, 2, 0]], [[1.1, 0, -3], [1.24, 0, 2]], [[1.25, 2, 2], [1.1, -2, -1]]], lore = typeof AN_LORE !== "undefined" ? AN_LORE : [];
  const art = (id, src, kb, min, extra) => Object.assign({ id, min, art: A + src, enter: (O) => { fmArt(A + src, 1); O.artK = kb; O.artT = performance.now(); }, tick: (O, u) => fmArtMove(u, kb[0], kb[1]), cam: u => ({ p: chrP(1100, 700, u * .2), l: [0, 0, 0], fov: 44 }) }, extra || {});
  shots.push({ id: "device", min: 10000, enter: (O) => { rmVeil(.7, .01); fmDevice(`<div class="hd">THE ARCHIVES · BEFORE THE FIRST CIVILISATION</div><div class="fr big" data-t="${esc(lore[0] || "")}"></div>`); chrFx(O.au, "rumble"); O.au && O.au.padOn(.1); },
    tick: (O, u) => { const f = $("#chr .fmdev .fr"); if (f && f.dataset.t) { const t = f.dataset.t; f.textContent = t.slice(0, Math.round(t.length * clamp(u * 1.3, 0, 1))); } }, lines: () => vo(lore.slice(0, 2)), cam: u => ({ p: chrP(1300, 900, u * .1), l: [0, 0, 0], fov: 44 }) });
  shots.push(art("title", "anima_sealed_w.webp", [[1.02, 0, 0], [1.12, 0, -2]], 7000, { enter: (O) => { fmDevice(null); rmVeil(0, 1.2); fmArt(A + "anima_sealed_w.webp", 1); chrTitle("The Neverending Punishment", "Anima", "the chains at the heart of the galaxy"); chrFx(O.au, "boom"); O.au && O.au.padOn(.35); rmAt(O, 5200, () => chrTitle("", "", "")); } }));
  for (let w = 1; w <= 8; w++) { const kb = KB[w % KB.length]; shots.push(art("w" + w, ART[w - 1], kb, 9000, { bl: .4, enter: (O) => { fmArt(A + ART[w - 1], 1); O.artT = performance.now(); fmCard("", `Week ${w}`); rmAt(O, 2200, () => chrTitle("", "", "")); if (w === 8) { chrFx(O.au, "rumble"); O.kick = .5; } }, lines: () => vo(AN_SAY[w] || "") })); }
  shots.push(art("break", "anima_awakened.webp", [[1.3, 0, 3], [1.05, 0, 0]], 9000, { enter: (O) => { fmArt(A + "anima_awakened.webp", 1); chrTitle("The Neverending Punishment", "The Breaking of Eternity", ""); rmFlash(.4); try { anCry({}); } catch (e) {} rmAt(O, 3600, () => chrTitle("", "", "")); }, lines: () => vo((AN_TP_SAY[0] || []).slice(0, 1)) }));
  shots.push(art("end", "anima_sealed.webp", [[1.15, 0, 0], [1.02, 0, 1]], 10000, { enter: (O) => { fmArt(A + "anima_sealed.webp", 1); O.au && O.au.padTo(base.pal.pad.map(f => f * .85), .4); }, lines: () => vo(good === false ? [] : AN_WIN_SAY) }));
  shots.push({ id: "close", min: 6000, enter: (O) => { fmArt(null, 0); rmVeil(.9, 1); fmDevice(`<div class="ttl"><small>The Neverending Punishment</small><h1>Anima</h1><h2>the chains at the heart of the galaxy</h2></div>`); chrFx(O.au, "chime"); }, cam: u => ({ p: chrP(1300, 900, 0), l: [0, 0, 0], fov: 44 }) });
  const b0 = base.build, t0 = base.tidy; base.build = (W, O) => { b0(W, O); try { O.g.visible = false; } catch (e) {} }; base.tidy = (W, O) => { fmArt(null, 0); t0(W, O); };
  base.shots = shots; return base; }
setTimeout(() => { try { ACT.fmAnLab = () => { if (!duelOwner()) return; try { closeSheet(); } catch (e) {} chrPlay(fmAnima(true)); };
  const l0 = labAllHTML; labAllHTML = function (T) { const html = l0(T); if (!/class="labtabs"/.test(html) || ((sheet && sheet.labTab) || "films") !== "films") return html; const i = html.indexOf('<h2 class="sec" id="lab-f'), j = html.indexOf(">After the Seals</h2>"); if (j < 0) return html;
    const k = html.indexOf('<div class="strows">', j) + '<div class="strows">'.length; return html.slice(0, k) + `<div class="strow"><div style="flex:1;min-width:0"><b>🎬 The Neverending Punishment · Anima</b><div class="note">the chains at the heart of the galaxy · about 2 min</div></div><button class="btn ghost" data-act="fmAnLab">▶ Watch</button></div>` + html.slice(k); }; } catch (e) {} }, 0);
/* ---------- the super boss films: Vaelthar, Aexion, Khezaroth, Medusara, each from its Archives record: the fragment of the original
   record, the Advisor's reading of it over the old painting and the boss's own, how it was met, and what it left behind. ---------- */
const FM_SB = { vae: ["Vaelthar", "the Celestial Ruin"], aex: ["Aexion", "the Warform Sovereign"], khz: ["Khezaroth", "the Dark Matter Sphinx"], med: ["Medusara", "the Petrified Star"] };
function fmSuper(k) { const A = ARCH[k], m = FM_SB[k]; if (!A || !m) return null; const base = fmChapter(0, "held"), vo = l => (Array.isArray(l) ? l : [l]).filter(x => typeof x === "string" && chrVo(x)), shots = [];
  const P1 = `art/arch/${k}.webp`, P2 = A.img ? `art/boss/${A.img}.webp` : P1, cam = u => ({ p: chrP(1150, 760, u * .2), l: [0, 0, 0], fov: 44 });
  const art = (id, src, kb, min, enter, lines) => ({ id, min, bl: .4, enter: (O) => { fmArt(src, 1); O.artT = performance.now(); if (enter) enter(O); }, tick: (O, u) => fmArtMove(u, kb[0], kb[1]), lines, cam });
  shots.push({ id: "device", min: 9500, enter: (O) => { rmVeil(.7, .01); fmDevice(`<div class="hd">${esc((A.civ || "THE ARCHIVES").toUpperCase())} · ${esc((A.era || "").toUpperCase())}</div><div class="fr big" data-t="${esc(A.frag || "")}"></div>`); chrFx(O.au, "pulse"); O.au && O.au.padOn(.1); },
    tick: (O, u) => { const f = $("#chr .fmdev .fr"); if (f && f.dataset.t) { const t = f.dataset.t; f.textContent = t.slice(0, Math.round(t.length * clamp(u * 1.3, 0, 1))); } }, lines: () => vo(A.interp || []), cam });
  shots.push(art("title", P1, [[1.04, 0, 0], [1.16, 0, -2]], 7000, (O) => { fmDevice(null); rmVeil(0, 1.2); chrTitle("Super boss", `${m[0]}, ${m[1]}`, A.t || ""); chrFx(O.au, "boom"); O.au && O.au.padOn(.35); rmAt(O, 5200, () => chrTitle("", "", "")); }));
  shots.push(art("record", P1, [[1.2, 2, 0], [1.06, -2, 1]], 9000, null, () => vo(A.adv || [])));
  shots.push(art("arrival", P2, [[1.08, 0, 2], [1.24, 0, -2]], 10000, (O) => { rmFlash(.3); chrFx(O.au, "rumble"); O.kick = .4; }, () => vo(A.enc || []).slice(0, 2)));
  shots.push(art("fight", P2, [[1.28, -2, -1], [1.1, 2, 1]], 9000, (O) => { chrFx(O.au, "boom"); }, () => vo(A.enc || []).slice(2)));
  shots.push(art("after", P1, [[1.1, 0, 1], [1.02, 0, 0]], 10000, (O) => { O.au && O.au.padTo(base.pal.pad.map(f => f * .9), .4); }, () => vo(A.def || [])));
  shots.push({ id: "close", min: 6000, enter: (O) => { fmArt(null, 0); rmVeil(.9, 1); fmDevice(`<div class="ttl"><small>Super boss</small><h1>${esc(m[0])}</h1><h2>${esc(m[1])} · ${esc(A.t || "")}</h2></div>`); chrFx(O.au, "chime"); }, cam });
  const b0 = base.build, t0 = base.tidy; base.build = (W, O) => { b0(W, O); try { O.g.visible = false; } catch (e) {} }; base.tidy = (W, O) => { fmArt(null, 0); t0(W, O); };
  base.shots = shots; return base; }
setTimeout(() => { try { ACT.fmSbLab = d => { if (!duelOwner()) return; const F = fmSuper(String(d.k || "")); if (!F) return; try { closeSheet(); } catch (e) {} chrPlay(F); };
  const l0 = labAllHTML; labAllHTML = function (T) { const html = l0(T); if (!/class="labtabs"/.test(html) || ((sheet && sheet.labTab) || "films") !== "films") return html; const j = html.indexOf(">Season finale reels</h2>"); if (j < 0) return html; const k = html.lastIndexOf('<h2 class="sec"', j);
    const rows = Object.keys(FM_SB).map(x => `<div class="strow"><div style="flex:1;min-width:0"><b>🎬 ${esc(FM_SB[x][0])}, ${esc(FM_SB[x][1])}</b><div class="note">${esc((ARCH[x] || {}).t || "")} · about 1½ min</div></div><button class="btn ghost" data-act="fmSbLab" data-k="${x}">▶ Watch</button></div>`).join("");
    const d = document.createElement("div"); d.innerHTML = html.slice(0, k) + `<h2 class="sec">The super bosses</h2><div class="strows">${rows}</div>` + html.slice(k);
    const H = [...d.querySelectorAll("h2.sec")]; H.forEach((h, i) => h.id = "lab-f" + i); const idx = d.querySelector(".labidx"); if (idx) idx.innerHTML = H.map((h, i) => `<button class="btn ghost sm" data-act="labJump" data-k="${i}">${esc(h.textContent.replace(/ · .*$/, ""))}</button>`).join("");
    const tb = d.querySelector('.labtabs [data-k="films"] small'); if (tb) tb.textContent = d.querySelectorAll(".strow").length; return d.innerHTML; }; } catch (e) {} }, 0);
/* v1031: in every film the soundtrack dips under each spoken line, the way the game's music already does (the film score ran on its own bus and
   never ducked, so the Advisor was buried under it, above all on phone speakers) */
(() => { try { const a0 = chrAu; chrAu = function () { const A = a0.apply(this, arguments); if (A) { CHR_AUL = A; A.fx0 = A.fx.gain.value; } return A; };
  const t0 = voiceTalk; voiceTalk = function (on) { t0.apply(this, arguments); try { const A = CHR_AUL; if (!A || !A.c || A.c.state === "closed") return; const t = A.c.currentTime;
      A.mus.gain.cancelScheduledValues(t); A.mus.gain.setTargetAtTime(on ? A.base * .3 : A.base, t, on ? .12 : .6); A.fx.gain.setTargetAtTime(on ? A.fx0 * .55 : A.fx0, t, on ? .12 : .6); } catch (e) {} }; } catch (e) {} })();
var CHR_AUL = null;
