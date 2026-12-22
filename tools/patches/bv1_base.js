/* ---------- v1290 the base laid out in districts (owner: "Cant we space our base buildings out a little better? Give base view more
   depth and detail", then "build it all"). The street grid and the deck grow (grid x1.25 / z1.35, deck about x1.38) and every building
   gets its own raised pad in one of four districts: Mining & Power at the back, Shipyard & Docks on the right, Research on the left and
   Defence at the front, each district at its own terrace height with rock retaining walls, the roads running in the cuts between them,
   and a stair down from every pad to its road. Routes for the crew follow the avenues and climb those stairs. Living detail, all slow and
   steady: cargo drones on routes between buildings, a tower crane over a building being upgraded, pad lights, conduits between producers
   and stores glowing with their level, low fog drifting in the canyon round the mesa (two layers that pan at different rates), and parts
   that buildings gain as they rise through the eras (annex, tanks, mast and dish, a second annex). Labels: small plaques (level + name)
   only when zoomed in, on the selected building, on an upgrade in progress (with its progress bar) and on the Academy's building. */
const BV = { SG: [1.25, 1.35], SD: [1.33, 1.42, 1.37], SDm: 1.38, SW: 1.7, TR: 2.4, SL: 1.05, STW: 1.5, LBZ: 1.4, pads: null, on: [], v: null };
GRID_X.forEach((v, i) => { GRID_X[i] = v * BV.SG[0]; }); GRID_Z.forEach((v, i) => { GRID_Z[i] = v * BV.SG[1]; });
DECK.X *= BV.SD[0]; DECK.Z *= BV.SD[1]; DECK.R *= BV.SD[2];
const BV_D = { mine: { n: "Mining & Power", h: .95, c: [255, 178, 86] }, ship: { n: "Shipyard & Docks", h: .62, c: [110, 196, 255] }, sci: { n: "Research", h: .78, c: [140, 236, 186] }, def: { n: "Defence", h: .38, c: [255, 128, 112] } };
/* [column, row, district]: columns run -x (screen left-top) to +x, rows -z (back) to +z (front); the middle cell is the HQ plaza */
const BV_PLAN = { fusion: [-2, -2, "mine"], crystalMine: [-1, -2, "mine"], gasSynth: [0, -2, "mine"], metalMine: [-2, -1, "mine"], crystalStore: [-1, -1, "mine"], gasTank: [0, -1, "mine"], metalStore: [-2, 0, "mine"], solar: [-1, 0, "mine"],
  flagDock: [1, -2, "ship"], repairYard: [2, -2, "ship"], shipyard: [1, -1, "ship"], jumpGate: [2, -1, "ship"], robotics: [1, 0, "ship"], lunarBase: [2, 0, "ship"],
  nanite: [0, 1, "sci"], allyDepot: [0, 2, "sci"], lab: [-1, 1, "sci"], radar: [-2, 1, "sci"], terraformer: [-1, 2, "sci"], sanct: [-2, 2, "sci"],
  fortress: [1, 1, "def"], phalanx: [2, 1, "def"], missileSilo: [2, 2, "def"], "@field": [1, 2, "def"] };
function bvCellRect(i, j) {
  const X = DECK.X, Z = DECK.Z, sw = BV.SW, tr = BV.TR;
  const r = [i > -2 ? GRID_X[i + 1] + sw : -X + tr, i < 2 ? GRID_X[i + 2] - sw : X - tr, j > -2 ? GRID_Z[j + 1] + sw : -Z + tr, j < 2 ? GRID_Z[j + 2] - sw : Z - tr];
  for (let n = 0; n < 60; n++) { const bad = [[r[0], r[2]], [r[1], r[2]], [r[0], r[3]], [r[1], r[3]]].some(([x, z]) => deckIn(x, z) < tr); if (!bad) break; // the cut corners of the deck: pull the outer sides in
    if (i === -2) r[0] += .15; if (i === 2) r[1] -= .15; if (j === -2) r[2] += .15; if (j === 2) r[3] -= .15; }
  return r; }
function bvEntry(p) { /* the side of a pad that faces the hub, on an avenue: its stair and the crew's way in */
  const c = [], cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2;
  if (p.i > -2) c.push(["x", GRID_X[p.i + 1], -1]); if (p.i < 2) c.push(["x", GRID_X[p.i + 2], 1]);
  if (p.j > -2) c.push(["z", GRID_Z[p.j + 1], -1]); if (p.j < 2) c.push(["z", GRID_Z[p.j + 2], 1]);
  const mid = s => s[0] === "x" ? [s[1], cz] : [cx, s[1]]; c.sort((a, b) => Math.hypot(...mid(a)) - Math.hypot(...mid(b)));
  const [ax, v, s] = c[0]; return ax === "x" ? { ax, v, mid: [v, cz], edge: [s < 0 ? p.x0 : p.x1, cz], out: [s, 0] } : { ax, v, mid: [cx, v], edge: [cx, s < 0 ? p.z0 : p.z1], out: [0, s] }; }
BV.pads = {}; for (const k in BV_PLAN) { const [i, j, d] = BV_PLAN[k], r = bvCellRect(i, j), p = { k, i, j, d, h: BV_D[d].h, x0: r[0], x1: r[1], z0: r[2], z1: r[3] }; p.cx = (p.x0 + p.x1) / 2; p.cz = (p.z0 + p.z1) / 2; p.e = bvEntry(p); BV.pads[k] = p; if (k[0] !== "@") BPOS[k] = [p.cx, p.cz]; }
for (const k in BPOS) if (!BV_PLAN[k]) BPOS[k] = [BPOS[k][0] * BV.SG[0], BPOS[k][1] * BV.SG[1]]; /* anything not in the plan keeps its place, spread like the grid */
const bvH = k => { const p = BV.pads[k]; return p ? p.h : 0; };
function bvY(x, z) { /* the ground under a walker: a pad's top, partway up its stair, or the deck */
  for (const p of BV.on) { if (x < p.x0 - 1.3 || x > p.x1 + 1.3 || z < p.z0 - 1.3 || z > p.z1 + 1.3) continue; if (x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) return p.h;
    const e = p.e, dx = x - e.edge[0], dz = z - e.edge[1], d = dx * e.out[0] + dz * e.out[1], w = Math.abs(dx * e.out[1] - dz * e.out[0]); if (d >= 0 && d <= BV.SL && w <= BV.STW / 2 + .15) return p.h * (1 - d / BV.SL); }
  return 0; }
const bvRad = (k, L) => (k === "shipyard" ? 3.5 : k === "missileSilo" || k === "repairYard" ? 2 : 2.7) * (1 + (L ? eraOf(L, k) : 0) * .045);
/* the parts a building gains as it rises through the eras, on the corners of its pad clear of the building and its stair */
function bvParts(bt) { const out = [];
  for (const k of bt.keys) { const p = BV.pads[k], L = bt.lv(k); if (!p || !L) continue; const era = eraOf(L, k); if (era < 1) continue; const rB = bvRad(k, L), st = [p.e.edge[0] - p.e.out[0] * .4, p.e.edge[1] - p.e.out[1] * .4];
    const C = [[p.x0 + 1, p.z0 + 1], [p.x1 - 1, p.z0 + 1], [p.x1 - 1, p.z1 - 1], [p.x0 + 1, p.z1 - 1]].filter(([x, z]) => Math.hypot(x - p.cx, z - p.cz) - .75 > rB && Math.hypot(x - st[0], z - st[1]) > 1.9)
      .sort((a, b) => Math.abs((b[0] - p.cx) - (b[1] - p.cz)) - Math.abs((a[0] - p.cx) - (a[1] - p.cz)) || (a[0] + a[1]) - (b[0] + b[1])); /* the corners to either side first (seen beside the building), then the back */
    ["annex", "tanks", "mast", "annex2"].slice(0, era).forEach((kind, n) => { const c = C[n]; if (c) out.push({ k, kind, x: c[0], z: c[1], y: p.h, yaw: (hash(k + kind) % 4) * Math.PI / 2 }); }); }
  return out; }
function bvFree(x, z, k, parts) { const p = BV.pads[k]; if (!p) return true; if (x < p.x0 + .35 || x > p.x1 - .35 || z < p.z0 + .35 || z > p.z1 - .35) return false;
  const st = p.e.edge; if (Math.hypot(x - st[0], z - st[1]) < 1.7) return false; return !(parts || []).some(q => Math.hypot(q.x - x, q.z - z) < 1.15); }
function bvNearStair(x, z) { for (const p of Object.values(BV.pads)) { const e = p.e, ex = e.edge[0] + e.out[0] * BV.SL * .5, ez = e.edge[1] + e.out[1] * BV.SL * .5; if (Math.hypot(x - ex, z - ez) < 1.25) return true; } return false; }
/* the crew's route to a building: round the hub ring to the nearest spur, along the avenues, up the pad's stair to its door */
function bvPath(W, k) {
  const p = BV.pads[k]; if (!p || !BV.on.includes(p)) return null; const e = p.e, X = GRID_X, Z = GRID_Z, R = 3.6;
  const nodes = [], add = (x, z) => { const f = nodes.findIndex(n => Math.abs(n[0] - x) < .01 && Math.abs(n[1] - z) < .01); if (f >= 0) return f; nodes.push([x, z]); return nodes.length - 1; };
  for (const x of X) for (const z of Z) add(x, z); const spur = [[X[2], 0], [0, Z[2]], [X[1], 0], [0, Z[1]]].map(([x, z]) => add(x, z)), goal = add(e.mid[0], e.mid[1]);
  const adj = nodes.map(() => []); for (const [ax, vals] of [["x", X], ["z", Z]]) for (const v of vals) { const on = nodes.map((n, i) => [n, i]).filter(([n]) => Math.abs((ax === "x" ? n[0] : n[1]) - v) < .01).sort((a, b) => ax === "x" ? a[0][1] - b[0][1] : a[0][0] - b[0][0]);
    for (let q = 1; q < on.length; q++) { const a = on[q - 1][1], b = on[q][1], L = Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]); adj[a].push([b, L]); adj[b].push([a, L]); } }
  const a0 = Math.atan2(p.cz, p.cx), dist = nodes.map(() => 1e9), from = nodes.map(() => -1), done = nodes.map(() => 0), sa = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
  spur.forEach((n, i) => { let da = sa[i] - a0; da = Math.atan2(Math.sin(da), Math.cos(da)); const c = Math.abs(da) * R + Math.hypot(...nodes[n]) - R; if (c < dist[n]) { dist[n] = c; from[n] = -2 - i; } });
  for (;;) { let u = -1; for (let i = 0; i < nodes.length; i++) if (!done[i] && dist[i] < 1e9 && (u < 0 || dist[i] < dist[u])) u = i; if (u < 0 || u === goal) break; done[u] = 1; for (const [v, L] of adj[u]) if (dist[u] + L < dist[v]) { dist[v] = dist[u] + L; from[v] = u; } }
  if (dist[goal] >= 1e9) return null; const chain = []; let n = goal, first = goal; while (n >= 0) { chain.unshift(nodes[n]); first = n; n = from[n]; }
  const si = -2 - from[first], aS = sa[clamp(si, 0, 3)]; let da = aS - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
  const pts = []; const steps = Math.max(1, Math.ceil(Math.abs(da) / .22)); for (let q = 0; q <= steps; q++) { const a = a0 + da * q / steps; pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  for (const c of chain) pts.push([c[0], c[1]]);
  const bot = [e.edge[0] + e.out[0] * BV.SL, e.edge[1] + e.out[1] * BV.SL], top = [e.edge[0] - e.out[0] * .3, e.edge[1] - e.out[1] * .3]; pts.push(bot, top);
  const o = W.fpObs && W.fpObs[k]; let door = [p.cx + e.out[0] * (bvRad(k, 1) + .2), p.cz + e.out[1] * (bvRad(k, 1) + .2)];
  if (o) { for (let s = 0; s <= 1; s += .02) { const x = top[0] + (p.cx - top[0]) * s, z = top[1] + (p.cz - top[1]) * s; if (x > o.x0 - .3 && x < o.x1 + .3 && z > o.z0 - .3 && z < o.z1 + .3) { door = [x, z]; break; } } }
  if (Math.hypot(door[0] - top[0], door[1] - top[1]) > .05 && (door[0] - top[0]) * -e.out[0] + (door[1] - top[1]) * -e.out[1] > 0) pts.push(door);
  const out = [pts[0]]; for (let q = 1; q < pts.length; q++) if (Math.hypot(pts[q][0] - out[out.length - 1][0], pts[q][1] - out[out.length - 1][1]) > .02) out.push(pts[q]);
  let L = 0; const cum = [0]; for (let q = 1; q < out.length; q++) { L += Math.hypot(out[q][0] - out[q - 1][0], out[q][1] - out[q - 1][1]); cum.push(L); }
  return { pts: out, cum, L }; }
/* ---- textures and materials, made once ---- */
function bvKit() { if (BV.K) return BV.K; const K = {};
  K.padT = texCanvas(512, 512, (x, W, H) => { const r = rnd(1290); x.fillStyle = "#6a7178"; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { const v = 90 + r() * 40; x.fillStyle = `rgba(${v},${v + 3},${v + 6},.35)`; x.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 3); }
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if (r() < .35) { x.fillStyle = `rgba(${r() < .5 ? "255,255,255" : "0,0,0"},${.03 + r() * .05})`; x.fillRect(i * 32, j * 32, 32, 32); }
    x.strokeStyle = "rgba(24,28,32,.75)"; x.lineWidth = 2; for (let i = 0; i <= W; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke(); }
    x.strokeStyle = "rgba(24,28,32,.4)"; x.lineWidth = 1; for (let i = 64; i < W; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke(); }
    x.fillStyle = "rgba(20,22,26,.55)"; for (let i = 8; i < W; i += 128) for (let j = 8; j < H; j += 128) for (const [a, b] of [[0, 0], [112, 0], [0, 112], [112, 112]]) { x.beginPath(); x.arc(i + a, j + b, 2.2, 0, TAU); x.fill(); }
    for (let i = 0; i < 70; i++) { const gx = r() * W, gy = r() * H, g = x.createRadialGradient(gx, gy, 0, gx, gy, 12 + r() * 40); g.addColorStop(0, "rgba(40,32,24,.16)"); g.addColorStop(1, "rgba(40,32,24,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    x.strokeStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 40; i++) { const sx = r() * W, sy = r() * H; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + (r() - .5) * 60, sy + (r() - .5) * 8); x.stroke(); } });
  K.padT.wrapS = K.padT.wrapT = TH.RepeatWrapping; K.padT.encoding = TH.sRGBEncoding; K.padT.anisotropy = texAniso();
  K.topM = new TH.MeshStandardMaterial({ map: K.padT, bumpMap: K.padT, bumpScale: .02, vertexColors: true, roughness: .62, metalness: .45, envMapIntensity: .7 }); K.topM.userData.nometal = 1;
  K.lat = texCanvas(64, 128, (x, W, H) => { x.clearRect(0, 0, W, H); x.strokeStyle = "#e2ad38"; x.lineWidth = 6; x.strokeRect(3, -4, W - 6, H + 8); x.lineWidth = 4; for (let y = 0; y < H; y += 64) { x.beginPath(); x.moveTo(4, y); x.lineTo(W - 4, y + 32); x.lineTo(4, y + 64); x.stroke(); x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
    x.fillStyle = "rgba(60,40,10,.35)"; for (let i = 0; i < 90; i++) x.fillRect(Math.random() * W, Math.random() * H, 2, 2); });
  K.lat.wrapS = K.lat.wrapT = TH.RepeatWrapping; K.lat.encoding = TH.sRGBEncoding;
  K.latM = new TH.MeshStandardMaterial({ map: K.lat, alphaTest: .5, side: TH.DoubleSide, roughness: .5, metalness: .5 });
  K.flow = texCanvas(16, 128, (x, W, H) => { x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(0, 0, W, H); for (let i = 0; i < 2; i++) { const g = x.createLinearGradient(0, i * 64, 0, i * 64 + 64); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(.5, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,.35)"); x.fillStyle = g; x.fillRect(0, i * 64, W, 64); } });
  K.flow.wrapS = K.flow.wrapT = TH.RepeatWrapping;
  K.flowM = new TH.MeshBasicMaterial({ map: K.flow, vertexColors: true, toneMapped: false });
  K.trimM = new TH.MeshBasicMaterial({ toneMapped: false }); K.lampM = new TH.MeshBasicMaterial({ color: 0xffe2b8, toneMapped: false }); K.beaconM = new TH.MeshBasicMaterial({ color: 0xc83a2c, toneMapped: false });
  K.fogT = texCanvas(256, 256, (x, W, H) => { const r = rnd(77); x.clearRect(0, 0, W, H); for (let i = 0; i < 70; i++) { const cx = r() * W, cy = r() * H, rr = 18 + r() * 60, a = .1 + r() * .18;
      for (const [ox, oy] of [[0, 0], [W, 0], [-W, 0], [0, H], [0, -H]]) { const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rr); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); } } });
  K.fogT.wrapS = K.fogT.wrapT = TH.RepeatWrapping;
  return (BV.K = K); }
/* one flat or upright quad into P/N/U arrays, wound to face n */
function bvQuad(A, a, b, c, d, n, ua, ub, uc, ud, col) { const cr = (p, q, r) => { const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; return (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2]; };
  const tri = (p, q, r, tp, tq, tr) => { if (cr(p, q, r) < 0) { [q, r] = [r, q]; [tq, tr] = [tr, tq]; } for (const [v, t] of [[p, tp], [q, tq], [r, tr]]) { A.P.push(v[0], v[1], v[2]); A.N.push(n[0], n[1], n[2]); A.U.push(t[0], t[1]); if (A.C) A.C.push(col[0], col[1], col[2]); } };
  tri(a, b, c, ua, ub, uc); tri(a, c, d, ua, uc, ud); }
function bvGeo(A) { const g = new TH.BufferGeometry(); g.setAttribute("position", new TH.Float32BufferAttribute(A.P, 3)); g.setAttribute("normal", new TH.Float32BufferAttribute(A.N, 3)); g.setAttribute("uv", new TH.Float32BufferAttribute(A.U, 2)); if (A.C) g.setAttribute("color", new TH.Float32BufferAttribute(A.C, 3)); g.computeBoundingSphere(); return g; }
/* a cylinder from a to b (world points), its uv v running along it in world units from v0 */
function bvTube(a, b, r, seg, v0) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || .001, g = new TH.CylinderGeometry(r, r, L, seg || 8, 1, true), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, (v0 || 0) + (1 - uv.getY(i)) * L);
  const q = new TH.Quaternion().setFromUnitVectors(new TH.Vector3(0, 1, 0), new TH.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()), m = new TH.Matrix4().compose(new TH.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), q, new TH.Vector3(1, 1, 1));
  g.applyMatrix4(m); return g.index ? g.toNonIndexed() : g; }
/* conduits from producers to stores and the hub, [from, to, colour, kind] */
const BV_LINKS = [["fusion", "metalMine", [1, .86, .5]], ["fusion", "crystalMine", [1, .86, .5]], ["metalMine", "metalStore", [1, .6, .3]], ["crystalMine", "crystalStore", [.45, .78, 1]], ["gasSynth", "gasTank", [.45, 1, .7]],
  ["solar", "@hq", [1, .9, .5]], ["gasTank", "@hq", [.45, 1, .7]], ["gasTank", "shipyard", [.45, 1, .7]], ["shipyard", "flagDock", [.5, .85, 1]], ["robotics", "shipyard", [.5, .85, 1]], ["robotics", "@hq", [.5, .85, 1]],
  ["radar", "lab", [.55, 1, .8]], ["lab", "nanite", [.55, 1, .8]], ["nanite", "@hq", [.55, 1, .8]], ["fortress", "phalanx", [1, .5, .45]], ["jumpGate", "repairYard", [.5, .85, 1]], ["lunarBase", "robotics", [.5, .85, 1]], ["terraformer", "lab", [.55, 1, .8]]];
const BV_ROUTES = [["metalMine", "metalStore"], ["crystalMine", "crystalStore"], ["gasSynth", "gasTank"], ["metalStore", "shipyard"], ["crystalStore", "lab"], ["gasTank", "flagDock"], ["robotics", "shipyard"], ["lunarBase", "flagDock"], ["repairYard", "shipyard"], ["allyDepot", "@hq"], ["terraformer", "lab"], ["metalStore", "fortress"]];
const bvEnd = k => k === "@hq" ? { cx: 0, cz: 0, h: 0, x0: GRID_X[1] + BV.SW, x1: GRID_X[2] - BV.SW, z0: GRID_Z[1] + BV.SW, z1: GRID_Z[2] - BV.SW, r: 3.3 } : BV.pads[k];
function bvBuild(W, bt) {
  const K = bvKit(), C = colMats(), g = new TH.Group(); g.name = "bv1290"; const dm = new TH.Object3D(), col = new TH.Color(), lite = MOBILE || FX_LITE();
  const pads = bt.keys.map(k => BV.pads[k]).filter(Boolean); if (bt.ships > 0 || bt.key === "home") pads.push(BV.pads["@field"]); BV.on = pads;
  /* pads: tops (district-tinted plating) and their rock retaining walls */
  const T = { P: [], N: [], U: [], C: [] }, S2 = { P: [], N: [], U: [] }, us = 1 / 6, ws = 1 / 3;
  for (const p of pads) { const h = p.h, t = BV_D[p.d].c, tc = [.86 + t[0] / 255 * .14, .86 + t[1] / 255 * .14, .86 + t[2] / 255 * .14];
    bvQuad(T, [p.x0, h, p.z0], [p.x1, h, p.z0], [p.x1, h, p.z1], [p.x0, h, p.z1], [0, 1, 0], [p.x0 * us, p.z0 * us], [p.x1 * us, p.z0 * us], [p.x1 * us, p.z1 * us], [p.x0 * us, p.z1 * us], tc);
    const y0 = -.03; for (const [a, b, n] of [[[p.x0, p.z0], [p.x1, p.z0], [0, 0, -1]], [[p.x1, p.z0], [p.x1, p.z1], [1, 0, 0]], [[p.x1, p.z1], [p.x0, p.z1], [0, 0, 1]], [[p.x0, p.z1], [p.x0, p.z0], [-1, 0, 0]]]) {
      const ua = (a[0] + a[1]) * ws, ub = ua + Math.hypot(b[0] - a[0], b[1] - a[1]) * ws; bvQuad(S2, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], n, [ua, y0 * ws], [ub, y0 * ws], [ub, h * ws], [ua, h * ws]); } }
  const top = new TH.Mesh(bvGeo(T), K.topM); top.receiveShadow = true; top.castShadow = true; g.add(top);
  const wall = new TH.Mesh(bvGeo(S2), W.rockM); wall.receiveShadow = true; wall.castShadow = true; g.add(wall);
  /* stairs from each pad down to its road (five steps, one instanced mesh) */
  const stG = mergeGeos([0, 1, 2, 3, 4].map(s => new TH.BoxGeometry(1, (5 - s) / 5, 1 / 5).translate(0, (5 - s) / 10, (s + .5) / 5)).map(q => q.index ? q.toNonIndexed() : q));
  const stairs = new TH.InstancedMesh(stG, C.dark, Math.max(1, pads.length)); let ns = 0;
  for (const p of pads) { if (p.k[0] === "@") continue; const e = p.e; dm.position.set(e.edge[0], 0, e.edge[1]); dm.rotation.set(0, Math.atan2(e.out[0], e.out[1]), 0); dm.scale.set(BV.STW, p.h, BV.SL); dm.updateMatrix(); stairs.setMatrixAt(ns++, dm.matrix); }
  stairs.count = ns; stairs.castShadow = stairs.receiveShadow = true; g.add(stairs);
  /* trim lights along every pad's edge in its district's colour, and a lamp at each corner with its pool of light */
  const unit = new TH.BoxGeometry(1, 1, 1), trim = new TH.InstancedMesh(unit, K.trimM, pads.length * 4), cnr = [];
  pads.forEach((p, i) => { const c = BV_D[p.d].c, ed = [[(p.x0 + p.x1) / 2, p.z0, p.x1 - p.x0, 0], [(p.x0 + p.x1) / 2, p.z1, p.x1 - p.x0, 0], [p.x0, (p.z0 + p.z1) / 2, p.z1 - p.z0, 1], [p.x1, (p.z0 + p.z1) / 2, p.z1 - p.z0, 1]];
    ed.forEach(([x, z, L, r], q) => { dm.position.set(x, p.h + .02, z); dm.rotation.set(0, r ? Math.PI / 2 : 0, 0); dm.scale.set(L, .05, .08); dm.updateMatrix(); trim.setMatrixAt(i * 4 + q, dm.matrix); trim.setColorAt(i * 4 + q, col.setRGB(c[0] / 255, c[1] / 255, c[2] / 255)); });
    for (const [x, z] of [[p.x0 + .3, p.z0 + .3], [p.x1 - .3, p.z0 + .3], [p.x1 - .3, p.z1 - .3], [p.x0 + .3, p.z1 - .3]]) cnr.push([x, p.h, z]); });
  trim.instanceColor.needsUpdate = true; g.add(trim);
  const post = new TH.InstancedMesh(new TH.CylinderGeometry(.035, .05, .6, 6).translate(0, .3, 0), roadKit().postM, cnr.length), head = new TH.InstancedMesh(new TH.BoxGeometry(.16, .06, .16).translate(0, .62, 0), K.lampM, cnr.length), pool = new TH.InstancedMesh(POOL_G(), poolMat("255,210,150"), cnr.length);
  cnr.forEach(([x, y, z], i) => { dm.rotation.set(0, 0, 0); dm.position.set(x, y, z); dm.scale.setScalar(1); dm.updateMatrix(); post.setMatrixAt(i, dm.matrix); head.setMatrixAt(i, dm.matrix); dm.position.y = y + .025; dm.scale.setScalar(1.5); dm.updateMatrix(); pool.setMatrixAt(i, dm.matrix); });
  pool.renderOrder = 2; post.castShadow = true; g.add(post, head, pool);
  /* parts gained with the eras */
  const parts = bvParts(bt); W.bvParts = parts; const byKind = {}; for (const q of parts) (byKind[q.kind === "annex2" ? "annex" : q.kind] = byKind[q.kind === "annex2" ? "annex" : q.kind] || []).push(q);
  const nx = q => q.index ? q.toNonIndexed() : q, inst = (geo, mat, list, sc) => { if (!list || !list.length) return; const m = new TH.InstancedMesh(geo, mat, list.length); list.forEach((q, i) => { dm.position.set(q.x, q.y, q.z); dm.rotation.set(0, q.yaw, 0); dm.scale.setScalar(sc ? sc(q) : 1); dm.updateMatrix(); m.setMatrixAt(i, dm.matrix); }); m.castShadow = m.receiveShadow = true; g.add(m); };
  const aSc = q => q.kind === "annex2" ? 1.3 : 1;
  inst(mergeGeos([new TH.BoxGeometry(1.25, .8, 1).translate(0, .4, 0), new TH.BoxGeometry(1.35, .08, 1.1).translate(0, .84, 0), new TH.BoxGeometry(.5, .3, .4).translate(.25, 1.02, -.1)].map(nx)), C.steel, byKind.annex, aSc);
  inst(mergeGeos([new TH.PlaneGeometry(1.05, .16).translate(0, .55, .505), new TH.PlaneGeometry(.8, .16).rotateY(Math.PI / 2).translate(.63, .55, 0)].map(nx)), C.windows, byKind.annex, aSc);
  inst(mergeGeos([-1, 1].flatMap(s => [new TH.CylinderGeometry(.3, .3, 1, 14).translate(s * .36, .6, 0), new TH.SphereGeometry(.3, 14, 7, 0, TAU, 0, Math.PI / 2).translate(s * .36, 1.1, 0), new TH.CylinderGeometry(.34, .34, .1, 14).translate(s * .36, .1, 0)]).concat([new TH.BoxGeometry(.5, .07, .07).translate(0, .85, 0)]).map(nx)), C.light, byKind.tanks);
  inst(mergeGeos([new TH.BoxGeometry(.5, .14, .5).translate(0, .07, 0), new TH.CylinderGeometry(.05, .07, 2.7, 6).translate(0, 1.4, 0), ...[.9, 1.6, 2.3].map(y => new TH.BoxGeometry(.5, .035, .035).translate(0, y, 0))].map(nx)), C.dark, byKind.mast);
  inst(mergeGeos([new TH.SphereGeometry(.55, 16, 6, 0, TAU, 0, Math.PI * .32).rotateX(-1.0).translate(0, 2.35, .12), new TH.ConeGeometry(.05, .45, 6).rotateX(.55).translate(0, 2.55, .38)].map(nx)), C.light, byKind.mast);
  if (byKind.mast) { const bm = new TH.InstancedMesh(new TH.SphereGeometry(.07, 8, 6).translate(0, 2.8, 0), K.beaconM, byKind.mast.length); byKind.mast.forEach((q, i) => { dm.position.set(q.x, q.y, q.z); dm.rotation.set(0, q.yaw, 0); dm.scale.setScalar(1); dm.updateMatrix(); bm.setMatrixAt(i, dm.matrix); }); g.add(bm); }
  /* conduits: an armoured pipe from building to building, over a pipe bridge across the road, its glowing core flowing toward the store */
  const PG = [], GG = [], SG = []; for (const [a, b, rgb] of BV_LINKS) { const A = bvEnd(a), Bq = bvEnd(b); if (!A || !Bq) continue; const La = a[0] === "@" ? 1 : bt.lv(a), Lb = b[0] === "@" ? 1 : bt.lv(b); if (!La || !Lb || (a[0] !== "@" && !BV.on.includes(A)) || (b[0] !== "@" && !BV.on.includes(Bq))) continue;
    const dx = Bq.cx - A.cx, dz = Bq.cz - A.cz, ax = Math.abs(dx) > Math.abs(dz), ux = ax ? Math.sign(dx) : 0, uz = ax ? 0 : Math.sign(dz), side = .9, ox = -uz * side, oz = ux * side;
    const ra = a[0] === "@" ? 3.3 : bvRad(a, La) + .25, rb = b[0] === "@" ? 3.3 : bvRad(b, Lb) + .25, ea = ax ? (ux > 0 ? A.x1 : A.x0) : (uz > 0 ? A.z1 : A.z0), eb = ax ? (ux > 0 ? Bq.x0 : Bq.x1) : (uz > 0 ? Bq.z0 : Bq.z1);
    const cA = ax ? [A.cx, A.cz + oz] : [A.cx + ox, A.cz], cB = ax ? [Bq.cx, A.cz + oz] : [A.cx + ox, Bq.cz]; if (ax ? (Bq.cz + oz < Bq.z0 || Bq.cz + oz > Bq.z1 || A.cz + oz < Bq.z0 || A.cz + oz > Bq.z1) : (A.cx + ox < Bq.x0 || A.cx + ox > Bq.x1)) continue;
    const at = s => ax ? [s, cA[1]] : [cA[0], s], ya = A.h + .45, yb = Bq.h + .45, yB = Math.max(A.h, Bq.h) + 1.35, sA = (ax ? A.cx : A.cz) + (ax ? ux : uz) * ra, sB = (ax ? Bq.cx : Bq.cz) - (ax ? ux : uz) * rb, dir = ax ? ux : uz;
    if ((sB - sA) * dir < 3) continue;
    const pts = [[...at(sA), ya], [...at(ea - dir * .35), ya], [...at(ea + dir * .45), yB], [...at(eb - dir * .45), yB], [...at(eb + dir * .35), yb], [...at(sB), yb]].map(([x, z, y]) => [x, y, z]);
    const lv = Math.min(1, ((a[0] === "@" ? Lb : La) || 1) / 30), cc = [rgb[0] * (.45 + .55 * lv), rgb[1] * (.45 + .55 * lv), rgb[2] * (.45 + .55 * lv)]; let v = 0;
    for (let q = 1; q < pts.length; q++) { PG.push(bvTube(pts[q - 1], pts[q], .14, 10, v)); const gt = bvTube([pts[q - 1][0], pts[q - 1][1] + .13, pts[q - 1][2]], [pts[q][0], pts[q][1] + .13, pts[q][2]], .055, 6, v); const n = gt.attributes.position.count, ca = new Float32Array(n * 3); for (let i = 0; i < n; i++) ca.set(cc, i * 3); gt.setAttribute("color", new TH.BufferAttribute(ca, 3)); GG.push(gt); v += Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1], pts[q][2] - pts[q - 1][2]); }
    for (const q of [1, 2, 3, 4]) { const [x, y, z] = pts[q], gy = q === 2 || q === 3 ? 0 : (q === 1 ? A.h : Bq.h); SG.push(nx(new TH.BoxGeometry(.18, y - gy, .18).translate(x, (y + gy) / 2, z))); if (q === 2 || q === 3) SG.push(nx(new TH.BoxGeometry(.5, .1, .5).translate(x, .05, z))); } }
  if (PG.length) { const pm = new TH.Mesh(mergeGeos(PG), C.dark); pm.castShadow = true; g.add(pm); const sm = new TH.Mesh(mergeGeos(SG), roadKit().postM); sm.castShadow = true; g.add(sm);
    let n = 0; for (const q of GG) n += q.attributes.position.count; const Pp = new Float32Array(n * 3), Nn = new Float32Array(n * 3), Uu = new Float32Array(n * 2), Cc = new Float32Array(n * 3); let o = 0;
    for (const q of GG) { const c = q.attributes.position.count; Pp.set(q.attributes.position.array, o * 3); Nn.set(q.attributes.normal.array, o * 3); Uu.set(q.attributes.uv.array, o * 2); Cc.set(q.attributes.color.array, o * 3); o += c; }
    const gg = new TH.BufferGeometry(); gg.setAttribute("position", new TH.BufferAttribute(Pp, 3)); gg.setAttribute("normal", new TH.BufferAttribute(Nn, 3)); gg.setAttribute("uv", new TH.BufferAttribute(Uu, 2)); gg.setAttribute("color", new TH.BufferAttribute(Cc, 3)); gg.computeBoundingSphere(); g.add(new TH.Mesh(gg, K.flowM)); }
  [...PG, ...SG, ...GG].forEach(q => q.dispose());
  /* cargo drones on routes between the buildings that are built */
  const nD = WEAK ? 3 : lite ? 6 : 10, routes = BV_ROUTES.filter(([a, b]) => (a[0] === "@" || (bt.lv(a) && BV.on.includes(BV.pads[a]))) && (b[0] === "@" || (bt.lv(b) && BV.on.includes(BV.pads[b])))).slice(0, nD);
  if (routes.length) { const r = rnd(hash(bt.key) + 1290), n = routes.length;
    const body = new TH.InstancedMesh(mergeGeos([new TH.BoxGeometry(.52, .13, .34), new TH.BoxGeometry(.3, .08, .26).translate(.05, .1, 0), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].flatMap(([a, b]) => [new TH.BoxGeometry(.32, .03, .04).rotateY(a * b * .6).translate(a * .22, .03, b * .17), new TH.CylinderGeometry(.06, .06, .06, 8).translate(a * .34, .05, b * .26)]), ...[-1, 1].map(s => new TH.BoxGeometry(.44, .03, .03).translate(0, -.14, s * .14))].map(nx)), C.light, n);
    const rot = new TH.InstancedMesh(mergeGeos([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => nx(new TH.CircleGeometry(.15, 14).rotateX(-Math.PI / 2).translate(a * .34, .09, b * .26)))), new TH.MeshStandardMaterial({ map: K.lat, color: 0x2a3036, transparent: true, opacity: .55, depthWrite: false, side: TH.DoubleSide }), n);
    const ribT = texCanvas(64, 32, (x, W2, H2) => { x.fillStyle = "#c8ccd0"; x.fillRect(0, 0, W2, H2); x.fillStyle = "rgba(0,0,0,.28)"; for (let i = 2; i < W2; i += 6) x.fillRect(i, 2, 2, H2 - 4); x.strokeStyle = "rgba(0,0,0,.5)"; x.strokeRect(1, 1, W2 - 2, H2 - 2); }); ribT.encoding = TH.sRGBEncoding;
    const pod = new TH.InstancedMesh(new TH.BoxGeometry(.4, .2, .26).translate(0, -.2, 0), new TH.MeshStandardMaterial({ map: ribT, roughness: .55, metalness: .45 }), n);
    const nav = new TH.InstancedMesh(new TH.SphereGeometry(.035, 6, 4), new TH.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), n * 2), shd = new TH.InstancedMesh(W.aoGeo || (aoDecal(W, 1), W.aoGeo), W.aoMat, n);
    for (let i = 0; i < n; i++) { pod.setColorAt(i, col.set(["#e07a2a", "#3a6a9a", "#8a929a", "#e2a426", "#e8ecef"][i % 5]).convertSRGBToLinear()); nav.setColorAt(i * 2, col.setHex(0xe8f4ff)); nav.setColorAt(i * 2 + 1, col.setHex(0xff5a46)); }
    pod.instanceColor.needsUpdate = true; nav.instanceColor.needsUpdate = true; for (const m of [body, rot, pod, nav, shd]) { m.frustumCulled = false; m.instanceMatrix.setUsage(TH.DynamicDrawUsage); g.add(m); } body.castShadow = pod.castShadow = true; shd.renderOrder = 1;
    W.bvDr = { body, rot, pod, nav, shd, list: routes.map(([a, b], i) => { const A = bvEnd(a), Bq = bvEnd(b), dx = Bq.cx - A.cx, dz = Bq.cz - A.cz, L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L;
      const ra = a[0] === "@" ? 3.6 : bvRad(a, bt.lv(a)) + .9, rb = b[0] === "@" ? 3.6 : bvRad(b, bt.lv(b)) + .9; return { a: [A.cx + ux * ra, A.h + 3.4 + (i % 3) * .3, A.cz + uz * ra], b: [Bq.cx - ux * rb, Bq.h + 3.4 + (i % 3) * .3, Bq.cz - uz * rb], cruise: 6.2 + (i % 4) * .55, ph: r() * 40, sp: .75 + r() * .2 }; }) }; }
  else W.bvDr = null;
  return g; }
/* the static scenery added once per base: low fog in the canyon round the mesa, two layers drifting at their own pace */
function bvEnv(W) { if (W.bvEnv) return; const K = bvKit(), lay = (y, inner, outer, rep, op) => { const t = K.fogT.clone(); t.needsUpdate = true; t.repeat.set(rep, rep); const m = new TH.Mesh(new TH.RingGeometry(inner, outer, 72, 1), new TH.MeshBasicMaterial({ map: t, transparent: true, opacity: op, depthWrite: false, color: 0xd8e0e8 }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = 1; m.userData.op = op; m.userData.y = y; W.scene.add(m); return m; };
  W.bvEnv = WEAK ? [lay(-3.4, 30, 100, 5, .75)] : [lay(-3.2, 30, 105, 5, .72), lay(-6.4, 30, 120, 3.4, .6)]; }
/* the tower crane over a building being upgraded */
function bvCrane(W, k) { const K = bvKit(), C = colMats(), p = BV.pads[k], g = new TH.Group(), H = 7.2, J = 6.2; if (!p) return null;
  const latBox = (w, h, d, rx, ry) => { const b = new TH.BoxGeometry(w, h, d), uv = b.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (rx || 1), uv.getY(i) * (ry || 1)); return b; };
  const cand = [[p.x0 + .95, p.cz, -1, 0], [p.cx, p.z0 + .95, 0, -1]].filter(c => !(c[2] === p.e.out[0] && c[3] === p.e.out[1])).sort((a, b) => Math.hypot(b[0] - p.cx, b[1] - p.cz) - Math.hypot(a[0] - p.cx, a[1] - p.cz)), bx = cand[0][0], bz = cand[0][1]; g.position.set(bx, p.h, bz); /* on a back edge, clear of the stair */
  g.add(cbox(1.1, .35, 1.1, C.dark, 0, 0, 0)); const mast = new TH.Mesh(latBox(.5, H, .5, 1, H / 1.1), K.latM); mast.position.y = .35 + H / 2; mast.castShadow = true; g.add(mast);
  const slew = new TH.Group(); slew.position.y = .35 + H; g.add(slew); const aim = Math.atan2(-(p.cz - bz), p.cx - bx); slew.userData.a0 = aim; slew.rotation.y = aim;
  const jib = new TH.Mesh(latBox(J, .42, .42, J / 1.1, 1), K.latM); jib.position.set(J / 2 - .2, .25, 0); jib.castShadow = true; slew.add(jib);
  const cj = new TH.Mesh(latBox(2.4, .4, .5, 2.2, 1), K.latM); cj.position.set(-1.4, .25, 0); slew.add(cj);
  const cw = cbox(.8, .7, .7, C.deep, -2.2, -.25, 0); slew.add(cw); const cab = cbox(.55, .5, .5, C.steel, .45, -.55, .42); slew.add(cab); const win = cbox(.02, .22, .4, C.windows, .73, -.32, .42); slew.add(win);
  const peak = new TH.Mesh(latBox(.3, 1.3, .3, 1, 1.2), K.latM); peak.position.y = .9; slew.add(peak); const tip = new TH.Mesh(new TH.SphereGeometry(.07, 8, 6), K.beaconM); tip.position.set(J - .25, .5, 0); slew.add(tip);
  const trol = new TH.Group(); slew.add(trol); trol.add(cbox(.4, .14, .46, C.dark, 0, -.05, 0)); const cable = new TH.Mesh(new TH.CylinderGeometry(.012, .012, 1, 4).translate(0, -.5, 0), C.deep); trol.add(cable);
  const hook = new TH.Group(); trol.add(hook); hook.add(cbox(.18, .22, .14, C.red, 0, -.22, 0)); const load = cbox(.9, .42, .42, C.light, 0, -.85, 0); hook.add(load);
  g.userData = { slew, trol, cable, hook, J }; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
function bvTick(W, bt, t) {
  bvEnv(W); const T = reduced ? 0 : t, dn = DN_NIGHT || 0;
  const key = bt.key + "|" + bt.keys.map(k => bt.lv(k) ? (eraOf(bt.lv(k), k) + 1) + "." + Math.min(6, Math.floor(bt.lv(k) / 5)) : 0).join("") + "|" + facOf() + "|" + (bt.ships > 0 ? 1 : 0) + "|" + (W.curType || "");
  if (W.bvKey !== key) { if (W.bvG) { W.scene.remove(W.bvG); W.bvG.traverse(o => { if (o.isMesh && o.geometry && o.geometry !== POOL_G() && o.geometry !== W.aoGeo) o.geometry.dispose(); }); } W.bvG = bvBuild(W, bt); W.scene.add(W.bvG); W.bvKey = key; W.renderer.shadowMap.needsUpdate = true; W.fpObs = null; W.fpSig = null; }
  const K = bvKit(); K.trimM.color.setScalar(.42 + .5 * dn); K.lampM.color.setRGB(.55 + .45 * dn, .5 + .4 * dn, .42 + .3 * dn); K.flow.offset.y = -(T * .00012) % 1;
  for (const m of W.bvEnv || []) { const f = m.userData.y < -5 ? .3 : .15; m.position.set(W.v.tx * f, m.userData.y, W.v.tz * f); m.material.map.offset.x = (T * .0000035 * (f > .2 ? -1 : 1)) % 1; m.material.map.offset.y = (T * .0000021) % 1; m.material.opacity = m.userData.op * (1 - .35 * dn); m.material.color.setRGB(.85 - .5 * dn, .88 - .48 * dn, .92 - .4 * dn); }
  /* the crane comes and goes with the upgrade */
  const busyK = bt.keys.find(k => bt.busy(k) && BV.pads[k]) || null; if ((W.bvCrK || null) !== busyK) { if (W.bvCr) W.scene.remove(W.bvCr); W.bvCr = busyK ? bvCrane(W, busyK) : null; if (W.bvCr) W.scene.add(W.bvCr); W.bvCrK = busyK; W.renderer.shadowMap.needsUpdate = true; }
  if (W.bvCr && !reduced) { const u = W.bvCr.userData; u.slew.rotation.y = u.slew.userData.a0 + .55 * Math.sin(T * .00011); const tr = 2.2 + 1.9 * (.5 + .5 * Math.sin(T * .00016 + 1)); u.trol.position.x = tr; const dp = 1.6 + 2.6 * (.5 + .5 * Math.sin(T * .00021)); u.cable.scale.y = dp; u.hook.position.y = -dp; }
  /* cargo drones: hold, climb, cruise, settle, hold, and back */
  const D = W.bvDr; if (D && !reduced) { const P = BV.P || (BV.P = { m: new TH.Matrix4(), q: new TH.Quaternion(), v: new TH.Vector3(), s: new TH.Vector3(1, 1, 1), up: new TH.Vector3(0, 1, 0), o: new TH.Matrix4(), l: new TH.Matrix4() });
    D.list.forEach((d, i) => { const dx = d.b[0] - d.a[0], dz = d.b[2] - d.a[2], L = Math.hypot(dx, dz) || 1, fly = L / d.sp, hold = 7, cyc = 2 * (fly + hold), q = ((T / 1000 + d.ph) % cyc + cyc) % cyc;
      let s, back = false; if (q < hold) s = 0; else if (q < hold + fly) s = (q - hold) / fly; else if (q < 2 * hold + fly) s = 1; else { s = 1 - (q - 2 * hold - fly) / fly; back = true; }
      const e = s * s * (3 - 2 * s), from = d.a, to = d.b, x = from[0] + dx * e, z = from[2] + dz * e, yb = from[1] + (to[1] - from[1]) * e, y = yb + (d.cruise - yb) * Math.sin(Math.PI * e) + Math.sin(T * .0011 + i) * .05;
      const yaw = Math.atan2(back ? -dx : dx, back ? -dz : dz) - Math.PI / 2, tilt = (s > 0 && s < 1 ? .12 : 0) * Math.sin(Math.PI * e);
      P.q.setFromEuler(new TH.Euler(0, yaw, -tilt, "YXZ")); P.v.set(x, y, z); P.s.setScalar(1.25); P.m.compose(P.v, P.q, P.s); D.body.setMatrixAt(i, P.m); D.rot.setMatrixAt(i, P.m); D.pod.setMatrixAt(i, P.m);
      for (const [n, fx] of [[0, .27], [1, -.27]]) { P.l.makeTranslation(fx, 0, 0); P.o.multiplyMatrices(P.m, P.l); D.nav.setMatrixAt(i * 2 + n, P.o); }
      const gy = bvY(x, z) + .03, sh = clamp(1.1 - (y - gy) * .06, .45, 1); P.q.identity(); P.v.set(x, gy, z); P.s.set(sh, 1, sh); P.o.compose(P.v, P.q, P.s); D.shd.setMatrixAt(i, P.o); });
    for (const m of [D.body, D.rot, D.pod, D.nav, D.shd]) m.instanceMatrix.needsUpdate = true; }
}
/* the docked ships move onto the landing field in the Defence district, three to a row */
function bvDock(g) { const p = BV.pads["@field"]; if (!p) return g; for (const c of g.children) { const i = Math.round((c.position.x + 8) / 2); if (Math.abs(c.position.z - 13.6) > .01) continue; const col = i % 3, row = Math.floor(i / 3) % 3;
    c.position.x = p.cx + (col - 1) * 2.3; c.position.z = p.cz + (row - 1) * 2.2; c.position.y += p.h; } return g; }
/* plaques: name and level, only when zoomed in, on the selected building, on an upgrade (with progress) and on the Academy's building */
function bvLabels(W, bt, ctx, w, h, t) {
  const V = BV.v || (BV.v = new TH.Vector3()), TT = now(), hits = [], prj = (x, y, z) => { V.set(x, y, z).project(W.cam); return [(V.x * .5 + .5) * w, (-V.y * .5 + .5) * h]; };
  const ppu = w / (W.cam.right - W.cam.left), zoomed = W.v.zoom >= BV.LBZ, tut = tutOn(), want0 = tut ? tutBld() : null, list = [];
  W.hitR = clamp(ppu * 2.1, 40, 96);
  for (const k of bt.keys) { const L = bt.lv(k), bq = bt.busy(k), busy = !!bq, [x, z] = BPOS[k], hk = bvH(k), want = want0 === k; if (!L && !busy && tut && !want) continue; /* v334 during the Academy only the empty plot the step needs */
    const base = prj(x, hk + .5, z), mid = prj(x, hk + 2.2, z), top = prj(x, hk + (L ? 3.4 + Math.min(L, 25) * .06 : 2.6), z); hits.push({ k, x: base[0], y: base[1], tx: mid[0], ty: mid[1] });
    const pri = want ? 4 : busy ? 3 : W.sel === k ? 2 : 1; if (pri === 1 && !zoomed && L) continue;
    list.push({ k, L, bq, busy, want, pri, sx: top[0], sy: top[1] }); }
  if (BV.on.length && !zoomed && !tut) { /* the districts' names, faint, when you're looking at the whole base */
    const agg = {}; for (const p of BV.on) { if (p.k[0] === "@") continue; const a = agg[p.d] || (agg[p.d] = [0, 0, 0, 0]); a[0] += p.cx; a[1] += p.cz; a[2] += p.h; a[3]++; }
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "700 9px Oxanium, sans-serif";
    for (const d in agg) { const a = agg[d], [sx, sy] = prj(a[0] / a[3], a[2] / a[3], a[1] / a[3]); if (sx < 30 || sx > w - 30 || sy < 40 || sy > h - 40) continue; const c = BV_D[d].c, txt = BV_D[d].n.toUpperCase().split("").join("\u200a"), tw = ctx.measureText(txt).width;
      ctx.fillStyle = "rgba(4,10,16,.5)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(sx - tw / 2 - 8, sy - 8, tw + 16, 16, 3) : ctx.rect(sx - tw / 2 - 8, sy - 8, tw + 16, 16); ctx.fill();
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},.9)`; ctx.fillRect(sx - tw / 2 - 8, sy + 7, tw + 16, 1.5); ctx.fillStyle = "rgba(226,236,242,.82)"; ctx.fillText(txt, sx, sy + .5); } }
  list.sort((a, b) => b.pri - a.pri || a.sy - b.sy); const placed = [];
  for (const it of list) { const { k, L, bq, busy, want } = it, nm = B[k].n, d = BV.pads[k] ? BV_D[BV.pads[k].d].c : [85, 214, 232];
    const txt = busy ? `${nm} → Lv.${bq.lvl} · ${ftime(bq.e - TT)}` : want ? (L ? `Tap ${nm} to upgrade` : `＋ Tap to build ${nm}`) : L ? nm : (zoomed ? `＋ ${nm}` : "＋");
    ctx.font = `600 ${zoomed ? 11 : 10}px Oxanium, sans-serif`; const lv = !busy && !want && L ? String(L) : "", lw = lv ? ctx.measureText(lv).width + 10 : 0, tw = ctx.measureText(txt).width + (txt === "＋" ? 10 : 14) + lw, th = 17 + (busy ? 4 : 0);
    if (it.pri < 3 && (it.sx - tw / 2 < 4 || it.sx + tw / 2 > w - 4 || it.sy < 12 || it.sy > h - 12)) continue; /* never a plaque cut off at the edge */ const x0 = clamp(it.sx - tw / 2, 4, Math.max(4, w - tw - 4)), y0 = clamp(it.sy - th / 2, 4, h - th - 4), rc = [x0 - 2, y0 - 2, tw + 4, th + 4]; if (it.pri < 3 && placed.some(r => rc[0] < r[0] + r[2] && rc[0] + rc[2] > r[0] && rc[1] < r[1] + r[3] && rc[1] + rc[3] > r[1])) continue; placed.push(rc);
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0, y0, tw, th, 4) : ctx.rect(x0, y0, tw, th); ctx.fillStyle = want && !busy ? "rgba(255,196,84,.95)" : busy ? "rgba(48,30,8,.9)" : L ? "rgba(6,20,28,.84)" : "rgba(10,18,26,.74)"; ctx.fill();
    ctx.strokeStyle = want && !busy ? "#fff1c2" : busy ? "rgba(255,184,90,.85)" : L ? `rgba(${d[0]},${d[1]},${d[2]},.6)` : "rgba(160,190,205,.6)"; ctx.lineWidth = want ? 2 : 1; ctx.stroke();
    if (lv) { ctx.fillStyle = `rgba(${d[0]},${d[1]},${d[2]},.92)`; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0 + 2, y0 + 2, lw - 2, th - 4, 3) : ctx.rect(x0 + 2, y0 + 2, lw - 2, th - 4); ctx.fill(); ctx.fillStyle = "#06141c"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lv, x0 + 1 + lw / 2, y0 + th / 2 + .5); }
    ctx.fillStyle = want && !busy ? "#241503" : busy ? "#ffd59a" : L ? "#d6f3f8" : "#b8cad6"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x0 + lw + (tw - lw) / 2, y0 + (busy ? 8.5 : th / 2 + .5));
    if (busy) { const f = clamp((TT - (bq.s || TT)) / Math.max(1, bq.e - (bq.s || TT)), 0, 1), bw = tw - 12; ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(x0 + 6, y0 + th - 6, bw, 3); ctx.fillStyle = "#ffb85a"; ctx.fillRect(x0 + 6, y0 + th - 6, bw * f, 3); }
    ctx.textBaseline = "alphabetic"; }
  W.hits = hits; }
