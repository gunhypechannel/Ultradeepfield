/* v868 the tide's last word (owner: "the crab lord should say a line in the finale 'you can have my army, but you can never have my allegiance'",
   then: the crab lord is Korvax; Atlantis is the Carcinid's lost homeland; build the finale scene and the reward). After the Crown's finale
   closes, Korvax, the Crown's last general, kneels and speaks; what is left of its armada sails with the commander for seven days as the
   Abyssal Legion: Carcinid warships that join every hunt the commander launches (they fight beside the fleet and go home after; none of
   them ever becomes the commander's own). */
Object.assign(CRC_CINE, { kor: ["korvax", "KORVAX · LAST GENERAL OF ATLANTIS", "“You can have my army, but you can never have my allegiance.”", "Korvax kneels before your fleet. What is left of the Crown's armada is yours for seven days: the Abyssal Legion sails with every hunt you launch. His loyalty sank with Atlantis, long ago."] });
const LEGION_D = 7 * 864e5; /* seven days (DAY is defined further down) */
function legionOn(T) { try { const b = S && S.buffs && S.buffs.legion; return !!(b && b.until > (T || now())); } catch (e) { return false; } }
function legionStacks(lvl, T) { if (!legionOn(T)) return []; const L = Math.max(1, lvl || 1), n = Math.round(2 + L / 4); return stacksOf({ cwar: n, clanc: n, cvang: Math.max(1, Math.round(n / 2)) }, { mon: L }, "legion"); }
