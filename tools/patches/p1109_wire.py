"""v1109 (owner: "players should be able to see glows and effects in flagship tab, what can we do to make this page and pages like this more
unique and visually amazing? ... also why are the ships so bunched up ... we need to have an optimized formation for every platform that all
ships are clear and visible nearly edge to edge and mostly avoid overlapping").
* BATTLE FORMATION, every screen shape: the formations now spread across the whole field (they were stretched across about 94% of its
  width, and opened up vertically when they sat in a narrow strip); the overlap push runs more passes; and when squads still overlap for a
  moment, that side's ships shrink a step (5%, at most to 55% of their start size, never growing back mid-fight) until they stand clear of each other (squads only close on the enemy
  when the fight brings them together). A boss keeps its size.
* FLAGSHIP: the hero now shows the look you wear, live: the glow in the set's colour (2 pieces), an aura of motes circling slowly (4
  pieces) and the set's signature weapon firing every few seconds (the full set): a missile volley, a shockwave or a lance. Every set row has a
  Preview button that shows that set's full look on your ship, so players see what they are working toward.
* WAR ROOM (and the finale page around it): the art carries the event's own particles (embers, spores, dark wisps, crystal glints,
  violet motes, gold glyph sparks, stone dust), section titles glow in the event's colour, the hull track has a slow sheen and glowing
  milestone pips, claimable milestones pulse, and the stats and War Chest are lit cards. All motion is slow; nothing flashes.
GAME_V 1109."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1109;", s); assert k == 1

# ---------- formation ----------
rep("for (let it = 0; it < (P.length > 50 ? 3 : 5); it++) {",
    "{ /* v1109 spread the formations across the field */ const pp = P.filter(p => !BOSSK[Q[p.i].k] && Q[p.i].k !== \"worldbreaker\"); if (pp.length >= 2) { let mn = 1e9, mx = -1e9, yn = 1e9, yx = -1e9; for (const p of pp) { mn = Math.min(mn, p.x - p.rx); mx = Math.max(mx, p.x + p.rx); yn = Math.min(yn, p.y - p.ry); yx = Math.max(yx, p.y + p.ry); }\n"
    "      const sp = mx - mn, want = (x1 - x0) * .94, c = (mn + mx) / 2, cx = (x0 + x1) / 2; if (sp > 1 && sp < want) { const k = Math.min(1.8, want / sp); for (const p of pp) p.x = cx + (p.x - c) * k; }\n"
    "      const sy = yx - yn, wy = (y1 - y0) * .75, cy0 = (yn + yx) / 2; if (sy > 1 && sy < wy) { const k = Math.min(1.5, wy / sy); for (const p of pp) p.y = cy0 + (p.y - cy0) * k; } } }\n"
    "    for (let it = 0; it < (P.length > 50 ? 4 : 9); it++) {")
rep("if (ox * .55 < oy) {", "if (ox * (W < H ? 1.25 : .8) < oy) { /* v1109 portrait: squads stack in rows down the tall field instead of crowding one strip */")
rep("p.y = clamp(p.y, y0 + p.ry * .6, y1 - p.ry * (BOSSK[Q[p.i].k] ? 1.05 : .6)); } } /* v86: giants stay clear of the bottom panel */",
    "p.y = clamp(p.y, y0 + p.ry * .6, y1 - p.ry * (BOSSK[Q[p.i].k] ? 1.05 : .6)); } } /* v86: giants stay clear of the bottom panel */\n"
    "    { /* v1109 still overlapping: that side's ships step down until they stand clear (a boss keeps its size) */ const ov = { a: 0, d: 0 }, ar = { a: 0, d: 0 }; for (const p of P) if (!BOSSK[Q[p.i].k]) ar[Q[p.i].side] += p.rx * p.ry * 4;\n"
    "      for (let a = 0; a < P.length; a++) for (let c = a + 1; c < P.length; c++) { const A = P[a], C = P[c]; if (Q[A.i].side !== Q[C.i].side) continue; const ox = (A.rx + C.rx) * 1.15 - Math.abs(C.x - A.x), oy = (A.ry + C.ry) * 1.1 - Math.abs(C.y - A.y); if (ox <= 0 || oy <= 0) continue; const o = ox * oy, ba = !!BOSSK[Q[A.i].k], bc = !!BOSSK[Q[C.i].k]; if (!ba && !bc) ov[Q[A.i].side] += o; }\n"
    "      const Z = b.dcl || (b.dcl = { a: 0, d: 0, f0: b.fitS ? Object.assign({}, b.fitS) : null }); b.dclR = { a: ar.a ? ov.a / ar.a : 0, d: ar.d ? ov.d / ar.d : 0 };\n"
    "      if (b.fitS && Z.f0 && b.fitLk) for (const sd of [\"a\", \"d\"]) { if (sd === b.superSide) continue; Z[sd] = b.dclR[sd] > .035 ? Z[sd] + real : 0; if (Z[sd] > 200) { Z[sd] = 0; b.fitS[sd] = Math.max(.3, (Z.f0[sd] || b.fitS[sd]) * .55, b.fitS[sd] * .95); } } }")

# ---------- the flagship's look, live ----------
FS = r'''
/* v1109 the flagship's look, live on the hero: glow (2 pieces), aura (4), the signature weapon (full set); Preview shows any set's full look */
function fsFxFrame(cv, t) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H) return; const dpr = Math.min(2, window.devicePixelRatio || 1); if (cv.width !== (W * dpr | 0) || cv.height !== (H * dpr | 0)) { cv.width = W * dpr | 0; cv.height = H * dpr | 0; }
  const x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); const L = lookFromCode(cv.dataset.lk || ""); if (!L) return; const cx = W / 2, cy = H * .52, R = Math.min(W * .42, H * .9), s = t * .001, col = L.rgba; x.globalCompositeOperation = "lighter";
  x.globalAlpha = .5 + .15 * Math.sin(s * .9); x.drawImage(glowSprite(col), cx - R, cy - R * .5, R * 2, R * 1.0); x.globalAlpha = .55; x.drawImage(glowSprite(col), cx - W * .44, cy - 16, 32, 32); x.drawImage(glowSprite(col), cx - W * .46, cy - 6, 22, 22);
  if (L.t >= 2) for (let i = 0; i < 26; i++) { const a = s * .25 + i / 26 * TAU, rr = R * (.78 + .08 * Math.sin(s * .7 + i)), px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * .32, f = .5 + .5 * Math.sin(a); x.globalAlpha = .45 + .5 * f; const z = (3.5 + 4 * f); x.drawImage(glowSprite(col), px - z * 2, py - z * 2, z * 4, z * 4); }
  if (L.t >= 3) { const ph = (s % 6) / 6, e = ph < .45 ? ph / .45 : 0; if (e > 0) { const fa = Math.sin(Math.PI * e);
    if (L.sig === "pulse") { x.strokeStyle = col; x.lineWidth = 6 * (1 - e) + 2; x.globalAlpha = .9 * fa; x.beginPath(); x.ellipse(cx, cy, R * (.2 + e * 1.1), R * (.08 + e * .4), 0, 0, TAU); x.stroke(); }
    else if (L.sig === "lance") { const len = W * .55 * Math.min(1, e * 2.2), y0 = cy - H * .02; x.globalAlpha = .95 * fa; const g = x.createLinearGradient(cx + W * .1, 0, cx + W * .1 + len, 0); g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(cx + W * .1, y0 - 5, len, 10); x.globalAlpha = .4 * fa; x.fillRect(cx + W * .1, y0 - 12, len, 24); x.globalAlpha = .7 * fa; x.drawImage(glowSprite(col), cx + W * .1 - 30, y0 - 30, 60, 60); }
    else { for (let j = 0; j < 5; j++) { const q = clamp(e * 1.6 - j * .1, 0, 1); if (!q) continue; const px = cx + W * .08 + q * W * .42, py = cy - H * .05 - Math.sin(q * Math.PI) * H * (.18 + j * .05) + (j - 2) * 6; x.globalAlpha = .95 * (1 - q * .5); x.drawImage(glowSprite(col), px - 12, py - 12, 24, 24); } } } }
  x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; }
(function fsFxLoop(t) { try { document.querySelectorAll("canvas.fslkfx,canvas.lvxfx").forEach(cv => { if (!cv.isConnected || document.hidden) return; if (cv.classList.contains("fslkfx")) fsFxFrame(cv, t || 0); else lvxFxFrame(cv, t || 0); }); } catch (e) {} requestAnimationFrame(fsFxLoop); })();
/* the War Room's particles over the art, in each finale's own manner */
const LVX_FX = { lev: ["255,140,60", "up"], brd: ["150,255,90", "drift"], wym: ["150,100,255", "wisp"], aex: ["170,240,255", "glint"], vae: ["210,160,255", "drift"], khz: ["255,214,120", "up"], med: ["170,220,170", "fall"] };
function lvxFxFrame(cv, t) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const x = cv.getContext("2d"); x.clearRect(0, 0, W, H); const F = LVX_FX[cv.dataset.k]; if (!F) return; const [rgb, mode] = F, col = `rgba(${rgb},1)`, s = t * .001; x.globalCompositeOperation = "lighter";
  for (let i = 0; i < 34; i++) { const h1 = (i * 0.618) % 1, h2 = (i * 0.414) % 1, sp = .03 + h2 * .05; let px, py, a, z = 1.5 + h1 * 2.5;
    if (mode === "up") { const p = (s * sp + h1) % 1; px = W * h2 + Math.sin(s * .6 + i) * 8; py = H * (1 - p); a = Math.sin(Math.PI * p); }
    else if (mode === "fall") { const p = (s * sp * .6 + h1) % 1; px = W * h2 + Math.sin(s * .3 + i) * 6; py = H * p; a = Math.sin(Math.PI * p) * .7; }
    else if (mode === "glint") { px = W * h2; py = H * h1; a = Math.max(0, Math.sin(s * (.5 + h2) + i * 2.1)) ** 6; z *= 1.6; }
    else if (mode === "wisp") { const p = (s * sp * .5 + h1) % 1; px = W * p; py = H * (.3 + .5 * h2) + Math.sin(s * .4 + i) * 12; a = Math.sin(Math.PI * p) * .6; z *= 2.4; }
    else { const p = (s * sp * .5 + h1) % 1; px = W * p; py = H * h2 + Math.sin(s * .5 + i) * 10; a = Math.sin(Math.PI * p) * .8; }
    x.globalAlpha = .5 * a; x.drawImage(glowSprite(col), px - z * 3, py - z * 3, z * 6, z * 6); } x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; }
'''
rep("function hf101Frame(", FS.lstrip("\n") + "function hf101Frame(")
rep('<div class="fshero" style="--tc:${best ? FS_TIER[best][1] : "#38dfee"}">',
    '<div class="fshero${(sheet.lkPrev || fsLookOf(f)) ? " lkon" : ""}" style="--tc:${(() => { const l = sheet.lkPrev ? lookFromCode(sheet.lkPrev) : lookFromCode(fsLookCode(fsLookOf(f))); return l ? l.hex : best ? FS_TIER[best][1] : "#38dfee"; })()}"><canvas class="fslkfx" data-lk="${esc(sheet.lkPrev || fsLookCode(fsLookOf(f)))}" aria-hidden="true"></canvas>${sheet.lkPrev ? `<button class="fslkpv" data-act="fsLkPrev" data-k="">Previewing · back to yours</button>` : ""}')
rep('<b><i class="${on(2) ? "up" : "off"}">2: glow</i>', '<button class="btn ghost sm fslkb" data-act="fsLkPrev" data-k="${k}3">Preview</button><b><i class="${on(2) ? "up" : "off"}">2: glow</i>')
rep('${shown.map(k => row(k, c[k])).join("")}`; }', '${shown.map(k => row(k, c[k])).join("")}<div class="fslkall"><small>Preview any set\'s full look on your flagship:</small>${sets.map(k => `<button data-act="fsLkPrev" data-k="${k}3" style="--c:${FS_LOOK[k][0]}"><i></i>${esc(FS_SETS[k][0])}</button>`).join("")}</div>`; }')
# the War Room's art and theme
rep('<div class="sbart dvart"><img src="art/arch/${k}.webp?v=1"', '<div class="sbart dvart lvxart" style="--fc:${D.col}"><canvas class="lvxfx" data-k="${k}" aria-hidden="true"></canvas><img src="art/arch/${k}.webp?v=1"')
CSS = r'''
setTimeout(() => Object.assign(ACT, { fsLkPrev: d => { if (!sheet || sheet.type !== "flagship") return; sheet.lkPrev = d.k || null; renderSheet(); if (d.k) { const h = document.querySelector(".fshero"); if (h) h.scrollIntoView({ behavior: "smooth", block: "center" }); } } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.fshero canvas.fslkfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen}.fshero.lkon::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse at 50% 58%,var(--tc),transparent 72%);mix-blend-mode:color;opacity:.38}.fshero.lkon::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 34px var(--tc)}.fshero img{position:relative;z-index:1}.fslkpv{position:absolute;top:8px;right:8px;z-index:3;font-size:11px;padding:4px 9px;border-radius:12px;border:1px solid var(--tc);background:rgba(6,9,18,.75);color:#fff}
.fslkall{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.fslkall small{flex:1 0 100%;color:#9fb0c8;font-size:11.5px}.fslkall button{display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:14px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 10%,rgba(6,9,18,.6));color:#eef4ff;font-size:12px}.fslkall i{width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c)}
.fslk{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.fslk .fslkb{order:3;margin-left:auto;padding:4px 9px;font-size:11px}
.lvxart{position:relative}.lvxart canvas.lvxfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.lvxart::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 40px color-mix(in srgb,var(--fc) 35%,transparent);pointer-events:none;z-index:2}
.lvxroom h2.sec{position:relative;text-shadow:0 0 12px color-mix(in srgb,var(--fc) 60%,transparent)}.lvxroom h2.sec::after{content:"";display:block;height:2px;margin-top:5px;border-radius:2px;background:linear-gradient(90deg,var(--fc),transparent 80%);box-shadow:0 0 8px var(--fc)}
.lvxbar{height:14px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))}.lvxbar i{background-image:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)!important;background-size:60% 100%!important;background-repeat:no-repeat!important;background-color:var(--fc)!important;animation:lvxSheen 5s linear infinite}.lvxbar u{width:8px;height:8px;top:3px;margin-left:-4px;border-radius:50%;background:#fff;box-shadow:0 0 8px var(--fc),0 0 2px #fff}
@keyframes lvxSheen{from{background-position:-60% 0}to{background-position:160% 0}}
.lvxpart div{background:radial-gradient(120% 120% at 50% 0%,color-mix(in srgb,var(--fc) 22%,transparent),rgba(255,255,255,.03));border-color:color-mix(in srgb,var(--fc) 40%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--fc) 14%,transparent) inset}.lvxpart b{text-shadow:0 0 10px color-mix(in srgb,var(--fc) 70%,transparent)}
.lvxms li.hit{background:linear-gradient(90deg,color-mix(in srgb,var(--fc) 18%,transparent),rgba(255,255,255,.03))}.lvxms li:has(button){animation:lvxPulse 2.6s ease-in-out infinite}@keyframes lvxPulse{0%,100%{box-shadow:0 0 0 rgba(0,0,0,0)}50%{box-shadow:0 0 14px color-mix(in srgb,var(--fc) 45%,transparent)}}
.lvxit{background:linear-gradient(100deg,color-mix(in srgb,var(--fc) 10%,transparent),rgba(255,255,255,.03));border-color:color-mix(in srgb,var(--fc) 28%,transparent)}.lvxit b::before{content:"◆ ";color:var(--fc);text-shadow:0 0 8px var(--fc)}
.dvtl.fin li.now{box-shadow:0 0 16px color-mix(in srgb,var(--fc) 40%,transparent);animation:lvxPulse 3s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.lvxbar i,.lvxms li:has(button),.dvtl.fin li.now{animation:none}}
</style>`);
'''
rep("function hf101Frame(", CSS.lstrip("\n") + "function hf101Frame(")
open(p, "w", encoding="utf-8").write(s); print("ok v1109")
