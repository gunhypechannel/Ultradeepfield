/* ---------- v1312 TITAN AND WORLD-BOSS SPECIAL MOVES (owner: "How do we enhance each set even further for pyramids monsters etc, they should
   be even more dynamic and high visual and special effects", "Yes please build it all").
   A flagship wearing all 8 pieces of a Titan's or a world boss's set performs that boss's special move once in each battle: a slow
   cinematic of about 2.8 s in the boss's own style and colours, named after the boss's own ability (Ifryx's Molten Meteor Storm, Nivalor's
   Eternal Blizzard, Quetzalcoatl's Celestial Lightning, the Overlord's Energy Conduits ...). Every one of the 23 sets has its own move.
   It comes once the fight is under way (after the opening, when the enemy starts to fall or after a few seconds), one at a time if both
   sides have one. Cinematic only: it never touches the sim, the damage or the result, and the battle music is untouched (boss fights keep
   their song). Tap the field to skip it; it does not play in calm mode, low effects or on weak devices. Slow motion, textured sprites, no
   white flashes and nothing swells. ---------- */
const S4_DUR = 2800;
/* [move name (the boss's own ability), kind, colours deep / mid / hot] */
const S4_MOVE = {
  tsol: ["Solar Flare Barrage", "flare", ["#ff5a10", "#ffb04a", "#ffe6a0"]], tves: ["Dimensional Wing Sweep", "wing", ["#5a2aa8", "#b88cff", "#efe0ff"]],
  tnex: ["Bioelectric Storm", "roots", ["#1a7a3a", "#6aff8a", "#e0ffd0"]], txer: ["Reality Bloom", "bloom", ["#7a2ab0", "#d58cff", "#f8e8ff"]],
  taur: ["Fortress Artillery", "artillery", ["#2a5a9a", "#9fd4ff", "#eef8ff"]], tshv: ["Celestial Judgment", "judgment", ["#5a6a9a", "#cfe6ff", "#fff4d8"]],
  tqtz: ["Celestial Lightning", "lattice", ["#1a6a9a", "#6ae8ff", "#e8fcff"]], ttha: ["Tidal Displacement", "tide", ["#0a4a80", "#7ad8ff", "#e0faff"]],
  tifx: ["Molten Meteor Storm", "meteor", ["#ff2a08", "#ff8a3a", "#ffd890"]], tniv: ["Eternal Blizzard", "frost", ["#2a6aff", "#9fe6ff", "#f0fbff"]],
  tvor: ["Doomsday Barrage", "barrage", ["#8a4a08", "#ffc83a", "#fff0b0"]], tcq: ["Crown of Cubes", "cubes", ["#8a5a10", "#ffc864", "#fff2c8"]],
  bovl: ["Energy Conduits", "conduit", ["#4a2aa8", "#c58bff", "#f0e0ff"]], bdev: ["The World-Eater", "maw", ["#3a0a40", "#ff5cc8", "#ffd0f0"]],
  bwar: ["The Caged Void", "rings", ["#1a2a6a", "#6ab8ff", "#e0f0ff"]], bbrd: ["The Drone Swarm", "swarm", ["#2a5a08", "#a8ff3a", "#eaffc0"]],
  btyr: ["Iron Broadside", "broadside", ["#8a3a08", "#ff8a3a", "#ffe0a0"]], bwym: ["The Event Horizon", "horizon", ["#2a1a5a", "#b898ff", "#f0ecff"]],
  bcol: ["The Shattering", "shards", ["#3a1a7a", "#7af0ff", "#f0ffff"]], blev: ["Fire Breath", "breath", ["#8a1a04", "#ff7a2a", "#ffe0a0"]],
  bkrk: ["The Eight Arms", "tentacles", ["#4a1a6a", "#c46aff", "#f4e0ff"]], bpen: ["The Five Seals", "seals", ["#4a3a8a", "#e2d4ff", "#fff8f0"]],
  bomg: ["The Omega Convergence", "assimilate", ["#0a5a3a", "#4dffa0", "#e0fff0"]] };
const S4 = { on: null, clk: 0, b: null, stat: { ms: 0, n: 0, last: 0 }, pat: new Map() };
const s4Of = D => D && D.na >= 8 && S4_MOVE[D.a.k] ? S4_MOVE[D.a.k] : null;

/* ---------- when: once per battle per flagship, one at a time ---------- */
{ const f0 = drawFlagShots; drawFlagShots = function (ctx, b, scr, t, d, lo) { const r = f0.apply(this, arguments); const t0 = performance.now(); try { s4Frame(ctx, b, scr, t, d, lo); } catch (e) { if (!S4.err) { S4.err = 1; console.warn("s4", e); } } S4.stat.ms += performance.now() - t0; return r; }; }
function s4Frame(ctx, b, scr, t, d, lo) { if (!b.flags) return; if (S4.b !== b) { S4.b = b; S4.on = null; S4.clk = 0; } const rl = S3.real || 16; if (!b.paused && !b.done && b.intro <= 0) S4.clk += rl;
  const calm = lo || b.lowFx || !s3On() || evxLow();
  if (!S4.on && !b.done && b.intro <= 0 && !b.paused) for (const sd of ["a", "d"]) for (const e of b.flags[sd]) { if (e.s4Done || e.dead != null || e.x == null) continue; const M = s4Of(e.sfx); if (!M) continue;
    const K = (b.s3K || {})[sd] || 0; if (!(S4.force === e || K > .12 || S4.clk > 5200)) continue; e.s4Done = 1; if (S4.force === e) S4.force = null; if (calm) continue;
    S4.on = { e, sd, M, t0: S4.clk, skip: 0, seed: (Math.random() * 1e6) | 0 }; try { if (e.u === G.me) sfxSound(e.sfx.a, "enter"); } catch (er) {} break; }
  const o = S4.on; if (!o) return; if (calm) { S4.on = null; return; } const u = S4.hold != null ? S4.hold : (S4.clk - o.t0) / S4_DUR; /* hold: a fixed moment, for checking the art */ let fadeK = 1; if (o.skip) { fadeK = 1 - (S4.clk - o.skip) / 380; if (fadeK <= 0) { S4.on = null; return; } }
  if (u >= 1) { S4.on = null; return; } if (b.paused) { /* held where it is while paused */ }
  const W = S3.W || ctx.canvas.width, H = S3.H || ctx.canvas.height, e = o.e, foes = [], Q = b.Q; let fx = 0, fy = 0;
  for (let i = 0; i < Q.length; i++) if (Q[i].side !== o.sd && b.n[i] > 0 && scr[i] && foes.length < 14) { foes.push([scr[i].x, scr[i].y]); fx += scr[i].x; fy += scr[i].y; }
  if (!foes.length) foes.push([W * (o.sd === "a" ? .7 : .3), H * .5]); const cx = fx / Math.max(1, foes.filter(Boolean).length) || foes[0][0], cy = fy / Math.max(1, foes.length) || foes[0][1];
  const dx0 = (foes.length ? cx : W / 2) - e.x, dy0 = (foes.length ? cy : H / 2) - e.y, dl = Math.hypot(dx0, dy0) || 1, dist = Math.max(dl, Math.min(W, H) * .4), ux = dx0 / dl, uy = dy0 / dl;
  const P = { W, H, d, R: Math.min(W, H), dist, ux, uy, nx: -uy, ny: ux, x: e.x, y: e.y, face: e.fa || (o.sd === "a" ? 1 : -1), foes, cx: foes.length ? cx : W / 2, cy: foes.length ? cy : H / 2, C: o.M[3] || (o.M[3] = o.M[2].concat(ascMix(ascRGB(o.M[2][1]), ascRGB(o.M[2][2]), .5))), q: sfxQ() >= 3 ? 1 : .6, seed: o.seed, env: ascEnv(u) * fadeK, s: S4.clk * .001 };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round"; S4.stat.n++;
  try { (S4K[o.M[1]] || S4K.meteor)(ctx, P, u); } catch (er) { if (!S4.err2) { S4.err2 = 1; console.warn("s4 kind", o.M[1], er); } }
  ctx.restore(); s4Title(ctx, P, o.M[0], u); }
/* the move's name over the flagship, small and slow */
function s4Title(ctx, P, n, u) { const a = ascSS(0, .12, u) * (1 - ascSS(.75, 1, u)) * (P.env > 0 ? 1 : 0); if (a <= 0) return; const fz = Math.max(12 * P.d, P.R * .032), y = Math.max(fz * 2.2, P.y - P.R * .17);
  ctx.save(); ctx.font = `700 ${fz}px Oxanium, sans-serif`; ctx.textAlign = "center"; ctx.globalAlpha = a * .9; ctx.lineWidth = 3.5 * P.d; ctx.strokeStyle = "rgba(2,6,14,.85)"; ctx.strokeText(n.toUpperCase(), P.x, y); ctx.fillStyle = P.C[2]; ctx.fillText(n.toUpperCase(), P.x, y);
  ctx.globalAlpha = a * .55; ctx.fillStyle = P.C[1]; ctx.fillRect(P.x - fz * 3, y + fz * .35, fz * 6, Math.max(1, P.d)); ctx.restore(); }
/* replay one set's move on the flagship now (the Battle Lab and checks) */
S4.play = k => { const b = S4.b; if (!b || !b.flags) return 0; const e = b.flags.a[0] || b.flags.d[0]; if (!e) return 0; if (k) { STFX.force = sfxDesc({ [k]: 8 }, () => 3); e.sfx = STFX.force; } e.s4Done = 0; S4.on = null; S4.force = e; return 1; };
/* skip: a tap on the battle field ends it (fades in 0.4 s) */
document.addEventListener("pointerdown", ev => { try { if (S4.on && !S4.on.skip && ev.target && ev.target.id === "bcv") S4.on.skip = S4.clk; } catch (e) {} }, true);

/* ---------- drawing helpers: textured sprites, seeded jitter, a noise-etched fill ---------- */
const s4R = (i, k, s) => ascR(i, k, s);
function s4Spr(ctx, t, col, x, y, z, a) { if (a <= .003) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(ascSpr(t, col), x - z / 2, y - z / 2, z, z); }
function s4Pat(ctx, col) { let p = S4.pat.get(col); if (p) return p; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = col; x.fillRect(0, 0, 64, 64); x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(64, true), 0, 0);
  p = ctx.createPattern(c, "repeat"); S4.pat.set(col, p); return p; }
/* a jagged bolt from a to b, the same shape for a while (re-forms slowly) */
function s4Bolt(ctx, x0, y0, x1, y1, seed, n, jit) { ctx.beginPath(); ctx.moveTo(x0, y0); const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (let i = 1; i < n; i++) { const k = i / n, o = (s4R(i, 3, seed) - .5) * jit * L * Math.sin(Math.PI * k); ctx.lineTo(x0 + dx * k + nx * o, y0 + dy * k + ny * o); } ctx.lineTo(x1, y1); }
function s4Stroke(ctx, C, w, a, d) { ctx.globalAlpha = a * .45; ctx.strokeStyle = C[1]; ctx.lineWidth = w * 2.4 * d; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = C[3] || C[2]; ctx.lineWidth = w * d; ctx.stroke(); } /* the core in the hot colour toned toward the mid one: light, never white */
const s4N = (P, n) => Math.max(1, Math.round(n * P.q));
/* where something falling onto (tx, ty) starts: h above it and a little behind; near the top of the screen it comes in lower and from further back */
const s4From = (P, tx, ty, h, side) => { let oy = ty - h; const ex = Math.max(0, P.R * .03 - oy); oy += ex; return [tx - P.face * (side + ex * 1.4), oy]; };

/* ---------- the moves ---------- */
const S4K = {
  /* Ifryx: molten rock falls slowly out of the dark onto the enemy, trailing fire and smoke; each strike leaves a ring of embers */
  meteor(ctx, P, u) { const n = s4N(P, 10), C = P.C;
    for (let i = 0; i < n; i++) { const st = s4R(i, 1, P.seed) * .42, k = (u - st) / .42, f = P.foes[i % P.foes.length], tx = f[0] + (s4R(i, 2, P.seed) - .5) * P.R * .12, ty = f[1] + (s4R(i, 3, P.seed) - .5) * P.R * .06;
      const [ox, oy] = s4From(P, tx, ty, P.R * (.42 + .1 * s4R(i, 6, P.seed)), P.R * (.18 + .12 * s4R(i, 4, P.seed))), z = P.R * (.07 + .025 * s4R(i, 5, P.seed));
      if (k > 0 && k < 1) { const e = k * (1.25 - .25 * k), hx = ox + (tx - ox) * e, hy = oy + (ty - oy) * e;
        for (let j = 9; j >= 1; j--) { const kk = Math.max(0, e - j * .045), X = ox + (tx - ox) * kk, Y = oy + (ty - oy) * kk; s4Spr(ctx, j > 4 ? 3 : 0, j > 4 ? C[0] : C[1], X, Y, z * (1 - j * .05), (.62 - j * .055) * P.env); }
        s4Spr(ctx, 0, C[2], hx, hy, z, .95 * P.env); s4Spr(ctx, 6, C[1], hx, hy, z * .75, .75 * P.env); s4Spr(ctx, 0, C[0], hx, hy, z * 1.5, .35 * P.env); }
      else if (k >= 1) { const v = Math.min(1, (k - 1) * .42 / .4); for (let j = 0; j < 9; j++) { const an = j / 9 * 6.283 + i, rr = P.R * (.035 + v * .05); s4Spr(ctx, j % 3 ? 0 : 3, j % 2 ? C[1] : C[0], tx + Math.cos(an) * rr, ty + Math.sin(an) * rr * .55 - v * P.R * .025, P.R * .045, (1 - v) * .75 * P.env); }
        s4Spr(ctx, 0, C[2], tx, ty, P.R * .06, (1 - v) * .6 * P.env); } } },
  /* Nivalor: a front of frost sweeps across the field from the flagship; ice stays on every enemy it passes; snow drifts through */
  frost(ctx, P, u) { const C = P.C, span = Math.hypot(P.W, P.H), tr = ascSS(0, .8, u) * P.dist * 1.5, cxF = P.x + P.ux * tr, cyF = P.y + P.uy * tr, n = s4N(P, 22);
    for (let i = 0; i < n; i++) { const v = (i + .5) / n - .5, w = Math.sin(P.s * .7 + i) * P.R * .012, x = cxF + P.nx * v * span - P.ux * (s4R(i, 1, P.seed) * P.R * .05 + w), y = cyF + P.ny * v * span - P.uy * (s4R(i, 1, P.seed) * P.R * .05 + w);
      s4Spr(ctx, 1, i % 2 ? C[2] : C[1], x, y, P.R * (.07 + .03 * s4R(i, 2, P.seed)), .75 * P.env); s4Spr(ctx, 10, C[0], x - P.ux * P.R * .05, y - P.uy * P.R * .05, P.R * .1, .45 * P.env); s4Spr(ctx, 1, C[0], x - P.ux * P.R * .1, y - P.uy * P.R * .1, P.R * .05, .3 * P.env); }
    for (let i = 0; i < P.foes.length; i++) { const f = P.foes[i]; if ((f[0] - P.x) * P.ux + (f[1] - P.y) * P.uy > tr) continue; for (let j = 0; j < 4; j++) s4Spr(ctx, 1, j ? C[1] : C[2], f[0] + (s4R(j, i, P.seed) - .5) * P.R * .09, f[1] + (s4R(j + 5, i, P.seed) - .5) * P.R * .05, P.R * .055, .7 * P.env); }
    for (let i = 0, m = s4N(P, 30); i < m; i++) { const ph = (P.s * .16 + s4R(i, 7, P.seed)) % 1, x = P.W * s4R(i, 8, P.seed) + Math.sin(P.s * .5 + i) * P.R * .03, y = P.H * ph; s4Spr(ctx, 10, C[2], x, y, P.R * .03, Math.sin(Math.PI * ph) * .6 * P.env); } },
  /* Quetzalcoatl: a lattice of lightning grows from the flagship from enemy to enemy, the strands re-forming slowly */
  lattice(ctx, P, u) { const C = P.C, N = [[P.x, P.y]].concat(P.foes), sd = P.seed + Math.floor(P.s * 5);
    for (let i = 1; i < N.length; i++) { const k = ascSS(i / N.length * .5, i / N.length * .5 + .25, u); if (k <= 0) continue; const a = N[i], b = N[(i - 1) || 0], c = N[(i * 3) % N.length];
      for (const [p, q2] of [[b, a], [c, a]]) { if (p === a) continue; const ex = p[0] + (a[0] - p[0]) * k, ey = p[1] + (a[1] - p[1]) * k; s4Bolt(ctx, p[0], p[1], ex, ey, sd + i * 7, 9, .14); s4Stroke(ctx, C, 1.1, .75 * P.env, P.d); }
      s4Spr(ctx, 2, C[2], a[0], a[1], P.R * .07, .8 * P.env * k); s4Spr(ctx, 2, C[1], a[0], a[1], P.R * .11, .4 * P.env * k); } },
  /* Solarion: loops of plasma rise off the flagship and arc down onto the enemy, fire running along them */
  flare(ctx, P, u) { const C = P.C, n = Math.min(P.foes.length, s4N(P, 6));
    for (let i = 0; i < n; i++) { const f = P.foes[(i * 2) % P.foes.length], st = i * .07, k = ascSS(st, st + .45, u), x0 = P.x + P.face * P.R * .05, y0 = P.y - P.R * .04, mx = (x0 + f[0]) / 2, my = Math.min(y0, f[1]) - P.R * (.25 + .12 * s4R(i, 1, P.seed));
      const pt = v => [(1 - v) * (1 - v) * x0 + 2 * (1 - v) * v * mx + v * v * f[0], (1 - v) * (1 - v) * y0 + 2 * (1 - v) * v * my + v * v * f[1]];
      for (let j = 0, m = 22; j < m; j++) { const v = j / m * k; const p = pt(v), fl = (P.s * 1.4 + j * .09 + i) % 1; s4Spr(ctx, j % 3 ? 0 : 3, j % 2 ? C[1] : C[0], p[0], p[1], P.R * (.045 + .02 * fl), (.6 - fl * .3) * P.env); }
      const h = pt(k); s4Spr(ctx, 0, C[2], h[0], h[1], P.R * .06, .85 * P.env); } },
  /* Vespera: two great wings of violet light sweep across the field; rifts crack open behind them and close */
  wing(ctx, P, u) { const C = P.C, k = ascSS(.05, .95, u), span = P.dist * 1.45, sx = P.x + P.ux * k * span, sy = P.y + P.uy * k * span, at = (a, b2) => [sx + P.ux * a + P.nx * b2, sy + P.uy * a + P.ny * b2];
    for (const sg of [-1, 1]) for (let f = 0, nf = s4N(P, 11); f < nf; f++) { const L = P.R * (.55 - f * .025), a0 = .25 + f * .1; ctx.beginPath();
      for (let j = 0; j <= 10; j++) { const v = j / 10, p = at(-v * L * .45, sg * Math.sin(a0 + v * .4) * L * v); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } s4Stroke(ctx, C, .9, (.55 - f * .03) * P.env, P.d);
      const p = at(-L * .45, sg * Math.sin(a0 + .4) * L); s4Spr(ctx, 8, C[2], p[0], p[1], P.R * .045, .65 * P.env); s4Spr(ctx, 3, C[0], p[0], p[1], P.R * .07, .35 * P.env); }
    for (let i = 0, n = s4N(P, 7); i < n; i++) { const a = s4R(i, 1, P.seed) * k * span, age = (k * span - a) / span; if (age > .45) continue; const al = (1 - age / .45) * P.env, b2 = (s4R(i, 2, P.seed) - .5) * P.R * .8, p = [P.x + P.ux * a + P.nx * b2, P.y + P.uy * a + P.ny * b2];
      s4Bolt(ctx, p[0] - P.nx * P.R * .07, p[1] - P.ny * P.R * .07, p[0] + P.nx * P.R * .07, p[1] + P.ny * P.R * .07, P.seed + i, 7, .3); s4Stroke(ctx, C, 1, .75 * al, P.d); s4Spr(ctx, 3, C[0], p[0], p[1], P.R * .1, .5 * al); } },
  /* Nexaris: roots of living metal grow from the flagship to every enemy, green lightning running down them, spores drifting off */
  roots(ctx, P, u) { const C = P.C, k = ascSS(0, .55, u);
    for (let i = 0; i < P.foes.length; i++) { const f = P.foes[i], m = 16;
      for (let st = 0; st < 2; st++) { const pts = [], amp = P.R * (.06 + .05 * s4R(i, 1 + st, P.seed)) * (st ? -1 : 1), dx = f[0] - P.x, dy = f[1] - P.y, Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln, ny = dx / Ln;
        for (let j = 0; j <= m; j++) { const v = j / m, w = Math.sin(v * Math.PI) * amp + Math.sin(v * 11 + i * 2 + st * 3) * P.R * .012 * Math.sin(v * Math.PI); pts.push([P.x + dx * v + nx * w, P.y + dy * v + ny * w]); }
        const e = Math.floor(k * m); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let j = 1; j <= e; j++) ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.globalAlpha = .55 * P.env; ctx.strokeStyle = s4Pat(ctx, C[0]); ctx.lineWidth = P.R * (st ? .008 : .013); ctx.stroke(); s4Stroke(ctx, [C[0], C[0], C[1]], st ? .6 : 1, .55 * P.env, P.d);
        for (let j = 3; j < e; j += 4) { const p = pts[j], sg = (j + st) % 2 ? 1 : -1, tl = P.R * (.03 + .02 * s4R(j, i + st, P.seed)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + nx * sg * tl, p[1] + ny * sg * tl, p[0] + (nx * sg + dx / Ln) * tl, p[1] + (ny * sg + dy / Ln) * tl); s4Stroke(ctx, [C[0], C[0], C[1]], .5, .45 * P.env, P.d); }
        const pv = (P.s * .5 + i * .23 + st * .5) % 1, pj = Math.min(e, Math.floor(pv * m)); if (e > 1) { s4Spr(ctx, 2, C[2], pts[pj][0], pts[pj][1], P.R * .05, .8 * P.env); s4Spr(ctx, 4, C[1], pts[pj][0], pts[pj][1], P.R * .045, .5 * P.env); } }
      if (k >= 1) for (let j = 0; j < 4; j++) s4Spr(ctx, 4, j ? C[1] : C[2], f[0] + (s4R(j, i, P.seed) - .5) * P.R * .07, f[1] - ((P.s * .25 + j * .25) % 1) * P.R * .09, P.R * .045, .6 * P.env); } },
  /* Xerathis: a crystal flower unfolds over the enemy, its petals turning open (they open, they do not grow) with shards shed from their tips */
  bloom(ctx, P, u) { const C = P.C, k = ascSS(.05, .6, u), np = 8, R = P.R * .26, rot = P.s * .08;
    for (let i = 0; i < np; i++) { const an = rot + i / np * 6.283, open = .15 + .85 * k, tip = [P.cx + Math.cos(an) * R * open, P.cy + Math.sin(an) * R * open * .62], l = [P.cx + Math.cos(an - .28) * R * .45 * open, P.cy + Math.sin(an - .28) * R * .45 * open * .62], r = [P.cx + Math.cos(an + .28) * R * .45 * open, P.cy + Math.sin(an + .28) * R * .45 * open * .62];
      ctx.beginPath(); ctx.moveTo(P.cx, P.cy); ctx.lineTo(l[0], l[1]); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(r[0], r[1]); ctx.closePath(); ctx.globalAlpha = .38 * P.env; ctx.fillStyle = s4Pat(ctx, i % 2 ? C[0] : C[1]); ctx.fill(); s4Stroke(ctx, C, .9, .6 * P.env, P.d);
      s4Spr(ctx, 6, C[2], tip[0], tip[1], P.R * .05, .8 * P.env * k); const sh = (P.s * .4 + i * .13) % 1; s4Spr(ctx, 6, C[1], tip[0] + Math.cos(an) * sh * R * .4, tip[1] + Math.sin(an) * sh * R * .25, P.R * .03, (1 - sh) * .6 * P.env * k); }
    s4Spr(ctx, 6, C[2], P.cx, P.cy, P.R * .08, .7 * P.env); },
  /* Aurelion: the fortress's guns lob shells high over the field; a shield matrix of hexes stands round the flagship while it fires */
  artillery(ctx, P, u) { const C = P.C, n = s4N(P, 9);
    for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + P.s * .1, x = P.x + Math.cos(an) * P.R * .2, y = P.y + Math.sin(an) * P.R * .1; ctx.beginPath(); for (let j = 0; j <= 6; j++) { const a = j / 6 * 6.283, rr = P.R * .028; j ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .6) : ctx.moveTo(x + rr, y); } s4Stroke(ctx, C, .7, (.35 + .15 * Math.sin(P.s * 2 + i)) * P.env, P.d); }
    for (let i = 0; i < n; i++) { const st = i * .045, k = (u - st) / .5, f = P.foes[i % P.foes.length]; if (k <= 0) continue; const x0 = P.x + P.face * P.R * .1, y0 = P.y - P.R * .05, tx = f[0] + (s4R(i, 1, P.seed) - .5) * P.R * .06, ty = f[1];
      if (k < 1) { const sg = i % 2 ? 1 : -1, bw = Math.hypot(tx - x0, ty - y0) * (.22 + .1 * s4R(i, 3, P.seed)) * sg; for (let j = 6; j >= 0; j--) { const kk = Math.max(0, k - j * .03), bl = Math.sin(Math.PI * kk) * bw, X2 = x0 + (tx - x0) * kk + P.nx * bl, Y2 = y0 + (ty - y0) * kk + P.ny * bl; s4Spr(ctx, j > 3 ? 3 : 2, j > 3 ? C[0] : j ? C[1] : C[2], X2, Y2, P.R * (.045 - j * .004), (.85 - j * .11) * P.env); } }
      else { const v = Math.min(1, (k - 1) * 2); for (let j = 0; j < 6; j++) { const an = j / 6 * 6.283, rr = P.R * (.02 + v * .05); s4Spr(ctx, 1, C[1], tx + Math.cos(an) * rr, ty + Math.sin(an) * rr * .5, P.R * .03, (1 - v) * .7 * P.env); } } } },
  /* Shivara: rune circles open above the enemy and turn slowly, then columns of pale gold light come down through them */
  judgment(ctx, P, u) { const C = P.C, n = Math.min(P.foes.length, s4N(P, 6)), k = ascSS(0, .3, u), bolt = ascSS(.4, .55, u) * (1 - ascSS(.8, .95, u));
    for (let i = 0; i < n; i++) { const f = P.foes[(i * 3) % P.foes.length], cy = f[1] - P.R * .22, R = P.R * .07, rot = P.s * .3 * (i % 2 ? 1 : -1);
      const CJ = ["#6a5a2a", "#e8c870", C[1]]; ctx.beginPath(); ctx.ellipse(f[0], cy, R, R * .35, 0, 0, 6.283); s4Stroke(ctx, CJ, .9, .65 * k * P.env, P.d); ctx.beginPath(); ctx.ellipse(f[0], cy, R * 1.12, R * .39, 0, rot, rot + 4.4); s4Stroke(ctx, C, .6, .5 * k * P.env, P.d);
      ctx.beginPath(); for (let j = 0; j < 8; j++) ascRune(ctx, j + i * 3, f[0] + Math.cos(rot + j / 8 * 6.283) * R * .8, cy + Math.sin(rot + j / 8 * 6.283) * R * .28, R * .22, 0); s4Stroke(ctx, CJ, .6, .7 * k * P.env, P.d);
      if (bolt > 0) for (let j = 0; j < 10; j++) { const v = j / 9; s4Spr(ctx, j % 3 ? 7 : 2, j % 2 ? "#e8c870" : C[1], f[0] + Math.sin(P.s * 3 + j) * P.R * .004, cy + (f[1] - cy) * v, P.R * .055, .7 * bolt * P.env); } } },
  /* Thalassor: a tide rolls across the field, a crest of spray riding a sheet of caustic light */
  tide(ctx, P, u) { const C = P.C, span = Math.hypot(P.W, P.H), tr = (ascSS(0, .9, u) * 1.1 - .1) * P.dist * 1.6, cxT = P.x + P.ux * tr, cyT = P.y + P.uy * tr, n = s4N(P, 30);
    for (let i = 0; i < n; i++) { const v = (i + .5) / n - .5, w = Math.sin(v * 9 + P.s * 1.2) * P.R * .045, x = cxT + P.nx * v * span + P.ux * w, y = cyT + P.ny * v * span + P.uy * w;
      for (let j = 5; j >= 1; j--) { const o = Math.sin(P.s * 1.6 + i * .7 + j) * P.R * .015; s4Spr(ctx, j % 2 ? 3 : 5, j > 2 ? C[0] : C[1], x - P.ux * j * P.R * .055 + P.nx * o, y - P.uy * j * P.R * .055 + P.ny * o, P.R * (.12 - j * .008), (.55 - j * .08) * P.env); }
      s4Spr(ctx, 5, C[1], x, y, P.R * .09, .85 * P.env); s4Spr(ctx, 7, C[2], x + P.ux * P.R * .02, y + P.uy * P.R * .02, P.R * .05, .7 * P.env); s4Spr(ctx, 10, C[2], x + P.ux * P.R * .045 + P.nx * Math.sin(P.s * 3 + i) * P.R * .02, y + P.uy * P.R * .045 + P.ny * Math.sin(P.s * 3 + i) * P.R * .02, P.R * .04, .6 * P.env); } },
  /* Vorakh: the iron sovereign's barrage, rows of shells falling steadily onto the enemy in curtains of steam */
  barrage(ctx, P, u) { const C = P.C, n = s4N(P, 18);
    for (let i = 0; i < n; i++) { const st = (i % 6) * .07 + Math.floor(i / 6) * .12, k = (u - st) / .34, f = P.foes[i % P.foes.length], tx = f[0] + (s4R(i, 1, P.seed) - .5) * P.R * .1, ty = f[1] + (s4R(i, 2, P.seed) - .5) * P.R * .04, [sx, sy] = s4From(P, tx, ty, P.R * .4, P.R * .08);
      if (k > 0 && k < 1) { for (let j = 0; j < 8; j++) { const kk = Math.max(0, k - j * .045); s4Spr(ctx, j > 2 ? 3 : 0, j > 2 ? "#c8b8a0" : j ? C[1] : C[3] || C[2], sx + (tx - sx) * kk, sy + (ty - sy) * kk, P.R * (.06 + j * .006), (.9 - j * .1) * P.env); } s4Spr(ctx, 2, C[1], sx + (tx - sx) * k, sy + (ty - sy) * k, P.R * .07, .6 * P.env); }
      else if (k >= 1) { const v = Math.min(1, (k - 1) * .5); for (let j = 0; j < 6; j++) { const an = j / 6 * 6.283 + i, rr = P.R * (.02 + v * .05); s4Spr(ctx, j % 2 ? 3 : 0, j % 2 ? "#c8b8a0" : C[1], tx + Math.cos(an) * rr, ty + Math.sin(an) * rr * .5 - v * P.R * .03, P.R * .06, (1 - v) * .6 * P.env); } s4Spr(ctx, 0, C[2], tx, ty, P.R * .06, (1 - v) * .7 * P.env); } } },
  /* the Cube Queen: a crown of golden cubes rises over the field, joined by lattice lightning */
  cubes(ctx, P, u) { const C = P.C, n = s4N(P, 9), k = ascSS(0, .45, u), sd = P.seed + Math.floor(P.s * 4), pts = [];
    for (let i = 0; i < n; i++) { const an = i / n * 6.283 + P.s * .12, x = P.cx + Math.cos(an) * P.R * .3, y = P.cy - P.R * .12 + Math.sin(an) * P.R * .09 + (1 - k) * P.R * .18, z = P.R * .045; pts.push([x, y]);
      const rot = P.s * .5 + i; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * .3); const fc = [[C[2], [[0, -z], [z, -z * .5], [0, 0], [-z, -z * .5]]], [C[1], [[-z, -z * .5], [0, 0], [0, z], [-z, z * .5]]], [C[0], [[0, 0], [z, -z * .5], [z, z * .5], [0, z]]]];
      for (const [c, pp] of fc) { ctx.beginPath(); pp.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.globalAlpha = .75 * P.env * k; ctx.fillStyle = s4Pat(ctx, c); ctx.fill(); } ctx.restore(); }
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; s4Bolt(ctx, a[0], a[1], b[0], b[1], sd + i, 6, .2); s4Stroke(ctx, C, .8, .6 * P.env * k, P.d); }
    if (u > .45) for (let i = 0; i < Math.min(n, P.foes.length); i++) { const a = pts[i], f = P.foes[i]; s4Bolt(ctx, a[0], a[1], f[0], f[1], sd + 40 + i, 8, .12); s4Stroke(ctx, C, .9, .7 * P.env * ascSS(.45, .6, u), P.d); } },
  /* the Pyramid Overlord: four crystal conduits stand round the enemy and beam into a pyramid sigil over it */
  conduit(ctx, P, u) { const C = P.C, k = ascSS(0, .35, u), bm = ascSS(.35, .5, u), R = P.R * .3, top = [P.cx, P.cy - R * .75];
    for (let i = 0; i < 4; i++) { const an = i / 4 * 6.283 + .785, x = P.cx + Math.cos(an) * R, y = P.cy + Math.sin(an) * R * .5, h = P.R * .07;
      ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + h * .35, y); ctx.lineTo(x, y + h * .5); ctx.lineTo(x - h * .35, y); ctx.closePath(); ctx.globalAlpha = .6 * k * P.env; ctx.fillStyle = s4Pat(ctx, C[1]); ctx.fill(); s4Stroke(ctx, C, .8, .7 * k * P.env, P.d);
      if (bm > 0) { ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(top[0], top[1]); s4Stroke(ctx, C, 1.2, .55 * bm * P.env, P.d); for (let j = 0; j < 4; j++) { const v = (P.s * .6 + j / 4) % 1; s4Spr(ctx, 7, C[2], x + (top[0] - x) * v, y - h + (top[1] - y + h) * v, P.R * .025, .7 * bm * P.env); } } }
    if (bm > 0) { const s = P.R * .1; ctx.beginPath(); ctx.moveTo(top[0], top[1] - s); ctx.lineTo(top[0] + s, top[1] + s * .6); ctx.lineTo(top[0] - s, top[1] + s * .6); ctx.closePath(); s4Stroke(ctx, C, 1.1, .8 * bm * P.env, P.d); ctx.beginPath(); ascRune(ctx, 7, top[0], top[1] + s * .1, s * .7, 0); s4Stroke(ctx, C, .7, .8 * bm * P.env, P.d); } },
  /* the Orbital Devourer: a devouring maw opens over the enemy, streams of light spiralling down into its dark */
  maw(ctx, P, u) { const C = P.C, k = ascSS(0, .3, u), R = P.R * .32;
    ctx.save(); ctx.globalCompositeOperation = "source-over"; for (const [rr, al] of [[.42, .35], [.3, .45], [.18, .55]]) { ctx.globalAlpha = al * k * P.env; ctx.fillStyle = s4Pat(ctx, "#0a0210"); ctx.beginPath(); ctx.ellipse(P.cx, P.cy, R * rr, R * rr * .6, 0, 0, 6.283); ctx.fill(); } ctx.restore();
    for (let a = 0; a < 3; a++) { ctx.beginPath(); for (let j = 0; j <= 40; j++) { const v = j / 40, an = a / 3 * 6.283 + v * 4.2 - P.s * .6, rr = R * (1.05 - v * .85); const x = P.cx + Math.cos(an) * rr, y = P.cy + Math.sin(an) * rr * .6; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } s4Stroke(ctx, C, 1, .45 * k * P.env, P.d); }
    for (let i = 0, n = s4N(P, 70); i < n; i++) { const ph = (P.s * .22 + s4R(i, 1, P.seed)) % 1, an = s4R(i, 2, P.seed) * 6.283 + ph * 4.2 - P.s * .6, rr = R * (1.1 - ph * .9), x = P.cx + Math.cos(an) * rr, y = P.cy + Math.sin(an) * rr * .6;
      s4Spr(ctx, i % 3 ? 10 : 7, i % 2 ? C[1] : C[2], x, y, P.R * (.045 - ph * .02), Math.sin(Math.PI * ph) * .85 * k * P.env); }
    ctx.beginPath(); ctx.ellipse(P.cx, P.cy, R * .3, R * .18, 0, 0, 6.283); s4Stroke(ctx, C, 1.3, .7 * k * P.env, P.d); ctx.beginPath(); ctx.ellipse(P.cx, P.cy, R * .44, R * .26, 0, P.s * .4, P.s * .4 + 4); s4Stroke(ctx, C, .7, .45 * k * P.env, P.d); },
  /* the Void Warden: plated rings and horned crescents close round the enemy like a cage, each ring tilting slowly */
  rings(ctx, P, u) { const C = P.C, k = ascSS(0, .5, u);
    for (let i = 0; i < 3; i++) { const R = P.R * (.2 + i * .05), tilt = .25 + .2 * Math.sin(P.s * .3 + i * 2), rot = (1 - k) * (i % 2 ? 1.5 : -1.5) + i * .6;
      for (let j = 0; j < 12; j++) { const a0 = j / 12 * 6.283 + rot, a1 = a0 + .4; ctx.beginPath(); ctx.ellipse(P.cx, P.cy, R, R * tilt, i * .4, a0, a1); s4Stroke(ctx, C, 1.4, (.55 + .2 * (j % 2)) * k * P.env, P.d); }
      for (const sg of [-1, 1]) { const a = rot + (sg > 0 ? 0 : Math.PI), x = P.cx + Math.cos(a) * R * 1.08, y = P.cy + Math.sin(a) * R * tilt * 1.08; ctx.beginPath(); ctx.arc(x, y, P.R * .04, a - 1.2, a + 1.2); s4Stroke(ctx, C, 1, .7 * k * P.env, P.d); s4Spr(ctx, 7, C[2], x, y, P.R * .03, .6 * k * P.env); } } },
  /* the Brood Matriarch: a drone swarm pours off the flagship in curling streams onto the enemy */
  swarm(ctx, P, u) { const C = P.C, n = s4N(P, 70);
    const at = (i, k) => { const f = P.foes[i % P.foes.length], sw = (s4R(i, 2, P.seed) - .5) * P.R * .6, mx = (P.x + f[0]) / 2 + P.nx * sw, my = (P.y + f[1]) / 2 + P.ny * sw;
      if (k >= 1) { const orb = P.s * 1.6 + i; return [f[0] + Math.cos(orb) * P.R * .06, f[1] + Math.sin(orb) * P.R * .035]; } return [(1 - k) * (1 - k) * P.x + 2 * (1 - k) * k * mx + k * k * f[0], (1 - k) * (1 - k) * P.y + 2 * (1 - k) * k * my + k * k * f[1]]; };
    for (let i = 0; i < n; i++) { const st = s4R(i, 1, P.seed) * .35, k = Math.min(1, (u - st) / .45); if (k <= 0) continue;
      for (let j = 3; j >= 0; j--) { const p = at(i, Math.max(0, k - j * .035)); s4Spr(ctx, j ? 3 : 4, j ? C[0] : i % 3 ? C[1] : C[2], p[0], p[1], P.R * (j ? .03 : .04), (j ? .3 - j * .06 : .9) * P.env); } } },
  /* the Iron Tyrant: a full broadside, the flagship's flank lighting up gun by gun and the shells crossing the field in smoke */
  broadside(ctx, P, u) { const C = P.C, n = s4N(P, 12);
    for (let i = 0; i < n; i++) { const st = i * .04, k = (u - st) / .45, gx = P.x + P.face * P.R * (-.14 + i / n * .28), gy = P.y + P.R * .03, f = P.foes[i % P.foes.length]; if (k <= 0) continue;
      if (k < .15) { s4Spr(ctx, 0, C[1], gx + P.face * P.R * .02, gy, P.R * .07, (1 - k / .15) * .85 * P.env); s4Spr(ctx, 3, "#9a8a78", gx + P.face * P.R * .04, gy - P.R * .01, P.R * .08, (1 - k / .15) * .4 * P.env); }
      if (k < 1) { for (let j = 0; j < 6; j++) { const kk = Math.max(0, k - j * .05), X = gx + (f[0] - gx) * kk, Y = gy + (f[1] - gy) * kk - Math.sin(Math.PI * kk) * P.R * .05; s4Spr(ctx, j ? 3 : 0, j ? "#b8a890" : C[2], X, Y, P.R * (.05 + j * .006), (.9 - j * .12) * P.env); } s4Spr(ctx, 0, C[1], gx + (f[0] - gx) * k, gy + (f[1] - gy) * k - Math.sin(Math.PI * k) * P.R * .05, P.R * .08, .5 * P.env); }
      else { const v = Math.min(1, (k - 1) * 2); for (let j = 0; j < 5; j++) { const an = j / 5 * 6.283 + i, rr = P.R * (.02 + v * .04); s4Spr(ctx, 0, j % 2 ? C[0] : C[1], f[0] + Math.cos(an) * rr, f[1] + Math.sin(an) * rr * .5, P.R * .055, (1 - v) * .7 * P.env); } s4Spr(ctx, 3, "#b8a890", f[0], f[1] - v * P.R * .04, P.R * .1, (1 - v) * .45 * P.env); } } },
  /* the Event Horizon Wyrm: a black hole opens mid-field, its disk turning, and the glass serpent slides out through the fleets and back in */
  horizon(ctx, P, u) { const C = P.C, hx = (P.x + P.cx) / 2, hy = (P.y + P.cy) / 2 - P.R * .04, k = ascSS(0, .25, u), R = P.R * .17;
    for (let i = 0, n = s4N(P, 36); i < n; i++) { const an = i / n * 6.283 + P.s * .5, x = hx + Math.cos(an) * R, y = hy + Math.sin(an) * R * .3; s4Spr(ctx, 10, i % 2 ? C[1] : C[2], x, y, P.R * .06, .9 * k * P.env * (.6 + .4 * Math.sin(an))); s4Spr(ctx, 7, i % 3 ? C[1] : C[2], x, y, P.R * .035, .7 * k * P.env); }
    ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .55 * k * P.env; ctx.fillStyle = s4Pat(ctx, "#040208"); ctx.beginPath(); ctx.ellipse(hx, hy, R * .45, R * .3, 0, 0, 6.283); ctx.fill(); ctx.restore();
    const ext = Math.sin(Math.PI * ascSS(.15, .9, u)), segs = s4N(P, 16); for (let j = 0; j < segs; j++) { const v = j / segs * ext, x = hx + (P.cx - hx) * v * 1.4 + Math.sin(v * 8 + P.s) * P.R * .05, y = hy + (P.cy - hy) * v * 1.4 + Math.cos(v * 6 + P.s * .8) * P.R * .07, z = P.R * (.055 - v * .02);
      ctx.beginPath(); ctx.ellipse(x, y, z * .45, z, Math.sin(v * 8 + P.s) * .5, 0, 6.283); s4Stroke(ctx, C, .9, .7 * P.env, P.d); s4Spr(ctx, 7, C[2], x, y, z * .8, .55 * P.env); } },
  /* the Shard Colossus: crystal shards burst up under the enemy, turning slowly as they rise, glinting */
  shards(ctx, P, u) { const C = P.C, n = s4N(P, 22);
    for (let i = 0; i < n; i++) { const f = P.foes[i % P.foes.length], st = s4R(i, 1, P.seed) * .3, k = ascSS(st, st + .4, u), x = f[0] + (s4R(i, 2, P.seed) - .5) * P.R * .12, y = f[1] + P.R * .06 - k * P.R * (.1 + .08 * s4R(i, 3, P.seed)), z = P.R * (.04 + .025 * s4R(i, 4, P.seed)), a = (s4R(i, 5, P.seed) - .5) * 1.2 + P.s * .15;
      if (k <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -z * 1.6); ctx.lineTo(z * .5, 0); ctx.lineTo(0, z * .9); ctx.lineTo(-z * .5, 0); ctx.closePath(); ctx.globalAlpha = .6 * P.env; ctx.fillStyle = s4Pat(ctx, i % 2 ? C[1] : C[0]); ctx.fill(); ctx.restore();
      s4Spr(ctx, 6, C[2], x, y, z * 1.4, .55 * P.env * k); } },
  /* the Leviathan: a long breath of living fire from the flagship, the cone sweeping slowly across the enemy line */
  breath(ctx, P, u) { const C = P.C, k = ascSS(.05, .2, u) * (1 - ascSS(.8, .95, u)), ang = Math.atan2(P.cy - P.y, P.cx - P.x) + Math.sin(u * Math.PI * 1.5 - .7) * .35, n = s4N(P, 110), L = Math.hypot(P.cx - P.x, P.cy - P.y) * 1.2, x0 = P.x + Math.cos(ang) * P.R * .08, y0 = P.y + Math.sin(ang) * P.R * .08;
    for (let i = 0; i < n; i++) { const ph = (P.s * .55 + s4R(i, 1, P.seed)) % 1, sp = (s4R(i, 2, P.seed) - .5) * (.12 + .5 * ph), a = ang + sp + Math.sin(P.s * 2 + i) * .02, rr = ph * L, x = x0 + Math.cos(a) * rr, y = y0 + Math.sin(a) * rr;
      s4Spr(ctx, ph > .65 ? 3 : 0, ph > .65 ? C[0] : ph > .3 ? C[1] : C[2], x, y, P.R * (.05 + ph * .07), (1 - ph * .6) * .85 * k * P.env); }
    for (let j = 0; j < 4; j++) s4Spr(ctx, 0, j % 2 ? C[1] : C[2], x0 + Math.cos(ang) * P.R * .02 * j, y0 + Math.sin(ang) * P.R * .02 * j, P.R * .08, .7 * k * P.env); },
  /* the Kraken: eight violet arms rise from below the field and sweep slowly through it, suckers lit along them */
  tentacles(ctx, P, u) { const C = P.C, k = ascSS(0, .55, u), bx0 = P.cx + P.ux * P.R * .55, by0 = P.cy + P.uy * P.R * .55;
    for (let i = 0; i < 8; i++) { const off = (i - 3.5) / 3.5 * P.R * .55, bx = bx0 + P.nx * off, by = by0 + P.ny * off, sw = Math.sin(P.s * .6 + i * 1.3) * P.R * .1, reach = P.R * (.5 + .25 * s4R(i, 1, P.seed)) * k;
      const pt = v => { const c = Math.sin(v * 3.2 + P.s * .7 + i) * P.R * .07 * v + sw * v * v; return [bx - P.ux * reach * v + P.nx * (c - off * .5 * v), by - P.uy * reach * v + P.ny * (c - off * .5 * v)]; };
      ctx.beginPath(); for (let j = 0; j <= 16; j++) { const p = pt(j / 16); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.globalAlpha = .55 * P.env; ctx.strokeStyle = s4Pat(ctx, C[0]); ctx.lineWidth = P.R * .03; ctx.stroke(); ctx.lineWidth = P.R * .016; ctx.strokeStyle = s4Pat(ctx, C[1]); ctx.globalAlpha = .4 * P.env; ctx.stroke(); s4Stroke(ctx, C, .7, .45 * P.env, P.d);
      for (let j = 2; j < 15; j += 2) { const p = pt(j / 16); s4Spr(ctx, 7, C[1], p[0] + P.nx * P.R * .01, p[1] + P.ny * P.R * .01, P.R * (.028 - j * .0012), .7 * P.env); } } },
  /* the Five Seals: five seals open in a ring round the enemy, each in its element's colour, and join in a pentagram */
  seals(ctx, P, u) { const C = P.C, k = ascSS(0, .35, u), j2 = ascSS(.35, .6, u), R = P.R * .26, SC = ["#ff6a3a", "#9fe6ff", "#ffe066", "#c8a070", "#6aff8a"], pts = [];
    for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i / 5 * 6.283 + P.s * .05, x = P.cx + Math.cos(an) * R, y = P.cy + Math.sin(an) * R * .6; pts.push([x, y]); const c = [SC[i], SC[i], ascMix(ascRGB(SC[i]), [255, 255, 255], .35)];
      ctx.beginPath(); ctx.ellipse(x, y, P.R * .045, P.R * .045, 0, 0, 6.283); s4Stroke(ctx, c, .9, .75 * k * P.env, P.d); ctx.beginPath(); ascRune(ctx, i * 4 + 2, x, y, P.R * .05, P.s * .2); s4Stroke(ctx, c, .7, .75 * k * P.env, P.d);
      s4Spr(ctx, [0, 1, 2, 6, 4][i], SC[i], x, y, P.R * .06, .5 * k * P.env); }
    if (j2 > 0) { ctx.beginPath(); for (let i = 0; i <= 5; i++) { const p = pts[(i * 2) % 5]; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } s4Stroke(ctx, C, 1, .6 * j2 * P.env, P.d); } },
  /* the Omega Convergence: a grid of green hexes crawls across the field from the flagship, the cells over the enemy lit longest */
  assimilate(ctx, P, u) { const C = P.C, s = P.R * .055, span = Math.hypot(P.W, P.H), front = ascSS(0, .85, u) * Math.max(P.dist * 1.5, span * .5), cols = Math.ceil(P.W / (s * 1.5)) + 1, rows = Math.ceil(P.H / (s * 1.732)) + 1, step = MOBILE ? 2 : 1;
    ctx.beginPath(); let any = 0; for (let c = 0; c < cols; c += step) for (let r = 0; r < rows; r += step) { const x = c * s * 1.5, y = r * s * 1.732 + (c % 2) * s * .866, dd = Math.hypot(x - P.x, y - P.y); if (dd > front || dd < front - span * .3) continue; any++;
      for (let j = 0; j <= 6; j++) { const an = j / 6 * 6.283; j ? ctx.lineTo(x + Math.cos(an) * s * .9, y + Math.sin(an) * s * .9) : ctx.moveTo(x + s * .9, y); } } if (any) s4Stroke(ctx, C, .6, .4 * P.env, P.d);
    for (const f of P.foes) { if (Math.hypot(f[0] - P.x, f[1] - P.y) > front) continue; s4Spr(ctx, 7, C[1], f[0], f[1], P.R * .07, .6 * P.env); s4Spr(ctx, 8, C[2], f[0], f[1], P.R * .04, .6 * P.env); ctx.beginPath(); for (let j = 0; j <= 6; j++) { const an = j / 6 * 6.283; j ? ctx.lineTo(f[0] + Math.cos(an) * s * 1.3, f[1] + Math.sin(an) * s * 1.3) : ctx.moveTo(f[0] + s * 1.3, f[1]); } s4Stroke(ctx, C, .9, .75 * P.env, P.d); } } };
/* the Flagship tab's look card: a Titan or world-boss set's 8-piece step names its special move */
{ const c0 = stmCardHTML; stmCardHTML = function (f) { const h = c0.apply(this, arguments); try { if (typeof h !== "string" || h.indexOf("stmr") < 0) return h;
    return h.split('<div class="stmr"').map((part, j) => { if (!j) return part; const m = /<b>([^<]*)<\/b>/.exec(part), n = m ? m[1] : "", k = Object.keys(S4_MOVE).find(x => BSET[x] && esc(BSET[x].n) === n);
      return k ? part.replace("Ascension, entrance, map trail", "Ascension, entrance, trail, " + esc(S4_MOVE[k][0])) : part; }).join('<div class="stmr"'); } catch (e) { return h; } }; }
