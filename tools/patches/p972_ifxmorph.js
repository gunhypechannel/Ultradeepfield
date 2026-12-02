/* ---------- v972 Ifryx's form cycle (owner: "maybe he attacks normal, morphs, attacks in second form after cycling through all his
   attacks maybe morph back or something better more cinemagraphiclly and visually engaging?" — then: keep his two fights, best experience)
   The Infernal Sovereign's fight is now the whole struggle of the flame: it opens as the Celestial Flame; the light cracks, molten fire
   bursts through and he erupts into the Infernal Sovereign and fights as it; part-way, the light trapped inside him fights back, gold
   pours out of the cracks, the black flame burns away and he strikes with his Celestial attacks (their own names and gold); then he
   tears back into the Infernal Sovereign for good and ends it with Infernal Cataclysm. The Celestial Flame's own fight keeps the reveal
   for later: when the dark under the light is called out, black flame licks over him and the Sovereign shows through for a heartbeat. */
const IFX_BU = 1.6, IFX_ST = 1.4; /* the build-up before a flash, and the settle after it */
/* the flashes in the Sovereign's fight: into the Sovereign after the title card, back into the light, and into the Sovereign for good, each
   form given room for at least one full attack; a fight too short for that keeps just the first */
const IFX_F = b => { const E = (b && b.end) || 21.5, F2 = Math.max(4.2 + IFX_ST + 3.4 + IFX_BU, E * .4), F3 = Math.max(F2 + IFX_ST + 3.4 + IFX_BU, E * .64);
  return F3 + IFX_ST + 1.5 <= E ? [4.2, F2, F3] : [4.2]; };
function ifxOn(b) { return !!(b && b.r && b.r.mon === "pn_ifxf" && !b.noTr); }
function ifxTz(b) { return !!(b && b.r && b.r.mon === "pn_ifx" && !b.noTr); }
/* which form stands at T: celestial ("c") before the first flash and between the second and the third */
function ifxForm(b, T) { const F = IFX_F(b); return T < F[0] || (F.length > 2 && T >= F[1] && T < F[2]) ? "c" : "i"; }
/* where T sits against the flashes: j the flash, u -1..0 building, 0..1 settling */
function ifxNear(b, T) { const F = IFX_F(b); for (let j = 0; j < F.length; j++) { const d = T - F[j]; if (d > -IFX_BU && d < IFX_ST) return { j, u: d < 0 ? d / IFX_BU : d / IFX_ST, d }; } return null; }
const IFX_TZ = b => ((b && b.end) || 21.5) * .68 + .9; /* the teaser in the Celestial Flame's fight, just after the warning is spoken */
function ifxLights(r, g, al) { const S = PNR.sc; if (!S) return; let L = PNR.ifxL;
  if (al <= 0) { if (L) { L.forEach(l => S.remove(l)); PNR.ifxL = null; } return; }
  if (!L) { L = PNR.ifxL = [new TH.PointLight(0xffffff, 0, 40), new TH.DirectionalLight(0xffffff, 0)]; L[0].position.set(1.5, -1, 5); L[1].position.set(-2, 4, -6); L.forEach(l => S.add(l)); }
  L[0].color.setHex(r); L[1].color.setHex(g); L[0].intensity = 6 * al; L[1].intensity = 3.5 * al; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) {
    PNR.ifxWu = 0; PNR.ifxSt = 0;
    if (k === "pn_ifxf" && ifxOn(b)) { const n = ifxNear(b, T), f = ifxForm(b, T); let al = 0, rc = 0xff5a1e, gc = 0xff2a10;
      if (n) { if (n.d < 0) { PNR.ifxWu = pnSm(1 + n.u) * .95; al = pnSm(1 + n.u); } else { PNR.ifxSt = Math.sin(Math.PI * n.u) * .85; al = 1 - n.u; } if (n.j === 1) { rc = 0xffd890; gc = 0xfff0c0; } }
      ifxLights(rc, gc, al);
      if (f === "c") { pnPupLoad("pn_ifx"); if (!PN_PUPD[PN_PUP.pn_ifx]) return l0(k, t, T, b); if (!PNR.ifxF0 && PN_FILL.pn_ifxf) PNR.ifxF0 = PN_FILL.pn_ifxf;
        const r = l0("pn_ifx", t, T, b); if (PN_FILL.pn_ifx) PN_FILL.pn_ifxf = PN_FILL.pn_ifx; return r; }
      if (PNR.ifxF0) { PN_FILL.pn_ifxf = PNR.ifxF0; PNR.ifxF0 = null; }
      return l0(k, t, T, b); }
    if (k === "pn_ifx" && ifxTz(b)) { const d = T - IFX_TZ(b);
      if (d > -.8 && d < 1.6) { ifxLights(0xff3a10, 0x800818, Math.max(0, 1 - Math.abs(d - .3) / 1.2)); PNR.ifxWu = Math.max(0, 1 - Math.abs(d - .25) / .9) * .5;
        /* the Sovereign shows through twice, a heartbeat each */
        if ((d > .18 && d < .3) || (d > .5 && d < .58)) { pnPupLoad("pn_ifxf"); if (PN_PUPD[PN_PUP.pn_ifxf]) { const F0 = PN_FILL.pn_ifx, r = l0("pn_ifxf", t, T, b); if (F0) PN_FILL.pn_ifx = F0; return r; } } }
      else if (PNR.ifxL) ifxLights(0, 0, 0); return l0(k, t, T, b); }
    if (PNR.ifxL) ifxLights(0, 0, 0); if (PNR.ifxF0) { PN_FILL.pn_ifxf = PNR.ifxF0; PNR.ifxF0 = null; }
    return l0(k, t, T, b); }; }
/* the body answers: it hunches and draws in as the change builds (a held wind-up), and throws itself open out of the flash */
{ const q0 = PN_ANIM.ifx; PN_ANIM.ifx = (J, s, a, k) => { const w = PNR.ifxWu || 0, st = PNR.ifxSt || 0;
    if (w > 0 || st > 0) a = Object.assign({}, a, { wu: Math.max(a.wu || 0, w), st: Math.max(a.st || 0, st) }); q0(J, s, a, k); };
  PN_ANIM.ifx_r = PN_ANIM.ifx_f = PN_ANIM.ifx; }
/* his moves follow the form he is in: none start while he is changing, and in the light he strikes with the Celestial Flame's own */
{ const a0 = bmvAdd; bmvAdd = (b, v) => {
    if (ifxOn(b) && ifxNear(b, v.t)) return;
    if (ifxTz(b) && Math.abs(v.t - IFX_TZ(b)) < 1.2) return;
    /* his signature strikes are the Sovereign's: none while he stands in the light, so the last comes once he has torn back for good */
    const A = b.bmA, n0 = A ? A.length : 0, hold = ifxOn(b) && ifxForm(b, v.t) === "c", E0 = b.end; if (hold) b.end = 1e9; try { a0(b, v); } finally { if (hold) b.end = E0; } const B = b.bmA;
    if (!ifxOn(b) || !B || B.length === n0) return; const m = B[B.length - 1]; if (m.sig) return;
    /* each form works through its own attacks in turn, picking up where it left off when he changes back */
    if (ifxForm(b, m.t0) === "c") { const P = BMV.pn_ifx, c = b.ifxCc = (b.ifxCc || 0) + 1; m.a = P.seq[(c - 1) % P.seq.length]; m.nm = BMV_NM.pn_ifx[m.a]; m.cel = 1; }
    else { const P = BMV.pn_ifxf, c = b.ifxIc = (b.ifxIc || 0) + 1; m.a = P.seq[(c - 1) % P.seq.length]; } }; }
/* in the light, his strikes burn gold */
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { if (!ifxOn(b) || ifxForm(b, T) !== "c") return d0(ctx, b, scr, T, W, H, d, lo, t);
    const P = BMV.pn_ifxf, c0 = P.col; P.col = BMV.pn_ifx.col; try { return d0(ctx, b, scr, T, W, H, d, lo, t); } finally { P.col = c0; } }; }
/* over the live Titan: the change itself */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    if (!r || !q || !b) return r; const own = q.k === "pn_ifxf" && ifxOn(b), tz = q.k === "pn_ifx" && ifxTz(b); if (!own && !tz) return r;
    ctx.save(); try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), X = cx, Y = cy, lo = b.lowFx, gl = (c, x, y, rr, al) => { if (al <= 0) return; ctx.globalAlpha = clamp(al, 0, 1); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
      const H1 = (a, x) => { const v = Math.sin(a * 127.1 + x * 311.7) * 43758.5453; return v - Math.floor(v); };
      /* molten cracks: jagged seams spreading out over the body from the core */
      const cracks = (amt, cA, cB, seed) => { if (amt <= 0) return; ctx.lineCap = "round"; const n = lo ? 6 : 11;
        for (let j = 0; j < n; j++) { const a0 = H1(seed, j) * TAU, len = L * (.18 + .38 * H1(seed + 1, j)) * Math.min(1, amt * 1.4); let px = X + L * .04, py = Y - L * .02; ctx.beginPath(); ctx.moveTo(px, py);
          for (let m = 1; m <= 6; m++) { const aa = a0 + (H1(seed + 2, j * 7 + m) - .5) * .9; px += Math.cos(aa) * len / 6; py += Math.sin(aa) * len / 6 * .9; ctx.lineTo(px, py); }
          ctx.globalAlpha = clamp(amt, 0, 1) * .9; ctx.strokeStyle = cA; ctx.lineWidth = Math.max(2, L * .016); ctx.stroke(); ctx.strokeStyle = cB; ctx.lineWidth = Math.max(1, L * .005); ctx.stroke(); } };
      /* rising fire: embers (or motes of light) streaming up off him */
      const rise = (amt, c1, c2, n, sp) => { if (amt <= 0 || lo) return; for (let j = 0; j < n; j++) { const u = ((t * sp + j * .617) % 1), ex = X + (H1(9, j) - .5) * L * 1.1, ey = Y + L * .45 - u * L * 1.3;
          gl(j % 3 ? c1 : c2, ex + Math.sin(t * .002 + j) * L * .05, ey, L * (.008 + .012 * amt), (1 - u) * amt * .9); } };
      /* black flame: dark tongues licking up over him (drawn over, not added) */
      const dark = (amt, up) => { if (amt <= 0) return; ctx.save(); ctx.globalCompositeOperation = "source-over"; const n = lo ? 8 : 18;
        for (let j = 0; j < n; j++) { const u = ((t * .0005 + j * .381) % 1), ex = X + (H1(4, j) - .5) * L * .9 + Math.sin(t * .003 + j) * L * .04, ey = Y + L * .35 - u * L * (.9 + .5 * up), rr = L * (.06 + .07 * H1(5, j)) * (1 - u * .6);
          const g = ctx.createRadialGradient(ex, ey, 0, ex, ey, rr); g.addColorStop(0, "rgba(14,2,6,.85)"); g.addColorStop(.6, "rgba(40,4,10,.45)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.globalAlpha = clamp(amt * (1 - u), 0, 1); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, rr, 0, TAU); ctx.fill(); }
        ctx.restore(); };
      /* light pouring out: shafts of gold from the core */
      const rays = (amt) => { if (amt <= 0) return; const n = lo ? 7 : 14; for (let j = 0; j < n; j++) { const a = j / n * TAU + t * .00012 + H1(6, j) * .3, R = L * (.6 + .5 * H1(7, j)) * (.5 + .5 * amt), w = .05 + .05 * H1(8, j);
          const g = ctx.createLinearGradient(X, Y, X + Math.cos(a) * R, Y + Math.sin(a) * R); g.addColorStop(0, "rgba(255,250,220,.95)"); g.addColorStop(.4, "rgba(255,210,110,.55)"); g.addColorStop(1, "rgba(255,190,90,0)");
          ctx.globalAlpha = clamp(amt, 0, 1) * (.55 + .45 * Math.sin(t * .006 + j * 2.1)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(a - w) * R, Y + Math.sin(a - w) * R); ctx.lineTo(X + Math.cos(a + w) * R, Y + Math.sin(a + w) * R); ctx.closePath(); ctx.fill(); } };
      const ring = (c, e, al) => { ctx.globalAlpha = clamp(al, 0, 1); ctx.strokeStyle = c; ctx.lineWidth = Math.max(2, L * .022 * (1 - e)); ctx.beginPath(); ctx.ellipse(X, Y, L * (.25 + 1.3 * e), L * (.14 + .7 * e), 0, 0, TAU); ctx.stroke(); };
      const hit = (key, sh, fl, roar) => { if (b[key]) return; b[key] = 1; b.shake = Math.max(b.shake || 0, sh); b.flash = Math.max(b.flash || 0, fl); b.slowUntil = Math.max(b.slowUntil || 0, t + 1400); try { SFX.blast && SFX.blast(roar ? 2.6 : 1.8, 0); if (roar) levRoar(); } catch (e) {} };
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      if (own) { const n = ifxNear(b, T);
        /* the Sovereign's heat haze while he burns infernal, the soft halo while he stands in the light */
        if (ifxForm(b, T) === "i") gl("rgba(255,70,20,1)", X, Y + L * .1, L * .75, .1); else gl("rgba(255,215,130,1)", X, Y - L * .05, L * .8, .1);
        if (n) { const bu = n.d < 0 ? pnSm(1 + n.u) : 0, fl = Math.max(0, 1 - Math.abs(n.d) / .5), af = n.d >= 0 ? 1 - n.u : 0;
          if (n.j !== 1) { /* to the Infernal Sovereign: the light cracks, molten fire breaks through, black smoke boils off, he erupts */
            gl("rgba(255,240,200,1)", X, Y, L * (.35 + .3 * bu), .25 * bu); cracks(bu + af * .8, "rgba(255,90,20,1)", "rgba(255,230,150,1)", n.j * 13 + 3);
            rise(Math.max(bu, af), "rgba(255,110,30,1)", "rgba(255,200,90,1)", 60, .0005);
            if (n.d < 0 && n.u > -.55 && !lo) { const fr = Math.floor(t / 70); for (let j = 0; j < 5; j++) { if (H1(fr, j) > bu) continue; const a = H1(fr + 3, j) * TAU; ctx.globalAlpha = .7 * bu; ctx.strokeStyle = "rgba(255,120,40,1)"; ctx.lineWidth = Math.max(1.5, L * .01); ctx.beginPath(); ctx.moveTo(X, Y); let px = X, py = Y; for (let m = 1; m <= 6; m++) { const aa = a + (H1(fr + m, j) - .5) * .7; px += Math.cos(aa) * L * .09; py += Math.sin(aa) * L * .07; ctx.lineTo(px, py); } ctx.stroke(); } }
            if (fl > 0) { gl("rgba(255,245,230,1)", X, Y, L * (.3 + .6 * fl), fl * .8); gl("rgba(255,60,20,1)", X, Y, L * 1.2, fl * .55); ring("rgba(255,120,50,1)", 1 - fl, fl * .9); ring("rgba(255,220,160,1)", (1 - fl) * .7, fl * .6); }
            if (n.d >= 0) hit("ifxH" + n.j, n.j === 2 ? 30 : 24, .55, 1); }
          else { /* back to the Celestial Flame: gold floods out of the cracks, the black flame burns away, a halo closes round him */
            cracks(bu, "rgba(255,200,90,1)", "rgba(255,255,230,1)", 29); rays(bu * .8 + af); rise(Math.max(bu, af), "rgba(255,225,140,1)", "rgba(255,255,235,1)", 50, .00045);
            if (fl > 0) { gl("rgba(255,255,240,1)", X, Y, L * (.35 + .7 * fl), fl * .85); gl("rgba(255,205,110,1)", X, Y, L * 1.1, fl * .5); ring("rgba(255,230,150,1)", 1 - fl, fl * .9); }
            if (af > 0) { ctx.globalAlpha = af * .8; ctx.strokeStyle = "rgba(255,225,140,1)"; ctx.lineWidth = Math.max(1.5, L * .012); ctx.beginPath(); ctx.ellipse(X, Y - L * .42, L * .28 * (.6 + .4 * (1 - af)), L * .08, 0, 0, TAU); ctx.stroke(); }
            if (n.d >= 0) hit("ifxH1", 18, .5, 0); } }
        ctx.restore();
        /* black flame burning away as the light returns, and boiling over him as the Sovereign erupts */
        if (n && n.j === 1) dark(n.d < 0 ? 1 : Math.max(0, 1 - n.u * 1.5), 1); else if (n && n.d < 0) dark(pnSm(1 + n.u) * .7, 0); }
      else { const d = T - IFX_TZ(b), a = Math.max(0, 1 - Math.abs(d - .3) / 1.1);
        if (a > 0) { /* the teaser: the dark under the light, for a heartbeat */
          gl("rgba(255,40,20,1)", X, Y, L * .5, .18 * a); cracks(a * .7, "rgba(200,30,20,1)", "rgba(255,140,80,1)", 41);
          const f = (d > .18 && d < .3) || (d > .5 && d < .58); if (f) gl("rgba(255,80,40,1)", X, Y, L * .9, .3);
          if (d > .18) hit("ifxTz", 9, .15, 0); }
        ctx.restore(); if (a > 0) dark(a * .9, 0); }
    } catch (e) {} ctx.restore();
    return r; }; }
/* ---------- v972 Titans hold through the stress test (owner: "all of the titans fall too easy in stress test, they need to be scaled for that
   fight so it can go all rounds and end in a draw, only a few of those hits would actually be needed ... an older server with many big
   players") ----------
   A Titan's stress fight now plays out as one attack among many on a crowded server: its hull is raised until it outlasts every round
   (then doubled, so it ends the fight badly hurt, not on its last breath), and it hits back as hard as the rise for a world boss lets it. */
{ const f0 = wbFightRise; wbFightRise = (mkA, mkD, k, n0) => { if (!(typeof PN_FX !== "undefined" && PN_FX[k] && BMV[k] && n0 === 1)) return f0(mkA, mkD, k, n0);
    const Fa = Math.max(1, wbRiseK(mkA(), mkD()).F), run = (F, fa) => { const A = mkA(), D = mkD(); for (const s of D) if (s.k === k) { s.hull *= F; s.atk *= fa; } return simulate(A, D); };
    let fa = Fa, lo = 1, hi = 0, F = Fa, res = null;
    for (let i = 0; i < 16; i++) { res = run(F, fa); const alive = (((res.dLeft || {})[k]) || 0) >= 1;
      if (alive && res.winner !== "draw") { fa = Math.max(1, fa / 3); continue; } /* it wiped the fleet: it should only hurt it */
      if (alive) hi = F; else lo = F; if (hi && hi / lo < 1.15) break; F = hi ? Math.sqrt(lo * hi) : F * 8; }
    if (!hi) return { res, rise: F }; for (let i = 0; i < 4; i++) { const r = run(hi * 2, fa); if (r.winner === "draw") return { res: r, rise: hi * 2 }; } return { res, rise: hi }; }; }
/* ---------- v972 Anima's body stays (owner: "for anima fight the containment chains he disappeared mid fight? why?") ----------
   In his objective fights his sealed body is the backdrop behind the objective, but it was tied to the first squad that carries his
   picture (the Containment Chains: the Condemned Destroyers), so when those ships died it faded out mid-fight. Now it stays while any of
   his side still fights, and fades only after the last of them falls. */
function pnBackFade(b, A, i, T) { const own = b.n[i] > 0 ? 1 : b.deadAt[i] != null ? clamp(1 - (T - b.deadAt[i]) / 2.2, 0, 1) : 1;
  if (!A.F || A.F[5] !== "an" || own >= 1) return own; const sd = b.Q[i].side; let last = -1;
  for (let j = 0; j < b.Q.length; j++) { const q = b.Q[j]; if (!q || q.side !== sd) continue; if (b.n[j] > 0) return 1; if (b.deadAt[j] != null) last = Math.max(last, b.deadAt[j]); }
  return last < 0 ? own : clamp(1 - (T - last) / 2.2, 0, 1); }
