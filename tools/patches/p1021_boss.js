/* ---------- v1021 Khezaroth and Vaelthar remastered (owner: "remaster and refine vaelthars face and body closer to his reference art ...
   sharp and HD features and effects emissions", "refine and remaster [Khezaroth's] face to be more realistic and closer to reference art?
   how can we make him more HD and not so grainy", "make sure khezaroth retains all his cat like facial features and even go a step further
   to refine them", "make eyes glow purple when it wakes up in battle")
   SCULPTED HEADS (tools/sculpt/wb_khz_sculpt.py, wb_vae_sculpt.py -> art/boss/m/khz_head.bin, vae_head.bin, vae_jaw.bin), swapped into
   the bosses' own rigs once they arrive (until then the old heads show):
   Khezaroth: a great cat's face of cracked black stone, refined: a broad flat brow angled down to the nose, slanted almond eyes with slit
   pupils burning violet, a long broad nose bridge to a dark triangular nose pad, full whisker pads with glowing pores split by the
   philtrum, a split upper lip with gold fangs under it, a small tucked chin, high cheekbones swept back into a ruff of carved stone fur;
   the braided gold beard, the gold diadem with the rearing cobra and its violet gem, the nemes in gold and obsidian stripes flaring to the
   shoulders with its two striped lappets, violet light in the cracks of the stone.
   Vaelthar: a roaring dragon's head of dark violet scale veined with energy, armoured in gold: plates down the snout, a heavy gold brow over
   slanted violet-white eyes, two pairs of long gold horns swept back with dark spikes between, gold cheek blades, rows of long fangs above
   and below, violet light burning in his throat and on his tongue, a gold chin spike. His chest is sculpted too: broad and armoured, dark plates edged in gold overlapping down each side,
   gold ribs round the flanks, broad scutes down the belly, the rune circle's gold rings set into it round the heart, spikes along the back.
   And his arms (owner: "we need his arms and body closer to the reference art, sharp sculpted armoured"): each limb dark scale under
   overlapping armour plates that flare at gold-edged rims, gold spikes down the outer side, a great dark pauldron rimmed in gold with
   swept spikes, a gold vambrace with a blade fin, and four long gold crescent claws curving forward and down.
   SHARP: a super boss was drawn at the battle's 1x (a third of an iPhone's sharpness) and at the phone's lowest detail. Now it is drawn on
   its own layer at the screen's real sharpness (up to 2.5x; about 1.6 million pixels on a phone, fewer if the phone can't keep up), and
   Khezaroth and Vaelthar keep their middle level of detail on phones. While a clip is recording it is drawn the old way.
   THE WAKING: when a Khezaroth battle opens he wakes over four and a half seconds (his runes light, the dark matter fills him, his eyes
   flare purple and settle into a steady purple burn). */
Object.assign(WB_SC, { khezaroth: ["khz", ["head"]], vaelthar: ["vae", ["head", "jaw", "chest", "uarm", "farm", "hand"]] });
const WBHD = { on: 0, k: 1, el: null, x: null, T: -1, last: 0, px0: typeof MOBILE !== "undefined" && MOBILE ? 1.6e6 : 2.6e6, fa: 0, t0: 0, adj: 0 }; WBHD.px = WBHD.px0;
function wbHdK() { try { const cv = document.getElementById("bcv"); if (!cv || !cv.parentNode || G.clip || !cv.parentNode.querySelector("canvas.bgu")) return 1;
    const cw = cv.clientWidth || 1, ch = cv.clientHeight || 1, bpr = cv.width / cw, now = performance.now(), fdt = now - (WBHD.t0 || now); WBHD.t0 = now;
    if (fdt > 0 && fdt < 200) { WBHD.fa = WBHD.fa ? WBHD.fa * .95 + fdt * .05 : fdt; if (now - WBHD.adj > 1500) { WBHD.adj = now; if (WBHD.fa > 26) WBHD.px = Math.max(3e5, WBHD.px * .8); else if (WBHD.fa < 18) WBHD.px = Math.min(WBHD.px0, WBHD.px * 1.1); } }
    const pr = Math.max(bpr, Math.min(window.devicePixelRatio || 1, 2.5, Math.sqrt(WBHD.px / (cw * ch)))); return Math.max(1, pr / bpr); } catch (e) { return 1; } }
function wbHdCtx(ctx, t) { try { if (WBHD.k <= 1.01) return null; const cv = document.getElementById("bcv"); if (!cv || ctx.canvas !== cv) return null;
    let c = WBHD.el; const P = cv.parentNode; if (!c || c.parentNode !== P) { c = WBHD.el = document.createElement("canvas"); c.className = "bwb"; c.setAttribute("aria-hidden", "true"); WBHD.x = c.getContext("2d"); }
    const u = P.querySelector("canvas.bgu"), after = u ? u.nextSibling : P.firstChild; if (c.nextSibling !== cv && c.previousSibling !== u) P.insertBefore(c, after); if (QHD && QHD.el && QHD.el.parentNode === P && c.nextSibling !== QHD.el && c.nextSibling !== cv) P.insertBefore(c, after);
    const W = Math.round(cv.width * WBHD.k), H = Math.round(cv.height * WBHD.k); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const x = WBHD.x; if (WBHD.T !== t) { WBHD.T = t; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); } c.style.visibility = "visible"; WBHD.last = performance.now();
    const M = ctx.getTransform(), k = WBHD.k; x.setTransform(k * M.a, k * M.b, k * M.c, k * M.d, k * M.e, k * M.f); x.globalAlpha = ctx.globalAlpha; x.globalCompositeOperation = "source-over"; return x; } catch (e) { return null; } }
setInterval(() => { try { if (WBHD.el && performance.now() - WBHD.last > 500) WBHD.el.style.visibility = "hidden"; } catch (e) {} }, 300);
{ const st = document.createElement("style"); st.textContent = `.battle canvas.bwb{pointer-events:none}`; document.head.appendChild(st); }
/* the waking, in battle: Khezaroth's eyes flare purple as he wakes */
{ const w0 = wbArt; wbArt = function (key, w, h, t, b) { const r = w0.apply(this, arguments);
    try { if (key === "khz" && b && WBR.b && WBR.b.drive) { const bt = typeof battle !== "undefined" ? battle : null; if (WBR.kzB !== bt || WBR.kzBo !== WBR.b) { WBR.kzB = bt; WBR.kzBo = WBR.b; WBR.kzT0 = t; }
        const u = (t - WBR.kzT0) / 4500; if (u < 1) WBR.b.drive("awake", Math.max(0, u)); else if (u < 1.2) WBR.b.drive("awake", -1); } } catch (e) {}
    return r; }; }
