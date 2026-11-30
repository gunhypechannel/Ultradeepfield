/* ---------- v896 every season's map arc (owner: "build it all"). The three opening seasons (cycles 100-102: Omens, the Countdown, the
   Signal) and the ten seasons of year one (cycles 0-9) each change the galaxy week by week toward their finale, slowly, with a teaser in
   the last 30 hours of the season before and the Advisor pointing out each week's change once. Nothing here changes a fight or an
   economy. Owner preview: Battle Lab, Season map arcs. ---------- */
const arcCyc = si => si < 0 ? -1 : si < PRO ? 100 + si : seaCyc(si);
const ARP = st => st.w === 0 ? 0 : clamp((st.w - 1 + st.u) / 4, 0, 1), ARF = st => st.w === 0 ? clamp(st.u * 2, .15, 1) : 1, ARN = n => MOBILE || WEAK ? Math.ceil(n / 2) : n;
const ARC_NAMES = { 100: "Omens · comets and a ring of lights", 101: "The Countdown · a clock round the Void", 102: "The Signal · a pulse from Nhal and Sora", 0: "The Leviathan · the wall cracks", 1: "The Cube · the lattice", 2: "The Pentarch · five seals", 3: "The Starhive · spores and nests", 4: "The Mimic · the web", 5: "The Wyrm · the burning trail", 6: "The Aeon · rifts and echoes", 7: "The Ruin · the ring of wrecks", 8: "The Sphinx · glyphs and the eye", 9: "The Petrified Star · a stone sun", 14: "The Hollow Choir · the stars go out" };
/* glowing line segments, coloured per vertex (additive) */
function arLines(A, n) { const g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute("color", new TH.BufferAttribute(new Float32Array(n * 6), 3));
  const m = new TH.LineSegments(g, new TH.LineBasicMaterial({ vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.frustumCulled = false; A.grp.add(m);
  m.P = g.attributes.position.array; m.C = g.attributes.color.array; m.up = () => { g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; }; return m; }
const arSet = (o, i, x, y, z, r, g, b) => { o.P[i * 3] = x; o.P[i * 3 + 1] = y; o.P[i * 3 + 2] = z; o.C[i * 3] = r; o.C[i * 3 + 1] = g; o.C[i * 3 + 2] = b; };
const arOff = (o, from) => { for (let i = from; i < o.C.length / 3; i++) o.C[i * 3] = o.C[i * 3 + 1] = o.C[i * 3 + 2] = 0; };
const LN_POS = i => { const a = i / 5 * TAU + .5, R = MAP_R * 1.32 + 35; return { x: Math.cos(a) * R, y: 60, z: Math.sin(a) * R }; };

/* ---- Omens: comets whose tails point the wrong way; a ring of omen-lights closing round the Core ---- */
MARC[100] = { build(W, A) { A.cm = []; for (let i = 0; i < 5; i++) A.cm.push({ h: finSpr(W, A, "210,240,255", 0xd8f4ff), tl: finPts(W, A, 70, 9, "170,220,255"), a: i * 1.37 + .4, per: 380 + i * 70, ph: i * .21, y: 30 + i * 9 });
    A.ring = []; for (let i = 0; i < 24; i++) A.ring.push(finSpr(W, A, "190,180,255", 0xc8bcff)); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), nc = st.w === 0 ? 1 : Math.min(5, 1 + st.w);
    A.cm.forEach((c, i) => { const on = i < nc; c.h.visible = c.tl.visible = on; if (!on) return; const s = ((t * .001 / c.per) + c.ph) % 1, R = MAP_R * 1.5, x0 = Math.cos(c.a) * R, z0 = Math.sin(c.a) * R, x = x0 * (1 - 2 * s), z = z0 * (1 - 2 * s) + Math.sin(s * Math.PI) * 60, y = c.y;
      c.h.position.set(x, y, z); c.h.scale.setScalar(26); c.h.material.opacity = .9 * f; const L = Math.hypot(x, z) || 1, ux = x / L, uz = z / L; /* the tail points toward the Core: the wrong way */
      for (let j = 0; j < 70; j++) { const k = j / 70, sp = Math.sin(j * 2.1 + t * .0004) * 2 * k; arSet(c.tl, j, x - ux * k * 130 + sp, y - k * 3, z - uz * k * 130 - sp, .5 * (1 - k) * f, .75 * (1 - k) * f, .95 * (1 - k) * f); } c.tl.up(); });
    const lit = Math.floor(24 * p + 1e-6); A.ring.forEach((s, i) => { const a = i / 24 * TAU, on = i < lit || (i === lit && st.w > 0); s.visible = on; if (!on) return; s.position.set(Math.cos(a) * 92, 6, Math.sin(a) * 92); s.scale.setScalar(40 + 6 * Math.sin(t * .0008 + i)); s.material.opacity = (i === lit ? .45 + .35 * Math.sin(t * .002) : 1) * f; }); },
  say: { 0: "Commander, a comet just crossed the Rim. Its tail is pointing the wrong way. Away from the sun... toward the Core.",
    1: "More comets this week, all with the same backwards tails. The old crews call them omens. I'm starting to see why.",
    2: "Lights have started appearing around the Core, Commander. Small ones. They don't move, and they don't answer.",
    3: "The ring of lights around the Core is nearly closed. Every comet that passes adds another one.",
    4: "The ring is complete. Whatever the omens were announcing, Commander, it's almost here." } };

/* ---- the Countdown: twelve marks round the Void light one by one; the middle reaches blink in sequence ---- */
MARC[101] = { build(W, A) { A.seg = []; for (let i = 0; i < 12; i++) { const m = new TH.Mesh(new TH.RingGeometry(40, 47, 12, 1, i / 12 * TAU + .03, TAU / 12 - .06), new TH.MeshBasicMaterial({ color: 0xffcf6a, transparent: true, opacity: 0, side: TH.DoubleSide, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = 3; A.grp.add(m); A.seg.push(m); }
    A.mk = []; for (let i = 0; i < 12; i++) A.mk.push(finSpr(W, A, "255,214,140", 0xffd690)); A.bl = finPts(W, A, ARN(72), 12, "255,220,160"); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), lit = Math.floor(12 * p + 1e-6);
    A.seg.forEach((m, i) => { m.material.opacity = (i < lit ? .75 : i === lit && st.w > 0 ? .22 + .2 * Math.sin(t * .003) : .07) * f; const a = (i + .5) / 12 * TAU, s = A.mk[i]; s.position.set(Math.cos(a) * 52, 4, Math.sin(a) * 52); s.scale.setScalar(i < lit ? 16 : 8); s.material.opacity = (i < lit ? .8 : .15) * f; });
    const n = A.bl.P.length / 3, head = (t * .00025) % 1 * n; for (let i = 0; i < n; i++) { const a = i / n * TAU, d = (head - i + n) % n, b = Math.exp(-d / 4) * (.25 + .75 * p) * f; arSet(A.bl, i, Math.cos(a) * 230, 2, Math.sin(a) * 230, b, b * .85, b * .55); } A.bl.up(); },
  say: { 0: "Commander, something is drawing a circle around the Void. Twelve marks. None of them lit... yet.",
    1: "The first marks around the Void are glowing now. One every few days. It's counting.",
    2: "Half the circle is lit. The stars of the middle reaches have started blinking in sequence, like they're keeping time.",
    3: "Nine marks, Commander. Whatever this clock is counting down to, we're nearly out of time.",
    4: "The last marks are lighting. When the circle closes, I think we'll find out what it was counting." } };

/* ---- the Signal: a pulse washing in from Nhal and Sora, stronger each week; in week 4 a beam to the Core ---- */
MARC[102] = { build(W, A) { A.src = finSpr(W, A, "120,255,230", 0x8ffff0); A.wv = []; for (let i = 0; i < 4; i++) A.wv.push(finRing(A, 0x6fffe6, 200)); A.bm = finPts(W, A, ARN(160), 12, "120,255,230"); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), S0 = LN_POS(4); A.src.position.set(S0.x, 20, S0.z); A.src.scale.setScalar(30 + 20 * p); A.src.material.opacity = (.4 + .5 * p) * f;
    A.wv.forEach((r, i) => { const s = ((t * .001 / 90) + i / 4) % 1; r.position.set(S0.x, 2, S0.z); r.scale.setScalar(20 + s * MAP_R * 2.4); r.material.opacity = (1 - s) * (1 - s) * (.22 + .6 * p) * f; });
    const bOn = st.w >= 4 || (st.w === 3 && st.u > .7), n = A.bm.P.length / 3; for (let i = 0; i < n; i++) { const k = i / n, b = bOn ? (.35 + .65 * Math.pow(Math.max(0, Math.sin((k - t * .00012) * Math.PI * 6)), 4)) * f : 0; arSet(A.bm, i, S0.x * (1 - k), 4 + Math.sin(k * 9 + t * .0005) * 2, S0.z * (1 - k), b * .5, b, b * .9); } A.bm.up(); },
  say: { 0: "Commander, there's a pulse coming in from beyond the Rim. Very faint. It's coming from the direction of Nhal and Sora.",
    1: "The pulse is stronger this week. Every ninety seconds, like a heartbeat, washing across the whole galaxy.",
    2: "Our receivers can't keep up with the Signal anymore. It isn't just stronger, Commander. It's getting closer.",
    3: "Everyone hears it now. Crews are humming it in their sleep.",
    4: "The Signal has become a beam, Commander. Straight from the edge of the galaxy to the Core. Something is answering it." } };

/* ---- the Leviathan: a crack of fire along the Rim, a shadow circling behind the Lanterns, embers falling inward ---- */
MARC[0] = { build(W, A) { A.ck = finPts(W, A, ARN(700), 11, "255,140,60"); A.em = finPts(W, A, ARN(260), 8, "255,170,90"); A.cg = []; for (let i = 0; i < 14; i++) A.cg.push(finSpr(W, A, "255,120,40", 0xff7a30)); A.sh = finSpr(W, A, "0,0,0", 0x000000, true); A.sh.material.blending = TH.NormalBlending; A.sh2 = finSpr(W, A, "255,90,30", 0xff6a2a); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), span = st.w === 0 ? .25 * st.u + .1 : .4 + 5.8 * p, n = A.ck.P.length / 3, R = MAP_R * 1.03;
    for (let i = 0; i < n; i++) { const k = i / n, a = 2.2 + (k - .5) * span, zz = Math.sin(i * 1.7) * 3 + Math.sin(a * 40) * 2.5, fl = .55 + .45 * Math.sin(t * .0016 + i * .7), b = fl * f * (1 - Math.abs(k - .5) * 1.2); arSet(A.ck, i, Math.cos(a) * (R + zz), Math.sin(i * 3.1) * 1.2, Math.sin(a) * (R + zz), b, b * .5, b * .18); } A.ck.up(); A.cg.forEach((g, i) => { const k = i / 13, a = 2.2 + (k - .5) * span * .9; g.position.set(Math.cos(a) * R, 2, Math.sin(a) * R); g.scale.setScalar(70 * (1 - Math.abs(k - .5))); g.material.opacity = .4 * f * (.7 + .3 * Math.sin(t * .0012 + i)); });
    const sa = t * .000012 + 1.4, SR = MAP_R * 1.28; A.sh.visible = A.sh2.visible = st.w > 0; if (st.w > 0) { A.sh.position.set(Math.cos(sa) * SR, -18, Math.sin(sa) * SR); A.sh.scale.set(120 + 120 * p, 26 + 20 * p, 1); A.sh.material.opacity = (.3 + .45 * p); A.sh2.position.copy(A.sh.position).add(new TH.Vector3(0, 2, 0)); A.sh2.scale.setScalar(6); A.sh2.material.opacity = .7 * (.5 + .5 * Math.sin(t * .0009)); }
    const m = A.em.P.length / 3, ne = Math.floor(m * Math.max(0, (p - .45) / .55)); for (let i = 0; i < m; i++) { if (i >= ne) { arSet(A.em, i, 0, 0, 0, 0, 0, 0); continue; } const s = ((t * .00004) + i / m * 7.3) % 1, a = 2.2 + ((i * .618) % 1 - .5) * span, rr = R - s * 70; const b = (1 - s) * .8; arSet(A.em, i, Math.cos(a) * rr, 3 - s * 2, Math.sin(a) * rr, b, b * .55, b * .2); } A.em.up(); },
  say: { 0: "Commander, there's a crack in the Rim. A thin line of fire along the edge of the galaxy. It wasn't there yesterday.",
    1: "The crack in the Rim is spreading. Something on the other side is pressing against it.",
    2: "We saw it, Commander. A shadow behind the Lanterns, longer than a fleet. The Leviathan is circling the wall.",
    3: "The wall is glowing along half the Rim now. Embers are falling inward from the cracks.",
    4: "The wall is about to break. When it does, the Leviathan comes through. Get the fleet home." } };

/* ---- the Cube: a green lattice grows outward from the Cube, node by node ---- */
MARC[1] = { build(W, A) { const r = rnd(1101), N = ARN(110); A.nd = []; for (let i = 0; i < N; i++) { const a = r() * TAU, d = Math.pow(r(), .7) * 330; A.nd.push([Math.cos(a) * d, (r() - .5) * 10, Math.sin(a) * d, d]); }
    A.ed = []; A.nd.forEach((n0, i) => { const near = A.nd.map((n1, j) => [j, Math.hypot(n0[0] - n1[0], n0[2] - n1[2])]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 2); for (const [j] of near) if (j > i) A.ed.push([i, j]); });
    A.ln = arLines(A, A.ed.length); A.pt = finPts(W, A, N, 14, "120,255,140"); A.hz = finSpr(W, A, "60,255,110", 0x50ff78); A.q = {}; },
  tick(W, A, st, t, T) { const p = ARP(st), f = ARF(st), Rr = 25 + 320 * (st.w === 0 ? .05 * st.u : p), c = P3(NEXUS, T, A.q);
    A.nd.forEach((n, i) => { const on = n[3] < Rr, b = on ? (.4 + .6 * Math.pow(Math.sin(t * .001 + i), 2)) * f * Math.min(1, (Rr - n[3]) / 25) : 0; arSet(A.pt, i, c.x + n[0], n[1] + 2, c.z + n[2], b * .45, b, b * .5); });
    A.ed.forEach(([i, j], k) => { const a = A.nd[i], b2 = A.nd[j], on = Math.max(a[3], b2[3]) < Rr, v = on ? .8 * f : 0; A.ln.P.set([c.x + a[0], a[1] + 2, c.z + a[2], c.x + b2[0], b2[1] + 2, c.z + b2[2]], k * 6); A.ln.C.set([v * .3, v, v * .4, v * .3, v, v * .4], k * 6); }); A.pt.up(); A.ln.up(); A.hz.position.set(c.x, 0, c.z); A.hz.scale.setScalar(Rr * 2.2); A.hz.material.opacity = .12 * f; },
  say: { 0: "Commander, the Cube is building something. Green scaffolding is growing out of its hull.",
    1: "The Cube's scaffolding reaches past its orbit now. Our probes can't tell what it's for.",
    2: "The lattice is spreading into the middle reaches. Every node hums at the same frequency as the Cube.",
    3: "Half the inner galaxy is threaded with the Cube's lattice. It's turning the space around us into part of itself.",
    4: "The lattice is complete. The Cube isn't building anymore, Commander. It's waiting." } };

/* ---- the Pentarch: five seals round the Core; one goes dark each week ---- */
MARC[2] = { build(W, A) { A.sl = []; for (let i = 0; i < 5; i++) A.sl.push({ o: finRing(A, 0xffe2a8, 96), n: finRing(A, 0xffe2a8, 72), g: finSpr(W, A, "255,226,168", 0xffe2a8) }); A.pl = arLines(A, 5); },
  tick(W, A, st, t) { const f = ARF(st), w = st.w;
    A.sl.forEach((S2, i) => { const a = i / 5 * TAU - Math.PI / 2, x = Math.cos(a) * 72, z = Math.sin(a) * 72, dead = w > i + 1 || (w === i + 1 && st.u > .25), dying = w === i + 1 && st.u <= .25, k = dying ? 1 - st.u / .25 : dead ? 0 : 1, fl = dying ? .5 + .5 * Math.sin(t * .02) : 1;
      const col = dead ? 0x6a1a14 : 0xffe2a8; for (const r of [S2.o, S2.n]) { r.material.color.set(col); r.position.set(x, 8, z); } S2.o.scale.setScalar(30); S2.n.scale.setScalar(18); S2.o.rotation.z = t * .00008 * (i % 2 ? 1 : -1); S2.n.rotation.z = -t * .00012;
      S2.o.material.opacity = (dead ? .35 : .8 * k * fl) * f; S2.n.material.opacity = (dead ? .25 : .6 * k * fl) * f; S2.g.position.set(x, 8, z); S2.g.scale.setScalar(dead ? 14 : 40 * (.9 + .1 * Math.sin(t * .0012 + i))); S2.g.material.color.set(dead ? 0x8a2a1a : 0xffe2a8); S2.g.material.opacity = (dead ? .3 : .75 * k * fl) * f; });
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2, b = (i + 2) / 5 * TAU - Math.PI / 2, v = .45 * f; A.pl.P.set([Math.cos(a) * 72, 8, Math.sin(a) * 72, Math.cos(b) * 72, 8, Math.sin(b) * 72], i * 6); A.pl.C.set([v, v * .85, v * .6, v, v * .85, v * .6], i * 6); } A.pl.up(); },
  say: { 0: "Commander, five lights have appeared around the Core. They're arranged like a seal. An old one.",
    1: "One of the five seals around the Core has gone dark. Something on the other side just got a little freer.",
    2: "Two seals dark now. The ones still burning are flickering, like they're straining.",
    3: "Three seals gone, Commander. The Pentarch is almost loose.",
    4: "Only one seal left. When it breaks, the Pentarch walks free." } };

/* ---- the Starhive: amber spores drift, hive nests bloom across the Far Reach, the mist thickens ---- */
MARC[3] = { build(W, A) { const r = rnd(3303); A.sp = finPts(W, A, ARN(420), 9, "255,190,80"); A.s0 = []; for (let i = 0; i < A.sp.P.length / 3; i++) A.s0.push([r() * TAU, 120 + r() * 260, r() * 30, r()]);
    A.ns = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + r() * .3, d = 290 + r() * 50, n = { x: Math.cos(a) * d, z: Math.sin(a) * d, c: finSpr(W, A, "255,176,60", 0xffb03c), pt: [] }; for (let j = 0; j < 6; j++) n.pt.push(finSpr(W, A, "255,210,120", 0xffd278)); A.ns.push(n); }
    A.mi = []; for (let i = 0; i < 8; i++) { const s = finSpr(W, A, "255,170,60", 0xffaa3c); A.mi.push(s); } },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), n = A.s0.length, on = Math.floor(n * (.15 + .85 * p));
    for (let i = 0; i < n; i++) { const s = A.s0[i]; if (i >= on) { arSet(A.sp, i, 0, 0, 0, 0, 0, 0); continue; } const a = s[0] + t * .000006 * (1 + s[3]), y = 4 + s[2] + Math.sin(t * .0003 + i) * 4, b = (.25 + .35 * Math.sin(t * .0007 + i * 2.3) ** 2) * f; arSet(A.sp, i, Math.cos(a) * s[1], y, Math.sin(a) * s[1], b, b * .7, b * .25); } A.sp.up();
    const nn = st.w === 0 ? 1 : Math.min(12, Math.ceil(12 * p)); A.ns.forEach((N2, i) => { const vis = i < nn, bl = vis ? Math.min(1, (12 * p - i) * .9 + (st.w === 0 ? .3 : 0)) : 0; N2.c.visible = vis; N2.pt.forEach(q => q.visible = vis); if (!vis) return;
      N2.c.position.set(N2.x, 6, N2.z); N2.c.scale.setScalar(22 + 16 * bl); N2.c.material.opacity = .8 * f; N2.pt.forEach((q, j) => { const a = j / 6 * TAU + t * .00004, rr = 12 + 18 * bl; q.position.set(N2.x + Math.cos(a) * rr, 5, N2.z + Math.sin(a) * rr); q.scale.setScalar(12 + 8 * bl); q.material.opacity = .55 * bl * f; }); });
    A.mi.forEach((s, i) => { const a = i / 8 * TAU + t * .000004; s.position.set(Math.cos(a) * 315, -2, Math.sin(a) * 315); s.scale.setScalar(170); s.material.opacity = (.06 + .22 * p) * f; }); },
  say: { 0: "Commander, there are spores drifting in the Far Reach. Amber ones. The Hive is waking early this year.",
    1: "The first hive nests have bloomed out in the Far Reach. They're beautiful, in a way I don't like.",
    2: "The amber mist is thickening. Ships crossing the Far Reach come back with spores in their vents.",
    3: "Nests everywhere now. The whole Far Reach glows amber at night.",
    4: "The Starhive is ready to swarm. Every nest is open, Commander. Every one of them is looking at us." } };

/* ---- the Mimic: a cyan web creeping inward from the Rim, pulses running along it ---- */
MARC[4] = { build(W, A) { const r = rnd(4404), NT = ARN(36), NS = 14; A.th = []; for (let i = 0; i < NT; i++) { const a0 = i / NT * TAU, pts = []; for (let j = 0; j <= NS; j++) { const k = j / NS; pts.push([a0 + Math.sin(j * 1.3 + i) * .05, MAP_R * 1.02 * (1 - .82 * k)]); } A.th.push(pts); }
    A.ln = arLines(A, NT * NS + NT * 5); A.pu = finPts(W, A, NT * 2, 13, "120,240,255"); A.ps = []; for (let i = 0; i < NT * 2; i++) A.ps.push(r()); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), reach = st.w === 0 ? .06 * st.u : .1 + .9 * p, NT = A.th.length, NS = 14; let k = 0;
    const P = (pt, y) => [Math.cos(pt[0]) * pt[1], y, Math.sin(pt[0]) * pt[1]];
    for (let i = 0; i < NT; i++) for (let j = 0; j < NS; j++) { const on = j / NS < reach, v = on ? (.6 + .3 * Math.sin(t * .001 + i + j)) * f : 0, a = P(A.th[i][j], 2), b = P(A.th[i][j + 1], 2); A.ln.P.set(a.concat(b), k * 6); A.ln.C.set([v * .3, v * .9, v, v * .3, v * .9, v], k * 6); k++; }
    for (let i = 0; i < NT; i++) for (let lv = 0; lv < 5; lv++) { const j = 2 + lv * 2, on = j / NS < reach, v = on ? .45 * f : 0, a = P(A.th[i][j], 2), b = P(A.th[(i + 1) % NT][j], 2); A.ln.P.set(a.concat(b), k * 6); A.ln.C.set([v * .3, v * .9, v, v * .3, v * .9, v], k * 6); k++; } A.ln.up();
    A.ps.forEach((s0, i) => { const th = A.th[i % NT], s = (s0 + t * .00003) % 1, kk = s * reach * NS, j = Math.min(NS - 1, Math.floor(kk)), w2 = kk - j, a = P(th[j], 3), b = P(th[j + 1], 3), v = .9 * f * (st.w ? 1 : .3); arSet(A.pu, i, a[0] + (b[0] - a[0]) * w2, 3, a[2] + (b[2] - a[2]) * w2, v * .4, v, v); }); A.pu.up(); },
  say: { 0: "Commander, our Rim sensors are picking up threads. Cyan, thin as wire, growing in from the edge.",
    1: "The threads are moving inward. Anything they touch starts transmitting in a language we don't know.",
    2: "It's a web, Commander. A Mimic web, and it reaches halfway to the Core.",
    3: "The web has reached the Outer Reach. The Mimics are learning the shape of everything inside it.",
    4: "The web is closing on the Core. When it's done, the Mimics will know every one of us." } };

/* ---- the Wyrm: a burning trail beneath the disk, embers rising along it, scorch marks spreading ---- */
MARC[5] = { build(W, A) { const r = rnd(5505), C = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + r() * .3, d = 130 + r() * 200; C.push(new TH.Vector3(Math.cos(a) * d, -14 - r() * 6, Math.sin(a) * d)); } A.cv = new TH.CatmullRomCurve3(C, true); A.smp = A.cv.getSpacedPoints(400);
    A.em = finPts(W, A, ARN(520), 10, "255,150,60"); A.wg = []; for (let i = 0; i < 12; i++) A.wg.push(finSpr(W, A, "255,110,30", 0xff6e1e)); A.e0 = []; for (let i = 0; i < A.em.P.length / 3; i++) A.e0.push([r(), r(), r()]);
    A.sc = []; for (let i = 0; i < 16; i++) { const s = finSpr(W, A, "70,20,5", 0x3a1206, true); s.material.blending = TH.NormalBlending; A.sc.push([s, A.smp[Math.floor(i / 16 * 400)]]); } },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), lit = st.w === 0 ? .08 : .15 + .85 * p, n = A.e0.length;
    for (let i = 0; i < n; i++) { const e = A.e0[i], s = (e[0] * lit + t * .0000025) % 1, q = A.smp[Math.floor(s * 399)], rise = ((t * .00005 + e[1]) % 1), b = (1 - rise) * (.5 + .5 * Math.sin(t * .002 + i)) * f; arSet(A.em, i, q.x + (e[2] - .5) * 10, q.y + rise * 22, q.z + (e[1] - .5) * 10, b, b * .5, b * .15); } A.em.up();
    const ns = Math.floor(16 * p); A.sc.forEach(([s, q], i) => { s.visible = i < ns; if (i >= ns) return; s.position.set(q.x, 1, q.z); s.scale.setScalar(55); s.material.opacity = .6 * f; }); A.wg.forEach((g, i) => { const q = A.smp[Math.floor(((i / 12) * lit + t * .0000025) % 1 * 399)]; g.position.set(q.x, q.y + 6, q.z); g.scale.setScalar(60); g.material.opacity = .35 * f * (.6 + .4 * Math.sin(t * .001 + i)); }); },
  say: { 0: "Commander, there's heat moving under the galaxy's disk. Something big, swimming far below us.",
    1: "We can see its trail now. Embers rising through the disk wherever it passes.",
    2: "It's leaving scorch marks, Commander. Whole regions where the dust has burned black.",
    3: "The Wyrm is circling closer to the inhabited worlds. The trail never cools anymore.",
    4: "It's going to surface, Commander. Somewhere along that burning trail, the Wyrm is coming up." } };

/* ---- the Aeon: rifts in time, and pale echoes of worlds as they were ---- */
MARC[6] = { build(W, A) { const r = rnd(6606); A.rf = []; for (let i = 0; i < 10; i++) { const a = r() * TAU, d = 90 + r() * 240, s = finSpr(W, A, "140,200,255", 0x9fd0ff); A.rf.push([s, Math.cos(a) * d, Math.sin(a) * d, r()]); }
    A.ec = []; for (let i = 0; i < 30; i++) A.ec.push(finSpr(W, A, "170,215,255", 0xb4dcff)); A.v = new TH.Vector3(); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), nr = st.w === 0 ? 1 : Math.ceil(10 * p);
    A.rf.forEach(([s, x, z, ph], i) => { s.visible = i < nr; if (i >= nr) return; const fl = .55 + .45 * Math.sin(t * .0007 + ph * 9); s.position.set(x, 22, z); s.scale.set(26 + 8 * fl, 190 + 50 * fl, 1); s.material.opacity = Math.min(1, 1.1 * fl) * f; });
    const pl = W.planets ? [...W.planets.values()] : [], ne = Math.min(A.ec.length, Math.floor(30 * Math.max(0, (p - .25) / .75)));
    A.ec.forEach((s, i) => { const o = pl[(i * 7) % Math.max(1, pl.length)], on = i < ne && o && o.grp; s.visible = !!on; if (!on) return; o.grp.getWorldPosition(A.v); const a = Math.atan2(A.v.z, A.v.x) - .35, d = Math.hypot(A.v.x, A.v.z), fl = Math.max(0, Math.sin(t * .0004 + i * 1.9)); s.position.set(Math.cos(a) * d, A.v.y, Math.sin(a) * d); s.scale.setScalar(18); s.material.opacity = .7 * fl * f; }); },
  say: { 0: "Commander, our clocks just disagreed with each other. By eleven seconds. All of them.",
    1: "There are tears in space near the inner reaches. Through them, the stars are in the wrong places.",
    2: "We're seeing planets that aren't there, Commander. Echoes. Worlds as they were, years ago.",
    3: "The rifts are multiplying. Some of our crews swear they saw their own ships go through... yesterday.",
    4: "Time is coming apart, Commander. The Aeon is close enough to touch it." } };

/* ---- the Ruin: old wreckage drifting in from beyond the Rim, gathering into a ring ---- */
MARC[7] = { build(W, A) { const r = rnd(7707); A.db = finPts(W, A, ARN(520), 9, "200,190,170", true); A.d0 = []; for (let i = 0; i < A.db.P.length / 3; i++) A.d0.push([r() * TAU, 560 + r() * 380, (r() - .5) * 30, r()]);
    A.fr = []; const mt = new TH.MeshStandardMaterial({ color: 0x3a3630, roughness: .8, metalness: .6, emissive: 0x2a1408, emissiveIntensity: .6 }); for (let i = 0; i < 6; i++) { const m = new TH.Mesh(new TH.TorusGeometry(18 + r() * 16, 3.2, 6, 24, 1.2 + r() * 2), mt); A.grp.add(m); A.fr.push([m, r() * TAU, 650 + r() * 250, r()]); } },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), e = p * p * (3 - 2 * p), RR = MAP_R * 1.12;
    for (let i = 0; i < A.d0.length; i++) { const d = A.d0[i], a = d[0] + t * .0000015, rr = d[1] + (RR + (d[3] - .5) * 30 - d[1]) * e, b = (.5 + .45 * d[3]) * f * (st.w ? 1 : .5); arSet(A.db, i, Math.cos(a) * rr, d[2] * (1 - .7 * e), Math.sin(a) * rr, b, b * .9, b * .75); } A.db.up();
    A.fr.forEach(([m, a0, r0, ph]) => { const a = a0 + t * .000001, rr = r0 + (RR + 10 - r0) * e; m.visible = st.w > 0; m.position.set(Math.cos(a) * rr, 6 + Math.sin(t * .0002 + ph * 9) * 3, Math.sin(a) * rr); m.rotation.set(t * .00003 + ph, t * .00002, ph * 3); }); },
  say: { 0: "Commander, wreckage is drifting in from beyond the Rim. Old wreckage. Older than the Concord.",
    1: "More debris every day. Hull plates, pieces of stations... none of them from anyone we know.",
    2: "The wreckage is gathering into a ring around the galaxy. Something is pulling it into place.",
    3: "We found a fragment of a megastructure the size of a moon. Whoever built it lost a war.",
    4: "The ring of ruins is complete, Commander. It's a graveyard... and something in it is still moving." } };

/* ---- the Sphinx: golden glyphs rising out of the plane; an eye slowly opening above the Core ---- */
MARC[8] = { build(W, A) { const r = rnd(8808); A.gl = []; for (let i = 0; i < 9; i++) { const a = r() * TAU, d = 110 + r() * 220; A.gl.push([Math.cos(a) * d, Math.sin(a) * d, r()]); } A.gp = finPts(W, A, 9 * 40, 10, "255,214,120");
    A.eye = new TH.Group(); A.grp.add(A.eye); A.lid = arLines(A, 120); A.grp.remove(A.lid); A.eye.add(A.lid); A.ir = finRing(A, 0xffcf6a, 96); A.grp.remove(A.ir); A.eye.add(A.ir); A.ir.rotation.x = 0;
    A.pu = finSpr(W, A, "0,0,0", 0x000000, true); A.pu.material.blending = TH.NormalBlending; A.grp.remove(A.pu); A.eye.add(A.pu); A.hl = finSpr(W, A, "255,214,140", 0xffd68c); A.grp.remove(A.hl); A.eye.add(A.hl); },
  tick(W, A, st, t) { const p = ARP(st), f = ARF(st), ng = st.w === 0 ? 1 : Math.ceil(9 * p);
    A.gl.forEach(([x, z, ph], g) => { for (let j = 0; j < 40; j++) { const i = g * 40 + j; if (g >= ng) { arSet(A.gp, i, 0, 0, 0, 0, 0, 0); continue; } const k = j / 40, sp = j % 5 === 0, a = k * TAU + t * .00003 * (g % 2 ? 1 : -1), rr = sp ? 8 + (j % 3) * 8 : 26, y = 3 + Math.min(1, (9 * p - g) * .8) * 34 * p + Math.sin(t * .0005 + ph * 7) * 1.5, b = (.5 + .3 * Math.sin(t * .001 + j)) * f;
      arSet(A.gp, i, x + Math.cos(a) * rr, y, z + Math.sin(a) * rr, b, b * .82, b * .4); } }); A.gp.up();
    const o = st.w === 0 ? 0 : Math.min(1, p * 1.15), cp = W.camera.position; A.eye.position.set(0, 150, 0); A.eye.lookAt(cp.x, 150 + (cp.y - 150) * .3, cp.z);
    for (let i = 0; i < 60; i++) { const s = i / 59 * 2 - 1, x = s * 70, up = (1 - s * s) * (4 + 30 * o), lo = (1 - s * s) * (4 + 22 * o), v = .8 * f, s2 = (i + 1) / 59 * 2 - 1, x2 = s2 * 70, up2 = (1 - s2 * s2) * (4 + 30 * o), lo2 = (1 - s2 * s2) * (4 + 22 * o);
      if (i < 59) { A.lid.P.set([x, up, 0, x2, up2, 0], i * 6); A.lid.C.set([v, v * .82, v * .45, v, v * .82, v * .45], i * 6); A.lid.P.set([x, -lo, 0, x2, -lo2, 0], (60 + i) * 6); A.lid.C.set([v, v * .82, v * .45, v, v * .82, v * .45], (60 + i) * 6); } }
    A.lid.up(); A.ir.scale.setScalar(Math.max(.01, 20 * o)); A.ir.material.opacity = .85 * o * f; A.pu.scale.setScalar(Math.max(.01, 22 * o)); A.pu.material.opacity = .9 * o * f; A.hl.scale.setScalar(70 * o + 10); A.hl.material.opacity = (.15 + .35 * o) * f * (.85 + .15 * Math.sin(t * .0008)); },
  say: { 0: "Commander, golden marks are rising out of the galactic plane. Glyphs. The same script as the pyramids.",
    1: "More glyphs every day. Our linguists say they're not words. They're questions.",
    2: "Something is forming above the Core. Two great curved lines of light... like an eyelid.",
    3: "The eye above the Core is opening, Commander. Slowly. It's looking at every world at once.",
    4: "The eye is open. The Sphinx is asking its riddle, and the whole galaxy has to answer." } };

/* ---- the Petrified Star: stone spreading over Ember of Kesh until it is a stone sun, stone meteors falling into it ---- */
MARC[9] = { build(W, A) { const D = GS_DEF[1], tx = texCanvas(512, 256, (x, w, h) => { const r = rnd(909); x.fillStyle = "#6d6a66"; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${40 + r() * 60},${38 + r() * 55},${36 + r() * 50},${.2 + r() * .4})`; const s = 2 + r() * 18; x.beginPath(); x.arc(r() * w, r() * h, s, 0, TAU); x.fill(); } });
    const cr = texCanvas(512, 256, (x, w, h) => { const r = rnd(910); x.strokeStyle = "rgba(255,110,40,1)"; x.lineWidth = 2; for (let i = 0; i < 40; i++) { let px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 8; j++) { px += (r() - .5) * 60; py += (r() - .5) * 40; x.lineTo(px, py); } x.stroke(); } });
    A.st = new TH.Mesh(new TH.SphereGeometry(D.R * 1.05, 48, 32), new TH.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, transparent: true, opacity: 0 })); A.grp.add(A.st);
    A.ck = new TH.Mesh(new TH.SphereGeometry(D.R * 1.07, 48, 32), new TH.MeshBasicMaterial({ map: cr, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); A.grp.add(A.ck);
    A.mt = finPts(W, A, ARN(140), 3, "170,160,150", true); A.m0 = []; const r = rnd(911); for (let i = 0; i < A.mt.P.length / 3; i++) A.m0.push([r() * TAU, r(), (r() - .5) * 2]); A.q = {}; },
  tick(W, A, st, t, T) { const D = GS_DEF[1], p = ARP(st), f = ARF(st), q = P3(GSO[1], T, A.q), stone = st.w === 0 ? .05 * st.u : Math.min(1, p * 1.1);
    A.st.position.set(q.x, q.y, q.z); A.ck.position.copy(A.st.position); A.st.rotation.y = A.ck.rotation.y = t * .00002; A.st.material.opacity = stone * f; A.ck.material.opacity = Math.sin(Math.PI * Math.min(1, stone * 1.05)) * .9 * f + (stone > .95 ? .25 * (.5 + .5 * Math.sin(t * .001)) : 0);
    const n = A.m0.length, on = Math.floor(n * Math.max(0, (p - .3) / .7)); for (let i = 0; i < n; i++) { if (i >= on) { arSet(A.mt, i, 0, 0, 0, 0, 0, 0); continue; } const m = A.m0[i], s = (m[1] + t * .00002) % 1, rr = D.R * (1.2 + 8 * (1 - s)), a = m[0] + s * 2; arSet(A.mt, i, q.x + Math.cos(a) * rr, q.y + m[2] * rr * .4, q.z + Math.sin(a) * rr, .5 * f, .47 * f, .44 * f); } A.mt.up(); },
  say: { 0: "Commander, Ember of Kesh is changing colour. Grey patches are spreading across its surface.",
    1: "The grey on Ember of Kesh is stone, Commander. A star is turning to stone.",
    2: "Half its surface has hardened. Stone meteors are breaking off and falling back into it.",
    3: "Ember of Kesh is almost gone. Only the cracks still glow.",
    4: "It's done. A stone sun, Commander. And something inside it is waking up." } };
/* points are sized in world units: from far out they shrink to a few pixels, so they grow with the camera's distance (1x close, up to 3x) */
function arPtsScale(W, A) { const k = clamp(((W.cam && W.cam.dist) || 300) / 280, 1, 3.2); A.grp.traverse(o => { if (o.isPoints && o.material) { const m = o.material; if (m.userData.s0 == null) m.userData.s0 = m.size; m.size = m.userData.s0 * k; } }); }
for (const c of [100, 101, 102, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) { const t0 = MARC[c].tick; MARC[c].tick = (W, A, st, t, T) => { try { arPtsScale(W, A); } catch (e) {} t0(W, A, st, t, T); }; }
