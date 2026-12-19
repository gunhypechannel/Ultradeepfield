/* v1246 OUR WORLD BESIDE NHALIS (Empire Origins bridge). Nhalis has a neighbour: the world where Empire Origins is played, the
   world that watched Vesper Station fall and saw it come down on Nhalis instead. On the galaxy map, whenever Nhalis is shown,
   a smaller blue-green world turns beside it, with a small warm light for each Empire Origins ruler (counts only, from the
   Supabase function eo_world_lights; no names). Textured surface, slow turn, no flashes. */
const OW = { d: 16, r: 2.3, n: 0, at: 0, busy: false };
function owLights() { if (OW.busy || Date.now() - OW.at < 10 * 60e3) return; const C = window.UDF_SUPABASE; if (!C || !C.url || !C.anonKey || !navigator.onLine) return; OW.busy = true; OW.at = Date.now();
  fetch(C.url + "/rest/v1/rpc/eo_world_lights", { method: "POST", headers: { apikey: C.anonKey, Authorization: "Bearer " + C.anonKey, "Content-Type": "application/json" }, body: "{}" })
    .then(r => r.ok ? r.json() : null).then(j => { if (j) { const n = (j.shared | 0) + (j.solo | 0); if (n !== OW.n) { OW.n = n; OW.dirty = true; } } }).catch(() => {}).then(() => { OW.busy = false; }); }
function owTex() { const W = 512, H = 256, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); let s = 4271; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#1d4a6b"; g.fillRect(0, 0, W, H);
  const blob = (x, y, rad, col) => { for (const dx of [-W, 0, W]) { const G = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad); G.addColorStop(0, col); G.addColorStop(.45, col); G.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = G; g.fillRect(x + dx - rad, y - rad, rad * 2, rad * 2); } };
  for (let i = 0; i < 46; i++) { const x = r() * W, y = 40 + r() * (H - 80); for (let j = 0; j < 5; j++) blob(x + (r() - .5) * 60, y + (r() - .5) * 30, 10 + r() * 26, `rgba(${48 + r() * 30},${82 + r() * 30},${44 + r() * 20},.92)`); }
  for (let i = 0; i < 18; i++) blob(r() * W, 50 + r() * (H - 100), 8 + r() * 18, `rgba(${120 + r() * 30},${100 + r() * 25},${70 + r() * 20},.75)`);
  blob(W / 2, 0, 50, "rgba(235,240,245,.9)"); g.fillStyle = "rgba(235,240,245,.85)"; g.fillRect(0, 0, W, 12); g.fillRect(0, H - 12, W, 12);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < .5 ? "5,12,20" : "220,235,240"},${.04 + r() * .08})`; g.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(240,245,250,${.15 + r() * .25})`; g.lineWidth = 2 + r() * 5; g.beginPath(); const x = r() * W, y = r() * H; g.moveTo(x, y); g.bezierCurveTo(x + 30, y - 8, x + 60, y + 8, x + 90 + r() * 60, y + (r() - .5) * 10); g.stroke(); }
  const t = new TH.CanvasTexture(c); t.anisotropy = 4; return t; }
function buildOurWorld() { const g = new TH.Group(), m = new TH.Mesh(new TH.SphereGeometry(OW.r, 40, 28), new TH.MeshStandardMaterial({ map: owTex(), roughness: .85, metalness: 0 })); m.rotation.z = .35; g.add(m); g.userData.ball = m;
  const air = aetSprite(OW.r * 2.9, "rgba(120,180,255,1)", "owair"); air.material.opacity = .16; g.add(air); return g; }
function owCities(X) { const g = X.ow, b = g.userData.ball; if (g.userData.pts) { b.remove(g.userData.pts); g.userData.pts.geometry.dispose(); g.userData.pts.material.dispose(); g.userData.pts = null; } const n = Math.min(60, OW.n); if (!n) return;
  const P = new Float32Array(n * 3); let s = 9137; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * TAU, k = Math.sqrt(1 - u * u) * 1.01 * OW.r; P[i * 3] = Math.cos(a) * k; P[i * 3 + 1] = u * .8 * OW.r; P[i * 3 + 2] = Math.sin(a) * k; }
  const geo = new TH.BufferGeometry(); geo.setAttribute("position", new TH.BufferAttribute(P, 3));
  const pts = new TH.Points(geo, new TH.PointsMaterial({ size: .7, map: aetRadial("owcity", [[0, "rgba(255,214,140,1)"], [.35, "rgba(255,180,90,.5)"], [1, "rgba(0,0,0,0)"]]), transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }));
  b.add(pts); g.userData.pts = pts; }
function owTick(X, nh, t) { if (!X.ow) { X.ow = buildOurWorld(); X.grp.add(X.ow); OW.dirty = true; } owLights(); if (OW.dirty) { OW.dirty = false; owCities(X); }
  const a = 2.6 + t * .000004; X.ow.position.set(nh.x + Math.cos(a) * OW.d, nh.y + 1.5, nh.z + Math.sin(a) * OW.d); X.ow.userData.ball.rotation.y = t * .00004; }
