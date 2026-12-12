"""v1126 BOSS FIGHTS: SHARPER, SMOOTHER, STEADIER (owner: "omega cube in battle looks low res and the battle lags", "solarion battle
lags too", "vespera swells and shrinks, needs to stay big", "aexion warframe fight should be more head on and more of his waist up").
* The Omega Cube (and the Super Cube) were rendered at the boss's normal size and then blown up as much as 3.6x to fill the field,
  which made them soft. They are now rendered at the size they are drawn (up to 1.8x more), on phones at the middle level of detail
  instead of the lowest, and redrawn every other frame (the cube turns slowly, so it looks the same and costs half).
* A slow device no longer drops a world or super boss to three-quarter resolution while it redraws every other frame: it keeps full
  resolution and only skips frames.
* Titans (Solarion and the rest): on a slow device the Titan's 3D model is redrawn every other frame, the frame between reuses it.
* Vespera holds her size: the camera no longer pulls back after her opening and no longer leans in and out with every attack (the
  swelling and shrinking), and her painting no longer grows 5% when she strikes.
* Aexion's Warform is framed head on, from the waist up: the camera faces him more squarely and fits the upper part of his body.
GAME_V 1126."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1126;", s); assert k == 1

rep('dol = op * (1 - (a.wu || 0) * .1 - (a.wrap || 0) * .1 + bang * .08)', 'dol = .64 /* v1126 she holds her size */')
rep('const A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save();', 'const A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + (q && q.k === "pn_ves" ? 0 : .05) * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save();')
rep('aexW: [-.4, [-24, 16, 64], [0, 11, 0]]', 'aexW: [-.1, [-4, 21, 40], [0, 20, 0]] /* v1126 head on, from the waist up */')
rep('const B = wbFit(g, bb);', 'const B = wbFit(g, g.userData.aexShip ? (() => { const u = bb.clone(); u.min.y = bb.min.y + (bb.max.y - bb.min.y) * .42; return u; })() : bb); /* v1126 the Warform from the waist up */')
rep('let SA = null; if (WBR.slow && WBR.soft && WBR.softKey === wbk && ((b.wbFr = (b.wbFr || 0) + 1) & 1)) SA = WBR.soft; else { WBHD.k = wbHdK(); WBHD.on = 1; const A = wbArt(wbk, aw * WBHD.k, ah * WBHD.k, t,',
    'const cube26 = wbk === "omg" || wbk === "scb"; WBR.mS = cube26 ? Math.min(1.8, clamp((bot - top) * (tl ? .52 : .84) / Math.max(1, ah * .4), 1, 3.6)) : 1; /* v1126 rendered at the size it is drawn */ let SA = null; if ((WBR.slow || cube26) && WBR.soft && WBR.softKey === wbk && ((b.wbFr = (b.wbFr || 0) + 1) & 1)) SA = WBR.soft; else { WBHD.k = wbHdK(); WBHD.on = 1; const A = wbArt(wbk, aw * WBHD.k * WBR.mS, ah * WBHD.k * WBR.mS, t,')
rep('(WBR.slow ? .75 : 1) * (WBHD.on ? WBHD.k : 1)), Math.round(w * pad))', '(WBHD.on ? WBHD.k : 1) * (WBR.mS || 1)), Math.round(w * pad)) /* v1126 no resolution drop on a slow device */')
rep('BOSS3D.lod = MOBILE ? (key === "khz" || key === "vae" ? 1 : 2) : 0; /* v1021 */', 'BOSS3D.lod = MOBILE ? (key === "khz" || key === "vae" || key === "omg" || key === "scb" ? 1 : 2) : 0; /* v1021, v1126 */')

JS = r'''
/* v1126 Titans on a slow device: the 3D model redrawn every other frame, the frame between reuses a copy */
setTimeout(() => { try { const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const fe = (typeof frame !== "undefined" && frame.rawEma) || 16.7, slow = fe > 21;
    if (slow && PNR.cpy && PNR.cpyK === k && ((PNR.cpyN = (PNR.cpyN || 0) + 1) & 1)) return PNR.cpy; const c = l0.apply(this, arguments);
    if (c && slow) { try { let y = PNR.cpy; if (!y || y.width !== c.width || y.height !== c.height) { y = PNR.cpy = document.createElement("canvas"); y.width = c.width; y.height = c.height; } const x = y.getContext("2d"); x.globalCompositeOperation = "copy"; x.drawImage(c, 0, 0); x.globalCompositeOperation = "source-over"; PNR.cpyK = k; } catch (e) {} } return c; }; } catch (e) {} }, 0);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1126")
