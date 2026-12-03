/* ---------- v989 the super bosses, Omega, the Titans and Anima strike in their element too (owner: "focus on all bosses and titans battle
   attack animations… elemental energies… emissions, thermals… deadly and heart poundingly addictive") ----------
   Their moves are drawn one by one already; on top of every move now: the boss gathers its element before it strikes (energy streaming
   inward round a growing core at its body), lets it go in a burst, and while the move runs its body gives the element off: heat and
   flames rising off a fire boss, bubbles and dripping water, frost mist and falling snow, static crawling over it, space dragged into a
   void boss, spores and leaves, glitter and rays. Signature moves tint the whole screen in the element. Vaelith (the sun, halos and
   orreries) is light and Medusara (serpents, the petrifying gaze) is nature. */
Object.assign(EFX_EL, { vae: "light", med: "nature" });
function efxCharge(ctx, b, el, cx, cy, q, W, d, lo, dt, t, sc) { const R = (a, c) => a + Math.random() * (c - a), [C1, C2] = EFX_COL[el] || EFX_COL.void, rr = (14 + 46 * q) * d * sc,
    col = el === "prism" ? () => EFX_COL[["fire", "ice", "water", "storm", "nature", "light"][(Math.random() * 6) | 0]][0] : () => Math.random() < .5 ? C1 : C2, rate = (n, fn) => { let m = n * dt * (lo ? .45 : 1); while (m > 0) { if (m >= 1 || Math.random() < m) fn(); m -= 1; } },
    glow = (x, y, r, c, a) => { ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  rate(90, () => { const a = R(0, TAU), r0 = W * R(.14, .26) * sc, v = r0 / R(.25, .4); efxP(b, { k: el === "ice" ? "shard" : el === "nature" ? "leaf" : el === "water" ? "bubble" : "suck", x: cx + Math.cos(a) * r0, y: cy + Math.sin(a) * r0, vx: -Math.cos(a) * v, vy: -Math.sin(a) * v, life: r0 / v * .95, s: R(2, 4) * d, r: a, vr: R(-6, 6), c: col() }); });
  if (el === "void") { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .85 * q; ctx.fillStyle = "rgba(6,0,14,1)"; ctx.beginPath(); ctx.arc(cx, cy, rr * .45, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = `rgba(${C1},1)`; ctx.lineWidth = 3 * d; ctx.globalAlpha = q; ctx.beginPath(); ctx.arc(cx, cy, rr * .5, 0, TAU); ctx.stroke(); }
  else glow(cx, cy, rr, `rgba(${C1},1)`, .5 + .5 * q);
  glow(cx, cy, rr * .4, "#ffffff", .7 * q);
  if (el === "storm" || el === "prism") rate(40, () => efxP(b, { k: "arc", x: cx, y: cy, life: R(.08, .18), s: rr * R(.8, 1.5), r: R(0, TAU), c: C2 }));
  if (el === "fire") rate(30, () => efxP(b, { k: "flame", x: cx + R(-1, 1) * rr * .4, y: cy + R(-1, 1) * rr * .3, vy: -R(30, 70) * d, life: R(.3, .5), s: R(5, 9) * d }));
  if (el === "ice") { ctx.strokeStyle = `rgba(${C2},1)`; ctx.lineWidth = 1.6 * d; ctx.globalAlpha = q; ctx.beginPath(); for (let j = 0; j < 6; j++) { const a = j * TAU / 6 + t * .0008, L = rr * 1.1; ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); for (const s of [-1, 1]) { ctx.moveTo(cx + Math.cos(a) * L * .6, cy + Math.sin(a) * L * .6); ctx.lineTo(cx + Math.cos(a) * L * .6 + Math.cos(a + s * .7) * L * .25, cy + Math.sin(a) * L * .6 + Math.sin(a + s * .7) * L * .25); } } ctx.stroke(); }
  if (el === "water" || el === "light" || el === "nature") { ctx.strokeStyle = `rgba(${C2},1)`; ctx.lineWidth = 2 * d; ctx.globalAlpha = .7 * q; ctx.beginPath(); ctx.ellipse(cx, cy, rr * 1.1, rr * .8, t * .002, 0, TAU); ctx.stroke(); } }
/* what the body gives off while it attacks */
function efxAura(b, el, B, e, d, lo, dt) { const R = (a, c) => a + Math.random() * (c - a), [C1, C2] = EFX_COL[el] || EFX_COL.void, pt = () => { const a = R(0, TAU), r = Math.sqrt(Math.random()); return [B.cx + Math.cos(a) * r * B.aw * .42, B.cy + Math.sin(a) * r * B.ah * .5]; };
  let m = 70 * e * dt * (lo ? .4 : 1); while (m > 0) { if (m >= 1 || Math.random() < m) { const [x, y] = pt();
    switch (el) {
      case "fire": efxP(b, Math.random() < .3 ? { k: "flame", x, y, vy: -R(40, 90) * d, life: R(.5, .9), s: R(6, 11) * d } : Math.random() < .5 ? { k: "heat", x, y, life: R(.6, 1), s: R(10, 20) * d, c: C1 } : { k: "ember", x, y, vx: R(-15, 15) * d, vy: -R(40, 100) * d, life: R(.8, 1.6), s: R(1.3, 2.4) * d, c: Math.random() < .5 ? C1 : C2 }); break;
      case "water": efxP(b, Math.random() < .6 ? { k: "bubble", x, y, vx: R(-6, 6) * d, vy: -R(15, 45) * d, life: R(.9, 1.6), s: R(2, 6) * d, c: C2 } : { k: "drop", x, y, vy: R(10, 40) * d, g: 260 * d, life: R(.6, 1), s: R(1.5, 2.6) * d, c: C2 }); break;
      case "ice": efxP(b, Math.random() < .5 ? { k: "mist", x, y, vx: R(-10, 10) * d, vy: R(5, 25) * d, life: R(1, 1.6), s: R(10, 18) * d, c: C1 } : { k: "snow", x, y, vx: R(-10, 10) * d, vy: R(20, 50) * d, life: R(1, 1.8), s: R(1, 2) * d, c: C2 }); break;
      case "storm": efxP(b, { k: "arc", x, y, life: R(.06, .16), s: R(14, 34) * d, r: R(0, TAU), c: C2 }); break;
      case "void": { const a = R(0, TAU), o = R(30, 70) * d; efxP(b, { k: "suck", x: x + Math.cos(a) * o, y: y + Math.sin(a) * o, vx: -Math.cos(a) * o * 3, vy: -Math.sin(a) * o * 3, life: .33, s: R(1.6, 3) * d, c: Math.random() < .5 ? C1 : "200,150,255" }); break; }
      case "nature": efxP(b, { k: Math.random() < .5 ? "leaf" : "glow", x, y, vx: R(-20, 20) * d, vy: R(-10, 25) * d, g: 15 * d, life: R(1, 1.8), s: R(1.6, 3) * d, r: R(0, 6), vr: R(-3, 3), c: Math.random() < .5 ? C1 : C2 }); break;
      default: efxP(b, { k: "star", x, y, vx: R(-10, 10) * d, vy: R(-20, 5) * d, life: R(.5, 1), s: R(3, 7) * d, c: el === "prism" ? EFX_COL[["fire", "ice", "water", "storm", "nature", "light"][(Math.random() * 6) | 0]][0] : C2 });
    } } m -= 1; } }
const EFX_DUR = () => typeof BMV_DUR !== "undefined" ? BMV_DUR : {};
function efxEpic(ctx, b, scr, T, W, H, d, lo, t) { if (b.superSide == null && !b.bmA) return; const A = b.bmA; if (!A || !A.length || !b.scC) return; const el = efxElOf(b); if (!el) return;
  const B = b.wbBox || { cx: b.scC.x, cy: b.scC.y, aw: W * .6, ah: W * .3 }, dt = clamp((t - (b.fxT || t)) / 1000, 0, .05), [C1] = EFX_COL[el] || EFX_COL.void, D = EFX_DUR(), sc = clamp(B.aw / (W * .6), .7, 1.4);
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (const m of A) { const dur = D[m.a] || (typeof anDur === "function" ? anDur(m.a) : 0) || 2.4, u = (T - m.t0) / dur; if (u < 0 || u > 1.02) continue;
    const ox = B.cx, oy = B.cy - B.ah * .05;
    if (u < .24) efxCharge(ctx, b, el, ox, oy, u / .24, W, d, lo, dt, t, sc * (m.sig ? 1.5 : 1));
    if (u >= .24 && !m.efxGo) { m.efxGo = 1; efxSpawn(b, el, ox, oy, m.sig ? 2.4 : 1.4, d, lo); }
    const e = Math.sin(clamp(u, 0, 1) * Math.PI); if (!lo) efxAura(b, el, B, e * (m.sig ? 1.6 : 1), d, lo, dt);
    if (m.sig && !lo) { const a = e * (el === "void" ? .34 : .22), g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.hypot(W, H) * .6);
      if (el === "void") { ctx.globalCompositeOperation = "source-over"; g.addColorStop(0, "rgba(10,0,24,0)"); g.addColorStop(1, `rgba(10,0,24,${a * 2})`); } else { g.addColorStop(0, `rgba(${C1},0)`); g.addColorStop(1, `rgba(${C1},${a})`); }
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter"; } }
  ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
{ const d1 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { try { efxEpic(ctx, b, scr, T, W, H, d, lo, t); } catch (e) {} return d1(ctx, b, scr, T, W, H, d, lo, t); }; }
