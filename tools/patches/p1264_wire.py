"""v1264 the Mimics remastered (owner: "why is the mimic hive still soft and smooth, not remastered with the same glow and HDR pass as the
others; look for any others unfinished; the other mimic ships are way too small"). Every Mimic sculpt (the Hive, the Stalker, Hunter,
Harvester, Assimilator, Guardian, Brood Titan, the Alphas, Omega, the node, pylon and nexus) now carries surface detail in its material:
fine noise in the colour, a bumped surface, roughness that varies, and the Hive's pink egg sacs turned into veined, translucent sacs that
glow from inside. Their battle portraits get a soft bloom (a blurred, brightened copy laid over them, the 2D stand-in for the Titans' HDR
pass, which works on every phone). The Mimic ships are drawn 1.6x larger in battle and the Hive station a third larger."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1264;", s); assert k == 1
rep("MIM_STA = { mnexus: .4, mnode: .36, mpylon: .58, mnest: .44 }", "MIM_STA = { mnexus: .4, mnode: .36, mpylon: .58, mnest: .58 }")
rep("const cx = scr[i].x, cy = scr[i].y, zs = scr[i].s * bRise(b, q) /* v673 */",
    "const cx = scr[i].x, cy = scr[i].y, zs = scr[i].s * bRise(b, q) * (MIM_HULL[q.k] && !MIM_STA[q.k] && q.role !== \"station\" && MIM_HULL[q.k] < 3.6 ? 1.6 : 1) /* v673; v1264 the Mimic ships drawn larger */")
JS = r'''
/* ---------- v1264 the Mimics remastered: surface detail in their sculpt material, and a bloom on their battle portraits ---------- */
setTimeout(() => { try {
  const NZ = `float qmH(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float qmN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(qmH(i), qmH(i + vec3(1,0,0)), f.x), mix(qmH(i + vec3(0,1,0)), qmH(i + vec3(1,1,0)), f.x), f.y), mix(mix(qmH(i + vec3(0,0,1)), qmH(i + vec3(1,0,1)), f.x), mix(qmH(i + vec3(0,1,1)), qmH(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
  const DET = `{ float n1 = qmN(vMP * 7.), n2 = qmN(vMP * 23.), n3 = qmN(vMP * 61.); diffuseColor.rgb *= .58 + .5 * n1 + .22 * n2 + .1 * n3;
#ifdef USE_COLOR
  float pk = max(clamp((vColor.r - vColor.g) * 2.4, 0., 1.) * step(.3, vColor.r) * step(vColor.g, .75), clamp((vEm.r - vEm.g) * 3., 0., 1.) * step(.15, vEm.r));
  float cl = abs(qmN(vMP * 5.5) - .5), vn = 1. - smoothstep(.015, .06, cl);
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.16, .02, .1), vec3(.85, .3, .62), .3 + .45 * n2), pk * .85); qmPk = pk; qmVn = vn;
#endif
}`;
  const f0 = mimSculptMat; mimSculptMat = function (k) { const m = f0.apply(this, arguments); try { if (m && !m.userData.v6) { m.userData.v6 = 1; const o = m.userData.obc || m.onBeforeCompile;
        const nb = sh => { o(sh); sh.fragmentShader = sh.fragmentShader.replace("varying vec3 vMP;", "varying vec3 vMP;\n" + NZ + "float qmPk = 0., qmVn = 0.;")
          .replace("#include <color_fragment>", "#include <color_fragment>\n" + DET)
          .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n{ vec3 q = vMP * 9.; float e = .03, a = qmN(q); vec3 gN = vec3(qmN(q + vec3(e, 0., 0.)) - a, qmN(q + vec3(0., e, 0.)) - a, qmN(q + vec3(0., 0., e)) - a) / e; normal = normalize(normal - (viewMatrix * vec4(gN, 0.)).xyz * .11); }")
          .replace("totalEmissiveRadiance += vEm * 2.3;", "totalEmissiveRadiance += vEm * 2.3 * (1. - .85 * qmPk) + qmPk * qmVn * vec3(.9, .3, .62) * .45;")
          .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * (.75 + .5 * qmN(vMP * 15.)), .04, 1.);"); };
        m.onBeforeCompile = nb; m.userData.obc = nb; const ck = m.customProgramCacheKey ? m.customProgramCacheKey() : "mimsculpt"; m.customProgramCacheKey = () => ck + "-v6"; m.needsUpdate = true; } } catch (e) {} return m; };
  /* the bloom: a blurred, brightened copy of the portrait laid over it (downscaled and drawn back up, so it works on every phone) */
  const sa0 = shipArt; shipArt = function (k, accent, view) { const c = sa0.apply(this, arguments); try { if (c && c.getContext && MIM_HULL[k] && view === "side" && !c._mimGlow) { c._mimGlow = 1;
        const w = Math.max(8, c.width >> 3), h = Math.max(4, c.height >> 3), t = document.createElement("canvas"); t.width = w; t.height = h; const tx = t.getContext("2d"); tx.drawImage(c, 0, 0, w, h);
        const t2 = document.createElement("canvas"); t2.width = w >> 1 || 1; t2.height = h >> 1 || 1; t2.getContext("2d").drawImage(t, 0, 0, t2.width, t2.height);
        const x = c.getContext("2d"); x.save(); x.globalCompositeOperation = "lighter"; x.imageSmoothingEnabled = true; x.globalAlpha = .16; x.drawImage(t, 0, 0, c.width, c.height); x.globalAlpha = .12; x.drawImage(t2, 0, 0, c.width, c.height); x.restore(); } } catch (e) {} return c; };
  /* a Mimic station or a boss is baked first, ahead of the monsters' motion frames, so its placeholder never stays on screen */
  const ss0 = shipArtSoon, pT = {}; shipArtSoon = function (k, acc, view) { const n0 = ART_Q.length; let r = ss0.apply(this, arguments);
    try { /* any portrait pending for 8 s while nothing is left to bake it (its sculpt swapped in after the bake, for every kind of sculpt) is asked for again */ if (r == null) { const key = k + "|" + hullAccK(k, acc) + "|" + view, st = studio(); if (st && st.cache[key] === undefined && ART_PEND.has(key)) { const t = performance.now(); if (!pT[key]) pT[key] = t; else if (t - pT[key] > 8000 && ART_Q.length < 3) { delete pT[key]; ART_PEND.delete(key); r = ss0.apply(this, arguments); } } } } catch (e) {} try { if (ART_Q.length > n0 && view === "side" && (MIM_STA[k] || (BOSSK[k] && !/~f/.test(String(acc))))) ART_Q.unshift(ART_Q.pop()); } catch (e) {} return r; };
  /* when a sculpt arrives after its portrait was baked from the stand-in, the stand-in is thrown away: forget it was ever pending too,
     or the portrait is never baked again and the stand-in ring stays on screen for the whole fight (the Hive's "soft smooth" look) */
  const sw0 = mimSculptSwap; mimSculptSwap = function (k) { try { const mk = MIM_MAPK[k]; for (const key of [...ART_PEND]) if (key.startsWith(k + "|") || (mk && key.startsWith(mk + "|"))) ART_PEND.delete(key); } catch (e) {} return sw0.apply(this, arguments); };
  /* the same for every other kind of sculpt (Continuum, Carcinids, Choir, monsters, world bosses): whatever portrait a swap throws away is
     no longer pending either */
  for (const nm of ["cntSculptSwap", "crcSculptSwap", "hcSculptSwap", "monSculptSwap", "wbSculptSwap"]) { try { const f = window[nm] || eval(nm); if (typeof f !== "function") continue;
      const w = function () { const st = studio(), before = st ? Object.keys(st.cache) : []; const r = f.apply(this, arguments); try { if (st) for (const key of before) if (st.cache[key] === undefined) ART_PEND.delete(key); } catch (e) {} return r; };
      eval(nm + " = w"); } catch (e) {} }
  /* the sculpts already loaded were baked before this: bake them again */
  try { for (const k in MIM_GEO) if (!/_g$/.test(k)) mimSculptSwap(k); } catch (e) {}
} catch (e) {} }, 0);
'''
rep('function pnFight(x, f) {', JS + '\nfunction pnFight(x, f) {')
rep("  if (!b.ord) { const bk = i => { const q = Q[i];", "  /* v1264 a Mimic station (the Hive, the node, the pylon, the nexus) is drawn whole: its centre is kept far enough inside the field */\n  try { Q.forEach((q, i) => { if (q.role !== \"station\" || !MIM_STA[q.k]) return; const hL = W * MIM_STA[q.k] * .5 * (b.anb ? .55 : 1); scr[i].y = clamp(scr[i].y, top + hL * .95, Math.max(top + hL * .95, bot - hL * .95)); scr[i].x = clamp(scr[i].x, W * MIM_STA[q.k] * .6, W - W * MIM_STA[q.k] * .6); }); } catch (e) {}\n  if (!b.ord) { const bk = i => { const q = Q[i];")
open(p, "w").write(s); print("p1264 ok")
