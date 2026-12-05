/* ---------- v1029 Anima's eye (owner, circling it on the Celestial Crown fight: "Animas eye"). On the sealed form's painting the eye in
   the crown is only a few pixels of smudged white at battle zoom. A living eye is drawn over it, fixed to the painting: a dark almond
   socket, a violet-white iris that breathes slowly, a slit pupil and a glint. Slow, so it watches rather than flickers. ---------- */
const AN_EYE = { sup: [.516, .149, .034] };
function anEyeDraw(ctx, Pl, f, a, t, d) { const E = AN_EYE[f]; if (!E || !Pl || !Pl.img || a <= 0) return; const x = Pl.cx - Pl.bw / 2 + E[0] * Pl.bw, y = Pl.cy - Pl.bh / 2 + E[1] * Pl.bh, w = E[2] * Pl.bw, h = w * .46, br = .5 + .5 * Math.sin(t * .00055), lk = Math.sin(t * .00021) * w * .08;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-.32);
  const almond = () => { ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h, w / 2, 0); ctx.quadraticCurveTo(0, h * .95, -w / 2, 0); ctx.closePath(); };
  /* the socket and the lid's gold rim */
  almond(); ctx.fillStyle = "rgba(14,8,26,.94)"; ctx.fill(); ctx.lineWidth = Math.max(1, w * .06); ctx.strokeStyle = "rgba(255,206,120,.85)"; ctx.stroke();
  ctx.save(); almond(); ctx.clip();
  const ir = h * .78, g = ctx.createRadialGradient(lk, 0, 0, lk, 0, ir); g.addColorStop(0, `rgba(255,250,255,${.95})`); g.addColorStop(.28, `rgba(214,170,255,${.9})`); g.addColorStop(.7, `rgba(120,70,220,${.85})`); g.addColorStop(1, "rgba(40,16,90,.9)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lk, 0, ir, 0, TAU); ctx.fill();
  ctx.fillStyle = "rgba(8,2,18,.95)"; ctx.beginPath(); ctx.ellipse(lk, 0, ir * .14, ir * .72, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(lk - ir * .32, -ir * .3, ir * .14, 0, TAU); ctx.fill(); ctx.restore();
  /* the glow it casts, breathing */
  ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a * (.35 + .35 * br); ctx.drawImage(glowSprite("rgba(190,140,255,1)"), lk - w * 1.1, -w * 1.1, w * 2.2, w * 2.2); ctx.restore(); }
setTimeout(() => { try { const b0 = anBack; anBack = function (ctx, b, W, H, t, T, d, lo) { b0.apply(this, arguments); try { const A = anbInit(b); if (!A || !A.pl) return; for (const [f, Pl, a] of A.pl) anEyeDraw(ctx, Pl, f, (A.fade == null ? 1 : A.fade) * a, t, d); } catch (e) {} }; } catch (e) {} }, 0);
