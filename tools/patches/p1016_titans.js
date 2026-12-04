/* ---------- v1016 the Titan line in order, an even gentler ladder (owner: "Discovery should be before cube destroyer and try en even
   gentler scaling") ----------
   The Discovery now comes BEFORE the Cube Destroyer, at its original price and strength (4.9M). After the Cube Destroyer (10M) each Titan
   costs about 8% more than the one before: Armageddon 10.8M, Sovereign Ark 11.7M, Eclipse Harbinger 12.6M, Nullbreaker 13.6M. Power still
   grows with the price, from each ship's original stats (earlier ladders are undone first). */
{ const C = SHIP_CLASSES.find(c => c.id === "titan"); if (C) { const want = ["eclipse", "worldbreaker", "armageddon", "sovereign", "harbinger", "nullbreaker"]; const rest = C.ships.filter(k => !want.includes(k)); C.ships.splice(0, C.ships.length, ...want.filter(k => SH[k]), ...rest); } }
for (const [k, tot] of [["eclipse", 0], ["armageddon", 10.8e6], ["sovereign", 11.7e6], ["harbinger", 12.6e6], ["nullbreaker", 13.6e6]]) { const s = SH[k]; if (!s || !s.c) continue;
  const back = 1 / (s.ladder || 1), t0 = ((s.c.m || 0) + (s.c.c || 0) + (s.c.g || 0)) * back, f = (tot || t0) / t0, g = back * f;
  for (const r of ["m", "c", "g"]) if (s.c[r]) s.c[r] = Math.round(s.c[r] * g / 1e4) * 1e4;
  for (const st of ["atk", "sh", "hull"]) if (s[st]) s[st] = Math.round(s[st] * g / 100) * 100; s.ladder = f; }
