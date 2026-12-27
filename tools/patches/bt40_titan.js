/* ---------- v1340 the Titan fights held steady (owner: "stabilize the titan fights, when i watch the vorkah fight it kinda glitches or stutters") ----------
   The Titan's model was redrawn only every other frame once a fight ran slower than 21 ms a frame, so it jerked at 20 a second while everything round it moved at 40; its size
   followed a measurement taken every frame, so it swelled (Vorakh by 8%, Thalassor by 70%); its strike threw it a fraction of its picture box, which is over three screens wide
   on a phone, so half of it left the screen; the sharp layer and its picture changed resolution mid-fight; the parts of its picture beside the screen were drawn too.
   Now: every frame, one size for the whole fight, a strike towards the fleet in proportion to its body, resolutions settled in the intro, and only what the screen shows is drawn. */
const BT40 = { cw: 1, bud: MOBILE ? (IOS ? 1e6 : 1.15e6) : 2.4e6 /* pixels of the picture */ };
const BT40U = { c40: { value: 1 } };
function bt40Fight(b) { return !!(b && b.Q && !b.anb && bt26Ti(b, b.Q) >= 0); }
/* how much of its picture the Titan fills: one value for the whole fight */
function bt40Fill(b, q) { const F = q && BT28_FILL[q.k]; return F && !QZ_FAM(q.k) && !/^pn_cq/.test(q.k) /* they are drawn by their own code */ && bt40Fight(b) && b.l25 && !b.l25.bad ? { fx: F[0], fy: F[1] } : null; }
/* the strike: towards the fleet (down on a phone, across on a wide screen), sized by the body and not by the picture box */
function bt40Lunge(b, q, A, Lr) { const F = q && BT28_FILL[q.k], P = b && b.l25; if (!F || !bt40Fight(b) || !P) return null; const f = A.st - A.wu * .35, low = q.side === P.low;
  return P.vert ? [0, (low ? 1 : -1) * f * .05 * F[1] * Lr] : [(low ? 1 : -1) * f * .16 * F[0] * Lr, 0]; }
/* the part of the picture's width that can be on the screen, with room for the camera's moves: only grows within a fight. The canvas holds just that part (so it is sharper and
   lighter at once); every other piece of code still sees the whole picture: the camera is narrowed inside the renderer only, and the copy to the screen is put in the middle part */
function bt40See(ctx, b, q, cx, Lr) { try { const m = ctx.getTransform(), s = Math.hypot(m.a, m.b) || 1, x = m.a * cx + m.e, W = ctx.canvas.width, L = Math.max(1, Lr * MBF_Z * s); let c = Math.ceil((Math.max(x, W - x) / L + .06) * 16) / 16; if (!(c < .9) || !bt40Fight(b)) c = 1;
  const k = q.k + (b.l25 && !b.l25.bad && b.tk26 ? 1 : 0) /* measured afresh once he has his size */; if (BT40.b !== b || BT40.k !== k) { BT40.b = b; BT40.k = k; BT40.cw = c; } else if (c > BT40.cw) BT40.cw = c; } catch (e) { BT40.cw = 1; } }
function bt40C(k) { return battle && BT40.b === battle && k && !QZ_FAM(k) && !/^pn_cq/.test(k) ? BT40.cw : 1; }
function bt40Rend(r) { const r0 = r.render; r.render = function (sc, cam) { const c = PNR.c || 1; BT40U.c40.value = c; if (!(c < 1) || !cam || sc !== PNR.sc) return r0.call(r, sc, cam);
    const e = cam.projectionMatrix.elements, p0 = e.slice(); for (const i of [0, 4, 8, 12]) e[i] /= c; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    try { return r0.call(r, sc, cam); } finally { for (let i = 0; i < 16; i++) e[i] = p0[i]; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); } }; }
{ const P = CanvasRenderingContext2D.prototype, d0 = P.drawImage; P.drawImage = function (im, x, y, w, h) { const c = PNR.c; return c < 1 && arguments.length === 5 && PNR.r && im === PNR.r.domElement ? d0.call(this, im, x + w * (1 - c) / 2, y, w * c, h) : d0.apply(this, arguments); }; }
/* a formation's badge (its side's colour bar, name and count), drawn once and reused until the count changes */
function bt40Badge(b, nm, cnt, side, col, f, d) { const M = b.bd40 || (b.bd40 = new Map()), k = side + nm + cnt + f + col.main; let e = M.get(k); if (e) return e; const z = 1.3 /* sharp when the camera leans in */, c = document.createElement("canvas"), x = c.getContext("2d"), F1 = `700 ${f}px Oxanium, sans-serif`, F2 = `800 ${(f * 1.12).toFixed(1)}px Oxanium, sans-serif`, p = 2 * d;
  x.font = F1; const w1 = x.measureText(nm).width; x.font = F2; const w = w1 + x.measureText(cnt).width + 17 * d, h = f * 1.75, r = h / 2; c.width = Math.ceil((w + p * 2) * z); c.height = Math.ceil((h + p * 2) * z); x.scale(z, z); x.translate(p, p);
  x.beginPath(); x.moveTo(r, 0); x.arcTo(w, 0, w, h, r); x.arcTo(w, h, 0, h, r); x.arcTo(0, h, 0, 0, r); x.arcTo(0, 0, w, 0, r); x.closePath(); x.fillStyle = "rgba(5,11,20,.74)"; x.fill(); x.strokeStyle = `rgba(${col.glow},.55)`; x.lineWidth = d; x.stroke(); x.save(); x.clip(); x.fillStyle = col.main; x.fillRect(0, 0, 3.2 * d, h); x.restore();
  x.textAlign = "left"; x.textBaseline = "middle"; x.font = F1; x.fillStyle = "rgba(225,236,246,.86)"; x.fillText(nm, 8 * d, h / 2 + .5 * d); x.font = F2; x.fillStyle = side === "a" ? "#bfeeff" : "#ffd2bd"; x.fillText(cnt, 12 * d + w1, h / 2 + .5 * d);
  if (M.size > 90) { let n = 0; for (const o of M.keys()) { M.delete(o); if (++n >= 30) break; } } M.set(k, e = { c, w, z }); return e; }
/* the interface behind the fight (glowing map buttons, tickers) kept animating unseen: a style pass over the page on every frame. Paused while a fight covers it, resumed after */
const BT40A = new Set();
function bt40Hush() { try { if (!battle || !document.getElementById("bcv") || !document.getAnimations) return; for (const a of document.getAnimations()) { const e = a.effect && a.effect.target; if (!e || a.playState !== "running" || e.closest(".battle,#battle,#advh,#adv,#celeb,#cine,.sheet,#toast,#toasts,.toast,#coach")) continue; a.pause(); BT40A.add(a); } } catch (e) {} }
function bt40Wake() { for (const a of BT40A) try { if (a.effect && a.effect.target && a.effect.target.isConnected && a.playState === "paused") a.play(); } catch (e) {} BT40A.clear(); }
setInterval(() => { if (battle) bt40Hush(); else if (BT40A.size) bt40Wake(); }, 1500);
{ const p0 = playBattle; playBattle = function () { const r = p0.apply(this, arguments); setTimeout(bt40Hush, 900); return r; }; const c0 = closeBattle; closeBattle = function () { try { return c0.apply(this, arguments); } finally { if (!battle) bt40Wake(); } }; }
/* the fight's own canvas filters pictures plainly: "high" filtering of ships already kept at the right size took a third of every frame */
{ const p0 = playBattle; playBattle = function () { const r = p0.apply(this, arguments); try { const c = document.getElementById("bcv"), x = c && c.getContext("2d"); if (x && !x.q40) { x.q40 = 1; Object.defineProperty(x, "imageSmoothingQuality", { configurable: true, get: () => "low", set() {} }); } } catch (e) {} return r; }; }
/* ---------- the Super Cube half as large again (owner), on a fixed place, with the fleet in ordered rows before it ---------- */
const BT40Q = 1.5;
function bt40Cu(b) { return !!(b && b.superSide && b.r && !b.r.wb && !b.r.sbk && !b.r.omega); }
function bt40CuAt(b, W, H, mx) { const f = bt25Fr(b), fh = H * (f.b - f.t), P = b.l25; if (H > W * 1.05) return [W / 2, H * f.t + fh * .29]; const left = P && !P.bad && P.low ? P.low === b.superSide : mx < W / 2; return [W * (left ? .26 : .74), H * f.t + fh * .5]; }
/* ---------- joint strikes: every commander's ships fly as a wing of their own behind that commander's flagship (owner: "more orderly and join in formations").
   The three strongest have their own wings, the strongest in the middle; everyone else joins the third. ---------- */
function bt40Own(q) { const S = q.shr; if (S) { let m = null, n = -1; for (const u in S) if (S[u] > n) { n = S[u]; m = u; } if (m) return m; } return typeof q.own === "string" ? q.own : ""; }
function bt40Wings(b, Q, sd) { if (sd === b.superSide) return null; const T = {}; Q.forEach(q => { if (!q || q.side !== sd || q.role === "turret" || q.role === "station") return; const u = bt40Own(q); if (!u || u === "pirates" || u === "cube") return; T[u] = (T[u] || 0) + Math.sqrt(Math.max(1, (q.n0 || 1) * (q.pow || 1))); });
  const L = Object.keys(T).sort((x, y) => T[y] - T[x] || (x < y ? -1 : 1)); if (L.length < 2) return null; const n = Math.min(3, L.length), at = n === 3 ? [1, 0, 2] : [0, 1], o = {}; L.forEach((u, k) => { o[u] = at[Math.min(k, n - 1)]; }); return { n, o, of: q => { const w = o[bt40Own(q)]; return w == null ? at[0] : w; } }; }
/* a wing flies in from its own rear to its place when its ships reach the battle (allies arrive during the fight); its place is kept free until then */
function bt40Join(b, P, e, i) { if (e.wg == null || reduced || !b.setl || !b.pos40) return 0; const J = b.jn40 || (b.jn40 = {}), p = b.pos40[i], t = performance.now(); if (J[i] == null) { if (!p || p.fl & 6 || !(b.n[i] > 0)) return 1; const w = "w" + b.Q[i].side + e.wg; if (J[w] == null) J[w] = t; J[i] = Math.max(t, J[w] + (i % 5) * 70); }
  const u = clamp((t - J[i]) / 1800, 0, 1); return u >= 1 ? 0 : Math.pow(1 - u, 3); }
/* ---------- pictures that failed to load are asked for again, and never shown as a broken frame ---------- */
const IMG40 = new Set(), IMG40W = [700, 2200, 6000, 15000];
function img40Again(m) { const s = m.dataset.s40; if (!m.isConnected || !s) { IMG40.delete(m); return; } m.src = s + (s.includes("?") ? "&" : "?") + "rt=" + (m._n40 || 1); }
document.addEventListener("error", e => { const m = e.target; if (!m || m.tagName !== "IMG" || m.onerror || !m.getAttribute("src") || /^(data|blob):/.test(m.src)) return; const s = m.getAttribute("src").replace(/[?&]rt=\d+$/, ""); if (m.dataset.s40 !== s) { m.dataset.s40 = s; m._n40 = 0; } m.style.visibility = "hidden"; IMG40.add(m); const w = IMG40W[m._n40++]; if (w) setTimeout(() => img40Again(m), w); }, true);
document.addEventListener("load", e => { const m = e.target; if (m && m.tagName === "IMG" && IMG40.delete(m)) m.style.visibility = ""; }, true);
{ const all = () => { for (const m of [...IMG40]) { m._n40 = 1; img40Again(m); } }; addEventListener("online", all); document.addEventListener("visibilitychange", () => { if (!document.hidden) all(); }); }
/* a joint strike on a phone held sideways: little height, three wings; smaller labels leave the room to the ships, and the flagships keep clear of the buttons */
function bt40Sh(b, W, H) { return !!b && W > H * 1.05 && H / (b.qs || 1) < 480 && !!(b.l39 && b.l39.wg || bt40Wings(b, b.Q, "a") || bt40Wings(b, b.Q, "d")); }
{ const st = document.createElement("style"); st.textContent = "#battle .bctl button{white-space:nowrap}"; document.head.appendChild(st); }
/* ---------- Quetzalcoatl, by far the biggest Titan (owner): he fills the whole view and runs past its edges, with the fleet painted over him ---------- */
function bt40Qz(b, W, H) { const v = H > W * 1.05, l = b.l25 && !b.l25.bad && b.Q[bt26Ti(b, b.Q)] ? b.l25.low === b.Q[bt26Ti(b, b.Q)].side : false; return v ? { L: W * (W / H < .6 ? 1.4 : 1.25), x: W * .61, y: H * .43 } : { L: H * 2.5, x: W * (l ? .4 : .6), y: H * .5 }; }
{ const s0 = pnStaDraw; pnStaDraw = function (ctx, b, q, i, cx, cy, Lr, T, real) { if (!b || !q || !QZ_FAM(q.k) || !ctx || !ctx.canvas || !bt40Fight(b)) return s0.apply(this, arguments); const c = document.getElementById("bcv") || ctx.canvas, Z = b.qz40 = bt40Qz(b, c.width, c.height); return s0.call(this, ctx, b, q, i, Z.x, Z.y, Z.L / MBF_Z, T, real); }; }
