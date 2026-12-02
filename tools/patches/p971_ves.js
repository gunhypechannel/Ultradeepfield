/* ---------- v971 Vespera holds one size (owner: "vespera swells and shrinks he needs to stay the same size", "the bigger size") ----------
   The v957 framing pulled the camera back whenever her wings beat up past the edge of her picture, and let it come forward again on the
   down stroke, so she swelled and shrank with every wingbeat. Now her framing remembers the furthest it ever had to pull back and stays
   there, and her picture keeps the largest measure it has seen, so she is drawn at one steady size; and that size is set larger, so she
   stays as big as she used to look at her largest. */
{ const f0 = pnFit; pnFit = (k, o, cam) => { if (k !== "pn_ves") return f0(k, o, cam);
    o.updateMatrixWorld(true); const ctr = new TH.Box3().setFromObject(o).getCenter(new TH.Vector3()), d0 = cam.position.distanceTo(ctr) || 1, K = PNR.vesK || 1.12;
    cam.position.sub(ctr).multiplyScalar(K).add(ctr); cam.updateMatrixWorld(true); const prev = PN_FILL[k];
    f0(k, o, cam); PNR.vesK = Math.max(K, cam.position.distanceTo(ctr) / d0);
    const E = PN_FILL[k]; if (prev && E) PN_FILL[k] = { fx: Math.max(prev.fx, E.fx), fy: Math.max(prev.fy, E.fy) }; }; }
