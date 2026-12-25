/* ---------- v1323 FILMIC SET EFFECTS, ROUND TWO (vf2_sheets.js, needs vf1_sheets.js). 22 more seamless-loop sprite sheets cut from
   Higgsfield AI video (docs/art/fx2/*.webp, 6 x 6 frames of 224 px, 15 s loops) and one animated emblem per set (docs/art/fx2/s_<set>.webp,
   5 x 5 frames of 208 px, 8 s loops, all 135 sets).
   1. Hull effects: every element family now has a filmic sheet, each placed its own way on the hull's silhouette (the Locker's turning
      model, the Flagship tab / Set Book hero, battle), in v1320 / v1321's spirit: sharp, slow, no wash or haze, never white, tinted into
      the set's colours (a sheet keeps its own colours when the set's palette is pale):
      magma veins crawling on the hull's edge, bio-light spores drifting up, caustic light washing across the hull (masked to the hull),
      crystal shards orbiting, gold lattice panels flickering in, a gravity lens ring round the ship, a star-dust stream trailing aft,
      steam jets from the vents, obsidian glass with glowing cracks on the edge, a storm cell with lightning above the ship, an aurora
      ribbon trailing, and the holo panel (holo2) replacing v1322's.
      At 6 / 8 pieces the set's signature gets its own filmic motif: Kraken tentacles hanging below, a Starhive drone swarm ring, dim cubes
      with cyan edges, a stellar corona behind the ship, chains of light binding it, a coiling serpent, wings of light behind it, claw
      slashes, a gold rune circle under it (pyramid glyphs, the gold wheel), a watching eye above it (watching eyes, devouring maw).
      The galaxy map's nearest flagships show the new families too (the same GPU billboards, any grid size).
   2. Set emblems: each set's own loop plays (small, crisp) on its Set Book card and its row in the Flagship tab's set panel, large in the
      set-complete reveal and the "<Set> awakened" reveal, as a soft, slow, low backdrop behind the flagship in the Locker and the Flagship
      tab when all 8 are worn (behind the ship, faded at its edges, never over the hull), and in battle only for the 8-piece entrance.
      One image per set, loaded only when it is visible or worn, shared, freed a few seconds after it leaves the screen; weak devices,
      memory-tier phones, GPU-safe mode and reduced motion get a still frame.
   Every capability of v1307-v1322 is kept. ---------- */
const VF2 = { inOld: 0, err: 0, used: {}, st: { lk: 0, hero: 0, bat: 0, inst: 0 } };
const VF2_A = (f, o) => Object.assign({ f, d: "fx2", w: 1344, h: 1344, c: 6, n: 36, base: .5, bp: .04, fps: 2.4, g: 1 }, o || {});
Object.assign(VF_SH, {
  magma: VF2_A("magma", { g: 1.15 }), spore: VF2_A("spore", { g: 1.45, bp: .13 }), tide: VF2_A("tide", { bp: .3, g: 1.1 }), shard: VF2_A("shard", { bp: .14, g: 1.1 }), lattice: VF2_A("lattice", { bp: .07 }),
  lens: VF2_A("lens", { bp: .07 }), dust: VF2_A("dust", { g: 2.2, bp: .1 }), steam: VF2_A("steam", { g: 1.2, bp: .12 }), obsidian: VF2_A("obsidian", { g: 1.15 }), storm: VF2_A("storm", { g: 1.55, bp: .03 }),
  aurora: VF2_A("aurora", { bp: .06 }), holo: VF2_A("holo2", { g: 1.05 }),
  tentacle: VF2_A("tentacle", { g: 1.55 }), drones: VF2_A("drones", { g: 1.4 }), cubes: VF2_A("cubes", { g: 1.65 }), corona: VF2_A("corona", { g: .95 }), chains: VF2_A("chains"),
  serpent: VF2_A("serpent", { g: 1.2 }), wings: VF2_A("wings", { g: .9, bp: .3 }), claws: VF2_A("claws", { g: 1.1 }), runes: VF2_A("runes", { g: 1.25 }), eye: VF2_A("eye", { g: 2.1 }) });
Object.assign(VF_BYFAM, { magma: "magma", spore: "spore", tide: "tide", shard: "shard", lattice: "lattice", lens: "lens", dust: "dust", steam: "steam", obsidian: "obsidian", storm: "storm", aurora: "aurora" });
/* v1322's own families keep v1322's placement code; the rest are drawn here */
const VF2_OLD = new Set(["flame", "frost", "smoke", "arc", "sand"]);
/* the signature motifs the sheets give (sg1 / sg2 kinds) */
const VF2_SIGK = { kraken: "tentacle", starhive: "drones", cube: "cubes", corona: "corona", chains: "chains", serpent: "serpent", wings: "wings", claws: "claws", pyramid: "runes", wheel: "runes", eyes: "eye", maw: "eye" };
function vf2SigOf(A) { if (!A) return null; if (A.vf2S !== undefined) return A.vf2S; let kd = ""; try { const g = sgSig(A.k); kd = g && g.kind || ""; } catch (e) {} return (A.vf2S = VF2_SIGK[kd] || null); }

/* ---------- the families a look shows: a 4 + 4 blend with a sheet of its own (steam, obsidian, storm, aurora) leads ---------- */
vfFams = function (D) { if (!D || sfxTier(D) < 4) return []; const out = [], fa = vfFamOf(D.a), fb = D.b ? vfFamOf(D.b) : null, hf = D.hy >= 0 ? SFX_FAMS[D.hy] : null;
  if (hf && VF_SH[hf]) out.push([hf, D.a, 1]); if (fa && !out.some(x => x[0] === fa)) out.push([fa, D.a, out.length ? .6 : 1]); if (fb && !out.some(x => x[0] === fb)) out.push([fb, D.b, out.length ? .6 : 1]);
  const r = out.slice(0, 2); return VF2.inOld ? r.filter(x => VF2_OLD.has(x[0])) : r; };

/* ---------- loading: the new sheets live in art/fx2; a sheet not shown for a minute is let go ---------- */
vfSheet = function (f) { VF2.used[f] = performance.now(); let o = VF.sh[f]; if (o) return o.ok ? o : null; const M = VF_SH[f]; if (!M) return null; o = VF.sh[f] = { ok: false, img: new Image(), M };
  o.img.decoding = "async"; o.img.onload = () => { o.ok = true; VF.stat.loads.push(f); }; o.img.onerror = () => { o.bad = 1; }; o.img.src = "art/" + (M.d || "fx") + "/" + M.f + ".webp?v=" + (M.d ? 1323 : 1322); return null; };
setInterval(() => { try { const t = performance.now(); for (const f in VF.sh) { if (t - (VF2.used[f] || 0) < 60000) continue; const o = VF.sh[f]; delete VF.sh[f]; try { o.img.src = ""; } catch (e) {}
      for (const k of [...VF.tint.keys()]) if (k.startsWith(f + "|")) { const T = VF.tint.get(k); VF.tint.delete(k); try { T.c.width = T.c.height = 0; } catch (e) {} }
      if (VF.tex[f]) { try { VF.tex[f].dispose(); } catch (e) {} delete VF.tex[f]; } } } catch (e) {} }, 20000);

/* ---------- the tint, any grid; a sheet keeps its own colours when the set's palette is pale ---------- */
const vf2Pale = S2 => { if (S2.vf2P != null) return S2.vf2P; let m = 0; for (const q of [S2.v1, S2.v2, S2.v3]) { const mx = Math.max(q[0], q[1], q[2]), mn = Math.min(q[0], q[1], q[2]); m = Math.max(m, mx > 0 ? (mx - mn) / mx : 0); } return (S2.vf2P = m < .24); };
vfTint = function (f, S2, v, lvl) { const key = f + "|" + S2.k + "|" + v + "|" + lvl; let T = VF.tint.get(key); if (T) { VF.tint.delete(key); VF.tint.set(key, T); return T; }
  const sh = vfSheet(f); if (!sh) return null; const now = performance.now(); if (now - VF.bt > 40) { VF.bt = now; VF.bn = 0; } if (VF.bn >= 1) return null; VF.bn++;
  const M = sh.M, C = M.c || 4, R = Math.ceil((M.n || 16) / C), W = Math.max(64, M.w >> lvl), H = Math.max(64, M.h >> lvl), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true });
  x.imageSmoothingQuality = "high"; x.drawImage(sh.img, 0, 0, W, H); let id; try { id = x.getImageData(0, 0, W, H); } catch (e) { return null; } const p = id.data, P = vfPal(S2, v), bp = M.bp, fw = W / C, fh = H / R, gn = M.g || 1, nat = !!M.d && v !== 3 && vf2Pale(S2);
  const lumT = [0, 1, 2].map(i => P[i][0] * .3 + P[i][1] * .59 + P[i][2] * .11 + 1e-3);
  for (let y = 0; y < H; y++) { const my = M.mask ? ((y % fh) / fh - .5) * 2 : 0; for (let xx = 0; xx < W; xx++) { const i = (y * W + xx) * 4, a = p[i + 3] / 255; if (a < .004) { p[i + 3] = 0; continue; }
      const Y0 = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 255 * a; let Y = Math.max(0, (Y0 - bp) / (1 - bp)); if (M.mask) { const mx = ((xx % fw) / fw - .5) * 2, r = Math.sqrt(mx * mx * 1.15 + my * my * .55); Y *= Math.max(0, Math.min(1, (.82 - r) / .3)); }
      if (Y < .004) { p[i + 3] = 0; continue; } Y = Math.min(1.2, Y * gn); let r, g, b;
      if (nat) { const k = Y / Math.max(1e-4, Y0); r = p[i] / 255 * a * k; g = p[i + 1] / 255 * a * k; b = p[i + 2] / 255 * a * k; }
      else { const s = Math.min(1, Y * 1.1), j = s < .5 ? 0 : 1, k = s < .5 ? s * 2 : (s - .5) * 2, A0 = P[j], A1 = P[j + 1], l0 = lumT[j], l1 = lumT[j + 1];
        r = A0[0] + (A1[0] - A0[0]) * k; g = A0[1] + (A1[1] - A0[1]) * k; b = A0[2] + (A1[2] - A0[2]) * k; const lt = l0 + (l1 - l0) * k, sc = Y / lt; r *= sc; g *= sc; b *= sc; }
      let mx2 = Math.max(r, g, b); if (mx2 > .9) { const q = .9 / mx2; r *= q; g *= q; b *= q; mx2 = .9; } if (mx2 < .004) { p[i + 3] = 0; continue; } const al = mx2; p[i] = r / al * 255; p[i + 1] = g / al * 255; p[i + 2] = b / al * 255; p[i + 3] = al * 255; } }
  x.putImageData(id, 0, 0); T = { c, fw, fh, f, cols: C, nf: M.n || 16 }; VF.tint.set(key, T); VF.stat.tintMs += performance.now() - now;
  while (VF.tint.size > (MOBILE ? 12 : 18)) { const k0 = VF.tint.keys().next().value; const o = VF.tint.get(k0); VF.tint.delete(k0); try { o.c.width = o.c.height = 0; } catch (e) {} } return T; };
vfAtlas = function (f, S2, v, dw) { const M = VF_SH[f]; if (!M) return null; VF2.used[f] = performance.now(); const fw = M.w / (M.c || 4); let lvl = dw > fw * .52 ? 0 : dw > fw * .26 ? 1 : 2; if (!VF.big && lvl === 0 && MOBILE) lvl = dw > fw * .7 ? 0 : 1;
  for (let l = lvl; l >= 0; l--) { const T = VF.tint.get(f + "|" + S2.k + "|" + v + "|" + l); if (T) { if (l !== lvl) vfTint(f, S2, v, lvl); return T; } } for (let l = lvl + 1; l <= 2; l++) { const T = VF.tint.get(f + "|" + S2.k + "|" + v + "|" + l); if (T) { vfTint(f, S2, v, lvl); return T; } }
  return vfTint(f, S2, v, lvl); };
/* one frame of any grid (a half-pixel inset so a neighbour frame never bleeds in) */
vfBlit = function (ctx, m0, T, fr, loop, x, y, ang, w, h, ay, al, flip) { if (al <= .004 || !T) return; const N = T.nf || 16, C = T.cols || 4, n = Math.floor(fr), k = fr - n, i0 = loop ? ((n % N) + N) % N : Math.max(0, Math.min(N - 1, n)), i1 = loop ? (i0 + 1) % N : Math.min(N - 1, i0 + 1);
  ctx.setTransform(m0); ctx.translate(x, y); if (ang) ctx.rotate(ang); if (flip) ctx.scale(-1, 1); const fw = T.fw, fh = T.fh;
  if (k < .97) { ctx.globalAlpha = Math.min(1, al * (i1 === i0 ? 1 : 1 - k)); ctx.drawImage(T.c, (i0 % C) * fw + .5, Math.floor(i0 / C) * fh + .5, fw - 1, fh - 1, -w / 2, -h * ay, w, h); }
  if (k > .03 && i1 !== i0) { ctx.globalAlpha = Math.min(1, al * k); ctx.drawImage(T.c, (i1 % C) * fw + .5, Math.floor(i1 / C) * fh + .5, fw - 1, fh - 1, -w / 2, -h * ay, w, h); } VF.n++; };

/* ---------- the new families and the signature motifs ---------- */
/* budgets per place [Locker, hero, battle] */
const VF2_N = { magma: [7, 5, 3], obsidian: [5, 4, 2], spore: [5, 4, 2], steam: [3, 3, 2], lattice: [4, 3, 2], holo: [4, 3, 1], claws: [2, 2, 1] };
/* a ring or motif is never shown wider than about 1.8 times its 224 px frame on screen, so it stays sharp */
const vf2Cap = ds => 224 * 1.8 / Math.max(.25, ds || 1);
const vf2Sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const vf2Env = (age, life, fi, fo) => vf2Sm(age < fi ? age / fi : age > life - fo ? (life - age) / fo : 1);
/* the hull's outline as a clip: inside (the caustic wash) or outside (motifs behind the ship) */
function vf2Clip(ctx, m0, G2, inside) { ctx.setTransform(m0); ctx.beginPath(); const T = G2.top, B = G2.bot; ctx.moveTo(T[0][0], T[0][1]); for (const p of T) ctx.lineTo(p[0], p[1]); for (let i = B.length - 1; i >= 0; i--) ctx.lineTo(B[i][0], B[i][1]); ctx.closePath();
  if (!inside) { const L = G2.L * 12; ctx.rect(G2.c[0] - L, G2.c[1] - L, 2 * L, 2 * L); } ctx.clip(inside ? "nonzero" : "evenodd"); }
/* a pool of short-lived instances for one family (spawned on a timer, the first ones spread over their lives) */
function vf2Pool(st, f, now, mx, every, life, mk) { let act = 0; for (const c of st.I) if (c.f === f) act++;
  for (let q = st.pre ? mx - act : 1; q > 0 && act < mx && (st.pre || now >= (st.nx[f] || 0)); q--, act++) { st.nx[f] = now + every * (.7 + vfRnd() * .6); const c = mk(); c.f = f; c.life = life; c.t0 = st.pre ? now - vfRnd() * life * .8 : now; st.I.push(c); } }
function vf2Each(st, f, now, fn) { const I = st.I; for (let i = I.length - 1; i >= 0; i--) { const c = I[i]; if (c.f !== f) continue; const age = now - c.t0; if (age > c.life) { I.splice(i, 1); continue; } if (age >= 0) fn(c, age); } }
function vf2Layer(ctx, o, D, G2, mode, ds, fade) { const fams = vfFams(D).filter(x => !VF2_OLD.has(x[0])), tier = sfxTier(D), sg = tier >= 6 ? vf2SigOf(D.a) : null; if ((!fams.length && !sg) || !G2) return;
  const now = VF.tFix != null ? VF.tFix : performance.now() / 1000, mi = mode === "lk" ? 0 : mode === "hero" ? 1 : 2, L = G2.L, up = G2.up, ax = G2.ax, aft = G2.aft, cc = G2.c, st = o.vf2 || (o.vf2 = { k: "", I: [], nx: {} });
  if (st.k !== D.key) { st.k = D.key; st.I.length = 0; st.nx = {}; st.pre = 1; }
  let m0; try { m0 = ctx.getTransform(); } catch (e) { return; } ctx.save(); ctx.globalCompositeOperation = "lighter"; const aU = vfAng(up[0], up[1]), bat = mi === 2;
  const nOf = (f, wt) => Math.max(1, Math.round(VF2_N[f][mi] * wt)), at = (f, S2, dw, v) => { vfSheet(f); return vfReady(f) ? vfAtlas(f, S2, v || 0, dw * ds) : null; };
  for (const [f, S2, wt] of fams) { const M = VF_SH[f]; if (!M) continue; const fps = M.fps, a0 = fade * wt;
    if (f === "magma" || f === "obsidian") { const ob = f === "obsidian", T0 = at(f, S2, L * .36), T1 = at(f, S2, L * .36, 1); if (!T0) continue;
      vf2Pool(st, f, now, nOf(f, wt), bat ? 2.2 : 1.1, 7.5, () => ({ s: .06 + vfRnd() * .88, e: vfRnd() < .62 ? 0 : 1, z: (ob ? .36 : .34) + vfRnd() * .14, ph: vfRnd() * 36, fl: vfRnd() < .5, v: vfRnd() < .35, dr: (vfRnd() - .5) * .014 }));
      vf2Each(st, f, now, (c, age) => { const p = vfEnv(c.e ? G2.bot : G2.top, Math.max(.02, Math.min(.98, c.s + c.dr * age))), a = vf2Env(age, c.life, 1.6, 1.8) * .9 * a0, z = L * c.z;
        vfBlit(ctx, m0, c.v && T1 ? T1 : T0, now * fps + c.ph, true, p[0] + p[2] * L * .01, p[1] + p[3] * L * .01, vfAng(p[2], p[3]), z, z, .56, a, c.fl); }); }
    else if (f === "spore") { const T = at(f, S2, L * .42); if (!T) continue;
      vf2Pool(st, f, now, nOf(f, wt), bat ? 2 : 1.2, 6, () => ({ s: .1 + vfRnd() * .8, z: .36 + vfRnd() * .1, ph: vfRnd() * 36, fl: vfRnd() < .5 }));
      vf2Each(st, f, now, (c, age) => { const p = vfEnv(G2.top, c.s), u = age / c.life, X = p[0] - p[2] * L * .01 + up[0] * age * L * .05 + aft[0] * age * L * .02, Y = p[1] - p[3] * L * .01 + up[1] * age * L * .05 + aft[1] * age * L * .02, z = L * c.z;
        vfBlit(ctx, m0, T, now * fps + c.ph, true, X, Y, vfAng(p[2] * .3 + up[0] * .7, p[3] * .3 + up[1] * .7), z, z, .9, Math.pow(Math.sin(Math.PI * u), .9) * .72 * a0, c.fl); }); }
    else if (f === "steam") { const T = at(f, S2, L * .3); if (!T) continue;
      vf2Pool(st, f, now, nOf(f, wt), bat ? 2.4 : 1.5, 5, () => ({ s: .18 + vfRnd() * .64, z: .28 + vfRnd() * .08, ph: vfRnd() * 36, fl: vfRnd() < .5 }));
      vf2Each(st, f, now, (c, age) => { const p = vfEnv(G2.top, c.s), z = L * c.z; vfBlit(ctx, m0, T, now * fps + c.ph, true, p[0] + p[2] * L * .004, p[1] + p[3] * L * .004, vfAng(p[2] * .5 + up[0] * .5, p[3] * .5 + up[1] * .5), z, z, .96, vf2Env(age, c.life, 1.2, 1.6) * .75 * a0, c.fl); }); }
    else if (f === "lattice" || f === "holo") { const ho = f === "holo", T = at(f, S2, L * .3); if (!T) continue;
      vf2Pool(st, f, now, nOf(f, wt), bat ? 2.4 : .9, ho ? 3.4 : 3.6, () => ({ s: .1 + vfRnd() * .8, e: vfRnd() < .62 ? 0 : 1, o: .08 + vfRnd() * .14, z: (ho ? .3 : .24) + vfRnd() * .08, r: (vfRnd() - .5) * .3, sd: (vfRnd() * 1e4) | 0, ph: vfRnd() * 36 }));
      vf2Each(st, f, now, (c, age) => { const p = vfEnv(c.e ? G2.bot : G2.top, c.s), z = L * c.z; let a = 1; if (age < .5) { const q = Math.floor(age * 16); a = [0, .55, .15, .8, .35, 1, .7, 1][q % 8] * (age / .5 * .5 + .5); } else if (age > c.life - .6) a = (c.life - age) / .6 * (Math.floor(age * 18 + c.sd) % 5 === 0 ? .4 : 1);
        vfBlit(ctx, m0, T, now * fps + c.ph, true, p[0] + p[2] * L * c.o, p[1] + p[3] * L * c.o, aU + c.r, z, z, .5, a * .9 * a0, false); }); }
    else if (f === "tide") { const ts = L * (bat ? .9 : .72), T = at(f, S2, ts); if (!T) continue; ctx.save(); vf2Clip(ctx, m0, G2, true); const fr = now * fps, off = (now * .035 * ts) % (2 * ts), N = T.nf, C = T.cols, n = Math.floor(fr), k = fr - n, i0 = ((n % N) + N) % N, i1 = (i0 + 1) % N;
      /* mirrored tiles, all on the same frame, so the net runs on across the seams; the tiles drift slowly along the hull */
      for (let ix = -4; ix <= 3; ix++) { const u = ix * ts + off; if (u + ts / 2 < -L * 1.15 || u - ts / 2 > L * 1.15) continue; const X = cc[0] + ax[0] * u, Y = cc[1] + ax[1] * u;
        for (const [i, al] of [[i0, 1 - k], [i1, k]]) { if (al < .03) continue; ctx.setTransform(m0); ctx.translate(X, Y); ctx.rotate(aU); ctx.scale(ix % 2 ? -1 : 1, 1); ctx.globalAlpha = al * .17 * a0; ctx.drawImage(T.c, (i % C) * T.fw + .5, Math.floor(i / C) * T.fh + .5, T.fw - 1, T.fh - 1, -ts / 2, -ts / 2, ts, ts); VF.n++; } }
      ctx.restore(); }
    else if (f === "shard" || f === "lens") { const ln = f === "lens", cap = ln ? 1e9 : vf2Cap(ds), w0 = L * (ln ? 2.3 : 1.9), w = Math.min(w0, cap), h = w * (ln ? 1.05 / 2.3 : .5), T = at(f, S2, Math.min(w, L * 1.4)); if (!T) continue; vfBlit(ctx, m0, T, now * fps, true, cc[0], cc[1], aU, w, h, .5, (ln ? .27 : .7) * a0, false); }
    else if (f === "dust") { const T = at(f, S2, L * .9); if (!T) continue; const pt = vfEnv(G2.top, .05), pb = vfEnv(G2.bot, .05), mx = (pt[0] + pb[0]) / 2, my = (pt[1] + pb[1]) / 2, aA = vfAng(aft[0], aft[1]);
      const dz = Math.min(L * .9, vf2Cap(ds)); vfBlit(ctx, m0, T, now * fps, true, mx, my, aA - .785, dz, dz, .9, .6 * a0, false); }
    else if (f === "storm") { const T = at(f, S2, L * 1.25); if (!T) continue; const p = vfEnv(G2.top, .5); vfBlit(ctx, m0, T, now * fps, true, p[0] + up[0] * L * .34, p[1] + up[1] * L * .34, aU, L * 1.25, L * 1.05, .5, .85 * a0, false); }
    else if (f === "aurora") { const T = at(f, S2, L * 1.3); if (!T) continue; const p = vfEnv(G2.top, .32); vfBlit(ctx, m0, T, now * fps, true, p[0], p[1], vfAng(up[0] * .75 + aft[0] * .25, up[1] * .75 + aft[1] * .25), L * 1.4, L * .85, .92, .55 * a0, false); } }
  /* the signature motif, at 6 and 8 pieces */
  if (sg) { const S2 = D.a, a0 = fade * (tier >= 8 ? 1 : .75), M = VF_SH[sg], fps = M.fps, fr = now * fps;
    if (sg === "tentacle") { const T = at(sg, S2, L * .6); if (T) { const ss = tier >= 8 && !bat ? [.26, .5, .74] : [.3, .7];
        ss.forEach((s, j) => { const p = vfEnv(G2.bot, s), z = L * (j === 1 && ss.length === 3 ? .7 : .58); vfBlit(ctx, m0, T, fr + j * 11, true, p[0] - p[2] * L * .04, p[1] - p[3] * L * .04, vfAng(p[2] * .7 + aft[0] * .3, p[3] * .7 + aft[1] * .3), z, z, .96, .7 * a0, j % 2 === 1); }); } }
    else if (sg === "drones" || sg === "serpent") { const dr = sg === "drones", w = Math.min(L * (dr ? 2.2 : 2.1), vf2Cap(ds)), h = w * (dr ? .46 : .42), T = at(sg, S2, Math.min(w, L * 1.4)); if (T) vfBlit(ctx, m0, T, fr, true, cc[0], cc[1], aU, w, h, .5, (dr ? .68 : .55) * a0, false); }
    else if (sg === "cubes") { const T = at(sg, S2, L * .75); if (T) { const ss = tier >= 8 && !bat ? [.12, .5, .88] : [.14, .86]; ss.forEach((s, j) => { const pt = vfEnv(G2.top, s), pb = vfEnv(G2.bot, s), mid = j === 1 && ss.length === 3, z = L * (mid ? .6 : .75), off = mid ? .5 : .08;
        vfBlit(ctx, m0, T, fr + j * 9, true, (pt[0] + pb[0]) / 2 + up[0] * L * off, (pt[1] + pb[1]) / 2 + up[1] * L * off, aU, z, z, .5, .55 * a0, j % 2 === 1); }); } }
    else if (sg === "chains") { const T = at(sg, S2, L * .75); if (T) [.3, .7].forEach((s, j) => { const pt = vfEnv(G2.top, s), pb = vfEnv(G2.bot, s); vfBlit(ctx, m0, T, fr + j * 17, true, (pt[0] + pb[0]) / 2, (pt[1] + pb[1]) / 2, aU + (j ? .28 : -.28), L * .4, L * 1.05, .5, .22 * a0, !!j); }); }
    else if (sg === "claws") { const T = at(sg, S2, L * .6); if (T) { vf2Pool(st, sg, now, tier >= 8 ? VF2_N.claws[mi] : 1, bat ? 3.2 : 2.6, 1.8, () => ({ s: .15 + vfRnd() * .7, e: vfRnd() < .5 ? 1 : 0, r: (vfRnd() - .5) * 1.2, z: .55 + vfRnd() * .15, ph: vfRnd() * 36, fl: vfRnd() < .5 }));
        vf2Each(st, sg, now, (c, age) => { const p = vfEnv(c.e ? G2.bot : G2.top, c.s), z = L * c.z; vfBlit(ctx, m0, T, c.ph + age * fps * 1.5, true, p[0] + p[2] * L * .12, p[1] + p[3] * L * .12, vfAng(p[2], p[3]) + c.r, z, z, .5, vf2Env(age, c.life, .25, .9) * .9 * a0, c.fl); }); } }
    else if (sg === "eye") { const z = L * (bat ? .5 : .62), T = at(sg, S2, z); if (T) vfBlit(ctx, m0, T, fr, true, cc[0] + up[0] * L * .62, cc[1] + up[1] * L * .62, aU, z, z, .5, .95 * a0, false); }
    else { /* behind the ship: the corona, the rune circle, and small wings behind the stern */ const wg = sg === "wings", w = wg ? Math.min(L * .95, vf2Cap(ds)) : L * (sg === "corona" ? 1.6 : 2.1), h = sg === "runes" ? L * .85 : w, T = at(sg, S2, Math.min(w, L * 1.4)), lift = sg === "corona" ? .12 : wg ? .16 : -.05;
      const pw = wg ? (() => { const a = vfEnv(G2.top, .14), b = vfEnv(G2.bot, .14); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; })() : cc;
      if (T) { ctx.save(); vf2Clip(ctx, m0, G2, false); vfBlit(ctx, m0, T, fr, true, pw[0] + up[0] * L * lift, pw[1] + up[1] * L * lift, aU, w, h, .5, (sg === "wings" ? .7 : sg === "corona" ? .62 : .55) * a0, false); ctx.restore(); } } }
  if (st.pre && st.I.length) st.pre = 0;
  ctx.restore(); VF2.st.inst = VF.n; VF.n = 0; }
/* v1322's layer draws its own families; then the new ones and the signature motif */
{ const l0 = vfLayer; vfLayer = function (ctx, o, D, G2, mode, ds, fade) { VF2.inOld = 1; try { l0.apply(this, arguments); } finally { VF2.inOld = 0; } const t0 = performance.now();
    try { vf2Layer(ctx, o, D, G2, mode, ds, fade); } catch (e) { if (!(VF2.err & 1)) { VF2.err |= 1; console.warn("vf2 layer", e); } } const k = mode === "lk" ? "lk" : mode === "hero" ? "hero" : "bat"; VF2.st[k] = VF2.st[k] * .9 + (performance.now() - t0) * .1; }; }
/* the procedural signature under a filmic motif is quieter */
{ const d0 = sgDraw; sgDraw = function (ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { try { if (D && sfxTier(D) >= 6 && vfOn()) { const s = vf2SigOf(D.a); if (s && vfReady(s)) fade *= s === "claws" || s === "wings" ? 0 : .5; } } catch (e) {} return d0.call(this, ctx, o, D, art, cx, cy, L, face, fade, pass, opt); }; }

/* ---------- the galaxy map: the same billboards for every family, any grid (frame indices in v1322's 16-frame space, scaled per sheet) ---------- */
const VF2_MP = { magma: 1, obsidian: 1, tide: 1, lens: 1, storm: 1, shard: 4, dust: 4, spore: 2, steam: 2, aurora: 2, lattice: 5, holo: 5 };
Object.assign(VF_MN, { magma: [4, 0], obsidian: [4, 0], tide: [3, 0], lens: [2, 0], storm: [2, 0], shard: [2, 0], dust: [3, 0], spore: [4, 0], steam: [3, 0], aurora: [2, 0], lattice: [3, 0], holo: [3, 0] });
const VF2_FS = `uniform sampler2D uMap; uniform vec3 uC1, uC2, uC3; uniform float uBp, uLoop, uMask, uG, uC, uN; varying vec2 vUv; varying float vF; varying float vA;
vec4 cel(float i) { i = uLoop > .5 ? mod(i, uN) : clamp(i, 0., uN - 1.); vec2 cc = vec2(mod(i, uC), floor(i / uC)); return texture2D(uMap, vec2((cc.x + vUv.x) / uC, 1. - (cc.y + 1. - vUv.y) / uC)); }
void main() { if (vA < .004) discard; float f2 = vF * uN / 16., n = floor(f2), k = f2 - n; vec4 s0 = cel(n), s1 = cel(n + 1.); vec4 s = uLoop > .5 || n < uN - 1. ? mix(s0, s1, k) : s0;
  float Y = dot(s.rgb * s.a, vec3(.3, .59, .11)); Y = max(0., (Y - uBp) / (1. - uBp)); if (uMask > .5) { vec2 m = (vUv - .5) * 2.; Y *= clamp((.82 - sqrt(m.x * m.x * 1.15 + m.y * m.y * .55)) / .3, 0., 1.); }
  Y = min(1.2, Y * uG); float q = min(1., Y * 1.1); vec3 T = q < .5 ? mix(uC1, uC2, q * 2.) : mix(uC2, uC3, q * 2. - 1.); vec3 c = T * (Y / max(dot(T, vec3(.3, .59, .11)), 1e-3)); float mx = max(c.r, max(c.g, c.b)); c *= min(1., .9 / max(mx, 1e-4));
  gl_FragColor = vec4(c * vA, 0.); }`;
vfMapAdd = function (grp) { const o = grp && grp.userData.mfx; if (!o || !vfOn() || o.tier < 4 || o.q < 2) return; const fams = vfFams(o.D); if (!fams.length) return; o.vf = [];
  for (const [f, S2, wt] of fams) { vfSheet(f); const M = VF_SH[f], P = VF2_MP[f] != null ? VF2_MP[f] : VF_FAMS.indexOf(f); if (!M || P < 0 || !VF_MN[f]) continue; const pal = vfPal(S2, f === "sand" ? 3 : 0);
    const u = { uMap: { value: null }, uT: { value: 0 }, uFade: { value: 1 }, uFam: { value: P }, uTier: { value: o.tier }, uHull: { value: new TH.Vector3().fromArray(o.hull) }, uAsp: { value: new TH.Vector2(1, M.h / M.w) },
      uC1: { value: new TH.Vector3().fromArray(pal[0]) }, uC2: { value: new TH.Vector3().fromArray(pal[1]) }, uC3: { value: new TH.Vector3().fromArray(pal[2]) }, uBp: { value: M.bp }, uLoop: { value: M.d || !(f === "frost" || f === "smoke") ? 1 : 0 },
      uMask: { value: M.mask ? 1 : 0 }, uG: { value: M.g || 1 }, uC: { value: M.c || 4 }, uN: { value: M.n || 16 } };
    const m = new TH.ShaderMaterial({ uniforms: u, vertexShader: VF_VS, fragmentShader: VF2_FS, transparent: true, depthWrite: false, depthTest: true, blending: TH.CustomBlending, blendEquation: TH.AddEquation, blendSrc: TH.OneFactor, blendDst: TH.OneFactor, side: TH.DoubleSide });
    const me = new TH.Mesh(vfMapGeo(f, o.tier), m); me.frustumCulled = false; me.matrixAutoUpdate = false; me.renderOrder = 14; me.userData.grp = grp; me.visible = false; const s0 = o.s0, wk = wt;
    me.onBeforeRender = () => { const t = vfTex(f); if (!t) { u.uFade.value = 0; return; } u.uMap.value = t; mfxPlace(me, s0, (o.grp.userData.fz || 1) * FLAG_K * (o.Lm || 1)); u.uT.value = ascNow() % 1800; u.uFade.value = s0.dead ? 0 : o.fade * wk * (o.vfK || 1); };
    grp.add(me); o.vf.push(me); } };

/* ---------- set emblems: one image per set, shared, loaded when seen, freed when not ---------- */
const VFE = { im: new Map(), cv: new Set(), io: null, raf: 0, last: 0, bk: null, st: { ms: 0, n: 0, loads: 0, frees: 0, live: 0 } };
const vfeStill = () => { try { if (WEAK || MEMT >= 1 || G.glSafe) return true; if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return true; } catch (e) {} return false; };
function vfeGet(k) { if (!k || !BSET[k]) return null; let o = VFE.im.get(k); if (!o) { o = { k, img: new Image(), ok: 0, bad: 0, use: 0, mip: null }; o.img.decoding = "async"; o.img.onload = () => { try { vfeClean(o); } catch (e) {} o.ok = 1; VFE.st.loads++; vfeKick(); }; o.img.onerror = () => { o.bad = 1; };
    o.img.src = "art/fx2/s_" + k + ".webp?v=1323"; VFE.im.set(k, o); } o.use = performance.now(); return o.ok ? o : null; }
/* once per image: the video's faint haze under a black point, capped below white (the cleaned copy replaces the image) */
function vfeClean(o) { const W = o.img.naturalWidth, H = o.img.naturalHeight; if (W !== 1040 || H !== 1040) return; const t0 = performance.now(), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(o.img, 0, 0);
  const id = x.getImageData(0, 0, W, H), p = id.data, bp = .045; for (let i = 0; i < p.length; i += 4) { const a = p[i + 3] / 255; if (a < .004) { p[i + 3] = 0; continue; } const Y0 = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 255 * a, Y = Math.max(0, (Y0 - bp) / (1 - bp)); if (Y < .004) { p[i + 3] = 0; continue; }
    const k = Y / Y0; let r = p[i] / 255 * a * k, g = p[i + 1] / 255 * a * k, b = p[i + 2] / 255 * a * k, m = Math.max(r, g, b); if (m > .94) { const q = .94 / m; r *= q; g *= q; b *= q; m = .94; } p[i] = r / m * 255; p[i + 1] = g / m * 255; p[i + 2] = b / m * 255; p[i + 3] = m * 255; }
  x.putImageData(id, 0, 0); o.img.src = ""; o.img = c; VFE.st.cleanMs = performance.now() - t0; }
/* the backdrops use only the emblem's bright core: a half-size copy, dim haze dropped (a high black point), a little desaturated */
function vfeCore(o) { if (o.core) return o.core; const c = document.createElement("canvas"); c.width = c.height = 520; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(o.img, 0, 0, 520, 520);
  const id = x.getImageData(0, 0, 520, 520), p = id.data, bp = .24; for (let i = 0; i < p.length; i += 4) { const a = p[i + 3] / 255; if (a < .004) { p[i + 3] = 0; continue; } const r0 = p[i] / 255 * a, g0 = p[i + 1] / 255 * a, b0 = p[i + 2] / 255 * a, Y0 = r0 * .3 + g0 * .59 + b0 * .11, Y = Math.max(0, (Y0 - bp) / (1 - bp));
    if (Y < .004) { p[i + 3] = 0; continue; } const k = Y / Y0, r = (r0 * .65 + Y0 * .35) * k, g = (g0 * .65 + Y0 * .35) * k, b = (b0 * .65 + Y0 * .35) * k, m = Math.min(.9, Math.max(r, g, b)) || 1e-3; p[i] = Math.min(255, r / m * 255); p[i + 1] = Math.min(255, g / m * 255); p[i + 2] = Math.min(255, b / m * 255); p[i + 3] = m * 255; }
  x.putImageData(id, 0, 0); return (o.core = c); }
/* a half-size copy for small emblems, so a 208 px frame shrinks cleanly */
function vfeSrc(o, dw) { if (dw < 120) { if (!o.mip) { const c = document.createElement("canvas"); c.width = c.height = 520; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(o.img, 0, 0, 520, 520); o.mip = c; } return [o.mip, 104]; } return [o.img, 208]; }
/* one moment of the loop (the frames cross-faded; a still frame on weak devices), additive into x */
function vfeDraw(x, o, t, dx, dy, dw, dh, al, still, core) { const [src, fw] = core ? [vfeCore(o), 104] : vfeSrc(o, Math.max(dw, dh)), N = 25; x.imageSmoothingQuality = "high";
  if (still) { const i = 12; x.globalAlpha = al; x.drawImage(src, (i % 5) * fw + .5, Math.floor(i / 5) * fw + .5, fw - 1, fw - 1, dx, dy, dw, dh); return; }
  const fr = ((t / 8 * N) % N + N) % N, n = Math.floor(fr), k = fr - n, i0 = n, i1 = (n + 1) % N;
  if (k < .97) { x.globalAlpha = al * (1 - k); x.drawImage(src, (i0 % 5) * fw + .5, Math.floor(i0 / 5) * fw + .5, fw - 1, fw - 1, dx, dy, dw, dh); }
  if (k > .03) { x.globalAlpha = al * k; x.drawImage(src, (i1 % 5) * fw + .5, Math.floor(i1 / 5) * fw + .5, fw - 1, fw - 1, dx, dy, dw, dh); } }
const vfeTag = (k, cls) => BSET[k] ? `<canvas class="vfem ${cls || ""}" data-vfem="${k}" aria-hidden="true"></canvas>` : "";
function vfeScan() { const L = document.querySelectorAll("canvas.vfem:not([data-on])"); if (!L.length) return; if (!VFE.io && window.IntersectionObserver) VFE.io = new IntersectionObserver(es => { for (const e of es) e.target._vis = e.isIntersecting; vfeKick(); }, { rootMargin: "40px" });
  for (const cv of L) { cv.dataset.on = 1; cv._vis = !VFE.io; VFE.cv.add(cv); if (VFE.io) VFE.io.observe(cv); } vfeKick(); }
function vfeKick() { if (!VFE.raf && VFE.cv.size) VFE.raf = requestAnimationFrame(vfeLoop); }
function vfeLoop(t) { VFE.raf = 0; if (!VFE.cv.size) return; const still = vfeStill(); let live = 0, anim = 0;
  if (!document.hidden && t - VFE.last >= 40) { VFE.last = t; const t0 = performance.now(), s = t / 1000;
    for (const cv of VFE.cv) { if (!cv.isConnected) { VFE.cv.delete(cv); if (VFE.io) VFE.io.unobserve(cv); continue; } if (!cv._vis) continue; const r = cv.clientWidth; if (!r) continue; live++;
      const dp = Math.min(2.5, window.devicePixelRatio || 1), W = Math.round(r * dp), H = Math.round((cv.clientHeight || r) * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cv._dk = ""; }
      const o = vfeGet(cv.dataset.vfem); if (!o) { anim = 1; continue; } if (still && cv._dk === o.k + W) continue; const x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = "lighter"; vfeDraw(x, o, s + (cv._ph || (cv._ph = (o.k.charCodeAt(1) % 8) * .7)), 0, 0, W, H, 1, still); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; cv._dk = o.k + W; if (!still) anim = 1; }
    VFE.st.ms = VFE.st.ms * .9 + (performance.now() - t0) * .1; VFE.st.live = live; } else anim = 1;
  if (VFE.cv.size && (anim || [...VFE.cv].some(c => c._vis && !c._dk))) VFE.raf = requestAnimationFrame(vfeLoop); }
/* free an image a few seconds after nothing on screen uses it (the Locker backdrop and battle keep theirs alive while they draw) */
setInterval(() => { try { const t = performance.now(); for (const [k, o] of VFE.im) { if (t - o.use < 6000) continue; let seen = false; for (const cv of VFE.cv) if (cv._vis && cv.dataset.vfem === k && cv.isConnected) { seen = true; break; } if (seen) { o.use = t; continue; }
      try { if (o.img.getContext) o.img.width = o.img.height = 0; else o.img.src = ""; if (o.mip) o.mip.width = o.mip.height = 0; if (o.core) o.core.width = o.core.height = 0; } catch (e) {} VFE.im.delete(k); VFE.st.frees++; } } catch (e) {} }, 2000);
setInterval(() => { try { vfeScan(); } catch (e) {} }, 700);
/* a soft round copy of the loop, faded at its edges, for the backdrops (optionally with the ship cut out of it) */
function vfeSoft(o, t, S, still, cut, slot, ck) { const B = VFE.bks || (VFE.bks = {}), c = B[slot || 0] || (B[slot || 0] = document.createElement("canvas")); if (c.width !== S) { c.width = c.height = S; c._k = ""; }
  /* the loop runs at half speed behind the ship: the soft copy is redrawn about eight times a second */ const kk = o.k + (ck || ""); if (c._k === kk && Math.abs(t - c._t) < (still ? 1e9 : .0625)) return c; c._k = kk; c._t = t; const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, S, S);
  x.globalCompositeOperation = "lighter"; vfeDraw(x, o, t, 0, 0, S, S, 1, still, 1); x.globalAlpha = 1; x.globalCompositeOperation = "destination-in"; const g = x.createRadialGradient(S / 2, S / 2, S * .16, S / 2, S / 2, S * .5); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(.55, "rgba(0,0,0,.7)"); g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g; x.fillRect(0, 0, S, S); if (cut) { x.globalCompositeOperation = "destination-out"; cut(x); } x.globalCompositeOperation = "source-over"; return c; }
const vfeMine8 = () => { try { const D = sfxMine(); return D && sfxTier(D) >= 8 ? D.a.k : null; } catch (e) { return null; } };
/* the Locker: behind the turning flagship (drawn just before the studio's frame of the ship goes on the canvas) */
function vfeLkHook(cv) { const x = cv.getContext("2d"); if (x.__vfe) return; x.__vfe = 1; const di = x.drawImage;
  x.drawImage = function (img) { try { const St = studio(); if (St && img === St.cv && arguments.length === 5) vfeLkBack(this, cv); } catch (e) { if (!(VF2.err & 2)) { VF2.err |= 2; console.warn("vfe locker", e); } } return di.apply(this, arguments); }; }
function vfeLkBack(x, cv) { const k = vfeMine8(); if (!k) return; const o = vfeGet(k); if (!o) return; const t0 = performance.now(), W = cv.width, H = cv.height, R = Math.min(W * .5, H * .62), S = Math.min(384, Math.round(R * 2)), still = vfeStill();
  const c = vfeSoft(o, t0 / 2000, S, still); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "lighter"; x.globalAlpha = .07; x.drawImage(c, W / 2 - R, H * .5 - R, R * 2, R * 2); x.restore(); VFE.st.back = (VFE.st.back || 0) * .9 + (performance.now() - t0) * .1; }
{ const d0 = lkfsDraw; lkfsDraw = function (cv, t) { try { vfeLkHook(cv); } catch (e) {} return d0.apply(this, arguments); }; }
/* the Flagship tab's hero: the picture is under the effects canvas, so the ship is cut out of the backdrop */
{ const f0 = fsFxFrame; fsFxFrame = function (cv, t) { const r = f0.apply(this, arguments); try { vfeHeroBack(cv); } catch (e) { if (!(VF2.err & 4)) { VF2.err |= 4; console.warn("vfe hero", e); } } return r; }; }
function vfeHeroBack(cv) { if (cv.closest("#bsdone")) return; const k = vfeMine8(); if (!k) return; let mine = null; try { mine = fsBuilt() ? fsLookCode(fsLookOf(fsOf())) : ""; } catch (e) {} if (!(cv.dataset.lk === mine || cv.dataset.sfx === "me")) return;
  const im = cv.parentElement && cv.parentElement.querySelector("img"); if (!im || !im.complete || !im.naturalWidth) return; const o = vfeGet(k); if (!o) return; const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
  const cr = cv.getBoundingClientRect(), ir = im.getBoundingClientRect(), iw = im.naturalWidth, ih = im.naturalHeight, fit = getComputedStyle(im).objectFit, kk = fit === "contain" || fit === "scale-down" ? Math.min(ir.width / iw, ir.height / ih) : fit === "cover" ? Math.max(ir.width / iw, ir.height / ih) : 0;
  const dw = kk ? iw * kk : ir.width, dh = kk ? ih * kk : ir.height, cx = ir.left - cr.left + ir.width / 2, cy = ir.top - cr.top + ir.height / 2, R = Math.min(W * .5, H * .7), S = Math.min(384, Math.round(R * 2 * (cv.width / W))), sc = S / (R * 2);
  const c = vfeSoft(o, performance.now() / 2000, S, vfeStill(), q => { for (const [ox, oy] of [[0, 0], [-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5]]) q.drawImage(im, (cx - dw / 2 - (cx - R) + ox) * sc, (cy - dh / 2 - (cy - R) + oy) * sc, dw * sc, dh * sc); }, 1, [cx, cy, dw, dh, R, im.src.length].map(v => Math.round(v)).join(","));
  const x = cv.getContext("2d"), dpr = cv.width / W; x.save(); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalCompositeOperation = "destination-over"; x.globalAlpha = .08; x.drawImage(c, cx - R, cy - R, R * 2, R * 2); x.restore(); }
/* battle: only the 8-piece entrance, behind the hull, rising and fading over about five seconds */
{ const b0 = sfxBat; sfxBat = function (ctx, e, x, y, L0, d, fade, face, pass, lo) { const r = b0.apply(this, arguments); if (pass === 0) try { vfeBat(ctx, e, x, y, L0, fade); } catch (er) { if (!(VF2.err & 8)) { VF2.err |= 8; console.warn("vfe bat", er); } } return r; }; }
function vfeBat(ctx, e, x, y, L0, fade) { const D = e.sfx; if (!D || sfxTier(D) < 8 || e.sfxT0 == null || sfxQ() < 1) return; const k = (performance.now() - e.sfxT0) / 1000, dur = 5.6; if (k < 0 || k > dur) return; const o = vfeGet(D.a.k); if (!o) return;
  const al = Math.pow(Math.sin(Math.PI * k / dur), .8) * .62 * fade, R = L0 * 1.35; ctx.save(); ctx.globalCompositeOperation = "lighter"; vfeDraw(ctx, o, k + 1, x - R, y - R, R * 2, R * 2, al, vfeStill()); ctx.restore(); }
/* the Set Book's cards and the Flagship tab's set rows */
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { vfeDecor(); } catch (e) {} return r; }; }
function vfeDecor() { for (const h of document.querySelectorAll('.bscard[id^="bs-"] > .bsch')) { if (h.querySelector("canvas.vfem")) continue; const k = h.parentElement.id.slice(3); if (BSET[k]) h.insertAdjacentHTML("afterbegin", vfeTag(k, "vfem-bk")); }
  for (const r of document.querySelectorAll(".stmr[data-vfk] > .stmh")) { if (r.querySelector("canvas.vfem")) continue; const k = r.parentElement.dataset.vfk; if (BSET[k]) r.insertAdjacentHTML("afterbegin", vfeTag(k, "vfem-st")); } vfeScan(); }
{ const s0 = stmCardHTML; stmCardHTML = function (f) { let h = s0.apply(this, arguments); try { if (h && h.indexOf('class="stmr"') >= 0) { const c = fsSetCounts(fsEquipped(f)), ks = Object.keys(c).filter(k => BSET[k] && c[k] >= 2).sort((a, b) => c[b] - c[a]).slice(0, 2); let i = 0;
      h = h.replace(/<div class="stmr" /g, m => ks[i] ? `<div class="stmr" data-vfk="${ks[i++]}" ` : m); } } catch (e) {} return h; }; }
/* the set-complete reveal: the set's emblem large at the centre of its eight pieces */
{ const c0 = bsCeremony; bsCeremony = function (k, lo) { const r = c0.apply(this, arguments); try { let n = 0; const go = () => { const el = document.getElementById("bsdone"), cr = el && el.querySelector(".bsdcr"); if (!cr) { if (n++ < 40) setTimeout(go, 400); return; }
        if (!cr.querySelector("canvas.vfem")) { cr.insertAdjacentHTML("afterbegin", vfeTag(k, "vfem-xl")); vfeScan(); } }; setTimeout(go, 650); } catch (e) {} return r; }; }
/* "<Set> awakened" */
{ const a0 = rtAwShow; rtAwShow = function (k) { const r = a0.apply(this, arguments); try { const el = document.getElementById("rtaw"), b = el && el.querySelector(".rtawc > b"); if (b && !el.querySelector("canvas.vfem")) { b.insertAdjacentHTML("beforebegin", vfeTag(k, "vfem-aw")); vfeScan(); } } catch (e) {} return r; }; }
(() => { const st = document.createElement("style"); st.textContent = `canvas.vfem{display:block;flex:none;pointer-events:none}
.bsch>canvas.vfem-bk{width:48px;height:48px;margin:-6px 0 -6px -4px}.bsch:has(>canvas.vfem){align-items:center;justify-content:flex-start;gap:8px}.bsch:has(>canvas.vfem)>b{flex:1;min-width:0}
.stmh>canvas.vfem-st{width:34px;height:34px;margin:-4px 0 -4px -2px;align-self:center}
#bsdone .bsdcr>canvas.vfem-xl{position:absolute;left:50%;top:50%;width:210px;height:210px;margin:-105px;opacity:0;transition:opacity 2.4s ease 1.6s}#bsdone.on .bsdcr>canvas.vfem-xl{opacity:1}#bsdone .bsdcr:has(>canvas.vfem-xl) .bsdcore{display:none}
.rtawc>canvas.vfem-aw{width:150px;height:150px;margin:-4px auto 6px}`; document.head.appendChild(st); })();
window.VFE = VFE; window.VF2 = VF2;
