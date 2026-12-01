/* ---------- v939 Solarion's cage in gold and vibranium (owner: "i want sharp clean popping details and his cage to be like a gold and
   vibranium material with metallic like finish") ----------
   The rings are sculpted again at a finer grain (0.026, 70,000 triangles for the cage alone) so their notches, spikes and clamps are
   crisp; two rings are polished gold, one is vibranium (dark violet-silver with violet energy running through it), the spikes and
   clamps vibranium; and the cage wears a mirror finish (strong reflections) so the metal catches the star's light. */
function solMetalMat() { if (solMetalMat.M) return solMetalMat.M; const b0 = pnSculptMat(), m = b0.clone(); m.onBeforeCompile = b0.userData.obc; m.userData.obc = b0.userData.obc; m.customProgramCacheKey = () => "solmetal"; m.envMapIntensity = 2.2; return solMetalMat.M = m; }
{ const b0 = pnPupBuild; pnPupBuild = k => { const g = b0(k); if (g && k === "pn_sol") { const sm = pnSculptMat(); g.traverse(o => { if (o.isMesh && o.material === sm) o.material = solMetalMat(); }); } return g; }; }
