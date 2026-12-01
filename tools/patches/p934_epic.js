/* ---------- v934 the Titans and Anima fight like super bosses: full-screen moves, and the moments of an end-game fight ----------
   Owner: "remaster all the new titans attacks to come across screen and be super unique, i want these to be heartpounding experiences
   ... more like the other super boss fights, anima i want him to be even better ... so it feels like a real end game fight".
   1. Each of the 13 Titan forms, and Anima (his judge half and his beast half), now has its own run of the super bosses' full-screen
      moves (BMV: falling stars, sweeping halo beams, seals that slam down as pillars, the falling sun, gates, orreries, lance stars,
      tidal waves, serpent strikes...) fired on its real volleys, with ships bursting where they hit, the screen shaking, slow motion
      and sound, plus a signature move twice a fight. Each move's name flashes as it lands (the Titan's own ability names).
   2. The fight has an arc: a title card as it opens (the boss's name rising out of a gold glyph circle; for Anima his chains), two
      turning points (the Titan enrages, the last stand; Anima's chains strain, then he breaks free in a storm of shattered links), and
      a finale: the boss falls in a gold-white burst, or the fleet breaks. */
const PN_BMV = { pn_sol: [["rain", "sun", "lances"], "nova"], pn_ves: [["halo", "gate", "orrery"], "shards"], pn_nex: [["serpents", "wave", "orrery"], "nova"], pn_xer: [["rain", "gate", "orrery"], "shards"],
  pn_aur: [["rain", "lances", "seals"], "wheel"], pn_aurs: [["seals", "halo", "throw"], "wheel"], pn_shv: [["rain", "halo", "seals"], "nova"], pn_shvf: [["rain", "crush", "gate"], "nova"], pn_qtz: [["lances", "wave", "rain"], "sun"],
  pn_qtzf: [["lances", "wave", "gate"], "nova"], pn_tha: [["wave", "serpents", "orrery"], "nova"], pn_ifx: [["halo", "rain", "sun"], "nova"], pn_ifxf: [["rain", "serpents", "crush"], "nova"] };
const BMV_NM = {};
for (const k in PN_BMV) { const F = PN_FX[k], [seq, sig] = PN_BMV[k]; BMV[k] = { col: F[2], seq, sig }; BMV_NM[k] = {}; seq.forEach((a, i) => BMV_NM[k][a] = F[3][i][0]); BMV_NM[k][sig] = F[3][3][0]; }
BMV.anU = { col: "255,212,122", seq: ["seals", "halo", "rain", "lances", "throw"], sig: "wheel" }; BMV_NM.anU = { seals: "Glyph Prison", halo: "Halo Lance", rain: "Judgment Rain", lances: "Crown Lances", throw: "Ring of Ages", wheel: "The Wheel of Eternity" };
BMV.anI = { col: "255,122,58", seq: ["crush", "serpents", "shards", "wave"], sig: "nova" }; BMV_NM.anI = { crush: "Chain Crush", serpents: "Chained Fury", shards: "Shattered Bonds", wave: "Dimensional Roar", nova: "The Dimensional Scream" };
const epicKey = b => { const m = b && b.r && b.r.mon; if (!m) return null; if (BMV[m] && PN_FX[m]) return m; if (AN_M[m] && m !== "ancond" && !AN_SHIPS[m] && !/^anc(frig|dest|crui|carr|drea)$/.test(m)) return /inf/.test(m) ? "anI" : "anU"; return null; };
{ const k0 = bmvKey; bmvKey = b => k0(b) || epicKey(b); }
/* these fights have no super side (a Titan's escorts fight as their own squads), so the moves borrow the defender side while they run */
{ const a0 = bmvAdd; bmvAdd = (b, v) => { if (b.superSide || !epicKey(b)) return a0(b, v); b.superSide = "d"; try { a0(b, v); } finally { b.superSide = null; } }; }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { if (b.superSide || !epicKey(b)) return d0(ctx, b, scr, T, W, H, d, lo, t); const P = b.pnb, src = P && P.src;
    b.scC = src ? { x: src.x, y: src.y } : { x: W / 2, y: H * .26 }; if (!b.wbBox || b.wbBox.ep) b.wbBox = { cx: b.scC.x, cy: b.scC.y, aw: W * .7, ah: W * .42, ep: 1 };
    b.superSide = "d"; try { d0(ctx, b, scr, T, W, H, d, lo, t); } finally { b.superSide = null; } }; }
/* the arc of the fight, drawn over everything */
function epicDraw(ctx, b, scr, T, W, H, d, lo, t) { const k = epicKey(b); if (!k || !b.Q) return; const P = BMV[k], C = a => `rgba(${P.col},${a})`, an = k === "anU" || k === "anI", E = b.epic || (b.epic = { ph: 0 }), end = b.end || 30;
  const name = (b.r.dName || (AL[b.r.mon] || {}).n || "").split(" · ")[0], sub = an ? "THE NEVERENDING PUNISHMENT" : "FIRSTBORN TITAN";
  const txt = (s, y, px, a, glow, col) => { ctx.save(); ctx.globalAlpha = a; ctx.textAlign = "center"; ctx.font = `800 ${Math.round(px * d)}px system-ui,sans-serif`; const tw = ctx.measureText(s).width, ph = px * d; ctx.fillStyle = "rgba(4,2,12,.5)"; ctx.fillRect(W / 2 - tw / 2 - 12 * d, y - ph * .95, tw + 24 * d, ph * 1.3); /* a dark band so it reads over the paintings */ ctx.shadowColor = glow; ctx.shadowBlur = 18 * d; ctx.fillStyle = col || "#fff"; ctx.fillText(s, W / 2, y); ctx.restore(); };
  const ring = (x, y, r, a, lw) => { ctx.globalAlpha = a; ctx.strokeStyle = C(1); ctx.lineWidth = lw * d; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); };
  ctx.save();
  /* 1. the title card */
  if (T < 3.2) { const u = T / 3.2, a = Math.min(1, u * 4, (1 - u) * 3);
    ctx.globalAlpha = .55 * a; const vg = ctx.createRadialGradient(W / 2, H * .4, W * .2, W / 2, H * .4, Math.max(W, H) * .8); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,1)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter"; const R0 = W * (.18 + .25 * Math.min(1, u * 1.6)); ring(W / 2, H * .4, R0, .8 * a, 2.5); ring(W / 2, H * .4, R0 * .82, .5 * a, 1.2);
    for (let i = 0; i < 24; i++) { const g = i / 24 * TAU + T * .25; ctx.globalAlpha = .7 * a; ctx.fillStyle = C(1); ctx.fillRect(W / 2 + Math.cos(g) * R0 * .91 - 2 * d, H * .4 + Math.sin(g) * R0 * .91 - 2 * d, 4 * d, 4 * d); }
    if (an) for (let i = 0; i < 4; i++) { const y = H * (.22 + i * .12), k2 = clamp((u - .45) / .2, 0, 1); ctx.globalAlpha = .7 * a; ctx.strokeStyle = "rgba(255,200,96,1)"; ctx.lineWidth = 3 * d; ctx.setLineDash([10 * d, 6 * d]); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W / 2 - k2 * 40 * d, y + (i % 2 ? 10 : -10) * d); ctx.moveTo(W, y); ctx.lineTo(W / 2 + k2 * 40 * d, y + (i % 2 ? -10 : 10) * d); ctx.stroke(); ctx.setLineDash([]); }
    ctx.globalCompositeOperation = "source-over"; txt(sub, H * .4 - 26 * d, 11, a * .9, C(1), "rgba(" + P.col + ",1)"); txt(name.toUpperCase(), H * .4 + 8 * d, name.length > 18 ? 20 : 26, a, C(1)); }
  /* 2. the turning points */
  const TP = an ? [["THE CHAINS STRAIN", "His prison groans under the weight of him"], ["HE BREAKS FREE", "Every chain shatters at once"]] : [["IT GROWS ENRAGED", "The Titan's power surges"], ["THE LAST STAND", "It throws everything it has left"]];
  [.36, .68].forEach((f, j) => { const t0 = end * f, e = T - t0; if (e < 0 || e > 2.6) return; if (E.ph < j + 1) { E.ph = j + 1; b.shake = Math.max(b.shake || 0, (16 + j * 8) * d); b.flash = Math.max(b.flash || 0, .35 + j * .2); b.slowUntil = Math.max(b.slowUntil || 0, t + 1400); try { SFX.blast && SFX.blast(2.4, 0); } catch (x) {} }
    const a = Math.min(1, e / .25, (2.6 - e) / .6); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .35 * a * (1 - e / 2.6); ctx.fillStyle = C(1); ctx.fillRect(0, H * .44, W, 3 * d);
    if (an && j === 1) for (let i = 0; i < 40; i++) { const rs = Math.sin(i * 12.9898) * 43758.5453 % 1, a2 = i / 40 * TAU, dist = e * (120 + 200 * Math.abs(rs)) * d, x = W / 2 + Math.cos(a2) * dist, y = H * .3 + Math.sin(a2) * dist * .7; ctx.globalAlpha = a * (1 - e / 2.6); ctx.strokeStyle = "rgba(255,200,96,1)"; ctx.lineWidth = 2.5 * d; ctx.beginPath(); ctx.ellipse(x, y, 7 * d, 4 * d, a2 + e * 3, 0, TAU); ctx.stroke(); }
    ctx.globalCompositeOperation = "source-over"; txt(TP[j][0], H * .44 - 4 * d, 22, a, C(1)); txt(TP[j][1], H * .44 + 16 * d, 11, a * .85, C(1), "rgba(" + P.col + ",1)"); });
  /* 3. the finale */
  let dl = 0, al = 0; b.Q.forEach((q, i) => { if (!q) return; if (q.side === "d") dl += b.n[i] > 0 ? 1 : 0; else al += b.n[i] > 0 ? 1 : 0; });
  if (!E.fin && T > 1 && (dl === 0 || al === 0)) { E.fin = T; E.win = dl === 0; if (E.win) { b.shake = Math.max(b.shake || 0, 26 * d); b.flash = Math.max(b.flash || 0, .7); b.slowUntil = Math.max(b.slowUntil || 0, t + 2200); try { SFX.megaBeam && SFX.megaBeam(0); } catch (x) {} } }
  if (E.fin) { const e = T - E.fin; if (e < 4) { const a = Math.min(1, e / .3, (4 - e) / .8), src = (b.pnb && b.pnb.src) || { x: W / 2, y: H * .28 };
    if (E.win) { ctx.globalCompositeOperation = "lighter"; const k2 = Math.min(1, e / 1.2); ctx.globalAlpha = (1 - k2) * .9; ctx.drawImage(glowSprite("rgba(255,255,255,1)"), src.x - W * k2, src.y - W * k2, W * 2 * k2, W * 2 * k2); ring(src.x, src.y, Math.hypot(W, H) * k2, (1 - k2) * .9, 10 * (1 - k2) + 2);
      ctx.globalCompositeOperation = "source-over"; txt(an ? "ANIMA FALLS BACK INTO THE DARK" : `${name.split(",")[0].toUpperCase()} FALLS`, H * .44, an ? 18 : 24, a, C(1)); }
    else { ctx.globalCompositeOperation = "source-over"; txt("THE FLEET IS BROKEN", H * .44, 22, a, "rgba(255,60,60,1)"); } } }
  /* 4. each move's name as it lands */
  const nm = BMV_NM[k]; if (nm) for (const m of b.bmA || []) { const e = T - m.t0; if (e < 0 || e > 1.6 || !nm[m.a]) continue; const a = Math.min(1, e / .15, (1.6 - e) / .4); txt((m.sig ? "✦ " : "⚠ ") + nm[m.a].toUpperCase(), H * .17, m.sig ? 19 : 15, a, C(1)); }
  ctx.restore(); }
/* a Titan's old four scheduled strikes give way to these moves (its component flares and second-form reveal stay) */
