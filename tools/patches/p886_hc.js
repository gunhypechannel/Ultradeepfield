/* ---------- v886 the Choir sculpted after the owner's paintings (tools/sculpt/hc_*.py -> docs/art/hc/m/<class>.bin, with a gold glow
   layer <class>_g.bin): the Null Seeker, Eclipse Reaver, Void Lancer, Star Harvester, Pale Cantor and Star Eater. Each class loads its
   own file the first time it is built; until then (or if it fails) the code-built hull stands in. The pulsing gold fractures and the
   violet-gold sheen are drawn over the sculpts live, as over the code-built hulls. ---------- */
const HC_SC = { hcseek: { s: .55, eng: [[-.88, 0, 0, .09]] }, hcreav: { s: 1, eng: [[-1.1, 0, .3, .12], [-1.1, 0, -.3, .12]] }, hclanc: { s: .55, eng: [[-1.6, 0, 0, .14]] },
  hcharv: { s: .85, eng: [[-2.65, 0, 0, .13]] }, hccantor: { s: 1, eng: [] }, hceater: { s: .9, eng: [[-3.5, 0, .45, .16], [-3.5, 0, -.45, .16]] }, hcspire: { s: 1, eng: [] }, hcweave: { s: .85, eng: [[-.75, 0, 0, .08]] } }, HC_GEO = {};
function hcSculptLoad(k) { if (!HC_SC[k] || !TH || typeof fetch !== "function") return; const L = hcSculptLoad.L || (hcSculptLoad.L = {}); if (L[k]) return; L[k] = 1;
  sculptFetch("art/hc/m/", k, 1, (a, bg) => { HC_GEO[k + "_g"] = bg; HC_GEO[k] = a; hcSculptSwap(k); }); }
function hcSculptSwap(k) { try { if (STU && STU.cache) for (const key in STU.cache) if (key.startsWith(k + "|")) delete STU.cache[key]; delete MMERGE[k];
  const ms = Object.keys(HC_M).filter(m => HC_M[m] === k || (m === "hcpat" && (k === "hcreav" || k === "hcseek"))); if (G3) { if (G3.monMaster) for (const m of ms) delete G3.monMaster[m];
    if (G3.pirates) for (const [id, o] of [...G3.pirates]) { const x = PB[id]; if (x && ms.includes(x.mon)) { G3.scene.remove(o.grp); G3.pirates.delete(id); } } } } catch (e) { console.warn("sculpt swap", e); } }
function hcSculptMat() { if (hcSculptMat.M) return hcSculptMat.M; const b = cntMeshMat(), f0 = b.userData.obc || b.onBeforeCompile, m = b.clone(), U = { sp: { value: new TH.Vector4(0, 0, 0, 0) }, spa: { value: 0 }, vein: { value: new TH.Vector3(1.1, .3, 0) } };
  m.userData.hcU = U; m.onBeforeCompile = m.userData.obc = sh => { f0(sh); hcObc(U)(sh); }; m.customProgramCacheKey = () => "hcsculpt"; m.envMapIntensity = .5; return hcSculptMat.M = m; }
function hcSculpted(k) { const D = HC_SC[k], C = hcMats(), g = new TH.Group(), m = new TH.Mesh(HC_GEO[k], hcSculptMat()); m.userData.sculpt = 1; m.scale.setScalar(D.s); g.add(m); sculptGhost(g, HC_GEO[k + "_g"], D.s);
  /* halos that turn, slowly, as on the code-built hulls */
  const halo = (R, x, y, z, rx, ry, w) => { for (const [mat, th] of [[C.gold, .012], [C.goldS, .028]]) { const h = new TH.Mesh(new TH.TorusGeometry(R, R * th, 6, 72), mat); h.position.set(x, y, z); h.rotation.set(rx, ry, 0); g.add(h); hcSpin(h, 1, x, 0, z, w); } };
  if (k === "hcreav") halo(1.0, .2, .1, 0, Math.PI / 2, 0, .05);
  if (k === "hccantor") { halo(1.6, 0, .9, 0, Math.PI / 2 - .25, .3, .04); halo(2.4, 0, .5, 0, Math.PI / 2 + .2, -.4, -.03); }
  if (k === "hcspire") { for (let i = 0; i < 3; i++) halo(1.25 + i * .62, 0, 5.2 + i * 1.25, 0, Math.PI / 2, 0, i % 2 ? -.035 : .045); const pool = new TH.Mesh(new TH.CircleGeometry(3.4, 48), C.uv); pool.rotation.x = -Math.PI / 2; pool.position.y = .02; g.add(pool); }
  if (k === "hcweave") [[.75, 0, 0, 1, .09], [.95, Math.PI / 2, .4, 1, -.06], [1.15, .5, Math.PI / 2, 0, .045]].forEach(([R, rx, ry, ax, w], i) => { for (const [mat, th] of [[i === 1 ? C.silver : C.glass, .06], [C.gold, .012]]) { const m = new TH.Mesh(new TH.TorusGeometry(R, th, 8, 56), mat); m.rotation.set(rx, ry, 0); g.add(m); hcSpin(m, ax, 0, 0, 0, w); } }); /* its gyroscope rings, turning */
  if (k === "hceater") { halo(3.4, .3, 0, 0, .5, .2, .035); halo(3.9, .3, 0, 0, -.7, .5, -.025); }
  g.userData.eng = D.eng.map(e => e.slice()); g.userData.engCol = [0xfff6dc, 0xe8d49a]; g.userData.keepGeo = 1; return g; }
