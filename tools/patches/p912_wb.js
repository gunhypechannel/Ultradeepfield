/* ---------- v912 the world bosses, the Convergence, the rotation Titans and the Omega Cube wear Meshy models too (cleaned references of
   the owner's paintings, Meshy 7.5). Same rule as v911: the code-built body keeps its skeleton, glows and effects; its solid hull hides
   under the textured model, fitted to the same size, facing +Z. A boss whose model has not loaded (or with models off) looks as before ---------- */
Object.assign(BOSS_GLB, { overlord: "w_overlord", devourer: "w_devourer", kraken: "w_kraken", warden: "w_warden", matriarch: "w_matriarch", tyrant: "w_tyrant", wyrm: "w_wyrm",
  leviathan: "w_leviathan", colossus: "w_colossus", el_ice: "w_el_ice", el_fire: "w_el_fire", el_light: "w_el_light", el_storm: "w_el_storm", el_nature: "w_el_nature",
  pentarch: "w_pentarch", omega: "w_omega" });
function skinLater(o, k) { /* skin now if the model is in, else as soon as it lands */
  try { if (bossSkin(o, k) || !o || !o.grp || !glbOn()) return o; const tk = o.tick;
    if (typeof tk === "function") o.tick = (...b) => { if (!o.grp.userData.glb) try { bossSkin(o, k); } catch (e) {} return tk.apply(o, b); };
    else { let n = 0; const iv = setInterval(() => { try { if (o.grp.userData.glb || bossSkin(o, k) || ++n > 120) clearInterval(iv); } catch (e) { clearInterval(iv); } }, 1500); } } catch (e) {} return o; }
{ const KEY = { overlord: () => "overlord", warden: () => "warden", matriarch: () => "matriarch", tyrant: () => "tyrant", colossus: () => "colossus", pentarch: () => "pentarch",
    devourer: a => a[0] === "krk" ? "kraken" : "devourer", wyrm: a => a[0] === "lev" ? "leviathan" : "wyrm",
    elemental: a => ({ ice: "el_ice", fire: "el_fire", light: "el_light", storm: "el_storm", nature: "el_nature" })[a[0]] || null };
  for (const f0 in KEY) { const f = BOSS3D[f0]; if (typeof f !== "function") continue; BOSS3D[f0] = (...a) => { const o = f(...a), k = KEY[f0](a); return k ? skinLater(o, k) : o; }; } }
/* the Omega Cube: the Collective's great cube on the map and in battle (the 5-unit master cube, seed 4242) */
{ const b = borgCube; borgCube = (S0, detail, seed, red) => { const g = b(S0, detail, seed, red); if (seed !== 4242 || red) return g; const w = new TH.Group(); w.add(g); skinLater({ grp: w }, "omega"); return w; }; }
/* the rotation Titans: their sculpt hides under the model once both are in */
const PN_GLB = { pn_sol: "t_sol", pn_ves: "t_ves", pn_nex: "t_nex", pn_xer: "t_xer", pn_tha: "t_tha", /* and both forms of the four season Titans */
  pn_aur: "t_aur", pn_aurs: "t_aurs", pn_shv: "t_shv", pn_shvf: "t_shvf", pn_qtz: "t_qtz", pn_qtzf: "t_qtzf", pn_ifx: "t_ifx", pn_ifxf: "t_ifxf" };
Object.assign(BOSS_GLB, PN_GLB);
{ const b = pnBuild; pnBuild = k => { const g = b(k); if (PN_GLB[k] && g && PN_GEO[PN_SC[k][0]]) { try { if (!bossSkin({ grp: g }, k) && glbOn()) glbGet(PN_GLB[k]); } catch (e) {} } return g; }; }
{ const b = glbReady; glbReady = k => { b(k); for (const pk in PN_GLB) if (PN_GLB[pk] === k) try { pnSwap(pk); } catch (e) {} }; }
