/* ---------- v1014 the Titan ladder; Efficient fight at the Great Stars (owner: "Titans after cube destroyer should be scaled more
   expensive" -> "Raise price and power"; "No efficient flights thats select combat ships for 110% win rate, players should have that option
   when attacking a star") ----------
   THE LADDER: the Titan-class ships listed after the Cube Destroyer (◆ 10M) were cheaper and far weaker than it. Each now costs about 40%
   more than the one before, and its weapons, shields and hull grow by the same factor as its price, so each step up is a stronger ship:
   Discovery 14M, Armageddon 19.6M, Sovereign Ark 27.4M, Eclipse Harbinger 38.4M, Nullbreaker 53.8M (metal/crystal/gas in their old mix).
   Ships already built get the new strength too.
   THE STARS: the Great Star attack screen gets the same "⚡ Efficient fight" button as pirates, pyramids and worlds: the smallest share of
   your warships that wins every test battle against the star's defenders made 10% stronger. */
const TITAN_LADDER = [["eclipse", 14e6], ["armageddon", 19.6e6], ["sovereign", 27.4e6], ["harbinger", 38.4e6], ["nullbreaker", 53.8e6]];
for (const [k, tot] of TITAN_LADDER) { const s = SH[k]; if (!s || !s.c) continue; const t0 = (s.c.m || 0) + (s.c.c || 0) + (s.c.g || 0); if (!t0) continue; const f = tot / t0;
  for (const r of ["m", "c", "g"]) if (s.c[r]) s.c[r] = Math.round(s.c[r] * f / 1e4) * 1e4;
  for (const st of ["atk", "sh", "hull"]) if (s[st]) s[st] = Math.round(s[st] * f / 100) * 100; s.ladder = f; }
{ const e0 = effTarget; effTarget = function () { try { if (sheet && sheet.type === "gstar" && gsOn() && S.ally) { const i = +sheet.id, T = now(), st = gsSt(T), s = st.s[i] || {};
      if (!GS_DEF[i] || (s.al && s.al === S.ally) || T < (s.truce || 0) && s.al) return null; return { D: gsDefStacks(gsOf(jcopy(st), i), i, T), lvl: GS_DEF[i].lvl, star: 1 }; } } catch (e) {}
    return e0.apply(this, arguments); }; }
{ const l0 = effLoot; effLoot = function () { if (sheet && sheet.type === "gstar") return 0; return l0.apply(this, arguments); }; }
