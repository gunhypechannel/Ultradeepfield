/* v872 the Drowned City (owner: "build it all", from the list: "a sunken Atlantean city rises in the Breach Zones during the Carcinid tide,
   as a raid site with relic rewards"). In weeks 3 and 4 of the tide four ruins of Atlantis rise in the deep layers; the Carcinid's oldest
   guardians hold each one as a shrine. Raiding one pays Ancient Reef Crystal, a Pearl Core, Abyssal Chitin and tide points; the first raid
   of each tide also recovers an Atlantean Relic (◆15) and the title "Atlantis Raider". The city itself stands in the fight (`catl`, its
   own sculpt: tools/sculpt/crc_atl.py). */
const CRC_AN = 4;
const CRC_ATLS = (() => { const out = [], lo = Math.max(LAYERS[LAYERS.length - 1].r0, 18 * SC) + 6, hi = LAYERS[0].r1 - 6;
  for (let j = 0; j < CRC_AN; j++) { const u = .22 + .32 * (j + .5) / CRC_AN, rad = Math.sqrt(lo * lo + u * (hi * hi - lo * lo)), a = (.4 + j * TAU / CRC_AN + .35) % TAU, lvl = (layerOf(rad).n - 1) * 5 + 4;
    out.push({ id: "ca" + "tl" + j, kind: "pirate", mon: "catlantis", aj: j, lvl, r: +rad.toFixed(2), a0: +a.toFixed(4), name: `Atlantis: ${["The Hall of Tides", "The Pearl Spire", "The Drowned Gate", "The Last Harbour"][j]}` }); }
  return out; })();
const crcAtlOn = T => { const e = crcClock(T).e; return e >= 2 * CRC_WK && e < CRC_LEN; }; /* weeks 3 and 4 */
const CRC_RELIC = 15, ATL_TITLE = "Atlantis Raider";
