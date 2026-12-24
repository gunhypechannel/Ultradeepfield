/* v1319 FACTION SIGNATURE SETS (owner: "some sets should be faction locked and unique to each faction, and some sets and equip to any
   faction what can we come up with", then "Yes build and release it all").
   Twelve 8-piece sets, three per faction (early Lv 10 / mid Lv 30 / late Lv 50, set tiers II, V and VII), wearable only by that faction,
   in its look and creed (FACTIONS[f].creed):
   - Terran Union, the Ironborn creed "survive through strength": hull, shields and toughness;
   - Solar Dominion, the Ascendant creed "master the Architects' gifts": research, attack and output, a golden sun;
   - Nyx Syndicate, the Veil creed "they listen to the Void": attack that strikes first, speed;
   - Verdant Collective, the Keepers' creed "the seals must hold": hull that holds, gathering and cargo.
   The bonuses follow the v1318 rule (the full set is the prize: 2 and 4 half, 6 about two thirds, 8 the rest plus 8%), scaled by the tier
   factor and a tenth more for a faction's own signature; the late set's 8 adds a fourth creed stat. The full set gives the Ascension.
   Found ON TOP of a fight's own find, always of the finder's faction (the server picks the set, tools/sql/fx_v1.sql): pirates and hunt
   creatures the early set, season / invasion / Great Star bosses the mid set, world bosses, super bosses and Titans the late set.
   Kind "x" (MS_KIND), the Set Book's "Faction" tab. Each set's source is "m:fx<step>", the key a faction find is made with (BSRC points it
   at the finder's own faction's set just before the find). No Nemesis (no single enemy). */
/* [key, faction, step 1..3, name, colour, second colour, primary, secondary, third, fourth (late only), signature weapon] */
const FX_DEF = [
  ["fxtera", "terran", 1, "Ironborn Bulwark", "#6a96d4", "#e8f2ff", "hul", "shd", "atk", null, "missiles"],
  ["fxterb", "terran", 2, "Bluewake Vanguard", "#4a8cff", "#55d6e8", "shd", "hul", "boss", null, "lance"],
  ["fxterc", "terran", 3, "Union Dreadwall", "#4f78c0", "#55d6e8", "hul", "shd", "atk", "boss", "missiles"],
  ["fxsola", "solar", 1, "Sunforged Herald", "#ffc860", "#fff2d0", "rsch", "atk", "prod", null, "lance"],
  ["fxsolb", "solar", 2, "Amber Reactor Regalia", "#ffa43a", "#ffe2a0", "atk", "rsch", "bld", null, "pulse"],
  ["fxsolc", "solar", 3, "Ascendant Sun Crown", "#ffd47a", "#fff6e2", "atk", "rsch", "prod", "shd", "lance"],
  ["fxnyxa", "nyx", 1, "Bloodveil Stalker", "#ff3b4a", "#7a2e38", "atk", "spd", "boss", null, "lance"],
  ["fxnyxb", "nyx", 2, "Whisperknife", "#e0283c", "#ff8a90", "atk", "spd", "shd", null, "lance"],
  ["fxnyxc", "nyx", 3, "Voidlistener Mantle", "#ff2a3e", "#b04452", "atk", "boss", "spd", "fuel", "pulse"],
  ["fxvera", "verdant", 1, "Rootbound Ward", "#6dffb0", "#d8f0c0", "gath", "hul", "cargo", null, "pulse"],
  ["fxverb", "verdant", 2, "Jadeheart Grove", "#3fe0a0", "#b8ffd8", "hul", "gath", "shd", null, "pulse"],
  ["fxverc", "verdant", 3, "Evergrove Sealbearer", "#7affc0", "#f0e8d0", "hul", "gath", "cargo", "prod", "missiles"]];
const FX_STAGE = [0, 2, 5, 7], FX_LV = [0, 10, 30, 50];
const FX_SETS = {}, FX_OF = {};
/* the bonuses: a big set's 2/4/6/8 (as ms1), the v1318 full-set split, the tier factor and a tenth more; the late 8 adds a fourth stat */
function fxBon(p, q, r, x, step) { const f = RT_F[FX_STAGE[step]] * 1.1, h = v => Math.round(v * 2) / 2;
  const b = rtRebal([[2, { [p]: 3 }], [4, { [q]: 3 }], [6, { [p]: 3, [r]: 2 }], [8, { [q]: 3, [r]: 3 }]]).map(([n, o]) => [n, Object.fromEntries(Object.entries(o).map(([a, v]) => [a, h(v * f)]))]);
  if (x) b[3][1][x] = (b[3][1][x] || 0) + h(2 * f); return b; }
for (const [k, fac, step, n, col, col2, p, q, r, x, sig] of FX_DEF) { MS_KIND[k] = "x"; FX_OF[k] = fac; (FX_SETS[fac] = FX_SETS[fac] || [])[step - 1] = k;
  BSET[k] = { n, src: ["m:fx" + step], col, col2, sig, b: fxBon(p, q, r, x, step), fx: fac, fxs: step, b0: 1, bOld: 1 };
  RT_STAGE[k] = FX_STAGE[step]; RT_LV[k] = FX_LV[step]; }
MS_GROUPS.splice(1, 0, ["x", "Faction"]); /* second, after "Yours", so it shows without scrolling the tab row */
