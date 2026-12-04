/* ---------- v1015 a gentler Titan ladder (owner: "re scale the titans pricing to be more balanced it seems like they get way to pricey") ----------
   v1014 climbed ~40% a step (the Nullbreaker cost 53.8M, over five Cube Destroyers). Now each Titan after the Cube Destroyer (10M) costs
   about 15% more than the one before, so the top Titan is twice a Cube Destroyer: Discovery 11.5M, Armageddon 13.2M, Sovereign Ark 15.2M,
   Eclipse Harbinger 17.5M, Nullbreaker 20M. Power still grows with the price, from each ship's original stats (v1014's factor is undone
   first), so each step up is still a stronger ship. */
for (const [k, tot] of [["eclipse", 11.5e6], ["armageddon", 13.2e6], ["sovereign", 15.2e6], ["harbinger", 17.5e6], ["nullbreaker", 20e6]]) { const s = SH[k]; if (!s || !s.c) continue;
  const f0 = s.ladder || 1, t0 = ((s.c.m || 0) + (s.c.c || 0) + (s.c.g || 0)), f = tot / t0;
  for (const r of ["m", "c", "g"]) if (s.c[r]) s.c[r] = Math.round(s.c[r] * f / 1e4) * 1e4;
  for (const st of ["atk", "sh", "hull"]) if (s[st]) s[st] = Math.round(s[st] * f / 100) * 100; s.ladder = f0 * f; }
