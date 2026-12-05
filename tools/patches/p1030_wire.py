"""v1030 (wip): the Chronicle voiced — Advisor narration across the PM film and the ten chapters, the scout scene, torn textured debris, Lantern/fleet transmissions heard in-game (p1030_story.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1029;", "const GAME_V = 1030;")
rep('advLog(`📡 ${who}: ${l}`, "news"); toast(`📡 ${who} on the Lantern channel`, "win"); }', 'advLog(`📡 ${who}: ${l}`, "news"); toast(`📡 ${who} on the Lantern channel`, "win"); try { if (chrVo(l)) speak(l); } catch (e) {} }')
js = open(os.path.join(D, "p1030_story.js"), encoding="utf-8").read()
# the wheel theme dresses the whole wheel: wedges, rim ticks, inner ring and the glass behind it take the theme's two colours
rep('const SEG = ["#a43dff", "#19d66a", "#ff9a1a", "#169cff", "#ff3da0", "#ffd21f", "#00d6c8", "#ff5a2a", "#7a5cff", "#3dff9a"]; /* v583 neon wedges */',
    'const SEG = PL.id ? whlThemeSeg(PL) : ["#a43dff", "#19d66a", "#ff9a1a", "#169cff", "#ff3da0", "#ffd21f", "#00d6c8", "#ff5a2a", "#7a5cff", "#3dff9a"]; /* v583 neon wedges; v1030 themed */')
rep('x.strokeStyle = i % 10 ? "rgba(122,244,255,.85)" : "#ffe7a0";', 'x.strokeStyle = i % 10 ? (PL.id ? PL.o : "rgba(122,244,255,.85)") : (PL.id ? PL.b : "#ffe7a0");')
rep('const ringB = whlCv(px, (x, R) => { x.fillStyle = "rgba(46,12,72,.62)";', 'const ringB = whlCv(px, (x, R) => { x.fillStyle = PL.id ? whlMix(PL.o, "#000000", .78) + "9e" : "rgba(46,12,72,.62)";')
rep('  return { id: d.id, o: d.col, o2: d.col, b: d.col2, b2: d.col, k: d.col2, bg: "#160d26" }; }',
    '  return { id: d.id, o: d.col, o2: d.col, b: d.col2, b2: d.col, k: d.col2, bg: whlMix(d.col, "#05060c", .72) }; }\n'
    'function whlMix(a, b, t) { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); }\n'
    'function whlThemeSeg(PL) { const out = []; for (let i = 0; i < 10; i++) { const base = i % 2 ? PL.b : PL.o, t = [0, .18, -.22, .32, -.1][(i >> 1) % 5]; out.push(t >= 0 ? whlMix(base, "#ffffff", t) : whlMix(base, "#000000", -t)); } return out; }')
# the Chamber look and the cosmetics reach other commanders (they were only ever shown on your own screen), with the full pose
rep('gw: S.gw && S.gw.i === gwIdx(now()) ? { i: S.gw.i, p: S.gw.pts } : null, ev: evPub() };', 'gw: S.gw && S.gw.i === gwIdx(now()) ? { i: S.gw.i, p: S.gw.pts } : null, ev: evPub(), cm: S.cm ? cmPub() : null, cos: cosPubOf() };')
rep('cm: cmClean(v.cm), mv: cleanMv(v.mv),', 'cm: cmClean(v.cm), cos: cosPubClean(v.cos), mv: cleanMv(v.mv),')
rep('let cmPub = () => { const e = cmOf().eq; return { c: e.c, o: e.o || "", p: e.p ? 1 : 0,', 'let cmPub = () => { const e = cmOf().eq; return { c: e.c, o: e.o || "", p: cmPoseOk(e.c, e.p) ? e.p : 0,')
rep('  return { c, o, p: v.p ? 1 : 0, au:', '  return { c, o, p: Number.isInteger(v.p) && cmPoseOk(c, v.p) ? v.p : 0, au:')
# the victory moment brings the companion too
rep('<img class="cmfig" src="${fig}" alt="" decoding="async">${EV.html}</span>${EV.title ? `<span class="cmttl" style="color:${c1}">${esc(EV.title)}</span>` : ""}</div>`; } catch (e) { return ""; } }',
    '<img class="cmfig" src="${fig}" alt="" decoding="async">${EV.html}</span>${cmCpHTML(L.cp)}${EV.title ? `<span class="cmttl" style="color:${c1}">${esc(EV.title)}</span>` : ""}</div>`; } catch (e) { return ""; } }')
# ---- calm screen in every boss and Titan fight: no strobing ----
# the big-hit flash: eased in and out instead of snapping, capped soft, and a fresh hit can't re-fire it while one is still fading
rep('if (busy) b.flash = Math.min(b.flash, .22); if (b.glOn) b.glFlash = b.flash > .01 && !reduced ? Math.min(.6, b.flash * .5) : 0; /* v732 the flash is added on the GPU layer */',
    'if (busy) b.flash = Math.min(b.flash, .22); { const f0 = b.flashS || 0, tg = Math.min(b.flash, .5); b.flashS = f0 + (tg - f0) * (tg > f0 ? .09 : .05); } if (b.glOn) b.glFlash = b.flashS > .01 && !reduced ? Math.min(.12, b.flashS * .28) : 0; /* v732 the flash is added on the GPU layer; v1030 eased and soft */')
rep('else if (b.flash > .01 && !reduced) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = `rgba(255,236,210,${Math.min(.6, b.flash * .5)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }',
    'else if (b.flashS > .01 && !reduced) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = `rgba(255,236,210,${Math.min(.12, b.flashS * .28)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }')
# the film-grain contrast pass: its strength eased, so it can't pop on and off as the fight gets busier or the quality steps
rep('if (!lo && !WEAK && !(b.glOn && MOBILE) && b.tier < 1 && b.qs >= 1.5) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "soft-light"; ctx.globalAlpha = busy ? .35 : .5; ctx.drawImage(cv, 0, 0); ctx.restore(); }',
    '{ const on = !lo && !WEAK && !(b.glOn && MOBILE) && b.tier < 1 && b.qs >= 1.5, tg = on ? (busy ? .35 : .5) : 0; b.slA = (b.slA == null ? tg : b.slA + (tg - b.slA) * .03); if (b.slA > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "soft-light"; ctx.globalAlpha = b.slA; ctx.drawImage(cv, 0, 0); ctx.restore(); } }')
# the shake: a smooth, slow rumble that settles, not a new random jolt every frame
rep('b.shake *= .88; const shx = reduced ? 0 : (Math.random() - .5) * b.shake, shy = reduced ? 0 : (Math.random() - .5) * b.shake;',
    'b.shake = Math.min(b.shake || 0, 16) * .93; const shT = performance.now() * .001, shA = Math.min(b.shake, 10) * .45, shx = reduced ? 0 : shA * (Math.sin(shT * 8.3) * .6 + Math.sin(shT * 5.1 + 1.7) * .4), shy = reduced ? 0 : shA * (Math.sin(shT * 7.1 + .9) * .6 + Math.sin(shT * 4.3 + 2.3) * .4);')
# a Titan ultimate: a soft warm bloom instead of a white-out
rep('const fl = Math.max(0, 1 - age / 260); if (fl > 0) { ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = `rgba(255,255,255,${.55 * fl})`; ctx.fillRect(0, 0, W, H); }',
    'const fl = age < 160 ? age / 160 : Math.max(0, 1 - (age - 160) / 520); if (fl > 0) { ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = `rgba(255,255,255,${.14 * fl})`; ctx.fillRect(0, 0, W, H); }')
# a Titan fight opens on "RISE <Titan>"
rep('ctx.fillStyle = "#5fd9ff"; ctx.fillText("VS", W * .36 - slide, mid + 9 * d);', 'ctx.fillStyle = "#5fd9ff"; ctx.fillText(intro && pnRiseN(b) ? "RISE" : "VS", W * .36 - slide, mid + 9 * d); if (intro && pnRiseN(b) === "ANIMA") anCry(b);')
rep('ctx.fillText(intro ? (b.heroN || "COMBAT START") : `ROUND ${rnd_}`, W * .62 + slide, mid + 6 * d);', 'ctx.fillText(intro ? (pnRiseN(b) || b.heroN || "COMBAT START") : `ROUND ${rnd_}`, W * .62 + slide, mid + 6 * d);')
# the real flicker: a hex-shield ripple drew a ring with a negative radius whenever a hit was scheduled a moment ahead of the replay
# clock; the canvas throws, the battle frame aborts, the canvases reset and the effects step down a tier, many times a second
# (seen in the owner's perf reports from the Fold, the iPhone and the PC). The ring waits for its hit, and every canvas ring or
# glow in the game now refuses a negative radius instead of throwing
rep('for (const [f, w] of [[1, 2.2], [.55, 1.2]]) { const rr = rx * (boss ? .9 : 1.4) * k * f;', 'for (const [f, w] of [[1, 2.2], [.55, 1.2]]) { const rr = Math.max(0, rx * (boss ? .9 : 1.4) * k * f);')
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
css = "#chr .fmdev .advz{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,86vw);padding:18px 20px;border:1px solid rgba(255,120,100,.55);background:rgba(20,6,6,.72);box-shadow:0 0 40px rgba(255,80,60,.25)}\n#chr .fmdev .advz .hd{position:static;color:#ff9a88;letter-spacing:.18em;margin-bottom:10px}\n.labtabs{display:flex;gap:6px;margin:12px 0 8px;position:sticky;top:0;z-index:3}\n.labtabs button{flex:1;padding:10px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font:700 13px system-ui}\n.labtabs button.on{background:rgba(255,211,107,.14);border-color:rgba(255,211,107,.6);color:#ffd36b}\n.labtabs small{opacity:.7;font-weight:600;margin-left:4px}\n.labidx{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 6px}\n.fmcard .fmwk{margin-top:4px;align-self:flex-start;padding:5px 10px;border-radius:999px;border:1px solid rgba(226,196,138,.4);background:rgba(226,196,138,.08);color:#e2c48a;font:600 11.5px system-ui}\n#chr .fmdev .advz .fr.big{position:static;color:#ffe0d8;text-shadow:0 0 14px rgba(255,90,70,.5);font-size:14px}\n"
rep("#chr .fmdev.on{opacity:1}\n", "#chr .fmdev.on{opacity:1}\n" + css)
open(p, "w", encoding="utf-8").write(s); print("ok")
