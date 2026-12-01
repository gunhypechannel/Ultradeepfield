/* ---------- v943 Solarion, a cinematic showdown (owner: "his whole experience should be realistic breathtaking and unique", "i want him to be
   a cinematic masterpiece of a showdown", then "yes and can we deepen the infinity stones color? it gets kinda drowned out in the
   lighting for his fight, optimize his glow and lighting for best cinematic effect") ----------
   THE STONES: deeper, richer colours (sapphire, amber, crimson, amethyst, emerald, ember), their halos laid over the star in their own
   colour rather than added to its light, and each throws its own coloured light onto the gold around it.
   THE LIGHT: in his fight the star's coronas and rays are held back and the exposure lowered, so the gold, the stones and the surface
   of the star keep their colour instead of burning to white; the cage is lit from inside by the star and from each stone.
   THE CAMERA: the camera that films him lives: it drifts round him the whole fight, leans in every time he gathers himself and shakes
   when he strikes. THE OPENING: black bars sweep in; the camera starts against the boiling surface of the star and pulls back through
   the cage while the rings spin up and slow, and the six stones ignite one after another. THE ACTS: at the first turning point his
   broken outer ring tears loose and tumbles away; at the second the star turns an angry red and swells; at the end he collapses into
   a white dwarf in a flash if you win, or goes supernova over your fleet if you lose. HIS SIGNATURE, NOVA: the six stones fire their
   light into the star, it crushes inward, and then it explodes in a shockwave that tears across the whole screen. Light rays and a
   lens flare come off the star all fight. */
const SOL_DEEP = ["#1f5bff", "#ffae00", "#ff0f2e", "#8a1cff", "#10e05a", "#ff6200"];
const solCtx = () => PNR.solCtx || null;
function solSig(b, T) { for (const m of (b && b.bmA) || []) { if (!m.sig) continue; const u = (T - m.t0) / ((BMV_DUR[m.a] || 2) + .5); if (u > -.4 && u < 1) return u; } return null; }
{ const s0 = solStar; solStar = (o, J, s, a) => { const C = solCtx(), live = !!(C && o === PNR.o); s0(o, J, s, a); const B = SOL_B.get(o), G = SOL_G.get(o), X = SOL_X.get(o); if (!B) return;
    /* the stones in their deep colours, each lighting the gold round it */
    if (G && G.cut && !G.deep) { G.deep = 1; G.forEach((e, i) => { const c = SOL_DEEP[i], col = new TH.Color(c), rgb = hexRgb(c); if (e.gem) { e.gem.material = solGemMat(c); e.gem.material.emissiveIntensity = .9; }
        e.halo.material.map = glowTex(rgb, 1); e.aura.material.map = glowTex(rgb, 1); e.core.material.map = glowTex(rgb.split(",").map(v => Math.round(+v * .6 + 100)).join(","), 1); [e.halo, e.aura, e.core].forEach(m => m.material.needsUpdate = true);
        if (e.fx) { e.fx.col = col; e.fx.waves.forEach(m => m.material.color = col); if (e.fx.beam) e.fx.beam.material.color = col; if (e.fx.time) e.fx.time.forEach(m => m.material.color = col); }
        const pl = new TH.PointLight(col, 2.2, 1.9, 1.6); pl.position.set(0, .3, 0); e.g.add(pl); e.pl = pl; }); }
    if (G) for (const e of G) if (e.pl) e.pl.intensity = (2 + 1.2 * Math.sin(s * e.f + e.ph) + (a.wu || 0) * 2 + (a.st || 0) * 3) * (e.ign == null ? 1 : e.ign);
    if (!live) return; const { T, b } = C, end = (b && b.end) || 30, E = (b && b.epic) || {};
    /* the light of his fight: coronas and rays held back, so colour survives */
    const R = B.R; B.cor[0].material.opacity = .75; B.cor[1].material.opacity = .45; B.cor[2].material.opacity *= .5; B.cor[3].material.opacity *= .4; B.rays.material.opacity = .45 + (a.st || 0) * .4; PNR.r.toneMappingExposure = 1.0;
    /* the opening: the stones ignite one after another */
    if (G) G.forEach((e, i) => { const t0 = 1.5 + i * .42, ig = clamp((T - t0) / .35, 0, 1); e.ign = ig; if (ig < 1) { e.g.visible = e.g.visible && ig > .01; e.aura.scale.multiplyScalar(1 + (1 - ig) * 2 * ig); } });
    if (T < 4.2) { const k = 1 - pnSm(T / 4.2); for (let i = 0; i < 6; i++) { const j = J["ring" + i], x = solRX("pn_sol", i); if (j && x) { pnQ.setFromAxisAngle(pnV.fromArray(x.n).normalize(), k * k * 9 * (i % 2 ? -1 : 1)); j.quaternion.premultiply(pnQ); } } }
    /* act two: the broken outer ring tears loose and tumbles away */
    const a2 = clamp((T - end * .36) / 6, 0, 1); if (J.ring5 && a2 > 0) { J.ring5.position.set(-a2 * 2.2, a2 * 1.4, a2 * 1.1); J.ring5.rotation.x += a2 * .9; J.ring5.rotation.z += a2 * .5; }
    /* act three: the star turns red and swells */
    const a3 = clamp((T - end * .68) / 3, 0, 1); if (!B.c0) B.c0 = ["uC0", "uC1", "uC2"].map(n => B.core.material.uniforms[n].value.clone());
    const RED = [gsV3("#8a0400"), gsV3("#ff2a08"), gsV3("#ffb08a")]; ["uC0", "uC1", "uC2"].forEach((n, i) => B.core.material.uniforms[n].value.copy(B.c0[i]).lerp(RED[i], a3));
    let sc = 1 + a3 * .14;
    /* NOVA: the stones pour their light into the star, it crushes in, then explodes */
    const u = solSig(b, T); if (!X.nova) { X.nova = G ? G.map((e, i) => { const m = new TH.Mesh(new TH.CylinderGeometry(.05, .12, 1, 8, 1, true), new TH.MeshBasicMaterial({ color: new TH.Color(SOL_DEEP[i]), transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.renderOrder = 10; X.g.add(m); return m; }) : []; }
    const gat = u == null ? 0 : u < 0 ? pnSm((u + .4) / .4) : Math.max(0, 1 - u / .08), bang = u == null || u < 0 ? 0 : Math.max(0, 1 - u / .5);
    if (G) G.forEach((e, i) => { const m = X.nova[i]; if (!m) return; m.visible = gat > .01 && e.g.visible; if (!m.visible) return; const p = J.star.worldToLocal(e.g.getWorldPosition(new TH.Vector3())), L = p.length(); m.position.copy(p).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), p.clone().normalize()); m.scale.set(1 + gat, L, 1 + gat); m.material.opacity = gat * (.7 + .3 * Math.sin(s * 20 + i)); });
    sc *= 1 - gat * .22 + bang * .5;
    /* the end: a white dwarf if he falls, a supernova if the fleet does */
    if (E.fin) { const e2 = T - E.fin; if (E.win) sc *= Math.max(.12, 1 - pnSm(e2 / 1.2) * .88); else sc *= 1 + pnSm(e2 / 1.5) * 2.4; }
    B.g.scale.multiplyScalar(sc);
    /* the camera: drifting round him, leaning in as he gathers, shaking when he strikes; the opening pulls back from the star's surface */
    const M = PNR.M && PNR.M.pn_sol; if (M) { const op = T < 4.2 ? .5 + .5 * pnSm(T / 4.2) : 1, dol = op * (1 - (a.wu || 0) * .12 - gat * .1 + bang * .08), yaw = .22 * Math.sin(s * .07) + .08 * Math.sin(s * .19), pit = .05 * Math.sin(s * .11), sh = ((a.st || 0) * .02 + bang * .06);
      PNR.cam.position.copy(M.cp).applyAxisAngle(new TH.Vector3(0, 1, 0), yaw).applyAxisAngle(new TH.Vector3(1, 0, 0), pit).multiplyScalar(dol); PNR.cam.position.x += (Math.random() - .5) * sh * M.cp.length(); PNR.cam.position.y += (Math.random() - .5) * sh * M.cp.length(); PNR.cam.lookAt(0, 0, 0); } }; }
/* the fight's own moment, handed to the star while it is drawn */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { PNR.solCtx = k === "pn_sol" ? { T, b } : null; try { return l0(k, t, T, b); } finally { PNR.solCtx = null; } }; }
/* over him on the battle screen: letterbox bars for the opening and the Nova, light rays, a lens flare, the Nova's shockwave */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); if (!r || q.k !== "pn_sol" || !PNR.r) return r;
    const t = performance.now(), A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), X0 = cx - (A.st * .07 - A.wu * .025) * Lr, Y0 = cy + A.st * Lr * .015, lo = b.lowFx, cvs = ctx.canvas, W = cvs.clientWidth || cvs.width, H = cvs.clientHeight || cvs.height, u = solSig(b, T);
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    if (!lo) { /* light rays turning slowly off the star */ const R0 = L * .26, n = 12; for (let j = 0; j < n; j++) { const an = j / n * TAU + t * .00004 * (j % 2 ? 1 : -1), len = L * (.9 + .5 * Math.sin(t * .0006 + j * 1.7)) * (1 + A.st * .6), w = L * .025;
        ctx.save(); ctx.translate(X0, Y0); ctx.rotate(an); const g = ctx.createLinearGradient(R0, 0, R0 + len, 0); g.addColorStop(0, "rgba(255,190,110,.20)"); g.addColorStop(1, "rgba(255,150,60,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(R0, -w); ctx.lineTo(R0 + len, -w * .2); ctx.lineTo(R0 + len, w * .2); ctx.lineTo(R0, w); ctx.fill(); ctx.restore(); }
      /* a lens flare along the line from the star through the screen's centre */ const dx = W / 2 - X0, dy = H / 2 - Y0; [[.35, .05, "rgba(255,170,80,1)", .25], [.7, .09, "rgba(120,180,255,1)", .18], [1.2, .04, "rgba(255,120,200,1)", .22], [1.5, .13, "rgba(255,200,120,1)", .1]].forEach(([f, rr, c, al]) => { const rad = L * rr; ctx.globalAlpha = al * (.8 + .2 * Math.sin(t * .001 + f)); ctx.drawImage(glowSprite(c), X0 + dx * f - rad, Y0 + dy * f - rad, rad * 2, rad * 2); }); }
    /* the Nova's shockwave tearing across the screen */
    if (u != null && u >= 0 && u < .9) { const k = u / .9, R = Math.hypot(W, H) * k; if (!b.solNova || b.solNova < T - 3) { b.solNova = T; b.shake = Math.max(b.shake || 0, 34); b.flash = Math.max(b.flash || 0, .8); b.slowUntil = Math.max(b.slowUntil || 0, t + 2200); try { SFX.megaBeam && SFX.megaBeam(0); SFX.blast && SFX.blast(3, 0); } catch (e) {} }
      for (let j = 0; j < 3; j++) { ctx.globalAlpha = (1 - k) * (.6 - j * .15); ctx.strokeStyle = ["rgba(255,240,210,1)", "rgba(255,140,60,1)", "rgba(140,90,255,1)"][j]; ctx.lineWidth = (26 - j * 7) * (1 - k) + 3; ctx.beginPath(); ctx.arc(X0 + j * 4, Y0, R * (1 - j * .04), 0, TAU); ctx.stroke(); }
      ctx.globalAlpha = Math.max(0, 1 - k * 3) * .7; ctx.drawImage(glowSprite("rgba(255,250,235,1)"), X0 - L, Y0 - L, L * 2, L * 2); }
    ctx.restore();
    /* letterbox bars: the opening, and the Nova */
    const bar = Math.max(T < 4.6 ? 1 - pnSm((T - 3.8) / .8) : 0, u != null ? pnSm((u + .4) / .25) * (1 - pnSm((u - .7) / .3)) : 0); if (bar > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = "#000"; const bh = cvs.height * .085 * bar; ctx.fillRect(0, 0, cvs.width, bh); ctx.fillRect(0, cvs.height - bh, cvs.width, bh); ctx.restore(); }
    return r; }; }

/* every Titan's live picture fades softly to nothing at its edges, so a close camera or a wide glow never shows the picture's border */
function pnEdgeMask() { if (PNR.mask) return PNR.mask; const m = new TH.Mesh(new TH.PlaneGeometry(2, 2), new TH.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: TH.CustomBlending, blendEquation: TH.AddEquation, blendSrc: TH.ZeroFactor, blendDst: TH.SrcColorFactor, blendSrcAlpha: TH.ZeroFactor, blendDstAlpha: TH.SrcAlphaFactor,
    vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: "varying vec2 vU; void main() { vec2 d = (vU - .5) * vec2(2.); float m = 1. - smoothstep(.62, 1., length(d * vec2(.82, 1.))); m *= smoothstep(0., .1, vU.x) * smoothstep(1., .9, vU.x) * smoothstep(0., .1, vU.y) * smoothstep(1., .9, vU.y); gl_FragColor = vec4(m, m, m, m); }" }));
  m.frustumCulled = false; const sc = new TH.Scene(); sc.add(m); return PNR.mask = { sc, cam: new TH.Camera() }; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const c = l0(k, t, T, b); if (c && PNR.r) { try { const M = pnEdgeMask(), ac = PNR.r.autoClear; PNR.r.autoClear = false; PNR.r.render(M.sc, M.cam); PNR.r.autoClear = ac; } catch (e) {} } return c; }; }
