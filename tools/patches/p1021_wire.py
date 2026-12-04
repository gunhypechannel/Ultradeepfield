"""v1021 Khezaroth and Vaelthar remastered: sculpted heads, a sharp layer for super bosses, Khezaroth wakes in battle (p1021_boss.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1020;", "const GAME_V = 1021;")
rep("    const halo = put(head, new TH.Group(), [0, 4.4, -3.4]);",
    "    { const SG = root.wbSculpt ? root.wbSculpt(\"khezaroth\") : null; if (SG && SG.head) { for (const c of head.children.slice()) if (!c.isSprite && c !== mouth) head.remove(c); const hm = new TH.Mesh(SG.head, root.wbScMat()); hm.userData.sculpt = 1; head.add(hm); eyes.forEach((e, i) => e.position.set((i ? 1 : -1) * .63, 2.18, 2.35)); } } /* v1021 the sculpted cat's face */\n    const halo = put(head, new TH.Group(), [0, 4.4, -3.4]);")
rep("    const mouth = new TH.Object3D(); mouth.position.set(0, .05, 3.3); hd.add(mouth);",
    "    { const SG = VSG; if (SG && SG.head && SG.jaw) { for (const c of hd.children.slice()) if (!c.isSprite && c !== jaw) hd.remove(c); for (const c of jaw.children.slice()) jaw.remove(c); const sm = root.wbScMat(), h1 = new TH.Mesh(SG.head, sm), j1 = new TH.Mesh(SG.jaw, sm); h1.userData.sculpt = j1.userData.sculpt = 1; hd.add(h1); jaw.add(j1); eyes.forEach((e, i) => e.position.set((i ? 1 : -1) * .8, .72, 1.15)); } } /* v1021 the sculpted dragon's head */\n    const mouth = new TH.Object3D(); mouth.position.set(0, .05, 3.3); hd.add(mouth);")
rep("BOSS3D.init(TH); BOSS3D.lod = MOBILE ? 2 : 0;", "BOSS3D.init(TH); BOSS3D.lod = MOBILE ? (key === \"khz\" || key === \"vae\" ? 1 : 2) : 0; /* v1021 */")
rep("const W2 = Math.min(Math.round((MOBILE ? 820 : 1100) * (WBR.slow ? .75 : 1)), Math.round(w))", "const W2 = Math.min(Math.round((MOBILE ? 820 : 1100) * (WBR.slow ? .75 : 1) * (WBHD.on ? WBHD.k : 1)), Math.round(w))")
rep("else { const A = wbArt(wbk, aw, ah, t, {", "else { WBHD.k = wbHdK(); WBHD.on = 1; const A = wbArt(wbk, aw * WBHD.k, ah * WBHD.k, t, {")
rep("if (A) { SA = wbSoft(A); WBR.softKey = wbk; } }", "WBHD.on = 0; if (A) { SA = wbSoft(A); WBR.softKey = wbk; } }")
rep("if (SA) ctx.drawImage(SA, -aw / 2, -ah / 2, aw, ah); b.wbBox", "if (SA) { const hx = SA.width > aw * 1.2 ? wbHdCtx(ctx, t) : null; if (hx) hx.drawImage(SA, -aw / 2, -ah / 2, aw, ah); else ctx.drawImage(SA, -aw / 2, -ah / 2, aw, ah); } /* v1021 on its own sharp layer */ b.wbBox")
rep("function vaelthar() { const grp = new TH.Group(), shk = new TH.Group(), body = new TH.Group(); grp.add(shk); shk.add(body);",
    "function vaelthar() { const grp = new TH.Group(), shk = new TH.Group(), body = new TH.Group(); grp.add(shk); shk.add(body); const VSG = root.wbSculpt ? root.wbSculpt(\"vaelthar\") : null; /* v1021 */")
rep("SC[k] = 3.8 + Math.sin(u * Math.PI) * 2.1 - u * .6; /* v792 bulk */", "SC[k] = (VSG && VSG.chest ? .05 : 1) * (3.8 + Math.sin(u * Math.PI) * 2.1 - u * .6); /* v1021 the sculpted chest replaces the torso's rings; v792 bulk */")
rep("    { const bp = new TH.Mesh(new TH.LatheGeometry(", "    const vN0 = body.children.length; { const bp = new TH.Mesh(new TH.LatheGeometry(")
rep('    const coreS = sprite(7, "rgba(230,200,255,1)", "vae_core"); core.add(coreS);', '    if (VSG && VSG.chest) { body.children.slice(vN0).forEach(c => { c.visible = false; }); const cm = new TH.Mesh(VSG.chest, root.wbScMat()); cm.userData.sculpt = 1; body.add(cm); } /* v1021 the armoured chest */\n    const coreS = sprite(7, "rgba(230,200,255,1)", "vae_core"); core.add(coreS);')
rep('if (!lo) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .35 * fade; ctx.drawImage(glowSprite(wbk && wbk !== "scb" && wbk !== "omg" ? "rgba(180,92,255,1)" : "rgba(93,255,106,1)"), cx - Lc * 1.1, cy - Lc * .9, Lc * 2.2, Lc * 1.8);',
    'if (!lo) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .35 * fade; { const gx = wbk && WBHD.k > 1.2 ? wbHdCtx(ctx, t) : null, gc = gx || ctx; if (gx) gx.globalCompositeOperation = "lighter"; gc.drawImage(glowSprite(wbk && wbk !== "scb" && wbk !== "omg" ? "rgba(180,92,255,1)" : "rgba(93,255,106,1)"), cx - Lc * 1.1, cy - Lc * .9, Lc * 2.2, Lc * 1.8); if (gx) gx.globalCompositeOperation = "source-over"; } /* v1021 the glow under the boss, on its layer */')
rep('const trail = sprite(4, "rgba(200,150,255,1)", "vae_claw"); trail.material.opacity = 0; hand.add(trail); arms.push({ sx, sh, up, el, hand, trail }); }',
    'if (VSG && VSG.uarm && VSG.farm && VSG.hand) { const sm = root.wbScMat(), mk = g => { const m = new TH.Mesh(g, sm); m.userData.sculpt = 1; m.scale.x = sx; return m; }; for (const c of up.children.slice()) if (c !== el) up.remove(c); for (const c of el.children.slice()) if (c !== hand) el.remove(c); for (const c of hand.children.slice()) hand.remove(c); up.add(mk(VSG.uarm)); el.add(mk(VSG.farm)); hand.add(mk(VSG.hand)); } /* v1021 the sculpted armoured arms */\n      const trail = sprite(4, "rgba(200,150,255,1)", "vae_claw"); trail.material.opacity = 0; hand.add(trail); arms.push({ sx, sh, up, el, hand, trail }); }')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1021_boss.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
