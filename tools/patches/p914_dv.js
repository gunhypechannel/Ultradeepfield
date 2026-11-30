/* ---------- v914 the siege of the Cube by all four factions (owner's idea): the fleet that besieges the Omega Cube in Cube Devastation
   comes in four battle groups side by side, the Terran Union, the Solar Dominion, the Nyx Syndicate and the Verdant Collective, each
   in its own hulls and each led by its faction flagship, and each group's guns fire in its faction's colour (cyan, amber, blood red,
   jade). The flagships hold to the last pulse ---------- */
const DV_FAC = ["terran", "solar", "nyx", "verdant"], DV_NT = DV_FT.length + 1;
const dvFacCol = f => { const c = new TH.Color((FACTIONS[f] || FACTIONS.terran).acc); return [c.r * .75 + .25, c.g * .75 + .25, c.b * .75 + .25]; };
{ const b = dvFleet; dvFleet = s0 => { const had = G.dvF && G.dvF.s0 === s0, P = b(s0); if (had && P.facs) return P;
    const sd = [-P.fwd[2], 0, P.fwd[0]], lat = s => (s.p[0] - P.C[0]) * sd[0] + (s.p[2] - P.C[2]) * sd[2], ord = P.S.slice().sort((a, c) => lat(a) - lat(c));
    ord.forEach((s, j) => { s.fi = Math.min(3, Math.floor(j * 4 / ord.length)); });
    const r = rnd(hash("flag:" + s0)), add = [];
    for (let fi = 0; fi < 4; fi++) { const G4 = P.S.filter(s => s.fi === fi); if (!G4.length) continue; const m = G4.reduce((a, s) => lat(s) + a, 0) / G4.length;
      const p = [P.C[0] + sd[0] * m - P.fwd[0] * 26, P.C[1] + 4, P.C[2] + sd[2] * m - P.fwd[2] * 26], dx = p[0], dy = p[1] - DV_Y, dz = p[2], d = Math.hypot(dx, dy, dz), k = 78 / d;
      add.push({ ti: DV_FT.length, fi, p, arr: DV.stage + 2 * DV_M, kill: P.pulses[1] + DV_PW * (d - 80) / 820 + 4000, fr: .6, fs: r(), hit: [dx * k, DV_Y + dy * k, dz * k], dr: [r() - .5, (r() - .5) * .5, r() - .5], rs: [r() - .5, r() - .5, r() - .5], d, flag: 1 }); }
    P.S.push(...add); for (const s of P.S) { s.tk = s.fi * DV_NT + s.ti; s.col = dvFacCol(DV_FAC[s.fi]); } P.facs = 1; return P; }; }
