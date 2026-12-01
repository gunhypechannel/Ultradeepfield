/* ---------- v935 the Titans move (owner: "How did we get bosses like void warden that move but bosses like vespera stay totally still?
   ... None of these new titans are animated to move? They just hover back and forth?") ----------
   Every Firstborn Titan form now has a body that moves, on the map and in battle, the way the space monsters and the Mimics do: the GPU
   bends each part of its sculpt (model space, front +x, up +y), so every plate, crest and glyph rides along. Slow and heavy, as the
   owner likes motion. Vespera beats her great wings and whips her tail; Quetzalcoatl writhes along its coil, beats its feathered wings
   and sways its head, jaws working; Solarion's star boils and breathes while its three rings rock against each other; Nexaris's
   canopy sways and its heart beats; Xerathis's petals breathe open and shut and its shards swing on their threads; Thalassor's six arms
   ripple like a jellyfish's and its crescent wings beat; the Bastion's walls breathe and its gun platforms swing round it; the Ascended
   Bastion walks, its arm-blades swinging; Shivara the Arbiter walks on four legs, flaps its ears and swings its trunk, and as the
   Avatar strides with four arms moving; Ifryx breathes, swings its clawed arms, works its jaw, and the ring of horns behind it turns.
   In battle each Titan is baked into a loop of poses (like the monsters), and its attack poses (atk = .5 the wind-up, 1 the strike) are
   baked too: when one of its full-screen moves fires, it winds up and strikes with its whole body, lunging at the fleet. */
Object.assign(MON_WAVE, {
  pn_ves: "{ vec3 p = position; float sp = abs(p.z), w = smoothstep(.7, 4.2, sp), fl = sin(mt * 1.1 - sp * .5); transformed.y += w * w * (.85 * fl + 1.1 * atk); transformed.x -= w * w * (.22 * (1. - cos(mt * 1.1 - sp * .5)) + .35 * atk);"
    + " float tl = clamp((-2.3 - p.x) / 2.3, 0., 1.); transformed.z += tl * tl * .7 * sin(mt * 1.6 + p.x * 1.3); transformed.y += tl * .3 * sin(mt * 1.1 + 1.2) - tl * tl * .5 * atk;"
    + " float hd = smoothstep(1.7, 3.2, p.x) * (1. - w); transformed.y += hd * (.18 * sin(mt * 1.1 + .9) + .45 * atk); transformed.x += hd * .35 * atk; transformed.y += .1 * sin(mt * 1.1 + p.x * .5) * (1. - w); }",
  pn_qtz: "{ vec3 p = position; vec3 H = vec3(.79, 2.55, -.26), W0 = vec3(-1.08, 1.18, .26); float cw = .13 * sin(mt * 1.1 + p.y * .9) * smoothstep(-3.9, -1.5, p.y), c = cos(cw), s = sin(cw); transformed.xz = mat2(c, s, -s, c) * transformed.xz; transformed.y += .12 * sin(mt * 1.1 + p.y * .6);"
    + " vec3 q = p - W0; float w = smoothstep(.9, 2.6, abs(q.z)) * smoothstep(-.4, .5, q.y) * step(p.x, .1); transformed.y += w * (abs(q.z) - .8) * (.5 * sin(mt * 1.1) + .5 * atk); transformed.x -= w * .3 * atk;"
    + " float hn = smoothstep(1.55, 2.35, p.y) * smoothstep(-.6, .1, p.x) * (1. - w); transformed.z += hn * .42 * sin(mt * 1.1 + 1.); transformed.y += hn * (.15 * sin(mt * 2.2) - .35 * atk); transformed.x += hn * (.12 * sin(mt * 1.1) + .85 * atk);"
    + " float jw = hn * step(p.y, H.y - .08 - (p.x - H.x - .3) * .15) * smoothstep(H.x + .15, H.x + .55, p.x); transformed.y -= jw * (p.x - H.x - .15) * (.22 + .5 * atk + .1 * sin(mt * 2.2)); }",
  pn_sol: "{ vec3 p = position; float r = length(p); vec3 N[3]; N[0] = vec3(0., .9553, -.2955); N[1] = vec3(.1512, .2767, -.949); N[2] = vec3(-.7821, .3981, -.4794); float RR[3]; RR[0] = 2.3; RR[1] = 2.75; RR[2] = 3.25; float rod = step(length(p.xz), .3) * step(2., abs(p.y)); int k = -1;"
    + " for (int j = 0; j < 3; j++) { float h = dot(p, N[j]); float rho = length(p - h * N[j]); if (k < 0 && rod < .5 && abs(h) < .4 && abs(rho - RR[j] - .15) < .62) k = j; }"
    + " if (k >= 0) { vec3 n = N[0]; float a = .35 * sin(mt * 1.1) + .6 * atk; if (k == 1) { n = N[1]; a = .35 * sin(mt * 1.1 + 2.1) - .6 * atk; } if (k == 2) { n = N[2]; a = .35 * sin(mt * 1.1 + 4.2) + .6 * atk; } float c = cos(a), s = sin(a); vec3 v = transformed; transformed = (v * c + cross(n, v) * s + n * dot(n, v) * (1. - c)) * (1. + .08 * atk); }"
    + " else if (rod < .5) { vec3 u = p / max(r, .001); transformed *= 1. + .04 * sin(mt * 2.2) + .12 * atk; transformed += u * (.07 * sin(p.x * 3.1 + mt * 3.2) * sin(p.y * 2.7 - mt * 2.2) + smoothstep(1.6, 2.6, r) * (.25 * sin(mt * 1.1 + p.x * 2.) + .5 * atk)); } }",
  pn_nex: "{ vec3 p = position; float rxz = length(p.xz), cw = smoothstep(1., 3.3, p.y) * (.5 + .5 * smoothstep(.4, 2.6, rxz)); transformed.x += cw * .28 * sin(mt * 1.1 + p.z * .6); transformed.z += cw * .22 * sin(mt * 1.1 + p.x * .6 + 1.7);"
    + " transformed.y += cw * (.14 * sin(mt * 2.2 + atan(p.z, p.x) * 2.) + .45 * atk * smoothstep(.5, 2.6, rxz)); transformed.xz *= 1. + cw * .22 * atk;"
    + " vec3 hq = p - vec3(0., .7, 0.); float hb = 1. - smoothstep(.62, .8, length(hq)); transformed += hq * hb * (.07 * sin(mt * 3.2) + .2 * atk);"
    + " float tk = smoothstep(-.8, 1.8, p.y) * (1. - cw) * step(rxz, .7); transformed.x += tk * .1 * sin(mt * 1.1);"
    + " vec3 pq = p - vec3(0., -2.2, 0.); float rt = step(p.y, -.5) * smoothstep(1.2, 1.7, length(pq)); transformed += normalize(pq + vec3(.0001)) * rt * .06 * sin(mt * 2.2 + p.x * 2. + p.z * 2.); }",
  pn_xer: "{ vec3 p = position; float r = length(p.yz), an = atan(p.z, p.y), w = smoothstep(.7, 3.8, r); transformed.x += w * w * (.35 * sin(mt * 1.1) + .15 * sin(mt * 2.2 + an * 3.) + 1.1 * atk); transformed.yz *= 1. + w * (.05 * sin(mt * 1.1) + .12 * atk);"
    + " float rt = .14 * sin(mt * 1.1 + 1.) * smoothstep(-.6, .2, p.x), c = cos(rt), s = sin(rt); transformed.yz = mat2(c, s, -s, c) * transformed.yz;"
    + " float sh = (1. - smoothstep(-2.2, -1.3, p.y)) * step(abs(p.x), .45) * step(abs(p.z), 1.6); transformed.z += sh * (-p.y - 1.2) * .12 * sin(mt * 1.1 + p.z * 1.3); transformed.x += sh * (-p.y - 1.2) * .1 * sin(mt * 2.2 + p.z); }",
  pn_tha: "{ vec3 p = position; float rxz = length(p.xz), ar = smoothstep(.75, 1.4, rxz) * (1. - smoothstep(1.5, 2.1, p.y)); transformed.y += ar * (rxz - .7) * (.1 * sin(mt * 1.1 - rxz * 1.1) + .32 * atk); transformed.xz *= 1. + ar * (.05 * sin(mt * 1.1 - rxz * 1.1 + 1.) + .14 * atk);"
    + " float wg = smoothstep(1.55, 2.1, p.y) * smoothstep(.55, 1.1, abs(p.z)); transformed.y += wg * (abs(p.z) - .5) * (.12 * sin(mt * 1.1 + .7) + .25 * atk); transformed.x -= wg * (abs(p.z) - .5) * .06 * sin(mt * 1.1 + .7);"
    + " float hd = smoothstep(1.35, 1.6, p.y) * step(abs(p.z), .5) * step(.05, p.x) * (1. - wg); transformed.y += hd * .06 * sin(mt * 1.1); transformed.z += hd * p.x * .12 * sin(mt * 1.1 + 2.);"
    + " float hl = smoothstep(2.7, 2.95, p.y) * (1. - wg); transformed.y += hl * (.15 * sin(mt * 2.2) + .2 * atk); transformed.y += .08 * sin(mt * 1.1); }",
  pn_aur: "{ vec3 p = position; float rxz = length(p.xz), pf = smoothstep(2.95, 3.1, rxz) * step(.45, abs(p.x)), a = .3 * sin(mt * 1.1 + atan(p.z, p.x)) * pf, c = cos(a), s = sin(a); transformed.xz = mat2(c, s, -s, c) * transformed.xz; transformed.y += pf * (.2 * sin(mt * 2.2 + p.x) + .5 * atk); transformed.xz *= 1. + pf * .1 * atk;"
    + " float wl = smoothstep(1.05, 1.6, abs(p.z)) * (1. - pf); transformed.z *= 1. + wl * (.04 * sin(mt * 1.1) + .16 * atk); transformed.y += wl * .05 * sin(mt * 1.1 + 1.);"
    + " float hl = smoothstep(3.1, 3.25, p.y) * step(abs(p.z), 2.); transformed.y += hl * (.12 * sin(mt * 2.2) + .25 * atk); float rk = .03 * sin(mt * 1.1 + .5), rc = cos(rk), rs = sin(rk); transformed.xy = mat2(rc, rs, -rs, rc) * transformed.xy; }",
  pn_aurs: "{ vec3 p = position; float sg = sign(p.z), am = smoothstep(1.1, 1.3, abs(p.z)) * step(abs(p.z), 2.45) * step(-.5, p.x) * step(p.x, 1.) * step(p.y, .95) * step(-2.3, p.y);"
    + " float aa = am * (.12 * sin(mt * 1.1 + sg * 1.6) + atk * (sg > 0. ? 1.3 : .6)), ac = cos(aa), as2 = sin(aa); transformed.xy = vec2(.1, .75) + mat2(ac, as2, -as2, ac) * (transformed.xy - vec2(.1, .75));"
    + " float lg = (1. - smoothstep(-1.6, -1.3, p.y)) * step(abs(p.x), 1.) * step(.25, abs(p.z)) * (1. - am); float la = lg * .07 * sin(mt * 1.1) * sg, lc = cos(la), ls = sin(la); transformed.xy = vec2(0., -1.3) + mat2(lc, ls, -ls, lc) * (transformed.xy - vec2(0., -1.3));"
    + " float pl = (1. - am) * (1. - lg) * max(step(1.25, abs(p.x)), step(2.45, abs(p.z))) * step(-1.6, p.y), pa = pl * (.25 * sin(mt * 1.1 + atan(p.z, p.x) * 2.)), pc = cos(pa), ps = sin(pa); transformed.xz = mat2(pc, ps, -ps, pc) * transformed.xz; transformed.y += pl * (.15 * sin(mt * 2.2 + p.x * 2. + p.z) + .4 * atk);"
    + " float hd = smoothstep(1.5, 1.7, p.y) * step(abs(p.z), .45) * (1. - pl); transformed.z += hd * (p.y - 1.5) * .1 * sin(mt * 1.1 + 2.); float hl = smoothstep(2.85, 3., p.y) * (1. - pl); transformed.y += hl * .12 * sin(mt * 2.2) + .05 * sin(mt * 2.2) * (1. - lg); }",
  pn_shv: "{ vec3 p = position; float ra = .18 * atk, rc0 = cos(ra), rs0 = sin(ra);"
    + " float lw = (1. - smoothstep(-3.5, -.6, p.y)) * step(abs(abs(p.x) - 1.35), .7) * step(abs(abs(p.z) - .78), .62), ph = sign(p.x) * sign(p.z) > 0. ? 0. : 3.1416; transformed.x += lw * .35 * sin(mt * 1.1 + ph) * (1. - atk); transformed.y += (1. - smoothstep(-3.7, -2.8, p.y)) * lw * .18 * max(0., cos(mt * 1.1 + ph)) * (1. - atk);"
    + " float tw = step(3.05, p.x) * step(p.y, 1.25) * step(abs(p.z), .34) * (1. - smoothstep(-2.6, 1.2, p.y)); transformed.x += tw * .35 * sin(mt * 1.1) * (1. - atk); transformed.z += tw * .3 * sin(mt * 1.1 + 1.5); float ta = tw * atk * 1.6, tc = cos(ta), ts = sin(ta); transformed.xy = vec2(3.25, 1.15) + mat2(tc, ts, -ts, tc) * (transformed.xy - vec2(3.25, 1.15));"
    + " float er = step(.98, abs(p.z)) * step(1.3, p.x) * step(p.x, 3.) * step(.35, p.y) * step(p.y, 2.4); transformed.z += sign(p.z) * er * (1. - smoothstep(1.4, 2.5, p.x)) * (.35 * sin(mt * 2.2) + .6 * atk); transformed.x -= er * (1. - smoothstep(1.4, 2.5, p.x)) * .1 * sin(mt * 2.2);"
    + " float hd = step(2.1, p.x) * step(.6, p.y) * step(abs(p.z), .98) * (1. - tw); transformed.y += hd * .07 * sin(mt * 1.1 + 1.) + .06 * sin(mt * 2.2) * (1. - lw); transformed.y += smoothstep(3.1, 3.3, p.y) * .12 * sin(mt * 2.2);"
    + " transformed.xy = vec2(-1.35, -3.7) + mat2(rc0, rs0, -rs0, rc0) * (transformed.xy - vec2(-1.35, -3.7)); }",
  pn_shvf: "{ vec3 p = position; float sg = sign(p.z);"
    + " float lg = (1. - smoothstep(-1.3, -.95, p.y)) * step(abs(abs(p.z) - .62), .55) * step(abs(p.x), .8); float la = lg * .1 * sin(mt * 1.1) * sg, lc = cos(la), ls = sin(la); transformed.xy = vec2(0., -.9) + mat2(lc, ls, -ls, lc) * (transformed.xy - vec2(0., -.9));"
    + " float lo = smoothstep(.95, 1.1, abs(p.z)) * step(abs(p.z), 1.9) * step(p.y, 1.) * step(-.4 + max(0., -p.y) * .9, p.x) * (1. - lg); float aa = lo * (.12 * sin(mt * 1.1 + sg * 1.4) + atk * (sg < 0. ? 1.4 : .5)), ac = cos(aa), as2 = sin(aa); transformed.xy = vec2(0., 1.) + mat2(ac, as2, -as2, ac) * (transformed.xy - vec2(0., 1.));"
    + " float tri = step(abs(p.z - 2.15), .25) * step(abs(p.x - .15), .3), up = max(step(1.55, abs(p.z)) * step(1.3, p.y) * step(-.5, p.x), tri) * (1. - lo); float ua = up * .1 * sin(mt * 1.1 + sg), uc = cos(ua), us = sin(ua); transformed.yz = vec2(1.3, 1.05 * sg) + mat2(uc, us, -us, uc) * (transformed.yz - vec2(1.3, 1.05 * sg)); transformed.x += up * atk * (sg > 0. ? .8 : .2); transformed.y += up * atk * (sg > 0. ? 0. : .3);"
    + " float tw = step(1., p.x) * step(p.y, 1.8) * step(abs(p.z), .36) * (1. - smoothstep(-1., 1.7, p.y)); transformed.x += tw * .2 * sin(mt * 1.1); transformed.z += tw * .2 * sin(mt * 1.1 + 1.5); float hd = step(1.6, p.y) * step(abs(p.z), 1.) * step(-.3, p.x) * (1. - up); transformed.y += hd * .05 * sin(mt * 1.1 + 1.);"
    + " float hr = step(p.x, -.55) * step(1.15, length(p.yz - vec2(2.25, 0.))), ha = hr * (.3 * sin(mt * 1.1) + .5 * atk), hc = cos(ha), hs = sin(ha); transformed.yz = vec2(2.25, 0.) + mat2(hc, hs, -hs, hc) * (transformed.yz - vec2(2.25, 0.)); transformed.y += .05 * sin(mt * 2.2) * (1. - lg); }",
  pn_ifx: "{ vec3 p = position; float sg = sign(p.z);"
    + " float lg = (1. - smoothstep(-1.5, -1.2, p.y)) * step(abs(p.z), 1.6) * step(abs(p.x), 1.3); float la = lg * .06 * sin(mt * 1.1) * sg, lc = cos(la), ls = sin(la); transformed.xy = vec2(0., -.9) + mat2(lc, ls, -ls, lc) * (transformed.xy - vec2(0., -.9));"
    + " float am = step(1.55, abs(p.z)) * step(p.y, 1.5) * step(-.6, p.x) * (1. - lg); float aa = am * (.12 * sin(mt * 1.1 + sg * 1.2) + atk * (sg > 0. ? 1.1 : .8)), ac = cos(aa), as2 = sin(aa); transformed.xy = vec2(0., 1.35) + mat2(ac, as2, -as2, ac) * (transformed.xy - vec2(0., 1.35));"
    + " float ch = step(abs(p.z), 1.3) * step(-.6, p.y) * step(p.y, 1.6) * (1. - am); transformed.xz *= 1. + ch * (.03 * sin(mt * 2.2) + .06 * atk);"
    + " float hd = step(1.75, p.y) * step(abs(p.z), 1.4) * step(-.6, p.x) * step(p.x, 1.6), ha = hd * (.05 * sin(mt * 1.1 + 1.) + .22 * atk), hc = cos(ha), hs = sin(ha); transformed.xy = vec2(.2, 1.6) + mat2(hc, hs, -hs, hc) * (transformed.xy - vec2(.2, 1.6));"
    + " float jw = step(1.35, p.y) * step(p.y, 1.86) * step(.55, p.x) * step(abs(p.z), .42); transformed.y -= jw * (p.x - .5) * (.12 + .45 * atk + .05 * sin(mt * 2.2));"
    + " float rg = step(p.x, -1.25), ra = rg * (.25 * sin(mt * 1.1) + .5 * atk), rc = cos(ra), rs = sin(ra); transformed.yz = vec2(1.9, 0.) + mat2(rc, rs, -rs, rc) * (transformed.yz - vec2(1.9, 0.)); transformed.y += .05 * sin(mt * 2.2) * (1. - lg); }" });
MON_WAVE.pn_qtzf = MON_WAVE.pn_qtz; MON_WAVE.pn_ifxf = MON_WAVE.pn_ifx;
/* in battle the upright Titans stand three-quarters on, so their arms, walls and petals read (the flower faces you) */
Object.assign(CRC_FACE, { pn_xer: -1.15, pn_ifx: -.75, pn_ifxf: -.75, pn_shvf: -.75, pn_aurs: -.6, pn_aur: -.6, pn_shv: -.3 });
/* the attack poses baked for battle: three moments of the loop (0, 2 and 4 s), each half wound up and at full strike */
const PN_APH = [0, 2, 4];
function pnAtkEnv(b, T) { let A = 0; for (const m of b.bmA || []) { const D = (BMV_DUR[m.a] || 2) + .5, u = (T - m.t0) / D; if (u < -.12 || u > 1) continue;
    A = Math.max(A, u < 0 ? (u + .12) / .12 * .5 : u < .2 ? .5 + u / .2 * .5 : u < .72 ? 1 : 1 - (u - .72) / .28); } return clamp(A, 0, 1); }
/* draw a Titan in battle: its living loop, crossfading into its strike as a move fires, lunging at the fleet (true if drawn) */
function pnStaDraw(ctx, b, q, i, cx, cy, Lr, T, real) { const k = q.k; if (!PN_SC[k] || !MON_WAVE[k]) return false; const mf = monBatFrame(b, i, k, real, false); if (!mf) return false;
  const pre = b.pnAP || (b.pnAP = {}); if (!pre[k]) { pre[k] = 1; for (const ph of PN_APH) for (const lv of [1, 2]) shipArtSoon(k, "~f" + (100 + ph * 10 + lv), "side"); }
  const A = pnAtkEnv(b, T), P = b.mph, sec = (P[i] || 0) * MBF_P, ph = PN_APH[Math.round(sec / 2) % 3], L = Lr * MBF_Z * (1 + .05 * A); let sc = 1; try { const m = ctx.getTransform(); sc = Math.hypot(m.a, m.b); } catch (e) {}
  const draw = (acc, a) => { if (!acc || a <= .01) return; let art = shipArtSoon(k, acc, "side"); if (!art) return; art = sprMip(art, L * 2 * sc); const g = ctx.globalAlpha; ctx.globalAlpha = g * a; ctx.drawImage(art, -L, -L / 2, L * 2, L); ctx.globalAlpha = g; };
  const a1 = "~f" + (100 + ph * 10 + 1), a2 = "~f" + (100 + ph * 10 + 2), h1 = shipArtSoon(k, a1, "side"), h2 = shipArtSoon(k, a2, "side");
  ctx.save(); ctx.translate(cx - A * Lr * .07, cy + A * Lr * .015); ctx.scale(-1, 1);
  if (A > .01 && h1) { if (A < .5) { draw(mf[0], 1); draw(a1, A / .5); } else if (h2) { draw(a1, 1); draw(a2, (A - .5) / .5); } else draw(a1, 1); }
  else { draw(mf[0], 1); if (mf[1]) draw(mf[1], mf[2]); }
  ctx.restore(); return true; }
