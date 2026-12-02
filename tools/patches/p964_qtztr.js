/* ---------- v964 Quetzalcoatl's transformation (owner: "Does he have a transformation? He should", then "Build it all") ----------
   The Abyssal Tempest's fight now opens as the Arbiter's does: the Radiant Storm is there first, coiled and burning blue; its lightning
   turns violet and a corruption runs over it (the light on it reddens to molten orange, violet light from behind), the storm gathers,
   ember sparks tear off its feathers, bronze arcs close round it like gear rings, then a roar and a white-violet flash, and out of it
   uncoils the Abyssal Tempest. */
const QTZ_TR = [4.2, 5.6]; /* after the title card: the Radiant Storm until 4.2 s, the Abyssal Tempest uncoiling until 5.6 s */
function qtzLights(c) { const S = PNR.sc; if (!S) return; let L = PNR.qtzL;
  if (c <= 0) { if (L) { L.forEach(l => S.remove(l)); PNR.qtzL = null; } return; }
  if (!L) { L = PNR.qtzL = [new TH.PointLight(0xff5a1e, 0, 40), new TH.DirectionalLight(0x9a40ff, 0)]; L[0].position.set(0, -2.5, 4.5); L[1].position.set(-2, 3, -6); L.forEach(l => S.add(l)); }
  L[0].intensity = 5 * c; L[1].intensity = 3 * c; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) {
    const tr = k === "pn_qtzf" && b && b.r && !b.noTr && T < QTZ_TR[0];
    if (!tr) { if (PNR.qtzL) qtzLights(0); PNR.qtzCor = 0; if (k === "pn_qtzf" && b && b.r && !b.noTr && T < QTZ_TR[1]) PNR.qtzUn = pnSm((T - QTZ_TR[0]) / (QTZ_TR[1] - QTZ_TR[0])); else PNR.qtzUn = 1; return l0(k, t, T, b); }
    pnPupLoad("pn_qtzf"); const c = pnSm((T - 1.4) / 2.6); PNR.qtzCor = c; qtzLights(c);
    const r = l0("pn_qtz", t, T, b); if (PN_FILL.pn_qtz) PN_FILL.pn_qtzf = PN_FILL.pn_qtz; return r; }; }
/* the body answers: as the corruption takes it, the Radiant Storm rears and draws its head back (a held wind-up); out of the flash the
   Abyssal Tempest uncoils, its jaws wide */
{ const q0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, k) => { const c = PNR.qtzCor || 0, un = PNR.qtzUn == null ? 1 : PNR.qtzUn;
    if (c > 0) a = Object.assign({}, a, { wu: Math.max(a.wu || 0, c * .9) }); else if (un < 1) a = Object.assign({}, a, { st: Math.max(a.st || 0, Math.sin(Math.PI * un) * .8) });
    q0(J, s, a, k); }; PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz; }
/* over the live Titan: the storm turning */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    if (!r || !q || q.k !== "pn_qtzf" || !b || !b.r || b.noTr || T > QTZ_TR[1] + 1) return r;
    try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), X = cx, Y = cy, lo = b.lowFx, gl = (c, x, y, rr, al) => { ctx.globalAlpha = clamp(al, 0, 1); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
      const bu = clamp((T - 1.4) / 2.6, 0, 1) * (T < QTZ_TR[0] ? 1 : Math.max(0, 1 - (T - QTZ_TR[0]) / 1.4)), fl = T > QTZ_TR[0] - .35 ? Math.max(0, 1 - Math.abs(T - QTZ_TR[0]) / .5) : 0;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      gl("rgba(150,60,255,1)", X, Y, L * (.5 + .4 * bu), .22 * bu); gl("rgba(255,90,30,1)", X, Y + L * .12, L * (.3 + .3 * bu), .14 * bu * bu);
      /* the lightning turning violet: jagged bolts striking in toward it from the storm, flickering */
      if (bu > .05) { const fr = Math.floor(t / 85), n = lo ? 3 : 7; ctx.lineCap = "round";
        for (let j = 0; j < n; j++) { const h = x => { const v = Math.sin((fr * 31 + j * 17 + x) * 12.9898) * 43758.5453; return v - Math.floor(v); }; if (h(1) > .35 + .5 * bu) continue;
          const a0 = h(2) * TAU, R0 = L * (.75 + .3 * h(3)), R1 = L * (.12 + .15 * h(4)); let px = X + Math.cos(a0) * R0, py = Y + Math.sin(a0) * R0 * .55; ctx.beginPath(); ctx.moveTo(px, py);
          for (let m = 1; m <= 8; m++) { const u = m / 8, rr = R0 + (R1 - R0) * u, aa = a0 + (h(10 + m) - .5) * .35; px = X + Math.cos(aa) * rr; py = Y + Math.sin(aa) * rr * .55; ctx.lineTo(px, py); }
          ctx.globalAlpha = .9 * bu; ctx.strokeStyle = "rgba(190,120,255,1)"; ctx.lineWidth = Math.max(1.5, L * .012); ctx.stroke(); ctx.globalAlpha = .7 * bu; ctx.strokeStyle = "rgba(255,240,255,1)"; ctx.lineWidth = Math.max(.8, L * .004); ctx.stroke(); } }
      /* bronze arcs closing round it, as the gear rings will */
      if (bu > .2) { ctx.globalAlpha = .55 * bu; ctx.strokeStyle = "rgba(255,170,70,1)"; ctx.lineWidth = Math.max(1.5, L * .01);
        for (let j = 0; j < 3; j++) { const R = L * (.62 + j * .16) * (1.25 - .25 * bu), a = t * .0004 * (j % 2 ? -1 : 1) + j * 2.1; ctx.beginPath(); ctx.ellipse(X, Y, R, R * .55, 0, a, a + 1.2 + bu * 1.6); ctx.stroke(); } }
      /* ember sparks tearing off its feathers */
      if (!lo) for (let j = 0; j < 50; j++) { const u = ((t * .00035 + j * .617) % 1), ex = X + Math.sin(j * 12.9898) * L * .7, ey = Y + L * .35 - u * L * 1.1; gl(j % 3 ? "rgba(255,120,40,1)" : "rgba(210,140,255,1)", ex + Math.sin(t * .002 + j) * L * .05, ey, L * (.007 + .01 * bu), (1 - u) * bu * .85); }
      /* the flash: it becomes the Abyssal Tempest */
      if (fl > 0) { gl("rgba(255,235,255,1)", X, Y, L * (.3 + .5 * fl), fl * .75); gl("rgba(160,70,255,1)", X, Y, L * 1.0, fl * .45);
        ctx.globalAlpha = fl * .8; ctx.strokeStyle = "rgba(230,190,255,1)"; ctx.lineWidth = Math.max(2, L * .02 * fl); const e = 1 - fl; ctx.beginPath(); ctx.ellipse(X, Y, L * (.3 + 1.1 * e), L * (.17 + .6 * e), 0, 0, TAU); ctx.stroke();
        if (!b.qtzTrF) { b.qtzTrF = 1; b.shake = Math.max(b.shake || 0, 26); b.flash = Math.max(b.flash || 0, .5); b.slowUntil = Math.max(b.slowUntil || 0, t + 1500); try { SFX.blast && SFX.blast(2.6, 0); levRoar(); } catch (e) {} } }
      ctx.restore(); } catch (e) {}
    return r; }; }
