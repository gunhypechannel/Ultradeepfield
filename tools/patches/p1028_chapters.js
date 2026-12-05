/* ---------- v1028 THE TEN SEALS, one film per chapter. Each is built from that chapter's own record: its "previously" line, its nine
   weekly map stages on the real galaxy (the same code that drew them in the live season, forced to each week in turn), the field logs of
   Keeper Varn and Captain Hale, its finale's own stage lines, the Seal Ledger result (held or cracked: two editions), the sting that hands
   off to the next chapter and the Archive's closing words. Every line is one the game already speaks; every model is code-built.
   Each chapter opens on its own device (owner: "give every historical film a different opening and closing device"). ---------- */
const FM_DEV = {
  0: { cls: "mil", h: "CONCORD RIM COMMAND · OUTER WALL · STATION 7", t: "SIGNAL DEGRADED · 31% · RELAYING ON LANTERN BAND", glitch: 1 },
  1: { cls: "count", h: "THE CUBE · COUNT MONITOR", count: 1 },
  2: { cls: "seal", h: "ARCHITECT SEAL SCRIPT · DECODING", t: "IT ISN'T A WARNING. IT'S AN APOLOGY." },
  3: { cls: "log", h: "CONCORD FLEET CHANNEL · QUARANTINE LOG", story: 1 },
  4: { cls: "log", h: "LANTERN NINE · RIM RELAY · PLAYBACK", story: 0, rewrite: 1 },
  5: { cls: "silent", h: "ALL CHANNELS OPEN", t: "NO SIGNAL" },
  6: { cls: "clock", h: "CONCORD STANDARD TIME", clocks: 1 },
  7: { cls: "roll", h: "UNKNOWN FLEET · ROLL CALL", t: "STILL HERE · STILL HERE · STILL HERE" },
  8: { cls: "seal", h: "GLYPH TRANSLATION · QUESTION 1 OF 7", t: "WHAT DID YOU DO WITH WHAT WE LEFT YOU?" },
  9: { cls: "kesh", h: "SPECTRAL ARCHIVE · EMBER OF KESH", t: "SURFACE LUMINOSITY FALLING" } };
const FM_CH0 = { c: 0, gk: "lev", nm: "The Wall Breaks", sea: "Season of the Leviathan", pal: { root: 49, pad: [196, 246.94, 293.66] }, a0: 2.2 };
function fmChD(c) { return c === 0 ? FM_CH0 : CHR_SEA[c]; }
function fmFinSay(gk) { try { return FIN_SAY[gk] || {}; } catch (e) { return {}; } }
function fmBossMake(gk) { try { if (gk === "dv") return superCube3D(); if (typeof BOSS3D === "undefined") return null; BOSS3D.init(TH); BOSS3D.paint = 1; BOSS3D.lod = 0; const D = (typeof WB !== "undefined" && WB[gk]) || (typeof SBX !== "undefined" && SBX[gk]); const m3 = gk === "conv" ? "pentarch" : gk === "krk" ? "omega" : D && D.m3; return m3 && BOSS3D[m3] ? rmBuilt(() => BOSS3D[m3](D && D.el)) : null; } catch (e) { console.warn(e); return null; } }
function fmChapter(c, ed) { const D = fmChD(c), M = (MARC[c] || {}).say || {}, A = ARCH["c_" + (c + 1)] || {}, FE = FIN_EV[D.gk] || {}, FS = fmFinSay(D.gk), held = ed !== "cracked", a0 = D.a0 || 0, col = FE.col || "#ffb070", st = (STORY[c] && STORY[c].chr) || [], dev = FM_DEV[c] || {};
  const vo = l => (Array.isArray(l) ? l : [l]).filter(x => typeof x === "string" && chrVo(x)), R = c === 0 ? 470 : 360;
  const prev = c === 0 ? [] : vo(FS.prevH || ""), stages = Object.keys(FS).filter(k => !/^(prevH|prevC|held|cracked|sting|fight)$/.test(k)), rl = (typeof REEL !== "undefined" && REEL[D.gk]) || null;
  const finL = stages.length ? stages.map(k => FS[k]) : rl ? (held ? rl.win : rl.lose) : [], outL = vo(held ? FS.held : FS.cracked).concat(stages.length ? [] : []), sting = vo(FS.sting || ""), def = vo(A.def || []);
  const cams = [u => ({ p: opnLerp(chrP(1150, 820, a0), chrP(720, 470, a0 + .35), chrE(u)), l: [0, 0, 0], fov: 44 }), u => ({ p: chrP(R - u * 40, 110, a0 + 1.25 - u * .3), l: chrP(160, 0, a0 + 1.6 - u * .3), fov: 46 }),
    u => ({ p: [Math.cos(a0) * (190 - u * 30), 70 + u * 10, Math.sin(a0) * (190 - u * 30) + 30], l: [0, 4, 0], fov: 42 }), u => ({ p: opnLerp(chrP(210, 150, a0 + 2), chrP(640, 820, a0 + 2.3), chrE(u)), l: [0, 0, 0], fov: 44 }),
    u => ({ p: chrP(560 + u * 60, 300 - u * 40, a0 - .6 + u * .3), l: chrP(200, 0, a0), fov: 44 })];
  if (c === 0) { const RW = (typeof LAYERS !== "undefined" ? LAYERS[0].r1 : 430) + 42; cams.splice(0, cams.length, u => ({ p: opnLerp(chrP(RW * 1.6, 700, a0 - .2), chrP(RW * 1.15, 300, a0 + .1), chrE(u)), l: chrP(RW * .5, 0, a0), fov: 44 }),
      u => ({ p: chrP(RW - 120, 60, a0 - .32 + u * .4), l: chrP(RW + 70, 0, a0 + .2), fov: 46 }), u => ({ p: chrP(RW + 260 - u * 40, 160, a0 - .3 + u * .2), l: chrP(RW, 0, a0), fov: 44 }),
      u => ({ p: opnLerp(chrP(RW * .7, 220, a0 + .4), chrP(RW * 1.3, 520, a0 + .6), chrE(u)), l: chrP(RW, 0, a0 + .1), fov: 44 }), u => ({ p: chrP(RW + 90, 40 + u * 30, a0 + .5 - u * .3), l: chrP(RW - 40, 10, a0 + .2), fov: 46 })); }
  const tx = (L, i) => L[i] ? [[L[i][0], L[i][0] === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", L[i][1]]] : null;
  const devHTML = () => { let b = `<div class="hd">${esc(dev.h || "")}</div>`; if (dev.count) b += `<div class="cnt">00:00:00</div>`; else if (dev.clocks) b += `<div class="clk"><span>00:00:00</span><span>00:00:11</span></div>`; else if (dev.story != null) { const L = st[dev.story === 1 ? 1 : 0]; b += `<div class="fr" data-t="${esc(L ? L[1] : "")}"></div>`; } else if (dev.t) b += `<div class="fr big" data-t="${esc(dev.t)}"></div>`; return `<div class="dv ${dev.cls || ""}">${b}</div>`; };
  const shots = [
    { id: "device", iso: 0, min: 9500, enter: (O) => { rmVeil(.55, .01); G.chrArc = { cyc: c, w: 0 }; fmDevice(devHTML()); O.au && O.au.padOn(.12); chrFx(O.au, c === 1 ? "pulse" : "rumble"); rmAt(O, 4200, () => rmVeil(.2, 2.5)); },
      tick: (O, u) => { const e = $("#chr .fmdev"); if (!e) return; const f = e.querySelector(".fr"); if (f && f.dataset.t) { const t = f.dataset.t, k = clamp(u * 1.6 - .15, 0, 1); f.textContent = dev.rewrite && k >= 1 ? t.replace(/mine\./, "mine. ") : t.slice(0, Math.round(t.length * k)); }
        const n = e.querySelector(".cnt"); if (n) { const v = Math.floor(O.st * O.st * 37 * 1000) % 86400000; n.textContent = new Date(v).toISOString().slice(11, 22); }
        const cl = e.querySelectorAll(".clk span"); if (cl.length) { const s = Math.floor(O.st); cl[0].textContent = `00:00:${String(s % 60).padStart(2, "0")}`; cl[1].textContent = `00:00:${String((s + 11) % 60).padStart(2, "0")}`; }
        if (dev.glitch) e.style.transform = Math.random() < .08 ? `translateX(${(Math.random() - .5) * 8}px)` : ""; },
      lines: () => prev, cam: cams[0] },
    { id: "title", min: 6500, bl: .3, enter: (O) => { fmDevice(null); rmVeil(0, 1.2); chrTitle(`The Ten Seals · Chapter ${c + 1}`, D.nm, D.sea); chrFx(O.au, "boom"); O.au && O.au.padOn(.4); rmAt(O, 5200, () => chrTitle("", "", "")); }, cam: cams[3] } ];
  for (let w = 0; w <= 8; w++) shots.push({ id: "w" + w, min: 7600, bl: .45, enter: (O) => { fmDevice(null); if (w === 0) rmVeil(0, 1); G.chrArc = { cyc: c, w }; fmCard("", `Week ${w + 1}`); rmAt(O, 2200, () => chrTitle("", "", "")); const L = w === 2 ? tx(st, 0) : w === 6 ? tx(st, 1) : null; fmTx(L); if (w === 4) O.au && O.au.padTo(D.pal.pad.map(f => f * 1.06), .45); if (w === 8) chrFx(O.au, "rise"); },
    tick: (O, u) => fmTxType(u), lines: () => vo(M[w] || ""), cam: cams[w % cams.length] });
  shots.push({ id: "finale", iso: 1, min: 9000, bl: .3, enter: (O) => { fmTx(null); chrTitle(FE.chap || D.nm, FE.n || "The Finale", "Finale week"); rmAt(O, 3600, () => chrTitle("", "", "")); chrFx(O.au, "rumble"); O.strain = 0; O.au && O.au.padTo(D.pal.pad.map(f => f * 1.12), .55); },
      tick: (O, u) => { O.strain = u * u; }, lines: () => vo(finL.slice(0, Math.max(1, finL.length - 1))), cam: (u, e, O) => { const hs = O.hs || 80, b = a0 + 1 + u * .5; return { p: [O.H[0] + Math.cos(b) * hs * (1.3 + u * 1.2), O.H[1] + hs * (.3 + u * .3), O.H[2] + Math.sin(b) * hs * (1.3 + u * 1.2)], l: O.H, fov: 42 }; } },
    { id: "fight", iso: 1, min: 8500, bl: .25, enter: (O) => { O.strain = 1; chrFx(O.au, "rise"); rmAt(O, 1400, () => { O.ts = .25; rmHush(O, 900); }); rmAt(O, 2200, () => { O.bk = 0; rmFlash(1); chrFx(O.au, "boom"); chrFx(O.au, "crack"); O.kick = 1.4; fmChBreak(O, held); }); rmAt(O, 4600, () => { O.ts = 1; }); },
      lines: () => vo(finL.slice(-1)), cam: (u, e, O) => { const hs = O.hs || 80, b = a0 + 1.6 + u * .3; return { p: [O.H[0] + Math.cos(b) * hs * 2.6, O.H[1] + hs * .2, O.H[2] + Math.sin(b) * hs * 2.6], l: O.H, fov: 44 }; } },
    { id: "ledger", iso: 1, min: 8500, bl: .4, enter: (O) => { O.ts = 1; rmCard("chshare", `<small>The Seal Ledger</small><h3>Seal ${["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][c]}</h3><p class="o">${held ? "Held" : "Cracked"}</p><p class="h">${esc(FE.n || D.nm)} · ${esc(D.sea)}</p>`); chrFx(O.au, held ? "chime" : "rumble"); },
      lines: () => outL, cam: (u, e, O) => { const hs = O.hs || 80, b = a0 + 2 + u * .2; return { p: [O.H[0] + Math.cos(b) * hs * 3.6, O.H[1] + hs * 1.1, O.H[2] + Math.sin(b) * hs * 3.6], l: O.H, fov: 46 }; } },
    { id: "handoff", min: 10000, bl: .3, enter: (O) => { rmCard("chshare", null); G.chrArc = { cyc: c, w: 8 }; O.au && O.au.padTo(D.pal.pad.map(f => f * .9), .45); }, lines: () => def.concat(sting), cam: cams[3] },
    { id: "close", min: 6000, iso: 1, enter: (O) => { rmVeil(.9, 1); const nx = fmChD(c + 1); fmDevice(`<div class="ttl"><small>The Ten Seals · Chapter ${c + 1}</small><h1>${esc(D.nm)}</h1><h2>${esc(D.sea)} · ${held ? "Held" : "Cracked"}</h2>${nx ? `<p class="nx">Next · ${esc(nx.nm)}</p>` : ""}</div>`); chrFx(O.au, "chime"); }, cam: (u, e, O) => ({ p: [O.H[0], O.H[1] + 400, O.H[2] + 900], l: O.H, fov: 40 }) });
  for (const s of shots) { const c0 = s.cam; s.cam = (u, e, O) => { const P = c0(u, e, O), kk = O.kick || 0; if (kk > .01) { const j = (O.hs || 80) * .012 * kk; P.p = [P.p[0] + (Math.random() - .5) * j, P.p[1] + (Math.random() - .5) * j, P.p[2] + (Math.random() - .5) * j]; } return P; }; }
  return { col, cls: "open reel rm fm", pal: D.pal, shots,
    tidy: (W, O) => { G.chrArc = null; fmDevice(null); fmTx(null); rmCard("chshare", null); rmVeil(0, .01); try { for (const o of (O && O.keep) || []) o.traverse(q => q.layers.disable(CHR_LY)); } catch (e) {} },
    build(W, O) { O.g = new TH.Group(); W.scene.add(O.g); O.tier = G.fmTier != null ? G.fmTier : chrTier(); O.env = (() => { try { return wbEnv(W.renderer); } catch (e) { return null; } })(); O.st = 0; O.ts = 1; O.lt = performance.now(); O.kick = 0; O.bk = -1;
      const K = rmKit(O.tier); O.pr = rmPool(O, K.rocks[0], K.M.rock, [70, 50, 30][O.tier]); O.pm = rmPool(O, K.plate, K.M.metal, [60, 44, 28][O.tier], 0x331a08); O.ps = rmPool(O, new TH.TetrahedronGeometry(1, 0), K.M.stone, [40, 30, 20][O.tier], new TH.Color(col).getHex());
      /* the finale's stage: the chapter's Warden, code-built, away from the map, lit by key, rim and fill */
      O.H = [Math.cos(a0 + 3.1) * 2400, 900, Math.sin(a0 + 3.1) * 2400]; O.hs = 90; const b = fmBossMake(D.gk); O.h = rmHero(O, b, O.hs, O.H); O.core = rmGlow(O, "255,255,255", new TH.Color(col).getHex(), O.hs * 1.8, O.H, 0);
      const key = new TH.PointLight(0xfff2e0, 1.6, O.hs * 14, 1.1); key.position.set(O.H[0] + O.hs * 1.2, O.H[1] + O.hs * 1.6, O.H[2] + O.hs * .8); O.g.add(key); const rim = new TH.PointLight(new TH.Color(col).getHex(), 2.4, O.hs * 12, 1.1); rim.position.set(O.H[0] - O.hs * 1.4, O.H[1] + O.hs * .5, O.H[2] - O.hs); O.g.add(rim); O.g.add(new TH.AmbientLight(0x303848, .25));
      const keep = [W.scene.userData.sky, ...(W.scene.userData.neb || [])].filter(Boolean); O.keep = keep; for (const o of keep) o.traverse(q => q.layers.enable(CHR_LY)); for (const o of W.scene.children) if (o.isLight) o.layers.enable(CHR_LY); O.mask0 = W.camera.layers.mask; O.g.traverse(q => q.layers.enable(CHR_LY)); },
    tick(W, O) { const n = performance.now(), dt0 = Math.min(.1, (n - O.lt) / 1000); O.lt = n; const dt = dt0 * O.ts; O.st += dt; if (O.bk >= 0) O.bk += dt; O.sec = O.st; O.kick = Math.max(0, (O.kick || 0) - dt0 * 1.4);
      const s = O.F.shots[O.sh]; if (O.q) O.q = O.q.filter(x => { if (x.sh !== O.sh && x.at > n) return false; if (n >= x.at) { try { x.fn(); } catch (e) {} return false; } return true; }); if (s && s.tick) try { s.tick(O, O.u || 0); } catch (e) {}
      W.camera.layers.mask = s && s.iso ? (1 << CHR_LY) : O.mask0; if ((O.lyT || 0) < n) { O.lyT = n + 500; O.g.traverse(q => q.layers.enable(CHR_LY)); }
      if (O.h) { if (O.h.tick) try { O.h.tick(O.st * 1000); } catch (e) {} const sN = O.strain || 0; if (O.bk < 0) { O.h.w.position.set(O.H[0] + (Math.random() - .5) * sN * 2, O.H[1] + (Math.random() - .5) * sN * 2, O.H[2]); O.h.w.rotation.y = O.st * .05; }
        else { const e = 1 - Math.exp(-O.bk * .35); if (held) { O.h.w.position.y = O.H[1] - e * O.hs * .6; O.h.w.rotation.z = e * .5; } else { O.h.w.position.set(O.H[0] + e * O.hs * 2.5, O.H[1] + e * O.hs * 1.2, O.H[2] - e * O.hs * 3); O.h.w.scale.setScalar(Math.max(.05, 1 - e * .8)); } } }
      O.core.material.opacity = O.bk < 0 ? (O.strain || 0) * .5 * (.7 + .3 * Math.sin(O.st * 9)) : Math.exp(-O.bk * .6) * 1.1; rmPoolTick(O, dt); } }; }
function fmChBreak(O, held) { const H = O.H; rmEmit(O.pr, H, 40, O.hs * .35, O.hs * .05); rmEmit(O.pm, H, 34, O.hs * .45, O.hs * .06); rmEmit(O.ps, H, 26, O.hs * .5, O.hs * .03); if (!held) chrFx(O.au, "rumble"); }
function fmChPlay(c, ed) { if (!(c === 0 || CHR_SEA[c])) return false; try { closeSheet(); } catch (e) {} return !!chrPlay(fmChapter(c, ed)); }
/* the outcome this server lived, from the Seal Ledger; null when the chapter has not ended here */
function fmChOut(c) { try { const D = fmChD(c), s0 = finLast(D.gk, now()); if (s0 == null) return null; const o = finOutcome(D.gk, s0); return o === "held" ? "held" : o === "cracked" ? "cracked" : null; } catch (e) { return null; } }
setTimeout(() => { try { const l0 = labAllHTML; labAllHTML = function (T) { const rows = []; for (let c = 0; c <= 9; c++) { const D = fmChD(c); if (!D) continue; rows.push(`<div class="strow"><div style="flex:1;min-width:0"><b>🎬 Chapter ${c + 1} · ${esc(D.nm)}</b><div class="note">${esc(D.sea)} · about 3½ min</div></div><button class="btn ghost" data-act="fmChLab" data-k="${c}:held">▶ Held</button><button class="btn ghost" data-act="fmChLab" data-k="${c}:cracked">▶ Cracked</button></div>`); }
      return `<h2 class="sec">The Ten Seals · chapter films</h2><div class="strows">${rows.join("")}</div>` + l0(T); }; } catch (e) {}
  ACT.fmChLab = d => { if (!duelOwner()) return; const [c, e] = String(d.k || "0:held").split(":"); fmChPlay(+c, e); }; }, 0);
