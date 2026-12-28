/* ---------- v1347 THE LEVIATHAN RETURNS (the Bearers, story 1; owner: "build it all"). From its second year the Leviathan comes back
   changed: its plates have gone to ash along last year's wounds, the wounds still burn white inside, and one eye is dark.
   THE NEW RULE: it remembers. Its first blow falls where you are strongest: if one ship type carries more than 35% of the fleet's
   strength, that type goes in with a quarter less hull. A balanced fleet is not caught.
   THE NEW ATTACK, "Old Wounds": the wounds flare and throw five hooked bolts of fire, the first at your strongest squadron.
   On only in the years it returns (seaCyc 0 from the second year); G.lv2 = 1 shows it in the Boss Lab. ---------- */
const lv2On = (T = now()) => { if (G.lv2) return true; try { const si = vpSeason(T); return si >= PRO + 10 && seaCyc(si) === 0; } catch (e) { return false; } };
const LV2_CAP = .35, LV2_HIT = .75;
const lv2Top = st => { let t = 0, b = null, m = 0; for (const s of st) { const p = s.n * unitPow(s); t += p; if (p > m) { m = p; b = s; } } return b && t > 0 ? { s: b, sh: m / t } : null; };
function lv2A(st, key) { if (key !== "lev" || !lv2On()) return st; const q = lv2Top(st); if (q && q.sh > LV2_CAP) q.s.hull *= LV2_HIT; return st; }
const lv2Tip = () => "It remembers last year. Its first blow falls on your strongest ship type, which loses a quarter of its hull. Keep every type under 35% of your strength and it misses.";
/* the look, on its own moving body: three long wounds run across its armoured rings (they swim with it), the plates beside them have
   gone to ash, the light in the gaps there burns white, the fins along them are snapped short, one horn is gone and the great eye is out */
const LV2_U = { t: { value: 0 }, f: { value: 0 } }, LV2_W = [[.05, .25, .6, .34], [.38, .60, 2.6, -.30], [.72, .93, 4.4, .36]]; /* from, to (head 0, tail 1), the angle round the body, how fast it winds */
const lv2At = u => { for (const w of LV2_W) if (u > w[0] && u < w[1]) { const q = (u - w[0]) / (w[1] - w[0]); return { q, k: Math.min(1, 4 * q, 4 * (1 - q)), a: w[2], s: w[3] }; } return null; };
function lv2Attr(m, N) { const f = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = i / N, w = lv2At(u); if (w) { f[i * 3] = w.a + (i - w.q * 0) * w.s - u * 6; f[i * 3 + 1] = w.s; f[i * 3 + 2] = w.k; } } m.geometry.setAttribute("lvS", new TH.InstancedBufferAttribute(f, 3)); }
function lv2Mat(m0, fin) { const m = m0.clone(), f0 = m0.onBeforeCompile, k0 = m0.customProgramCacheKey ? m0.customProgramCacheKey() : ""; m.onBeforeCompile = (h, r) => { if (f0) f0.call(m0, h, r); h.uniforms.lvT = LV2_U.t; h.uniforms.lvF = LV2_U.f;
  h.vertexShader = "attribute vec3 lvS; varying vec3 lvP, lvQ;\n" + h.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nlvP = position; lvQ = lvS;");
  h.fragmentShader = `varying vec3 lvP, lvQ; uniform float lvT, lvF;
float lvH(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13 + p.y); }
float lvN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(lvH(i), lvH(i + vec2(1., 0.)), f.x), mix(lvH(i + vec2(0., 1.)), lvH(i + vec2(1., 1.)), f.x), f.y); }
` + (fin ? h.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
  if (lvQ.z > .3 && lvP.y > 1.15 + lvN(lvP.xz * 9. + lvQ.xx) * .7) discard;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20, .185, .175), lvQ.z * .8);`) : h.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
  float lvA = atan(lvP.y, lvP.x) - lvQ.x - lvP.z * lvQ.y * .64; lvA = abs(mod(lvA + 1.5708, 3.14159) - 1.5708); /* both sides of the body, so one always faces the fleet */
  float lvR = (lvN(vec2(lvP.z * 5. + lvQ.x * 7., 1.)) - .5) * .34 + (lvN(vec2(lvP.z * 17. + lvQ.x * 3., 4.)) - .5) * .12, lvD = lvQ.z > .01 ? abs(lvA + lvR) / (max(.25, lvQ.z) * 1.7) : 9.;
  float lvAsh = lvQ.z * smoothstep(1.5, .25, lvD + (lvN(vec2(lvA * 6., lvP.z * 7.)) - .5) * .8);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.26, .24, .225) * (.55 + .8 * lvN(vec2(lvA * 22., lvP.z * 24.))), lvAsh * .9); diffuseColor.rgb *= mix(1., .1, smoothstep(.30, .16, lvD));`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
  float lvB = (.7 + .3 * sin(lvT * 1.6 + lvQ.x * 1.3)) * (1. + lvF * 1.8);
  totalEmissiveRadiance += (vec3(1., .92, .78) * smoothstep(.085, .0, lvD) * 2.4 + vec3(1., .36, .07) * smoothstep(.24, .02, lvD) * 1.5 + vec3(.8, .13, .02) * smoothstep(.7, .05, lvD) * .22) * lvB;`)); };
  m.customProgramCacheKey = () => "lv2" + (fin ? "f" : "s") + k0; m.needsUpdate = true; return m; }
function lv2Dress(o) { if (!o || !o.grp || o.grp.userData.lv2) return o; const g = o.grp; g.userData.lv2 = 1; let hd = null; const I = []; g.traverse(m => { if (m.isInstancedMesh) I.push(m); if (!hd && Math.abs(m.scale.x - 1.65) < 1e-6 && m.isGroup) hd = m; });
  const segs = I.find(m => m.geometry.type !== "TorusGeometry" && (m.count === 48 || m.count === 60)); if (!segs) return o; const N = segs.count, rims = I.find(m => m.count === N * 2), fins = I.find(m => m !== segs && m.count === N && m.material === segs.material);
  lv2Attr(segs, N); if (fins) { lv2Attr(fins, N); fins.material = lv2Mat(fins.material, 1); } segs.material = lv2Mat(segs.material, 0);
  if (hd) { const eye = hd.children.find(c => c.isGroup && Math.abs(c.position.y - 2.3) < .01 && Math.abs(c.position.z - .6) < .01); if (eye) { eye.children.forEach((c, i) => { if (i) c.visible = false; }); eye.children[0].material = new TH.MeshStandardMaterial({ color: 0x3a3634, roughness: .9, metalness: .1 }); eye.children[0].scale.y = .7; }
    const horns = hd.children.filter(c => c.isMesh && c.geometry.type === "BufferGeometry" && !c.userData.dyn && c.position.lengthSq() < 1e-6); if (horns.length > 2) horns[horns.length - 1].visible = false;
    /* the blow that put the eye out: three ragged cuts from the brow over the crown */
    const hot = new TH.MeshBasicMaterial({ color: 0xfff0d0, toneMapped: false }), rim = new TH.MeshBasicMaterial({ color: 0xff6a18, transparent: true, opacity: .55, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false }), kit = new TH.Group(); kit.name = "lv2cuts"; hd.add(kit); 
    for (let k = 0; k < 3; k++) { const P = []; for (let i = 0; i <= 14; i++) { const q = (i / 14 - .5) * 2.7, z = 3.0 - k * 1.25 + q * .55 + Math.sin(i * 2.7 + k) * .1, l = z + .6, r = l > 1.8 ? 1.9 - (l - 1.8) * .45 : 2.1 - Math.max(0, l) * .1; P.push(new TH.Vector3(Math.sin(q) * r * 1.09, 1.3 + Math.cos(q) * r * .6, z)); }
      const c = new TH.CatmullRomCurve3(P); for (const [mt, w] of [[hot, .06], [rim, .19]]) { const q = new TH.Mesh(new TH.TubeGeometry(c, 30, w * (k === 1 ? 1.4 : 1), 5), mt); q.userData.dyn = 1; kit.add(q); } } }
  const tk = o.tick, col = new TH.Color(); o.tick = (...a) => { const r = tk.apply(o, a), t = a[0]; LV2_U.t.value = t * .001; LV2_U.f.value *= .95;
    if (rims) { const f = 1 + LV2_U.f.value * 1.2; for (let i = 0; i < N; i++) { const w = lv2At(i / N); if (!w) continue; const v = (.75 + .25 * Math.sin(t * .0016 + i)) * w.k * f; col.setRGB(.5 + .55 * v, .16 + .62 * v, .04 + .42 * v); rims.setColorAt(i * 2, col); rims.setColorAt(i * 2 + 1, col); } rims.instanceColor.needsUpdate = true; } return r; }; return o; }
{ const f = BOSS3D.leviathan; if (typeof f === "function") BOSS3D.leviathan = (...a) => { const o = f(...a); try { return lv2On() ? lv2Dress(o) : o; } catch (e) { return o; } }; }
{ const f = BOSS3D.wyrm; if (typeof f === "function") BOSS3D.wyrm = (...a) => { const o = f(...a); try { return a[0] === "lev" && lv2On() ? lv2Dress(o) : o; } catch (e) { return o; } }; }
/* Old Wounds: seen only in the years it returns, so the first year's fight stays exactly as it was */
WB_STRIKE.lev.wounds = ["wounds", .32, .86, 0, 2600];
{ const mv0 = WB_ATK.lev.slice(), mv2 = ["wounds", "lens", "wounds", "coil", "sweep"]; Object.defineProperty(WB_ATK, "lev", { configurable: true, enumerable: true, get: () => lv2On() ? mv2 : mv0 }); }
{ const s0 = wbStrike; wbStrike = function (ctx, b, scr, Q, W, H, t, d, lo) { const M = WBR.mv; if (!(b.r && b.r.wb === "lev" && M && WBR.key === "lev" && M.m === "wounds")) return s0(ctx, b, scr, Q, W, H, t, d, lo); try { lv2Wounds(ctx, b, scr, Q, W, H, t, d, lo, M); } catch (e) {} }; }
function lv2Wounds(ctx, b, scr, Q, W, H, t, d, lo, M) { if (!b.scC) return; const S = WB_STRIKE.lev.wounds, f = (t - M.t0) / S[4]; if (f < 0 || f > 1.05) return; LV2_U.f.value = Math.max(LV2_U.f.value, f < S[1] ? f / S[1] : f < S[2] ? 1 - (f - S[1]) / (S[2] - S[1]) : 0);
  const tg = []; Q.forEach((q, i) => { if (q.side !== b.superSide && b.n[i] > 0 && scr[i]) tg.push(i); }); if (!tg.length) return;
  const F = M.fx || (M.fx = { hit: {}, L: null }), pw = i => b.n[i] * unitPow(Q[i]) || 0; if (!F.L) { let s = tg.slice(); try { s.sort((x, y) => pw(y) - pw(x)); } catch (e) {} F.L = Array.from({ length: 5 }, (_, j) => s[j % s.length]); try { SFX.laser(true); } catch (e) {} }
  const bx = b.wbBox || { cx: b.scC.x, cy: b.scC.y, aw: W * .3, ah: H * .3 }, O = [[-.12, -.24], [.16, -.2], [.26, .04], [.12, .24], [-.2, .12]], glow = (x, y, r, c, a) => { ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (let j = 0; j < 5; j++) { const p = scr[F.L[j]]; if (!p) continue; const x0 = bx.cx + O[j][0] * bx.aw, y0 = bx.cy + O[j][1] * bx.ah, a0 = S[1] + j * .07, u = (f - a0) / .24;
    if (u < 0) { const q = clamp(1 + u * .9, 0, 1); glow(x0, y0, (14 + 34 * q) * d, "rgba(255,120,40,1)", .75 * q); glow(x0, y0, (5 + 9 * q) * d, "#fff2d8", q); continue; }
    if (u > 1.5) continue; const bow = (j % 2 ? 1 : -1) * Math.hypot(p.x - x0, p.y - y0) * .28, nx = -(p.y - y0), ny = p.x - x0, L = Math.hypot(nx, ny) || 1, mx = (x0 + p.x) / 2 + nx / L * bow, my = (y0 + p.y) / 2 + ny / L * bow, at = v => { const w = 1 - v; return [w * w * x0 + 2 * w * v * mx + v * v * p.x, w * w * y0 + 2 * w * v * my + v * v * p.y]; };
    const h = Math.min(1, u), tl = Math.max(0, Math.max(h - .42, (u - 1) * 2)), fd = u > 1 ? 1 - (u - 1) / .5 : 1, N = lo ? 8 : 16;
    for (const [lw, c, a] of [[17, "rgb(255,90,20)", .26], [7, "rgb(255,170,70)", .7], [2.4, "#ffffff", .95]]) for (let i = 0; i < N; i++) { const v0 = tl + (h - tl) * i / N, v1 = tl + (h - tl) * (i + 1) / N, A = at(v0), B = at(v1), k = (i + 1) / N; ctx.globalAlpha = a * k * fd; ctx.strokeStyle = c; ctx.lineWidth = lw * d * (.25 + .75 * k); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
    if (u < 1) { const A = at(h); glow(A[0], A[1], 26 * d, "rgba(255,170,70,1)", .9); glow(A[0], A[1], 9 * d, "#ffffff", 1); }
    else { glow(p.x, p.y, (j ? 46 : 74) * d * (1 + (u - 1)), "rgba(255,130,40,1)", .8 * fd); if (!F.hit[j]) { F.hit[j] = 1; b.flashes.push({ x: p.x, y: p.y, t, r: (j ? 44 : 72) * d, life: j ? 420 : 620, rot: j }); b.shake = Math.max(b.shake || 0, (j ? 3 : 7) * d); } } }
  ctx.restore(); }
