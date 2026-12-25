/* ---------- v1322 FILMIC SET EFFECTS FROM VIDEO SPRITE SHEETS (owner: "ultra dynamic and highly visually engaging special effects" for set
   gear). Six sprite sheets cut from Higgsfield AI video (Kling 4.5), 4 x 4 frames each, RGBA with straight alpha (docs/art/fx/fx_*.webp):
   flame tongues, a growing snowflake, violet smoke wisps, an electric arc, a stream of gold sand, a holographic hex panel. They become real
   effects on the set hull, on top of v1320/v1321's clean pass (rim, seams, hot points) and in its spirit: small, sharp, slow, no haze, no
   wash, no white flashes, no swelling.
   - Flames (flames, magma, corona and sun sets): rows of flame tongues standing on the hull's upper silhouette, each instance laid along the
     rim's normal (leaning up), playing through the frames with its own phase and a slight shift of the set's colours; at 6 / 8 pieces a short
     flame wake streams from the engines.
   - Frost: crystals bloom on the hull's edge (the growth played once), hold, then fade; a bigger crystallize burst when a set completes
     (8 pieces shown in the Locker, the 8-piece entrance in battle, the Set Book reveal) and when the flagship takes a hit in battle.
   - Void smoke (void, Kraken, Nyx veil sets): a few wisps peel off the upper edges and rise, tinted to the set.
   - Sparks (pirate, Terran sparks, the thunderstorm blend): arcs jump between hot points or crawl along the rim for a few frames, randomly timed.
   - Sand (pyramid, sandstorm): S-shaped streams of glittering sand spiral slowly round the ship's long axis.
   - Holo (holo glyphs, cube, Continuum): small holographic panels flicker in near the hull and fade (the bright middle frames, a soft mask
     crops the grid so they read as floating panels).
   4 + 4 blends mix the two sets' families. Every sheet is tinted into the set's colours once (luminance kept, the cores keep their brightness,
   never pushed to white) and kept as a small mip chain; frames cross-fade so the motion is smooth at a slow frame rate.
   Where: the Locker's turning flagship (the hull's silhouette from its own projected vertices, so the effects follow the model), the
   Flagship tab / Set Book hero and battle (from the ship picture's silhouette; battle with fewer instances), and the galaxy map on the one or
   two nearest flagships only (billboards animated on the GPU from one shared mip-mapped texture per sheet).
   The sheets load lazily, once, only for a family that is shown. Weak devices, low effects, memory-tier phones and GPU-safe mode keep the
   v1321 procedural look unchanged; where the sheets show, the procedural element under them is quieter (rim, seams, signature, mastery stay).
   Every capability of v1307-v1321 is kept. ---------- */
const VF = { off: false, tFix: null /* a frozen moment, for checking the art */, sh: {}, tint: new Map(), ag: new Map(), tex: {}, bn: 0, bt: 0, n: 0, err: 0, bat: 0,
  stat: { lk: 0, bat: 0, hero: 0, inst: 0, tintMs: 0, loads: [], bytes: 0 } };
/* the sheets: file, size, 4 x 4 frames; base = where a frame's foot is (0 top, 1 bottom); bp = black point (drops the video's haze) */
const VF_SH = { flame: { f: "fx_flame", w: 1024, h: 820, base: .79, bp: .03, fps: 4.2, g: 1 }, frost: { f: "fx_frost", w: 1024, h: 1024, base: .5, bp: .06, fps: 9, g: 1.7 },
  smoke: { f: "fx_smoke", w: 1024, h: 1024, base: .86, bp: .03, fps: 3.6, g: 2 }, arc: { f: "fx_arc", w: 1024, h: 408, base: .5, bp: .1, fps: 10, g: 2.4 },
  sand: { f: "fx_sand", w: 1024, h: 916, base: .5, bp: .05, fps: 4, g: 3 }, holo: { f: "fx_holo", w: 616, h: 1024, base: .5, bp: .035, fps: 3, mask: 1, g: 5 } };
/* where each smoke frame's lowest wisp is (px of 256), so a wisp starts right on the edge */
const VF_SMB = [250, 248, 240, 238, 236, 236, 234, 227, 221, 213, 209, 207, 205, 194, 191, 177];
const VF_FAMS = ["flame", "frost", "smoke", "arc", "sand", "holo"];
const VF_BYFAM = { flame: "flame", magma: "flame", frost: "frost", smoke: "smoke", arc: "arc", sand: "sand", holo: "holo" };
/* signature kinds the owner named: pirates spark, pyramids pour sand, the Cube and Continuum show holo panels, Kraken and Nyx veils smoke, coronas burn */
const VF_KIND1 = { pirate: "arc", pyramid: "sand", cube: "holo" }, VF_KIND2 = { kraken: "smoke", veil: "smoke", corona: "flame", sun: "flame", reticle: "holo", storm: "arc" };
function vfOn() { if (VF.off) return false; try { if (sfxQ() < 2) return false; if (typeof WEAK !== "undefined" && WEAK) return false; if (typeof MEMT !== "undefined" && MEMT >= 1) return false; if (G.glSafe) return false; } catch (e) { return false; } return true; }
function vfFamOf(A) { if (!A) return null; if (A.vfF !== undefined) return A.vfF; let kd = ""; try { const g = SFX_SIG(A.k); kd = g && g.kind || ""; } catch (e) {}
  return (A.vfF = VF_KIND1[kd] || VF_BYFAM[A.fam] || VF_KIND2[kd] || null); }
/* the families a look shows, with the set whose colours each takes (max two) */
function vfFams(D) { if (!D || sfxTier(D) < 4) return []; const out = [], fa = vfFamOf(D.a), fb = D.b ? vfFamOf(D.b) : null;
  if (fa) out.push([fa, D.a, 1]); if (fb && fb !== fa) out.push([fb, D.b, out.length ? .6 : 1]);
  if (D.hy >= 0 && SFX_FAMS[D.hy] === "storm" && !out.some(x => x[0] === "arc")) out.push(["arc", D.a.fam === "arc" ? D.a : D.b || D.a, .7]); return out.slice(0, 2); }

/* ---------- loading: one image per sheet, once, when first needed ---------- */
function vfSheet(f) { let o = VF.sh[f]; if (o) return o.ok ? o : null; const M = VF_SH[f]; if (!M) return null; o = VF.sh[f] = { ok: false, img: new Image(), M };
  o.img.decoding = "async"; o.img.onload = () => { o.ok = true; VF.stat.loads.push(f); }; o.img.onerror = () => { o.bad = 1; }; o.img.src = "art/fx/" + M.f + ".webp?v=1322"; return null; }
const vfReady = f => !!(VF.sh[f] && VF.sh[f].ok);

/* ---------- the tint: once per sheet, palette and mip level; luminance kept, cores keep their light, capped below white ---------- */
/* sand stays glittering gold: the sheet's own gold, shifted toward the set's warmest, most saturated colour (a little when that colour is pale) */
function vfSandPal(S2) { let best = null, bs = -1; for (const q of [S2.v1, S2.v2, S2.v3]) { const mx = Math.max(q[0], q[1], q[2]), mn = Math.min(q[0], q[1], q[2]), sat = mx > 0 ? (mx - mn) / mx : 0, warm = q[0] - q[2], sc = sat + warm * .4; if (sc > bs) { bs = sc; best = [q, sat, warm]; } }
  const [q, sat, warm] = best, k = sat > .35 && warm > -.1 ? .3 : .1, mx = Math.max(q[0], q[1], q[2]) || 1, hq = [q[0] / mx, q[1] / mx, q[2] / mx], m = (g, kk) => { const gm = Math.max(g[0], g[1], g[2]); return [g[0] + (hq[0] * gm - g[0]) * kk, g[1] + (hq[1] * gm - g[1]) * kk, g[2] + (hq[2] * gm - g[2]) * kk]; };
  return [m([.62, .36, .1], k), m([.96, .7, .28], k), m([1, .88, .56], k * .6)]; }
function vfPal(S2, v) { const a = S2.v1, b = S2.v2, c = S2.v3; if (!v) return [a, b, c]; if (v === 3) return vfSandPal(S2); if (v === 2) return [b, c, c]; const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]; return [m(a, b, .4), m(b, c, .25), m(c, b, .3)]; }
function vfTint(f, S2, v, lvl) { const key = f + "|" + S2.k + "|" + v + "|" + lvl; let T = VF.tint.get(key); if (T) { VF.tint.delete(key); VF.tint.set(key, T); return T; }
  const sh = vfSheet(f); if (!sh) return null; const now = performance.now(); if (now - VF.bt > 40) { VF.bt = now; VF.bn = 0; } if (VF.bn >= 1) return null; VF.bn++;
  const M = sh.M, W = Math.max(64, M.w >> lvl), H = Math.max(64, M.h >> lvl), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true });
  x.imageSmoothingQuality = "high"; x.drawImage(sh.img, 0, 0, W, H); let id; try { id = x.getImageData(0, 0, W, H); } catch (e) { return null; } const p = id.data, P = vfPal(S2, v), bp = M.bp, fw = W / 4, fh = H / 4;
  const lumT = [0, 1, 2].map(i => P[i][0] * .3 + P[i][1] * .59 + P[i][2] * .11 + 1e-3);
  for (let y = 0; y < H; y++) { const my = M.mask ? ((y % fh) / fh - .5) * 2 : 0; for (let xx = 0; xx < W; xx++) { const i = (y * W + xx) * 4, a = p[i + 3] / 255; if (a < .004) { p[i + 3] = 0; continue; }
      let Y = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 255 * a; Y = Math.max(0, (Y - bp) / (1 - bp)); if (M.mask) { const mx = ((xx % fw) / fw - .5) * 2, r = Math.sqrt(mx * mx * 1.15 + my * my * .55); Y *= Math.max(0, Math.min(1, (.82 - r) / .3)); }
      if (Y < .004) { p[i + 3] = 0; continue; } Y = Math.min(1.2, Y * (M.g || 1)); const s = Math.min(1, Y * 1.1), j = s < .5 ? 0 : 1, k = s < .5 ? s * 2 : (s - .5) * 2, A0 = P[j], A1 = P[j + 1], l0 = lumT[j], l1 = lumT[j + 1];
      let r = A0[0] + (A1[0] - A0[0]) * k, g = A0[1] + (A1[1] - A0[1]) * k, b = A0[2] + (A1[2] - A0[2]) * k; const lt = l0 + (l1 - l0) * k, sc = Y / lt; r *= sc; g *= sc; b *= sc;
      let mx2 = Math.max(r, g, b); if (mx2 > .9) { const q = .9 / mx2; r *= q; g *= q; b *= q; mx2 = .9; } const al = mx2; p[i] = r / al * 255; p[i + 1] = g / al * 255; p[i + 2] = b / al * 255; p[i + 3] = al * 255; } }
  x.putImageData(id, 0, 0); T = { c, fw, fh, f }; VF.tint.set(key, T); VF.stat.tintMs += performance.now() - now;
  while (VF.tint.size > 14) { const k0 = VF.tint.keys().next().value; const o = VF.tint.get(k0); VF.tint.delete(k0); try { o.c.width = o.c.height = 0; } catch (e) {} } return T; }
/* the mip level for a frame shown dw device pixels wide: the smallest copy still at least that wide */
function vfAtlas(f, S2, v, dw) { const M = VF_SH[f], fw = M.w / 4; let lvl = dw > fw * .52 ? 0 : dw > fw * .26 ? 1 : 2; if (!VF.big && lvl === 0 && MOBILE) lvl = dw > fw * .7 ? 0 : 1;
  for (let l = lvl; l >= 0; l--) { const T = VF.tint.get(f + "|" + S2.k + "|" + v + "|" + l); if (T) { if (l !== lvl) vfTint(f, S2, v, lvl); return T; } } for (let l = lvl + 1; l <= 2; l++) { const T = VF.tint.get(f + "|" + S2.k + "|" + v + "|" + l); if (T) { vfTint(f, S2, v, lvl); return T; } }
  return vfTint(f, S2, v, lvl); }

/* ---------- the hull's silhouette from a ship picture (battle, hero): once per picture, in hull units (x -1..1 bow +x, y down, height 1) ---------- */
function vfArtGeo(art) { if (!art) return null; const w = art.naturalWidth || art.width, h = art.naturalHeight || art.height; if (!w || !h) return null; const vk = w + "x" + h + (art.sgStamp || ""); let g = VF.ag.get(art); if (g && g.vk === vk) return g;
  const W = 192, H = 96, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; let d; try { x.drawImage(art, 0, 0, W, H); d = x.getImageData(0, 0, W, H).data; } catch (e) { return null; }
  const cov = new Float32Array(W * H), lum = new Float32Array(W * H); for (let i = 0; i < W * H; i++) { const a = d[i * 4 + 3] / 255, t = Math.min(1, Math.max(0, (a - .42) / .44)); cov[i] = t * t * (3 - 2 * t); lum[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255; }
  const top = [], bot = []; let x0 = -1, x1 = -1;
  for (let xx = 0; xx < W; xx++) { let t = -1, b = -1; for (let y = 0; y < H; y++) if (cov[y * W + xx] > .5) { if (t < 0) t = y; b = y; } top.push(t); bot.push(b); if (t >= 0) { if (x0 < 0) x0 = xx; x1 = xx; } }
  if (x0 < 0 || x1 - x0 < 8) return null;
  /* thin spikes (masts, antennae) leave the outline: a column may rise at most 2 px above the median of its 15 neighbours */
  const desp = (arr, up) => arr.map((v, i) => { if (v < 0) return v; const w = []; for (let j = -7; j <= 7; j++) { const q = arr[i + j]; if (q >= 0) w.push(q); } w.sort((a, b) => a - b); const md = w[w.length >> 1]; return up ? Math.max(v, md - 2) : Math.min(v, md + 2); });
  const topD = desp(top, true), botD = desp(bot, false); const env = (arr, up) => { const pts = []; const N = 30;
    for (let k = 0; k < N; k++) { const fx = x0 + 2 + (x1 - x0 - 4) * k / (N - 1); let s = 0, n = 0; for (let j = -3; j <= 3; j++) { const xi = Math.round(fx) + j; if (xi >= 0 && xi < W && arr[xi] >= 0) { s += arr[xi]; n++; } } pts.push([fx / W * 2 - 1, (n ? s / n : H / 2) / H - .5]); }
    for (let k = 0; k < N; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(N - 1, k + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; let nx = ty / l, ny = -tx / l; if (!up) { nx = -nx; ny = -ny; } pts[k].push(nx, ny); } return pts; };
  const hot = []; for (let y = 3; y < H - 3; y += 2) for (let xx = 3; xx < W - 3; xx += 2) { const i = y * W + xx; if (cov[i] < .95 || cov[i - 3] < .9 || cov[i + 3] < .9 || cov[i - 3 * W] < .9 || cov[i + 3 * W] < .9) continue; hot.push([lum[i], xx, y]); }
  hot.sort((a, b) => b[0] - a[0]); const hs = []; for (const q of hot) { if (hs.length >= 28) break; if (hs.some(r => Math.abs(r[0] - q[1]) + Math.abs(r[1] - q[2]) < 9)) continue; hs.push([q[1], q[2]]); }
  const H2 = hs.map(q => [q[0] / W * 2 - 1, q[1] / H - .5]); let eng = Array.isArray(art.thr) && art.thr.length ? art.thr.map(e => [e[0], e[1]]) : null;
  if (!eng) { let s = 0, n = 0; for (let y = 0; y < H; y++) if (cov[y * W + x0 + 1] > .5) { s += y; n++; } eng = [[(x0 + 2) / W * 2 - 1, (n ? s / n : H / 2) / H - .5]]; }
  g = { vk, top: env(topD, true), bot: env(botD, false), hot: H2, eng: eng.slice(0, 3) }; c.width = c.height = 0; if (VF.ag.size > 12) VF.ag.delete(VF.ag.keys().next().value); VF.ag.set(art, g); return g; }
/* that silhouette in the canvas' units for one draw: picture centre (cx, cy), half length L, facing */
function vfPicGeo(g, cx, cy, L, face) { const map = e => e.map(p => [cx + face * p[0] * L, cy + p[1] * L, face * p[2], p[3]]);
  return { top: map(g.top), bot: map(g.bot), hotN: g.hot.length, hot: i => { const p = g.hot[i % g.hot.length]; return p ? [cx + face * p[0] * L, cy + p[1] * L] : null; },
    eng: g.eng.map(e => [cx + face * e[0] * L, cy + e[1] * L]), aft: [-face, 0], up: [0, -1], ax: [face, 0], c: [cx, cy], L }; }

/* ---------- the Locker's turning model: its own vertices, projected each frame; the silhouette is their envelope along the hull's axis ---------- */
function vfLkVerts(L) { if (L.vfV) return L.vfV; L.grp.updateMatrixWorld(true); const inv = new TH.Matrix4().copy(L.grp.matrixWorld).invert(), M = new TH.Matrix4(), N3 = new TH.Matrix3(), list = [];
  L.ship.traverse(o => { if (!o.isMesh || !o.geometry || o.userData.hdPl || o.isSprite || !o.visible) return; const ps = o.geometry.attributes && o.geometry.attributes.position; if (ps) list.push([o, ps.count]); });
  const tot = list.reduce((s, q) => s + q[1], 0) || 1, cap = 1500, P = [], Nn = [], v = new TH.Vector3(), n = new TH.Vector3();
  for (const [o, cnt] of list) { M.multiplyMatrices(inv, o.matrixWorld); N3.getNormalMatrix(M); const ps = o.geometry.attributes.position, nm = o.geometry.attributes.normal, step = Math.max(1, Math.round(tot / cap));
    for (let i = 0; i < cnt; i += step) { v.fromBufferAttribute(ps, i).applyMatrix4(M); P.push(v.x, v.y, v.z); if (nm) { n.fromBufferAttribute(nm, i).applyMatrix3(N3).normalize(); Nn.push(n.x, n.y, n.z); } else Nn.push(0, 0, 0); } }
  return (L.vfV = { p: new Float32Array(P), n: new Float32Array(Nn), m: P.length / 3, sx: new Float32Array(P.length / 3), sy: new Float32Array(P.length / 3), ff: new Uint8Array(P.length / 3), mvp: new TH.Matrix4() }); }
function vfLkGeo(L, St, W, H, Gm) { const V = vfLkVerts(L); if (!V.m) return null; const cam = St.camera, M = V.mvp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(L.grp.matrixWorld), e = M.elements, g = L.grp.matrixWorld.elements;
  const cp = cam.position, ax = Gm.ax, ay = Gm.ay; let nx = ay, ny = -ax; if (ny > 0 || (Math.abs(ny) < .05 && nx > 0)) { nx = -nx; ny = -ny; }
  const NB = 26, tmax = Gm.Lx * 1.25, tb = new Float32Array(NB).fill(-1e9), bb = new Float32Array(NB).fill(1e9);
  for (let i = 0; i < V.m; i++) { const X = V.p[i * 3], Y = V.p[i * 3 + 1], Z = V.p[i * 3 + 2], w = e[3] * X + e[7] * Y + e[11] * Z + e[15]; if (w <= 0) { V.sx[i] = -1e5; continue; }
    const px = ((e[0] * X + e[4] * Y + e[8] * Z + e[12]) / w * .5 + .5) * W, py = (-(e[1] * X + e[5] * Y + e[9] * Z + e[13]) / w * .5 + .5) * H; V.sx[i] = px; V.sy[i] = py;
    const wx = g[0] * X + g[4] * Y + g[8] * Z + g[12], wy = g[1] * X + g[5] * Y + g[9] * Z + g[13], wz = g[2] * X + g[6] * Y + g[10] * Z + g[14], NX = V.n[i * 3], NY = V.n[i * 3 + 1], NZ = V.n[i * 3 + 2];
    const mx = g[0] * NX + g[4] * NY + g[8] * NZ, my = g[1] * NX + g[5] * NY + g[9] * NZ, mz = g[2] * NX + g[6] * NY + g[10] * NZ, vx = cp.x - wx, vy = cp.y - wy, vz = cp.z - wz;
    V.ff[i] = (mx * vx + my * vy + mz * vz) / (Math.hypot(vx, vy, vz) || 1) > .25 ? 1 : 0;
    const dx = px - Gm.cx, dy = py - Gm.cy, t = dx * ax + dy * ay, o = dx * nx + dy * ny, b = Math.floor((t / tmax * .5 + .5) * NB); if (b < 0 || b >= NB) continue; if (o > tb[b]) tb[b] = o; if (o < bb[b]) bb[b] = o; }
  let b0 = 0, b1 = NB - 1; while (b0 < NB && tb[b0] < -1e8) b0++; while (b1 > b0 && tb[b1] < -1e8) b1--; if (b1 - b0 < 3) return null;
  const env = (arr, up) => { const r = []; for (let b = b0; b <= b1; b++) { let v = arr[b]; if (Math.abs(v) > 1e8) { let a = b - 1, c = b + 1; while (a > b0 && Math.abs(arr[a]) > 1e8) a--; while (c < b1 && Math.abs(arr[c]) > 1e8) c++; v = (arr[a] + arr[c]) / 2; } r.push(v); }
    const tol = Gm.Lt * .03, r2 = r.map((v, i) => { const w = r.slice(Math.max(0, i - 2), i + 3).sort((a, b) => a - b), md = w[w.length >> 1]; return up ? Math.min(v, md + tol) : Math.max(v, md - tol); });
    const s = r2.map((v, i) => (r2[Math.max(0, i - 1)] + 2 * v + r2[Math.min(r2.length - 1, i + 1)]) / 4), out = [];
    for (let i = 0; i < s.length; i++) { const t = ((b0 + i + .5) / NB * 2 - 1) * tmax, X = Gm.cx + ax * t + nx * s[i], Y = Gm.cy + ay * t + ny * s[i]; out.push([X, Y]); }
    for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 1)], c = out[Math.min(out.length - 1, i + 1)], tx = c[0] - a[0], ty = c[1] - a[1], l = Math.hypot(tx, ty) || 1; let qx = ty / l, qy = -tx / l; if ((qx * nx + qy * ny > 0) !== up) { qx = -qx; qy = -qy; } out[i].push(qx, qy); } return out; };
  const eng = []; const se = L.ship.matrixWorld.elements, E = L.ship.userData.eng || [];
  for (const q of E.slice(0, 3)) { const X = q[0], Y = q[1], Z = q[2], wx = se[0] * X + se[4] * Y + se[8] * Z + se[12], wy = se[1] * X + se[5] * Y + se[9] * Z + se[13], wz = se[2] * X + se[6] * Y + se[10] * Z + se[14]; const v = new TH.Vector3(wx, wy, wz).project(cam); eng.push([(v.x * .5 + .5) * W, (-v.y * .5 + .5) * H]); }
  return { top: env(tb, true), bot: env(bb, false), hotN: V.m, hot: i => { i = i % V.m; return V.ff[i] && V.sx[i] > -1e4 ? [V.sx[i], V.sy[i]] : null; }, eng, aft: [-ax, -ay], up: [nx, ny], ax: [ax, ay], c: [Gm.cx, Gm.cy], L: Gm.Lt }; }

/* ---------- drawing ---------- */
const vfEnv = (E, s) => { const f = Math.max(0, Math.min(1, s)) * (E.length - 1), i = Math.min(E.length - 2, Math.floor(f)), k = f - i, a = E[i], b = E[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; };
const vfRnd = () => Math.random();
/* one frame (fr: a float, the fraction cross-fades to the next frame) placed with its foot at (x, y), turned by ang (0 = up the screen) */
function vfBlit(ctx, m0, T, fr, loop, x, y, ang, w, h, ay, al, flip) { if (al <= .004 || !T) return; const n = Math.floor(fr), k = fr - n, i0 = loop ? ((n % 16) + 16) % 16 : Math.max(0, Math.min(15, n)), i1 = loop ? (i0 + 1) % 16 : Math.min(15, i0 + 1);
  ctx.setTransform(m0); ctx.translate(x, y); if (ang) ctx.rotate(ang); if (flip) ctx.scale(-1, 1); const fw = T.fw, fh = T.fh;
  if (k < .97) { ctx.globalAlpha = Math.min(1, al * (i1 === i0 ? 1 : 1 - k)); ctx.drawImage(T.c, (i0 & 3) * fw, (i0 >> 2) * fh, fw, fh, -w / 2, -h * ay, w, h); }
  if (k > .03 && i1 !== i0) { ctx.globalAlpha = Math.min(1, al * k); ctx.drawImage(T.c, (i1 & 3) * fw, (i1 >> 2) * fh, fw, fh, -w / 2, -h * ay, w, h); } VF.n++; }
const vfAng = (dx, dy) => Math.atan2(dx, -dy);
/* the budget per place: [flames, wake, frost, smoke, arcs, sand, holo] */
const VF_N = { lk: [8, 3, 6, 5, 2, 3, 4], hero: [7, 2, 4, 3, 1, 3, 3], bat: [4, 1, 2, 2, 1, 2, 1] };
function vfLayer(ctx, o, D, G2, mode, ds, fade) { const fams = vfFams(D); if (!fams.length || !G2) return; const now = VF.tFix != null ? VF.tFix : performance.now() / 1000, B = VF_N[mode], tier = sfxTier(D), L = G2.L, st = o.vf || (o.vf = { k: "", I: [], nx: {}, bq: 0 });
  if (st.k !== D.key) { st.k = D.key; st.I.length = 0; st.nx = {}; st.pre = 1; if (tier >= 8 && mode !== "bat") st.bq = now + .5; }
  let m0; try { m0 = ctx.getTransform(); } catch (e) { return; } ctx.save(); ctx.globalCompositeOperation = "lighter"; const up = G2.up;
  for (const [f, S2, wt] of fams) { vfSheet(f); if (!vfReady(f)) continue; const M = VF_SH[f], dpx = L * ds;
    if (f === "flame") { const n = Math.max(2, Math.round(B[0] * wt)), w = L * (mode === "bat" ? .44 : .4), h = w * M.h / M.w, Ta = vfAtlas(f, S2, 0, w * ds), Tb = vfAtlas(f, S2, 1, w * ds); if (!Ta) continue;
      for (let i = 0; i < n; i++) { const h1 = ascR(i, 81, S2.h), s = .1 + .8 * (i + .5) / n + (h1 - .5) * .06, p = vfEnv(G2.top, s), dx = p[2] * .45 + up[0] * .55, dy = p[3] * .45 + up[1] * .55, z = .82 + .3 * ascR(i, 82, S2.h);
        const fr = now * M.fps * (.85 + .3 * ascR(i, 83, S2.h)) + h1 * 16, a = (.62 + .18 * Math.sin(now * .9 + i * 2.1)) * fade * wt;
        vfBlit(ctx, m0, (i % 3 === 1 && Tb) ? Tb : Ta, fr, true, p[0] - p[2] * L * .012, p[1] - p[3] * L * .012, vfAng(dx, dy), w * z, h * z, M.base, a, i % 2 === 1); }
      if (tier >= 6) { const ne = Math.min(B[1], G2.eng.length); for (let j = 0; j < ne; j++) { const e = G2.eng[j], ww = L * (tier >= 8 ? .2 : .16), hh = L * (tier >= 8 ? .42 : .3), fl = .55 + .12 * Math.sin(now * 7.3 + j * 1.7) + .06 * Math.sin(now * 17 + j);
          vfBlit(ctx, m0, Ta, now * M.fps * 1.3 + j * 5, true, e[0] + G2.aft[0] * L * .02, e[1] + G2.aft[1] * L * .02, vfAng(G2.aft[0], G2.aft[1]), ww, hh, M.base, fl * fade * wt, j % 2 === 1); } } }
    else if (f === "frost") { const T = vfAtlas(f, S2, 0, L * .45 * ds); if (!T) continue; const I = st.I, mx = Math.max(1, Math.round(B[2] * wt));
      let act = 0; for (const c of I) if (c.f === f) act++;
      for (let q = st.pre ? mx - act : 1; q > 0 && act < mx && (st.pre || now >= (st.nx[f] || 0)); q--, act++) { st.nx[f] = now + (mode === "bat" ? 2.2 : .75) + vfRnd() * (mode === "bat" ? 1.6 : .6); I.push({ f, t0: now, s: .06 + vfRnd() * .88, e: vfRnd() < .62 ? 0 : 1, z: (mode === "bat" ? .3 : .36) + vfRnd() * .1, r: vfRnd() * 6.283, rs: (vfRnd() - .5) * .1 }); }
      if (st.bq && now >= st.bq) { st.bq = 0; vfBurst(st, 7, .5, now); }
      for (let i = I.length - 1; i >= 0; i--) { const c = I[i]; if (c.f !== f) continue; const age = now - c.t0, life = c.big ? 6.6 : 7.2; if (age < 0) continue; if (age > life) { I.splice(i, 1); continue; }
        const g = c.e ? G2.bot : G2.top, p = c.hit ? [c.x, c.y, 0, 0] : vfEnv(g, c.s), out = c.hit ? 0 : L * (.01 + c.z * .04), fr = age / 2.6 * 15, a = (age < life - 1.5 ? 1 : 1 - (age - life + 1.5) / 1.5) * .95 * fade * wt, zz = L * c.z;
        vfBlit(ctx, m0, T, fr, false, p[0] + p[2] * out, p[1] + p[3] * out, c.r + c.rs * age, zz, zz, .5, a, false); } }
    else if (f === "smoke") { const Ta = vfAtlas(f, S2, 0, L * .34 * ds), Tb = vfAtlas(f, S2, 1, L * .34 * ds); if (!Ta) continue; const I = st.I, mx = Math.max(1, Math.round(B[3] * wt)); let act = 0; for (const c of I) if (c.f === f) act++;
      for (let q = st.pre ? mx - act : 1; q > 0 && act < mx && (st.pre || now >= (st.nx[f] || 0)); q--, act++) { st.nx[f] = now + (mode === "bat" ? 1.9 : .85) + vfRnd() * .8; I.push({ f, t0: now, s: vfRnd() < .2 ? (vfRnd() < .5 ? .04 : .96) : .12 + vfRnd() * .76, z: .3 + vfRnd() * .08, v: vfRnd() < .4 ? 1 : 0, fl: vfRnd() < .5 }); }
      for (let i = I.length - 1; i >= 0; i--) { const c = I[i]; if (c.f !== f) continue; const age = now - c.t0, life = 4.6; if (age > life) { I.splice(i, 1); continue; } const p = vfEnv(G2.top, c.s), u = age / life, dr = Math.max(0, age - .6), fi = Math.min(15, Math.floor(2 + u * 13));
        const X = p[0] - p[2] * L * .012 + up[0] * dr * L * .06 + G2.aft[0] * dr * L * .045, Y = p[1] - p[3] * L * .012 + up[1] * dr * L * .06 + G2.aft[1] * dr * L * .045, a = Math.pow(Math.sin(Math.PI * u), .8) * .72 * fade * wt;
        vfBlit(ctx, m0, c.v && Tb ? Tb : Ta, 2 + u * 13, false, X, Y, vfAng(p[2] * .3 + up[0] * .7, p[3] * .3 + up[1] * .7), L * c.z, L * c.z, VF_SMB[fi] / 256, a, c.fl); } }
    else if (f === "arc") { const I = st.I, mx = Math.max(1, Math.round(B[4] * wt)); let act = 0; for (const c of I) if (c.f === f) act++; const T = vfAtlas(f, S2, 0, L * .6 * ds); if (!T) continue;
      for (let q = st.pre ? mx - act : 1; q > 0 && act < mx && (st.pre || now >= (st.nx[f] || 0)); q--, act++) { st.nx[f] = now + (mode === "bat" ? 1.3 : .55) + vfRnd() * (mode === "bat" ? 1.6 : 1.2); let c = null;
        if (vfRnd() < .4) { const s = .1 + vfRnd() * .6; c = { f, t0: now, rim: vfRnd() < .7 ? 0 : 1, s, s2: s + .14 + vfRnd() * .18 }; }
        else for (let k = 0; k < 24 && G2.hotN; k++) { const ia = (vfRnd() * G2.hotN) | 0, ib = (vfRnd() * G2.hotN) | 0, A0 = G2.hot(ia), B0 = G2.hot(ib); if (!A0 || !B0) continue; const d = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]); if (d > L * .18 && d < L * .75) { c = { f, t0: now, ia, ib }; break; } }
        if (c) { c.fr0 = 2 + ((vfRnd() * 8) | 0); c.fl = vfRnd() < .5; I.push(c); } }
      for (let i = I.length - 1; i >= 0; i--) { const c = I[i]; if (c.f !== f) continue; const age = now - c.t0, dur = 1.1; if (age > dur) { I.splice(i, 1); continue; }
        let A0, B0; if (c.ia != null) { A0 = G2.hot(c.ia); B0 = G2.hot(c.ib); } else { const g = c.rim ? G2.bot : G2.top; A0 = vfEnv(g, c.s); B0 = vfEnv(g, c.s2); } if (!A0 || !B0) continue;
        const dx = B0[0] - A0[0], dy = B0[1] - A0[1], d = Math.hypot(dx, dy); if (d < 2) continue; const k = age / dur, a = (k < .1 ? k / .1 : k > .75 ? (1 - k) / .25 : 1) * .95 * fade * wt, w = d * 256 / 198, hh = w * .4 * 1.15;
        vfBlit(ctx, m0, T, c.fr0 + age * M.fps, true, (A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2, Math.atan2(dy, dx), w, hh, .5, a, c.fl); } }
    else if (f === "sand") { const n = Math.max(1, Math.round(B[5] * wt)), ax = G2.ax, hh = L * (mode === "bat" ? .8 : .7);
      for (let j = 0; j < n; j++) { const th = now * .32 + j * 6.283 / n + ascR(j, 84, S2.h), u = ((now * .045 + j / n + ascR(j, 85, S2.h)) % 1), sE = .18 + u * .64, pt = vfEnv(G2.top, sE), pb = vfEnv(G2.bot, sE);
        /* round the long axis just outside the hull: the mid line between its upper and lower outline, the radius half the hull's depth there */
        const mx = (pt[0] + pb[0]) / 2, my = (pt[1] + pb[1]) / 2, R0 = Math.hypot(pt[0] - pb[0], pt[1] - pb[1]) / 2 + L * .05, off = Math.cos(th) * R0, dep = Math.sin(th), w = Math.max(L * .2, R0 * 1.1), T = vfAtlas(f, S2, 3, w * ds); if (!T) break;
        const X = mx + up[0] * off, Y = my + up[1] * off, a = (dep > 0 ? .55 + .45 * dep : .3) * Math.sin(Math.PI * u) * fade * wt;
        vfBlit(ctx, m0, T, now * M.fps + j * 5.3, true, X, Y, vfAng(ax[0], ax[1]), w, hh, .5, a, (j % 2 === 1) !== (dep < 0)); } }
    else if (f === "holo") { const T = vfAtlas(f, S2, 0, L * .2 * ds); if (!T) continue; const I = st.I, mx = Math.max(1, Math.round(B[6] * wt)); let act = 0; for (const c of I) if (c.f === f) act++;
      for (let q = st.pre ? mx - act : 1; q > 0 && act < mx && (st.pre || now >= (st.nx[f] || 0)); q--, act++) { st.nx[f] = now + (mode === "bat" ? 2.4 : .8) + vfRnd() * .8; I.push({ f, t0: now, s: .12 + vfRnd() * .76, e: vfRnd() < .65 ? 0 : 1, o: .1 + vfRnd() * .14, z: .22 + vfRnd() * .06, fr0: 5 + vfRnd() * 4, r: (vfRnd() - .5) * .2, sd: (vfRnd() * 1e4) | 0 }); }
      for (let i = I.length - 1; i >= 0; i--) { const c = I[i]; if (c.f !== f) continue; const age = now - c.t0, life = 2.9; if (age > life) { I.splice(i, 1); continue; } const p = vfEnv(c.e ? G2.bot : G2.top, c.s), w = L * c.z, hh = w * M.h / M.w;
        let a = 1; if (age < .5) { const q = Math.floor(age * 16); a = [0, .55, .15, .8, .35, 1, .7, 1][q % 8] * (age / .5 * .5 + .5); } else if (age > life - .6) a = (life - age) / .6 * (Math.floor(age * 18 + c.sd) % 5 === 0 ? .4 : 1);
        const fr = c.fr0 + Math.min(age * M.fps, 13 - c.fr0); vfBlit(ctx, m0, T, Math.min(12.9, fr), false, p[0] + p[2] * L * c.o, p[1] + p[3] * L * c.o, c.r, w, hh, .5, a * fade * wt, false); } } }
  if (st.pre && st.I.length) { st.pre = 0; const n0 = st.I.length; for (let i = 0; i < n0; i++) st.I[i].t0 -= 1.2 + i * .9; }
  ctx.restore(); VF.stat.inst = VF.n; VF.n = 0; }
/* a crystallize burst: crystals round the whole rim at once, staggered a little */
function vfBurst(st, n, z, now, at) { for (let i = 0; i < n; i++) st.I.push(at ? { f: "frost", t0: now + i * .07, hit: 1, x: at[0] + Math.cos(i * 2.4) * at[2] * (.15 + .3 * (i % 3) / 2), y: at[1] + Math.sin(i * 2.4) * at[2] * .3, z: z * (.8 + .2 * (i % 2)), r: i * 1.1, rs: .04, big: 1 }
  : { f: "frost", t0: now + i * .07, s: (i + .5) / n, e: i % 2, z, r: i * 1.3, rs: (i % 2 ? .05 : -.05), big: 1 }); while (st.I.length > 24) st.I.shift(); }
function vfHasFrost(D) { return vfFams(D).some(x => x[0] === "frost"); }

/* ---------- the procedural element under the sheets is quieter (rim, seams, the signature and mastery keep their strength) ---------- */
function vfDim(D) { if (!vfOn() || !D) return 1; const fs = vfFams(D); if (!fs.length) return 1; let k = 1; for (const [f] of fs) if (vfReady(f)) k -= fs.length > 1 ? .3 : .55; return Math.max(.4, k); }
{ const m0 = clMat; clMat = function () { const m = m0.apply(this, arguments); try { if (m && !m.uniforms.uVfK) { m.uniforms.uVfK = { value: 1 }; const fs = m.fragmentShader;
      if (fs.indexOf("col += e + SH(gP);") > 0) { m.fragmentShader = "uniform float uVfK;\n" + fs.replace("col += e + SH(gP);", "col += e * uVfK + SH(gP);"); m.needsUpdate = true; } } } catch (e) {} return m; }; }
{ const u0 = sfxSetU; sfxSetU = function (u, D) { const r = u0.apply(this, arguments); try { if (u.uVfK) u.uVfK.value = vfDim(D); } catch (e) {} return r; }; }

/* ---------- battle and the hero pictures: after st1/st3/v1320 draw a ship's look, the sheets on its silhouette ---------- */
{ const b0 = sfxBat; sfxBat = function () { VF.bat++; try { return b0.apply(this, arguments); } finally { VF.bat--; } }; }
{ const d0 = sfxDraw2; sfxDraw2 = function (ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { const r = d0.apply(this, arguments);
    if (pass >= 1 && D && art && fade > 0 && o && !(opt && opt.lo) && sfxTier(D) >= 4 && vfOn()) { const t0 = performance.now();
      try { const g = vfArtGeo(art); if (g) { let ds = 1; try { const m = ctx.getTransform(); ds = Math.hypot(m.a, m.b) || 1; } catch (e) {} const bat = VF.bat > 0, G2 = vfPicGeo(g, cx, cy, L, face || 1);
          if (bat) vfBatEv(o, D, G2, L); else if (opt && opt.rev != null && opt.rev < 1) o.vfRv = 1; else if (o.vfRv && vfHasFrost(D)) { o.vfRv = 0; const st = o.vf || (o.vf = { k: D.key, I: [], nx: {}, bq: 0 }); vfBurst(st, 7, .3, performance.now() / 1000); }
          vfLayer(ctx, o, D, G2, bat ? "bat" : "hero", Math.min(ds, bat ? 2 : 4), fade * (opt && opt.rev != null ? Math.max(0, Math.min(1, opt.rev * 1.4 - .3)) : 1)); } } catch (e) { if (!(VF.err & 1)) { VF.err |= 1; console.warn("vf draw", e); } }
      const ms = performance.now() - t0, k = VF.bat > 0 ? "bat" : "hero"; VF.stat[k] = VF.stat[k] * .9 + ms * .1; }
    return r; }; }
/* battle moments for frost: the 8-piece entrance completing, a real hit (sg1 marks it), stray fire landing on the shield (st3's ripples) */
function vfBatEv(e, D, G2, L) { if (!vfHasFrost(D)) return; const now = VF.tFix != null ? VF.tFix : performance.now() / 1000, st = e.vf || (e.vf = { k: D.key, I: [], nx: {}, bq: 0 });
  if (sfxTier(D) >= 8 && e.sfxT0 != null && !e.vfEn && performance.now() - e.sfxT0 > 2700) { e.vfEn = 1; vfBurst(st, 6, .3, now); }
  if (e.sgHt && e.sgHt !== e.vfHt) { const first = e.vfHt == null; e.vfHt = e.sgHt; if (!first || performance.now() - e.sgHt < 400) vfBurst(st, 4, .26, now); }
  const R = e.s3R; if (R && R.length) { const o = R[R.length - 1]; if (o !== e.vfR && performance.now() - o.t0 > 300 && now - (e.vfRt || 0) > 1.4) { e.vfR = o; e.vfRt = now; const rx = L * 1.22, ry = L * .6;
      vfBurst(st, 2, .2, now, [G2.c[0] + rx * Math.cos(o.th) * .82, G2.c[1] + ry * Math.sin(o.th) * .82, L * .4]); } } }

/* ---------- the Locker: the model's own silhouette each frame ---------- */
{ const l0 = sfxLocker; sfxLocker = function (cv) { const r = l0.apply(this, arguments); if (!vfOn()) return r; const t0 = performance.now();
    try { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(), D = L && St ? sfxMine() : null; if (D && cv.width && vfFams(D).length) { const W = cv.width, H = cv.height, Gm = clLkGeo(L, St, W, H), G2 = vfLkGeo(L, St, W, H, Gm);
        if (G2) { const x = cv.getContext("2d"); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); VF.big = !MOBILE; vfLayer(x, L, D, G2, "lk", 1, 1); VF.big = false; x.restore(); } } } catch (e) { if (!(VF.err & 2)) { VF.err |= 2; console.warn("vf locker", e); } }
    VF.stat.lk = VF.stat.lk * .9 + (performance.now() - t0) * .1; return r; }; }

/* ---------- the galaxy map: GPU billboards on the nearest one or two flagships, one shared mip-mapped texture per sheet ---------- */
function vfTex(f) { if (VF.tex[f]) return VF.tex[f]; const sh = vfSheet(f); if (!sh) return null; const M = sh.M, P2 = v => Math.pow(2, Math.round(Math.log2(v))), c = document.createElement("canvas"); const cap = MOBILE ? 512 : 1024; c.width = Math.min(cap, P2(M.w)); c.height = Math.min(cap, P2(M.h));
  const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(sh.img, 0, 0, c.width, c.height); const t = new TH.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = TH.LinearMipmapLinearFilter; t.magFilter = TH.LinearFilter;
  try { t.anisotropy = 4; } catch (e) {} t.needsUpdate = true; VF.stat.bytes += c.width * c.height * 4 * 4 / 3; return (VF.tex[f] = t); }
const VF_VS = `uniform float uT, uFade, uFam, uTier; uniform vec3 uHull; uniform vec2 uAsp; attribute vec2 corner; attribute vec4 aI;
varying vec2 vUv; varying float vF; varying float vA;
#define TAU 6.2831853
float hs(float n) { return fract(sin(n * 12.9898 + 4.1) * 43758.5453); }
vec3 surf(float z, float ph, float k) { float r = sqrt(max(0., 1. - z * z)); return vec3(cos(ph) * r * uHull.x, sin(ph) * r * uHull.y, z) * k; }
void main() { float i = aI.x, n = aI.y, sd = aI.z, f = 0., a = 0., w = .3, h = .3, ay = .5, rot = 0.; vec3 P = vec3(0.), U = vec3(0., 1., 0.); float al = 0.;
  if (uFam < .5) { if (aI.w < .5) { float z = mix(-.78, .78, (i + .5) / n) + (hs(sd) - .5) * .05; P = vec3(0., uHull.y * sqrt(max(0., 1. - z * z)) * .82, z); w = .34 * (.85 + .3 * hs(sd + 1.)); h = w * .8; ay = .79; f = uT * 4.2 * (.85 + .3 * hs(sd + 2.)) + hs(sd + 3.) * 16.; a = .65 + .15 * sin(uT * .9 + i * 2.1); }
    else { P = vec3((hs(sd) - .5) * uHull.x * .6, 0., -.98); U = vec3(0., 0., -1.); w = uTier >= 8. ? .2 : .16; h = uTier >= 8. ? .42 : .3; ay = .79; f = uT * 5.5 + i * 5.; a = .55 + .12 * sin(uT * 7.3 + i * 1.7); } }
  else if (uFam < 1.5) { float C = 5.6, ph = uT / C + sd, c = floor(ph), age = fract(ph) * C; P = surf(hs(c + sd * 7.) * 1.6 - .8, mix(-.3, 3.45, hs(c * 1.3 + sd)), 1.08); w = h = .4; f = min(15., age / 2.6 * 15.); a = (age < 3.9 ? 1. : max(0., 1. - (age - 3.9) / 1.4)) * .85; rot = hs(c + 2.) * TAU + age * .05; }
  else if (uFam < 2.5) { float C = 4.6, ph = uT / C + sd, c = floor(ph), age = fract(ph) * C, z = hs(c + sd * 5.) * 1.5 - .75; P = vec3(0., uHull.y * sqrt(max(0., 1. - z * z)) * .8, z) + vec3(0., age * .1, -age * .05); w = h = .32; ay = .95; f = 2. + age / C * 13.; a = pow(sin(3.1416 * age / C), .8) * .72; }
  else if (uFam < 3.5) { float C = 1.6 + hs(sd) * 1.4, ph = uT / C + sd, c = floor(ph), age = fract(ph) * C; vec3 A0 = surf(hs(c + sd) * 1.6 - .8, mix(0., 3.14, hs(c * 1.7 + sd)), 1.02), B0 = surf(hs(c + sd + 9.) * 1.6 - .8, mix(0., 3.14, hs(c * 2.1 + sd)), 1.02);
    P = (A0 + B0) * .5; U = B0 - A0; w = length(U) * 1.29; h = w * .46; f = 2. + floor(hs(c + 4.) * 8.) + age * 10.; float k = age / 1.1; a = age < 1.1 ? (k < .1 ? k / .1 : k > .75 ? (1. - k) / .25 : 1.) * .9 : 0.; al = 1.; }
  else if (uFam < 4.5) { float th = uT * .32 + i * TAU / n + sd, u = fract(uT * .045 + i / n + sd); P = vec3(cos(th) * (uHull.x + .22), sin(th) * (uHull.y + .3), u * 1.5 - .75); U = vec3(0., 0., 1.); w = .34; h = .72; f = uT * 4. + i * 5.3; a = (.4 + .3 * max(0., cos(th))) * sin(3.1416 * u); }
  else { float C = 3.4, ph = uT / C + sd, c = floor(ph), age = fract(ph) * C; P = surf(hs(c + sd) * 1.5 - .75, mix(.2, 2.9, hs(c * 1.9 + sd)), 1.28); w = .17; h = w * uAsp.y; f = 5. + hs(c + 3.) * 4. + min(age * 3., 4.); a = age < .5 ? fract(sin(floor(age * 16.) * 7.1 + sd) * 91.3) * (.5 + age) : age > 2.6 ? 0. : age > 2. ? (2.6 - age) / .6 : 1.; a *= .9; }
  vec4 c0 = modelViewMatrix * vec4(P, 1.); vec2 u2 = (modelViewMatrix * vec4(U, 0.)).xy; float sc = length((modelViewMatrix * vec4(1., 0., 0., 0.)).xyz);
  if (al > .5) { float L = length(u2); vec2 r2 = L > 1e-5 ? u2 / L : vec2(1., 0.); w = L / max(sc, 1e-5) * 1.29; h = w * .46; u2 = vec2(-r2.y, r2.x); } else { float L = length(u2); u2 = L > 1e-5 ? u2 / L : vec2(0., 1.); }
  if (rot != 0.) { float cr = cos(rot), sr = sin(rot); u2 = vec2(u2.x * cr - u2.y * sr, u2.x * sr + u2.y * cr); }
  vec2 r2 = vec2(u2.y, -u2.x); c0.xy += (r2 * corner.x * w + u2 * (corner.y - ay) * h) * sc;
  vUv = vec2(corner.x + .5, corner.y); vF = f; vA = clamp(a, 0., 1.) * uFade; gl_Position = projectionMatrix * c0; }`;
const VF_FS = `uniform sampler2D uMap; uniform vec3 uC1, uC2, uC3; uniform float uBp, uLoop, uMask, uG; varying vec2 vUv; varying float vF; varying float vA;
vec4 cel(float i) { i = uLoop > .5 ? mod(i, 16.) : clamp(i, 0., 15.); vec2 cc = vec2(mod(i, 4.), floor(i / 4.)); return texture2D(uMap, vec2((cc.x + vUv.x) / 4., 1. - (cc.y + 1. - vUv.y) / 4.)); }
void main() { if (vA < .004) discard; float n = floor(vF), k = vF - n; vec4 s0 = cel(n), s1 = cel(n + 1.); vec4 s = uLoop > .5 || n < 15. ? mix(s0, s1, k) : s0;
  float Y = dot(s.rgb * s.a, vec3(.3, .59, .11)); Y = max(0., (Y - uBp) / (1. - uBp)); if (uMask > .5) { vec2 m = (vUv - .5) * 2.; Y *= clamp((.82 - sqrt(m.x * m.x * 1.15 + m.y * m.y * .55)) / .3, 0., 1.); }
  Y = min(1.2, Y * uG); float q = min(1., Y * 1.1); vec3 T = q < .5 ? mix(uC1, uC2, q * 2.) : mix(uC2, uC3, q * 2. - 1.); vec3 c = T * (Y / max(dot(T, vec3(.3, .59, .11)), 1e-3)); float mx = max(c.r, max(c.g, c.b)); c *= min(1., .9 / max(mx, 1e-4));
  gl_FragColor = vec4(c * vA, 0.); }`;
const VF_MN = { flame: [7, 2], frost: [4, 0], smoke: [4, 0], arc: [2, 0], sand: [3, 0], holo: [3, 0] };
function vfMapGeo(f, tier) { const k = f + (tier >= 6 ? "w" : ""), C = VF.mg || (VF.mg = {}); if (C[k]) return C[k]; const [n, nw] = VF_MN[f], tot = n + (tier >= 6 ? nw : 0), g = new TH.InstancedBufferGeometry();
  g.setAttribute("corner", new TH.BufferAttribute(new Float32Array([-.5, 0, .5, 0, .5, 1, -.5, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(tot * 4);
  for (let i = 0; i < tot; i++) { const w = i >= n ? 1 : 0, j = w ? i - n : i; a.set([j, w ? nw : n, (i * .618 + .13) % 1 * 10, w], i * 4); } g.setAttribute("aI", new TH.InstancedBufferAttribute(a, 4)); g.instanceCount = tot; return (C[k] = g); }
function vfMapAdd(grp) { const o = grp && grp.userData.mfx; if (!o || !vfOn() || o.tier < 4 || o.q < 2) return; const fams = vfFams(o.D); if (!fams.length) return; o.vf = [];
  for (const [f, S2, wt] of fams) { vfSheet(f); const M = VF_SH[f], u = { uMap: { value: null }, uT: { value: 0 }, uFade: { value: 1 }, uFam: { value: VF_FAMS.indexOf(f) }, uTier: { value: o.tier }, uHull: { value: new TH.Vector3().fromArray(o.hull) },
      uAsp: { value: new TH.Vector2(1, M.h / M.w) }, uC1: { value: new TH.Vector3().fromArray(vfPal(S2, f === "sand" ? 3 : 0)[0]) }, uC2: { value: new TH.Vector3().fromArray(vfPal(S2, f === "sand" ? 3 : 0)[1]) }, uC3: { value: new TH.Vector3().fromArray(vfPal(S2, f === "sand" ? 3 : 0)[2]) }, uBp: { value: M.bp }, uLoop: { value: f === "frost" || f === "smoke" || f === "holo" ? 0 : 1 }, uMask: { value: M.mask ? 1 : 0 }, uG: { value: M.g || 1 } };
    const m = new TH.ShaderMaterial({ uniforms: u, vertexShader: VF_VS, fragmentShader: VF_FS, transparent: true, depthWrite: false, depthTest: true, blending: TH.CustomBlending, blendEquation: TH.AddEquation, blendSrc: TH.OneFactor, blendDst: TH.OneFactor, side: TH.DoubleSide });
    const me = new TH.Mesh(vfMapGeo(f, o.tier), m); me.frustumCulled = false; me.matrixAutoUpdate = false; me.renderOrder = 14; me.userData.grp = grp; me.visible = false; const s0 = o.s0, wk = wt;
    me.onBeforeRender = () => { const t = vfTex(f); if (!t) { u.uFade.value = 0; return; } u.uMap.value = t; mfxPlace(me, s0, (o.grp.userData.fz || 1) * FLAG_K * (o.Lm || 1)); u.uT.value = ascNow() % 1800; u.uFade.value = s0.dead ? 0 : o.fade * wk * (o.vfK || 1); };
    grp.add(me); o.vf.push(me); } }
{ const a0 = mfxMapAdd; mfxMapAdd = function (grp, eng, slots, G1) { const r = a0.apply(this, arguments); try { const o = grp.userData.mfx; if (o) { o.Lm = (G1.len || 1) * .5; vfMapAdd(grp); } } catch (e) { if (!(VF.err & 4)) { VF.err |= 4; console.warn("vf map", e); } } return r; }; }
{ const f0 = mfxMapFree; mfxMapFree = function (grp) { try { const o = grp && grp.userData.mfx; if (o && o.vf) { for (const me of o.vf) { if (me.parent) me.parent.remove(me); try { me.material.dispose(); } catch (e) {} } o.vf = null; } } catch (e) {} return f0.apply(this, arguments); }; }
/* near the camera only: the one or two biggest on screen of the fleets mp1 gives its full effect */
{ const l0 = mfxLod; mfxLod = function (W) { const r = l0.apply(this, arguments); try { const set = W.fleetSet, L = []; if (set) for (const g of set) { const o = g && g.userData && g.userData.mfx; if (o && o.vf) { for (const me of o.vf) me.visible = false; if (o.lv === 2 && o.px >= 44) L.push(o); } }
      L.sort((a, b) => b.px - a.px); const cap = (MFX_B[mfxQ()] || {}).sh || 0; L.slice(0, cap).forEach(o => { o.vfK = Math.min(1, (o.px - 44) / 40 + .35); for (const me of o.vf) me.visible = true; }); } catch (e) {} return r; }; }

window.VF = VF;
