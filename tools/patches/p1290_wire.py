"""v1290 the base in districts (bv1_base.js). Owner: "Cant we space our base buildings out a little better? Give base view more depth
and detail, what can we do better?", then "build it all". Wider site plan with four districts on raised pads (terraces with rock walls,
stairs down to the roads in the cuts), a lower camera, canyon fog layers panning at their own rates, cargo drones, a tower crane over
an upgrade, pad lights, glowing conduits, parts added as buildings rise through the eras, and plaques only when zoomed in / selected /
upgrading / Academy. Taps, timers, empty plots, skins, day and night, Academy highlight and saves all kept."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1290;", s); assert k == 1
# the module: right after the deck outline (it re-lays the grid, the deck and BPOS at load)
rep("let CM = null;\n/* procedural surface textures", open(D + "/bv1_base.js").read() + "\nlet CM = null;\n/* procedural surface textures")
# the terrain round the bigger deck: mesa, chasm and cliffs, rocks, pebbles, dust, settlement, transit ring and air lanes move out with it
rep("rr = Math.hypot(x * .82, y)", "rr = Math.hypot(x * .82, y) / BV.SDm", 2)
rep("const a = r() * TAU, d = 44 + r() * 22;", "const a = r() * TAU, d = (44 + r() * 22) * BV.SDm;")
rep("const x = (pr() - .5) * 62, z = (pr() - .5) * 54;", "const x = (pr() - .5) * 62 * BV.SDm, z = (pr() - .5) * 54 * BV.SDm;")
rep("if (Math.hypot(x * .82, z) > 25.5) continue;", "if (Math.hypot(x * .82, z) > 25.5 * BV.SDm) continue;")
rep("pa[i * 3] = (dr() - .5) * 60; pa[i * 3 + 1] = .3 + dr() * 7; pa[i * 3 + 2] = (dr() - .5) * 50;", "pa[i * 3] = (dr() - .5) * 60 * BV.SDm; pa[i * 3 + 1] = .3 + dr() * 7; pa[i * 3 + 2] = (dr() - .5) * 50 * BV.SDm;")
rep("d = 33.5 + Math.pow(cr(), 1.7) * 30, x = Math.cos(a) * d / .82, z = Math.sin(a) * d; if (Math.hypot(x, z) < 33 ||", "d = (33.5 + Math.pow(cr(), 1.7) * 30) * BV.SDm, x = Math.cos(a) * d / .82, z = Math.sin(a) * d; if (Math.hypot(x, z) < 33 * BV.SDm ||")
rep("const RR = 30, ring = new TH.Mesh(", "const RR = 30 * BV.SDm, ring = new TH.Mesh(")
rep("({ r: 21 + cr() * 22, e: .75", "({ r: (21 + cr() * 22) * BV.SDm, e: .75")
rep("Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 160 });", "Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 1, far: 170 });")
rep("scene.fog = new TH.Fog(0x120c09, 70, 165);", "scene.fog = new TH.Fog(0x120c09, 75, 175);")
# a little more of the base in view, from a slightly lower camera
rep("const vw = (w < 700 ? 23 : Math.max(30, 32 * w / h)) / W.v.zoom", "const vw = (w < 700 ? 25 : Math.max(33, 35 * w / h)) / W.v.zoom")
rep("W.cam.position.set(W.v.tx + 30, 32, W.v.tz + 30); W.cam.lookAt(W.v.tx, 0, W.v.tz);", "W.cam.position.set(W.v.tx + 34, 30, W.v.tz + 34); W.cam.lookAt(W.v.tx, 0, W.v.tz);")
rep("d0 = [.16, 1, .16], d1 = [30, 32, 30]", "d0 = [.16, 1, .16], d1 = [34, 30, 34]")
rep("const x = Math.max(0, dist - 53); F.near", "const x = Math.max(0, dist - 57); F.near")
rep("W.v.tx = clamp(W.v.tx - (rx * dx - ux * dy * 1.4) * wpp, -17, 17); W.v.tz = clamp(W.v.tz - (rz * dx - uz * dy * 1.4) * wpp, -14, 14);", "W.v.tx = clamp(W.v.tx - (rx * dx - ux * dy * 1.4) * wpp, -23, 23); W.v.tz = clamp(W.v.tz - (rz * dx - uz * dy * 1.4) * wpp, -20, 20);")
# every building stands on its pad
rep("m.add(aoDecal(W, 6.4)); m.position.set(BPOS[k][0], 0, BPOS[k][1]);", "m.add(aoDecal(W, 6.4)); m.position.set(BPOS[k][0], bvH(k), BPOS[k][1]);")
rep("W.dock = dockedShips(dn); W.scene.add(W.dock);", "W.dock = bvDock(dockedShips(dn)); W.scene.add(W.dock);")
rep("  upStep(W, t); // v101: upgrade cinematics", "  try { bvTick(W, bt, t); } catch (e) { console.error(e); } /* v1290 */\n  upStep(W, t); // v101: upgrade cinematics")
rep("W.scene.add(o); } flash.position.y = 2;", "W.scene.add(o); } flash.position.y = m.position.y + 2;")
# plaques instead of banners, hit points on every building
a = s.index("  const hits = [], TT = now();\n  for (const k of bt.keys) {\n    const L = bt.lv(k), bq = bt.busy(k), busy = !!bq, [x, z] = BPOS[k];")
b = s.index("  // selection arrows around the chosen building", a)
s = s[:a] + "  bvLabels(W, bt, ctx, w, h, t); /* v1290 plaques (name + level) only when zoomed in, selected, upgrading or the Academy's */\n" + s[b:]
rep("const [x, z] = BPOS[W.sel]; V3.set(x, .8, z).project(W.cam);", "const [x, z] = BPOS[W.sel]; V3.set(x, .8 + bvH(W.sel), z).project(W.cam);")
rep("  W.hits = hits;\n}\nfunction bindColony(el) {", "}\nfunction bindColony(el) {")
rep("const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = 40;", "const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = (C3 && C3.hitR) || 40;")
# the crew: routes along the avenues and up the stairs, feet on the pads
rep("function folkPath(W, k) { folkFoot(W); if (W.fpPaths[k] !== undefined) return W.fpPaths[k];", "function folkPath(W, k) { folkFoot(W); if (W.fpPaths[k] !== undefined) return W.fpPaths[k]; { const bp = bvPath(W, k); if (bp) return (W.fpPaths[k] = bp); } /* v1290 */")
rep("if (gb.max.y - gb.min.y < .15 || gb.max.y < .12 || gb.min.y > .9) return; bb.union(gb);", "if (gb.max.y - gb.min.y < .15 || gb.max.y - m.position.y < .12 || gb.min.y - m.position.y > .9) return; bb.union(gb);")
rep("C = .4, X0 = -26, Z0 = -21, NX = 131, NZ = 106", "C = .4, X0 = -35, Z0 = -31, NX = 176, NZ = 156")
rep("P.q.setFromAxisAngle(P.up, yaw); P.v.set(p.x, bob + yOff, p.z);", "P.q.setFromAxisAngle(P.up, yaw); const gy = bvY(p.x, p.z); P.v.set(p.x, bob + yOff + gy, p.z);")
rep("P.v.set(p.x, .02, p.z); P.s.set(.55, 1, .55);", "P.v.set(p.x, .02 + gy, p.z); P.s.set(.55, 1, .55);")
rep("P.q.setFromAxisAngle(P.up, p.yaw - Math.PI / 2); P.v.set(p.x, 0, p.z); P.s.setScalar(1.2);", "P.q.setFromAxisAngle(P.up, p.yaw - Math.PI / 2); const gy = bvY(p.x, p.z); P.v.set(p.x, gy, p.z); P.s.setScalar(1.2);")
rep("P.v.set(p.x, .02, p.z); P.s.set(1.2, 1, 1.2);", "P.v.set(p.x, .02 + gy, p.z); P.s.set(1.2, 1, 1.2);")
rep("P.q.setFromAxisAngle(P.up, p.yaw - Math.PI / 2); P.v.set(p.x, hv, p.z);", "P.q.setFromAxisAngle(P.up, p.yaw - Math.PI / 2); const gy = bvY(p.x, p.z); P.v.set(p.x, hv + gy, p.z);")
rep("P.v.set(p.x, .04, p.z); P.o.compose(P.v, P.q, P.s); F.glow.setMatrixAt(i, P.o);", "P.v.set(p.x, .04 + gy, p.z); P.o.compose(P.v, P.q, P.s); F.glow.setMatrixAt(i, P.o);")
rep("P.v.set(p.x, .02, p.z); P.s.set(.9, 1, .9);", "P.v.set(p.x, .02 + gy, p.z); P.s.set(.9, 1, .9);")
# props stay on their own pad, clear of its stair and the era parts; lamps keep clear of the stairs
rep("const free = (x, z, own) => deckIn(x, z) > 2.4 && !onRoad(x, z, .35)", "const BVP = bvParts(bt), free = (x, z, own) => bvFree(x, z, own, BVP) && deckIn(x, z) > 2.4 && !onRoad(x, z, .35)")
rep("for (const k of bt.keys) { const L = bt.lv(k), [px, pz] = BPOS[k], aH = Math.atan2(-pz, -px),", "for (const k of bt.keys) { const L = bt.lv(k), [px, pz] = BPOS[k], hk = bvH(k), aH = Math.atan2(-pz, -px),")
rep("const rr = R0 + r() * .45, x = px + Math.cos(a) * rr", "const rr = R0 + .15 + r() * 1.1, x = px + Math.cos(a) * rr")
rep("if (t < .6) { cont.push([x, 0, z, yaw, (r() * 5) | 0]); if (r() < .3) cont.push([x, .42, z, yaw + (r() - .5) * .3, (r() * 5) | 0]); }\n      else if (t < .82) cons.push([x, z, yaw]); else bars.push([x, z, yaw]); } }",
    "if (t < .6) { cont.push([x, hk, z, yaw, (r() * 5) | 0]); if (r() < .3) cont.push([x, hk + .42, z, yaw + (r() - .5) * .3, (r() * 5) | 0]); }\n      else if (t < .82) cons.push([x, z, yaw, hk]); else bars.push([x, z, yaw, hk]); } }")
rep("cons.forEach(([x, z, yaw], i) => { dm.position.set(x, 0, z);", "cons.forEach(([x, z, yaw, y], i) => { dm.position.set(x, y || 0, z);")
rep("bars.forEach(([x, z, yaw], i) => { dm.position.set(x, 0, z);", "bars.forEach(([x, z, yaw, y], i) => { dm.position.set(x, y || 0, z);")
rep("if (nearB(px, pz, 3.3) || Math.hypot(px, pz) < 4.8 ||", "if (nearB(px, pz, 3.3) || bvNearStair(px, pz) || Math.hypot(px, pz) < 4.8 ||")
open(p, "w").write(s); print("p1290 ok")
