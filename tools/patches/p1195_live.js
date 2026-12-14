/* ---------- v1195 companions come alive (owner: "The companions look boring how can we bring them to life to be fun and highly engaging
   and visually masterful. Use glows effects") ----------
   Every companion gets a living light: a soft bloom that breathes in brightness (never in size), its own signature particles (embers,
   bubbles, dust, wind streaks, stars, prism dust, frost, data bits, motes) drawn on a small canvas round it in the Chamber, the Locker,
   the bond panel and the Companion card, and the same particles, fewer, round it in battle. Tap it: it hops, gives off a gentle burst
   of its particles and a few hearts. Now and then it does a little idle flourish of its own. Slow and soft throughout, no flashes,
   and only a still glow when the device asks for reduced motion. */
const CPFX_K = st => { if (/^elem_/.test(st)) return { fire: "ember", water: "bubble", earth: "dust", air: "swirl", spirit: "star" }[st.slice(5)];
  return { hatch_sol: "ember", hatch_ifx: "ember", hatch_tha: "ember", wisp: "ember", swisp: "ember", levm: "ember", hatch_ves: "star", hatch_xer: "petal", hatch_shv: "star", hatch_nex: "leaf", hatch_aur: "dust",
    hatch_qtz: "swirl", hatch_niv: "snow", hatch_vor: "dust", koi: "bubble", crab: "bubble", moth: "prism", shards: "prism", galaxy: "star", eye: "star", holo: "bits", astrolabe: "star",
    cube: "bits", pcube: "bits", mimic: "bits", station: "bits", aexm: "bits", cdrone: "bits", dm: "void", drone: "swirl", aldrone: "swirl", salv: "dust", relic: "dust", famil: "motes" }[st] || "motes"; };
const cpRgb = h => { const m = /^#([0-9a-f]{6})$/i.exec(h || ""); if (!m) return "200,180,255"; const n = parseInt(m[1], 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };
const cpHash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/* one frame of a companion's living light, centred on (x, y) for a companion of size s */
function cpFx(c, st, col, x, y, s, t, o = {}) { const k = CPFX_K(st), rgb = cpRgb(col), N = o.battle ? 7 : 16, gs = glowSprite(col), still = !!o.still, B = o.burst || 0;
  c.save(); c.globalCompositeOperation = "lighter";
  const br = .2 + .07 * Math.sin(t * .0011) + (o.hap ? .08 : 0); c.globalAlpha = br * (o.battle ? .7 : 1); c.drawImage(gs, x - s * 1.25, y - s * 1.25, s * 2.5, s * 2.5);
  c.globalAlpha = .18; c.drawImage(gs, x - s * .7, y + s * .45, s * 1.4, s * .45);
  if (still) { c.restore(); return; }
  for (let i = 0; i < N; i++) { const h1 = cpHash(i + 1), h2 = cpHash(i + 31), h3 = cpHash(i + 71), sp = .00012 + h2 * .00012, ph = (t * sp + h1) % 1, fa = Math.sin(Math.PI * ph); let px = x, py = y, r = s * (.035 + h3 * .03), a = fa * .8, col2 = col;
    if (k === "ember") { px = x + (h3 - .5) * s * .9 + Math.sin(t * .0012 + i) * s * .08; py = y + s * .35 - ph * s * 1.3; r *= 1.1; col2 = ph < .5 ? col : "#ffd9a0"; }
    else if (k === "bubble") { px = x + (h3 - .5) * s * 1.1 + Math.sin(t * .0016 + i * 2) * s * .06; py = y + s * .4 - ph * s * 1.2; a *= .7; c.globalAlpha = a; c.strokeStyle = `rgba(${rgb},.9)`; c.lineWidth = Math.max(.6, s * .012); c.beginPath(); c.arc(px, py, r * 1.4, 0, 7); c.stroke(); continue; }
    else if (k === "dust") { const an = h1 * 6.28 + t * .00015; px = x + Math.cos(an) * s * (.55 + h3 * .25); py = y + s * .25 + Math.sin(an) * s * .15 - ph * s * .25; r *= .8; col2 = i % 3 ? col : "#fff3cf"; }
    else if (k === "swirl") { const an = t * .0007 * (h2 > .5 ? 1 : -1) + h1 * 6.28; px = x + Math.cos(an) * s * (.6 + .15 * h3); py = y + Math.sin(an) * s * (.22 + .08 * h3); c.globalAlpha = a * .7; c.strokeStyle = `rgba(${rgb},.85)`; c.lineWidth = Math.max(.6, s * .014); c.beginPath(); c.ellipse(x, y, s * (.6 + .15 * h3), s * (.22 + .08 * h3), 0, an - .5, an); c.stroke(); continue; }
    else if (k === "star") { px = x + (h1 - .5) * s * 1.8; py = y + (h3 - .5) * s * 1.5; a = Math.max(0, Math.sin(t * (.0009 + h2 * .0008) + i * 3)) ** 3 * .95; c.globalAlpha = a; c.strokeStyle = i % 2 ? `rgba(${rgb},1)` : "rgba(255,255,255,.95)"; c.lineWidth = Math.max(.5, s * .01); const l = r * 2.2; c.beginPath(); c.moveTo(px - l, py); c.lineTo(px + l, py); c.moveTo(px, py - l); c.lineTo(px, py + l); c.stroke(); r *= .7; }
    else if (k === "prism") { px = x + (h1 - .5) * s * 1.4 + Math.sin(t * .0006 + i) * s * .1; py = y - s * .2 + ph * s * .9; col2 = `hsl(${(h3 * 360 + t * .02) % 360},90%,72%)`; }
    else if (k === "snow") { px = x + (h1 - .5) * s * 1.5 + Math.sin(t * .0009 + i) * s * .08; py = y - s * .5 + ph * s * 1.1; col2 = "#eaf6ff"; r *= .8; }
    else if (k === "petal" || k === "leaf") { const an = h1 * 6.28 + t * .0002; px = x + Math.cos(an) * s * (.45 + ph * .4); py = y + Math.sin(an) * s * (.3 + ph * .2) + ph * s * .2; c.globalAlpha = a; c.fillStyle = k === "leaf" ? `rgba(${rgb},.9)` : `rgba(${rgb},.75)`; c.beginPath(); c.ellipse(px, py, r * 1.8, r * .8, an + t * .0005, 0, 7); c.fill(); continue; }
    else if (k === "bits") { px = x + (h1 - .5) * s * 1.3; py = y + (h3 - .5) * s * 1.2; a = (Math.sin(t * (.0011 + h2 * .001) + i * 5) > .55 ? .85 : .08) * (o.battle ? .7 : 1); c.globalAlpha = a; c.fillStyle = i % 4 ? `rgba(${rgb},1)` : "rgba(255,255,255,.9)"; const q = Math.max(1, r * 1.3); c.fillRect(px - q / 2, py - q / 2, q, q); continue; }
    else if (k === "void") { const an = -t * .0005 + h1 * 6.28, d = s * (.9 - ph * .6); px = x + Math.cos(an) * d; py = y + Math.sin(an) * d * .45; a = ph * .8; }
    else { const an = t * .0004 * (h2 > .5 ? 1 : -1) + h1 * 6.28; px = x + Math.cos(an) * s * (.5 + .3 * h3); py = y + Math.sin(an) * s * (.35 + .2 * h3) + Math.sin(t * .001 + i) * s * .05; }
    c.globalAlpha = a * .7; c.drawImage(glowSprite(col2), px - r * 2.2, py - r * 2.2, r * 4.4, r * 4.4); c.globalAlpha = a; c.fillStyle = "rgba(255,255,255,.9)"; c.beginPath(); c.arc(px, py, Math.max(.5, r * .45), 0, 7); c.fill(); }
  if (B > 0 && B < 1) { for (let i = 0; i < 14; i++) { const an = i / 14 * 6.28 + cpHash(i) * .4, d = s * (.3 + B * .9), a = (1 - B) * .9; c.globalAlpha = a; const r = s * .05 * (1 - B * .5); c.drawImage(glowSprite(i % 3 ? col : "#ffffff"), x + Math.cos(an) * d - r * 3, y + Math.sin(an) * d * .7 - r * 3, r * 6, r * 6); }
    c.globalCompositeOperation = "source-over"; c.font = `${Math.round(s * .22)}px sans-serif`; c.textAlign = "center"; for (let i = 0; i < 3; i++) { c.globalAlpha = (1 - B) * .95; c.fillStyle = "#ff8fbf"; c.fillText("♥", x + (i - 1) * s * .35, y - s * .5 - B * s * .6 - Math.abs(i - 1) * s * .1); } }
  c.restore(); }
/* the live canvases in menus: equipped companion on the stage, Locker scene, bond panel, Companion card */
const CPL_SEL = ".cmst .cmcp, .lkcpw .cmcp, .lkbondc .cmcp, .cpcz .cmcp", CPL = { raf: 0, hop: new WeakMap() }, cpReduce = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
function cpLiveScan() { const els = [...document.querySelectorAll(CPL_SEL)].filter(e => !e.closest(".cpmimc")).slice(0, 6); for (const el of els) { if (el.querySelector(":scope>canvas.cplive")) continue; const cv = document.createElement("canvas"); cv.className = "cplive"; el.appendChild(cv); }
  if (els.length && !CPL.raf) CPL.raf = requestAnimationFrame(cpLiveTick); }
function cpLiveTick(t) { CPL.raf = 0; const cvs = [...document.querySelectorAll("canvas.cplive")].filter(c => c.isConnected); if (!cvs.length) return; const still = cpReduce();
  for (const cv of cvs) { const el = cv.parentElement, r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue; const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(el.offsetWidth * 3), H = Math.round(el.offsetHeight * 3);
    if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; } const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const st = [...el.classList].find(k => k !== "cmcp" && k !== "cx" && !/^(bl\d+|mood-)/.test(k)) || "orb", col = getComputedStyle(el).getPropertyValue("--cc").trim() || "#c9a6ff", h0 = CPL.hop.get(el), B = h0 ? (t - h0) / 2200 : 0;
    cpFx(c, st, col, W / 2, H / 2, el.offsetWidth * .9, t, { still, burst: B > 0 && B < 1 ? B : 0, hap: el.classList.contains("mood-happy") }); if (h0 && B >= 1) { CPL.hop.delete(el); el.classList.remove("cphop"); } }
  CPL.raf = requestAnimationFrame(cpLiveTick); }
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { setTimeout(cpLiveScan, 30); } catch (e) {} return r; }; }
setInterval(() => { try { cpLiveScan(); /* an idle flourish now and then */ for (const el of document.querySelectorAll(CPL_SEL)) if (!CPL.hop.has(el) && Math.random() < .12) { el.classList.add("cpidle"); setTimeout(() => el.classList.remove("cpidle"), 2600); } } catch (e) {} }, 9000);
document.addEventListener("click", e => { try { for (const el of document.querySelectorAll(CPL_SEL)) { const r = el.getBoundingClientRect(); if (r.width && e.clientX > r.left - 18 && e.clientX < r.right + 18 && e.clientY > r.top - 18 && e.clientY < r.bottom + 18) { CPL.hop.set(el, performance.now()); el.classList.remove("cphop"); void el.offsetWidth; el.classList.add("cphop"); try { sfx && sfx("click"); } catch (e2) {} break; } } } catch (e3) {} }, true);
/* in battle: the same light, fewer particles */
{ const d0 = cpEscDraw; cpEscDraw = function (ctx, o) { d0(ctx, o); try { const it = o.cp; if (!it) return; const { cx, cy, L, face, t } = o, st = it.st; let ex = cx - face * L * .58 + Math.sin(t * .0005) * L * .03, ey = cy - L * .3 + Math.sin(t * .0009) * L * .025;
    if (st === "crab") { ex = cx + Math.sin(t * .00022) * L * .2; ey = cy - L * .14; } else if (st === "levm" || st === "hatch_qtz" || st === "aexm") { const a = t * .00028; ex = cx + Math.cos(a) * L * .64; ey = cy + Math.sin(a) * L * .22 - L * .04; }
    cpFx(ctx, st, cpCol(it), ex, ey, L * .2, t, { battle: 1 });
    ctx.save(); ctx.globalCompositeOperation = "lighter"; for (let k = 1; k < 7; k++) { const tt = t - k * 90, tx = cx - face * L * .58 + Math.sin(tt * .0005) * L * .03 + face * k * L * .018, ty = cy - L * .3 + Math.sin(tt * .0009) * L * .025, r = L * .03 * (1 - k / 8); if (st === "crab" || st === "levm" || st === "hatch_qtz" || st === "aexm") break; ctx.globalAlpha = .22 * (1 - k / 7); ctx.drawImage(glowSprite(cpCol(it)), tx - r * 2, ty - r * 2, r * 4, r * 4); } ctx.restore(); } catch (e) {} }; }
