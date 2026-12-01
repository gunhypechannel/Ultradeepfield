/* ---------- v929 Anima's units sculpted after the owner's paintings ----------
   tools/sculpt/an_exec.py, an_sent.py, an_wyrm.py, an_frac.py, an_ships.py (cruiser, destroyer, carrier) and an_places.py (portal,
   observatory, anchor, the Dimensional Core's eye) -> docs/art/an/m/<file>.bin. Each replaces its code-built body on the map and in
   battle as soon as it loads (scaled to the size the old body had); the Condemned Frigate and Dreadnought keep theirs until their
   paintings come. The season map's six observatories and seven anchors take the sculpts too, turning very slowly. */
const AN_USC = { anexec: ["anexec", 3.8], ansent: ["ansent", 3.4], anwyrm: ["anwyrm", 7.6], anfrac: ["anfrac", 3.4], anccrui: ["anccrui", 4.2], ancdest: ["ancdest", 3.3],
  anccarr: ["anccarr", 4.8], anport: ["anport", 3.4], ananc: ["ananc", 3.6], anobs: ["anobs", 3.6], andcor: ["andcor", 3.6], andcore: ["andcor", 3.6] }, AN_UGEO = {};
function anUSculpt(f) { if (AN_UGEO[f] || !TH || typeof fetch !== "function") return AN_UGEO[f] || null; const L = anUSculpt.L || (anUSculpt.L = {}); if (L[f]) return null; L[f] = 1;
  sculptFetch("art/an/m/", f, 1, (a, bg) => { a.computeBoundingBox(); AN_UGEO[f] = { a, bg }; for (const k in AN_USC) if (AN_USC[k][0] === f) try { pnSwap(k); } catch (e) {} }); return null; }
function anUMesh(f, size) { const G0 = AN_UGEO[f]; if (!G0) return null; const g = new TH.Group(), bb = G0.a.boundingBox, sz = bb.getSize(new TH.Vector3()), c = bb.getCenter(new TH.Vector3()), k = size / Math.max(sz.x, sz.y, sz.z, .01);
  const inner = new TH.Group(), m = new TH.Mesh(G0.a, pnSculptMat()); m.userData.sculpt = 1; inner.add(m); sculptGhost(inner, G0.bg, 1); inner.position.set(-c.x * k, -c.y * k, -c.z * k); inner.scale.setScalar(k); g.add(inner); g.userData.keepGeo = 1; return g; }
{ const b = anBuild3; anBuild3 = k => { const U = AN_USC[k]; if (!U) return b(k); anUSculpt(U[0]); const g = anUMesh(U[0], U[1]); if (!g) return b(k);
    const col = (AN_UNITS[k] || [0, 0, (AN_SG[k] || {}).col || "#ffc860"])[2] || "#ffc860"; g.add(pnGlowSp(col, k === "anwyrm" || k === "anexec" ? 7 : 4, .22)); g.userData.eng = []; g.userData.engCol = [0xffffff, pnColN(col)]; return g; }; }
/* the season map: the observatories and the anchors become their sculpts */
function anDressMap(R) { if (!R) return;
  if (!R.dObs) { anUSculpt("anobs"); const m = AN_UGEO.anobs && anUMesh("anobs", 9); if (m) { R.dObs = 1; R.obs.forEach(g => { if (g.children[0]) g.children[0].visible = false; const c = m.clone(true); c.position.y = 1.5; g.add(c); g.userData.sc = c; }); } }
  if (!R.dAnc) { anUSculpt("ananc"); const m = AN_UGEO.ananc && anUMesh("ananc", 15); if (m) { R.dAnc = 1; R.anc.forEach(g => { if (g.children[0]) g.children[0].visible = false; const c = m.clone(true); g.add(c); g.userData.sc = c; }); } }
  const t = performance.now(); for (const g of (R.obs || []).concat(R.anc || [])) if (g.userData.sc) g.userData.sc.rotation.y = t * .00003; }
