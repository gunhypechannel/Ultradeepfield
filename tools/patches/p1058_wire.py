"""v1058: the Silent Dominion's warships get real hulls (owner: "complete all" after "Better Dominion ship models"). The Sentry,
Strider and Colossus were a few plain boxes. Now: the Sentry is a tapered hexagonal gunship with a red sensor eye, forward prongs,
a dorsal fin and twin drives; the Strider a three-segment hull on a spine, folded strider legs and twin turrets; the Colossus a
faceted core with its red eye, a halo ring, two cannon arms, a crown of spikes and hanging legs. Same sizes, axes and engine
records as before, so the map, the battle portraits (v1057) and the boss lair use them unchanged.
Also (owner: the Orbital Devourer fight "froze or lagged badly"): once a battle is running, ship portraits still waiting to be
baked (a Cube Destroyer alone queues 24 turning poses, each a full 3D render) are baked one at a time and only after the battle
has had a few clean frames, instead of at least one every frame, which stalled big fights for many seconds. And a shield
ripple whose size came out negative no longer throws in the middle of a battle frame."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1058;", s); assert k == 1
a = s.index("function buildDom(k) {"); b = s.index("{ const base = buildAet; buildAet = k => k && k.startsWith(\"dom\")", a)
NEW = r'''function buildDom(k) { /* v1058 real hulls: length along z, nose at +z, drives at -z */
  const DM = buildDom.M || (buildDom.M = { w: new TH.MeshStandardMaterial({ color: 0xd6dce4, metalness: .72, roughness: .27, flatShading: true }), d: new TH.MeshStandardMaterial({ color: 0x1f242b, metalness: .85, roughness: .32, flatShading: true }),
    gm: new TH.MeshStandardMaterial({ color: 0x59626d, metalness: .85, roughness: .3, flatShading: true }), e: new TH.MeshStandardMaterial({ color: 0x2a0a0d, emissive: 0xff2a3a, emissiveIntensity: 1.6, metalness: .3, roughness: .5 }), r: aetGlowM(0xff3a4a, .95) });
  const g = new TH.Group(); g.userData.eng = []; g.userData.engCol = [0xffc0c6, 0xff3a4a];
  const L = k === "domCol" ? 5 : k === "domStrider" ? 2.4 : 1.4, add = (geo, m, p, rt, sc, par) => { const o = new TH.Mesh(geo, m); if (p) o.position.set(...p); if (rt) o.rotation.set(...rt); if (sc) o.scale.set(...sc); (par || g).add(o); return o; };
  const Z = Math.PI / 2, hexZ = (r0, r1, len, m, p, sc) => add(new TH.CylinderGeometry(r0, r1, len, 6), m, p, [Z, 0, 0], sc), eng = (x, y, z, r) => { add(new TH.CylinderGeometry(r * 1.25, r * 1.4, r * 2, 10), DM.gm, [x, y, z + r], [Z, 0, 0]); add(new TH.TorusGeometry(r * 1.05, r * .2, 6, 20), DM.r, [x, y, z]); const e = add(new TH.SphereGeometry(r, 10, 8), DM.r, [x, y, z - r * .2]); g.userData.eng.push(e); };
  if (k === "domSent") {
    hexZ(L * .1, L * .2, L * .78, DM.w, [0, 0, .02 * L], [1, .62, 1]); hexZ(L * .2, L * .17, L * .2, DM.d, [0, 0, -L * .45], [1, .62, 1]);
    for (let i = 0; i < 4; i++) add(new TH.BoxGeometry(L * .42 - i * L * .05, L * .012, L * .02), DM.d, [0, L * .125 - i * L * .004, -L * .2 + i * L * .16]);
    add(new TH.TorusGeometry(L * .07, L * .018, 6, 18), DM.d, [0, L * .01, L * .41]); add(new TH.SphereGeometry(L * .055, 12, 10), DM.e, [0, L * .01, L * .41]);
    for (const s of [-1, 1]) { add(new TH.BoxGeometry(L * .035, L * .05, L * .5), DM.gm, [s * L * .17, -L * .02, L * .3]); add(new TH.ConeGeometry(L * .03, L * .1, 4), DM.d, [s * L * .17, -L * .02, L * .58], [Z, 0, 0]);
      add(new TH.BoxGeometry(L * .3, L * .02, L * .22), DM.w, [s * L * .26, -L * .03, -L * .14], [0, s * .35, s * -.08]); add(new TH.BoxGeometry(L * .012, L * .012, L * .2), DM.e, [s * L * .37, -L * .02, -L * .16], [0, s * .35, 0]); eng(s * L * .1, -L * .01, -L * .55, L * .05); }
    add(new TH.BoxGeometry(L * .02, L * .14, L * .3), DM.w, [0, L * .16, -L * .18], [-.35, 0, 0]); add(new TH.BoxGeometry(L * .01, L * .02, L * .26), DM.e, [0, L * .13, -L * .05]);
  } else if (k === "domStrider") {
    const sp = add(new TH.BoxGeometry(L * .06, L * .06, L * 1.02), DM.d, [0, L * .02, 0]); sp.userData.spine = 1;
    [[.32, .19, .34], [0, .23, .3], [-.32, .2, .3]].forEach(([z, w, l], i) => { hexZ(w * L * .62, w * L * .72, l * L, i === 1 ? DM.w : DM.gm, [0, 0, z * L], [1, .55, 1]); add(new TH.BoxGeometry(w * L * 1.05, L * .012, L * .012), DM.e, [0, w * L * .36, z * L + l * L * .3]); });
    hexZ(L * .03, L * .1, L * .2, DM.w, [0, 0, L * .57], [1, .55, 1]); add(new TH.SphereGeometry(L * .03, 10, 8), DM.e, [0, L * .02, L * .62]);
    for (const s of [-1, 1]) for (const z of [.22, -.12]) { const up = add(new TH.BoxGeometry(L * .025, L * .025, L * .26), DM.gm, [s * L * .2, -L * .04, z * L], [.5, s * .5, 0]); add(new TH.BoxGeometry(L * .02, L * .02, L * .3), DM.d, [s * L * .3, -L * .17, (z - .08) * L], [-.9, s * .3, 0]); add(new TH.ConeGeometry(L * .018, L * .05, 4), DM.e, [s * L * .32, -L * .29, (z - .17) * L], [Math.PI, 0, 0]); }
    for (const z of [.18, -.18]) { add(new TH.CylinderGeometry(L * .045, L * .055, L * .035, 8), DM.gm, [0, L * .17, z * L]); for (const s of [-1, 1]) add(new TH.CylinderGeometry(L * .008, L * .01, L * .2, 6), DM.d, [s * L * .02, L * .18, z * L + L * .1], [Z, 0, 0]); }
    eng(0, 0, -L * .5, L * .055); for (const s of [-1, 1]) eng(s * L * .1, -L * .02, -L * .47, L * .035);
  } else {
    const core = add(new TH.IcosahedronGeometry(L * .26, 0), DM.w, [0, 0, 0], [0, .3, 0], [1, .85, 1.25]); add(new TH.IcosahedronGeometry(L * .2, 0), DM.d, [0, 0, -L * .12], [.4, 0, 0], [1.1, .9, 1.3]);
    add(new TH.SphereGeometry(L * .075, 16, 12), DM.e, [0, L * .02, L * .3]); add(new TH.TorusGeometry(L * .1, L * .02, 6, 24), DM.d, [0, L * .02, L * .29]);
    add(new TH.TorusGeometry(L * .45, L * .018, 4, 56), DM.r, [0, L * .1, 0], [Z, 0, 0]); add(new TH.TorusGeometry(L * .4, L * .03, 4, 56), DM.gm, [0, L * .1, 0], [Z, 0, 0]);
    for (const s of [-1, 1]) { add(new TH.BoxGeometry(L * .3, L * .08, L * .12), DM.gm, [s * L * .36, L * .02, L * .02], [0, 0, s * .18]); add(new TH.CylinderGeometry(L * .07, L * .09, L * .36, 8), DM.w, [s * L * .52, -L * .02, L * .08], [Z, 0, 0]);
      add(new TH.CylinderGeometry(L * .025, L * .03, L * .3, 8), DM.d, [s * L * .52, -L * .02, L * .36], [Z, 0, 0]); add(new TH.SphereGeometry(L * .022, 8, 6), DM.e, [s * L * .52, -L * .02, L * .52]);
      for (const z of [.12, -.14]) { add(new TH.BoxGeometry(L * .04, L * .42, L * .05), DM.d, [s * L * .16, -L * .36, z * L], [0, 0, s * .22]); add(new TH.ConeGeometry(L * .035, L * .1, 4), DM.gm, [s * L * .25, -L * .6, z * L], [Math.PI, 0, 0]); } }
    for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2.2; add(new TH.ConeGeometry(L * .03, L * (.22 + .1 * Math.cos(a * 1.3)), 4), DM.gm, [Math.sin(a) * L * .2, L * .27 + Math.cos(a) * L * .05, -L * .02], [0, 0, -a * .7]); }
    for (let i = 0; i < 5; i++) add(new TH.BoxGeometry(L * .36, L * .008, L * .008), DM.e, [0, L * .2 - i * L * .02, -L * .02 + i * L * .05]);
    eng(0, 0, -L * .42, L * .06); for (const s of [-1, 1]) eng(s * L * .18, -L * .04, -L * .38, L * .04); }
  return g; }
'''
s = s[:a] + NEW + s[b:]
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("  const step = () => { const t0 = performance.now(), budget = battle && battle.intro > 0 ? 45 : battle ? 10 : 8;",
    "  const step = () => { const t0 = performance.now(), live = battle && !(battle.intro > 0), budget = battle && battle.intro > 0 ? 45 : battle ? 10 : 8; if (live && t0 < (queueArt.nx || 0)) { requestAnimationFrame(step); return; } /* v1058 a running battle gets its frames first */")
rep("    do { const it = ART_Q.shift(); if (!it) { artBusy = false; ART_PEND.clear(); return; } const [cv, mk, dr] = it; if (cv.isConnected) { const a = mk(); if (a) dr(cv, a); } } while (performance.now() - t0 < budget);",
    "    do { const it = ART_Q.shift(); if (!it) { artBusy = false; ART_PEND.clear(); return; } const [cv, mk, dr] = it; if (cv.isConnected) { const tb = performance.now(), a = mk(); if (a) dr(cv, a); const dt = performance.now() - tb; if (live && dt > 16) { queueArt.nx = performance.now() + Math.min(1500, dt * 4); break; } } } while (performance.now() - t0 < budget);")
rep("  const g = (b.shG || [])[i]; return g ? [g[0], g[1], g[2], g[3], g[4], 0] : null; }",
    "  const g = (b.shG || [])[i]; return g && g[2] > 1 && g[3] > 1 ? [g[0], g[1], g[2], g[3], g[4], 0] : null; } /* v1058 never a negative bubble */")
rep("return [bx ? bx.cx : b.scC.x, bx ? bx.cy : b.scC.y, R, R * .92, n ? s / n : 0, 1]; }", "return R > 1 ? [bx ? bx.cx : b.scC.x, bx ? bx.cy : b.scC.y, R, R * .92, n ? s / n : 0, 1] : null; }")
open(p, "w", encoding="utf-8").write(s)
