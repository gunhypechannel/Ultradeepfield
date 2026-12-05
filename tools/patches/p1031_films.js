/* ---------- the season films: every season arc the Ten Seals films don't cover (the Omens prologue, the Hollow Choir, the Firstborn
   Pantheon), told from its own record. The Architect log that opens it, the galaxy week by week with the Advisor's voiced line, the
   Lantern and fleet transmissions in their own voices, how it ended, and the next season. Canon only: every word is already in the game. ---------- */
const FM_SEA = { 100: ["The Prologue · Part 1", "Omens", "comets and a ring of lights", 101], 101: ["The Prologue · Part 2", "The Countdown", "a clock round the Void", 102], 102: ["The Prologue · Part 3", "The Signal", "a pulse from Nhal and Sora", 0],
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
