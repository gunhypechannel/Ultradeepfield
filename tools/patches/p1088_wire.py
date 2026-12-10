"""v1088 (owner: "iron tyrant full model cut off still" ... "make it hang off screen" ... "keep his size the same"): a built-in world
boss (Iron Tyrant and the rest) is drawn at the same size as before, but its picture is no longer clipped at a frame around it: the
render covers 1.8x the area with a matching wider lens, so the ram, the claw arm and the hanging cages carry on past the old edge and
hang off the screen instead of being cut. Loaded (GLB) bosses keep their fitted frame. GAME_V 1088."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1088;", s); assert k == 1
rep('const W2 = Math.min(Math.round((MOBILE ? 820 : 1100) * (WBR.slow ? .75 : 1) * (WBHD.on ? WBHD.k : 1)), Math.round(w)), H2 = Math.round(W2 * h / w); if (WBR.w !== W2 || WBR.h !== H2) { WBR.r.setSize(W2, H2, false); WBR.cam.aspect = W2 / H2; WBR.cam.updateProjectionMatrix();',
    'const pad = b && b.pad && !(WBR.b && WBR.b.grp.userData.glb) ? b.pad : 1; WBR.pad = pad; /* v1088 a wider lens on a bigger canvas: same size, nothing clipped */ const W2 = Math.min(Math.round((MOBILE ? 820 : 1100) * pad * (WBR.slow ? .75 : 1) * (WBHD.on ? WBHD.k : 1)), Math.round(w * pad)), H2 = Math.round(W2 * h / w); if (WBR.w !== W2 || WBR.h !== H2 || WBR.pad0 !== pad) { WBR.pad0 = pad; WBR.r.setSize(W2, H2, false); WBR.cam.aspect = W2 / H2; WBR.cam.fov = 2 * Math.atan(pad * Math.tan(18 * Math.PI / 180)) * 180 / Math.PI; WBR.cam.updateProjectionMatrix();')
rep('hx.drawImage(SA, -aw * mS / 2, -ah * mS / 2 + dy, aw * mS, ah * mS); else ctx.drawImage(SA, -aw * mS / 2, -ah * mS / 2 + dy, aw * mS, ah * mS);',
    'hx.drawImage(SA, -aw * mS * (WBR.pad || 1) / 2, -ah * mS * (WBR.pad || 1) / 2 + dy, aw * mS * (WBR.pad || 1), ah * mS * (WBR.pad || 1)); else ctx.drawImage(SA, -aw * mS * (WBR.pad || 1) / 2, -ah * mS * (WBR.pad || 1) / 2 + dy, aw * mS * (WBR.pad || 1), ah * mS * (WBR.pad || 1));')
rep('(WBR.mouth.u - .5) * bx.aw, my = bx.cy + (WBR.mouth.v - .5) * bx.ah', '(WBR.mouth.u - .5) * bx.aw * (WBR.pad || 1), my = bx.cy + (WBR.mouth.v - .5) * bx.ah * (WBR.pad || 1)')
rep('(WBR.mouth.u - .5) * b.wbBox.aw, y: b.wbBox.cy + (WBR.mouth.v - .5) * b.wbBox.ah', '(WBR.mouth.u - .5) * b.wbBox.aw * (WBR.pad || 1), y: b.wbBox.cy + (WBR.mouth.v - .5) * b.wbBox.ah * (WBR.pad || 1)', n=3)
rep("const A = wbArt(wbk, aw * WBHD.k, ah * WBHD.k, t, { hp, live: alive.length > 0,", "const A = wbArt(wbk, aw * WBHD.k, ah * WBHD.k, t, { pad: 1.8, hp, live: alive.length > 0,")
open(p, "w", encoding="utf-8").write(s); print("ok v1088")
