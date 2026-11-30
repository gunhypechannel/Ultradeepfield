/* ---------- v914 the sieges of the live events are fleets of faction flagships (owner): every ship that besieges the Omega Cube in Cube
   Devastation (and every ship of the super bosses' arrival fleets, p914_sbfleet.txt) is a flagship of the Terran Union, the Solar
   Dominion, the Nyx Syndicate or the Verdant Collective, the four mixed through the formation, and each fires in its faction's colour
   (cyan, amber, blood red, jade). Every other slot of the old formation is kept, so the great hulls have room ---------- */
const DV_FAC = ["terran", "solar", "nyx", "verdant"];
const dvFacCol = f => { const c = new TH.Color((FACTIONS[f] || FACTIONS.terran).acc); return [c.r * .75 + .25, c.g * .75 + .25, c.b * .75 + .25]; };
const DV_NF = (() => { let n = 0; DV_FT.forEach(([k, c]) => { n += MOBILE ? Math.ceil(c * .55) : c; }); return Math.ceil(n / 2 / 4) + 6; })();
{ const b = dvFleet; dvFleet = s0 => { const had = G.dvF && G.dvF.s0 === s0, P = b(s0); if (had && P.facs) return P;
    const r = rnd(hash("flag:" + s0)), keep = P.S.filter((s, i) => i % 2 === 0), cnt = [0, 0, 0, 0];
    for (const s of keep) { let fi = Math.floor(r() * 4); for (let k = 0; k < 4 && cnt[fi] >= DV_NF; k++) fi = (fi + 1) % 4; cnt[fi]++; s.fi = fi; s.tk = fi; s.col = dvFacCol(DV_FAC[fi]); }
    P.S.length = 0; P.S.push(...keep); P.facs = 1; return P; }; }
