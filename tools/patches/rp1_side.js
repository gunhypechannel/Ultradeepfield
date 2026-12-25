/* v1327 whose side is near in a replay (owner: "when I send a battle to a friend of me attacking orbital devourer that battle is flipped,
   we want the orbital devourer to be further and for our fleet our allies fleet to be closer to us"). v401 mirrored the field only when the
   viewer had ships in it, so a friend watching a shared report saw the attackers far and the world boss near. Now: a viewer in the fight
   sees their own side near; otherwise a boss, monster, Cube or other non-player side is always far and the players' side near (attackers
   with their allies); a shared PvP fight is seen from the side of the commander who shared it (else the attacker's). true = attackers near. */
function bt27Flip(b, R, r, mine) {
  try {
    if (mine && !b.notMine) return mine.side === "a";
    if (b.superSide === "a") return false;
    if (b.superSide === "d") return true;
    const np = { pirates: 1, cube: 1, monster: 1, wboss: 1, hive: 1, aliens: 1, alien: 1, mimic: 1 };
    const isP = u => typeof u === "string" && !!u && !np[u];
    const aU = (Array.isArray(r.aUids) ? r.aUids : []).filter(isP), dU = (Array.isArray(r.dUids) ? r.dUids : []).concat(r.dUid ? [r.dUid] : []).filter(isP);
    const sq = sd => (R.squads || []).some(q => q && q.side === sd && isP(q.own) && (q.own === G.me || (G.players && G.players[q.own]) || isBot(q.own)));
    const aP = aU.length > 0 || sq("a"), dP = dU.length > 0 || sq("d") || r.kind === "defense" || r.kind === "raid" /* a commander's own world was attacked */;
    if (aP && !dP) return true;
    if (dP && !aP) return false;
    const by = r.shBy;
    if (by && dU.includes(by) && !aU.includes(by)) return false;
    if (by && !aU.includes(by) && (R.squads || []).some(q => q && q.side === "d" && q.own === by)) return false;
    return true;
  } catch (e) { return !!(mine && mine.side === "a"); }
}
/* the anchored layout (v1325) on a wide screen: the near side holds the left half, unless a boss that keeps its own spot already decides it */
function bt27Low(b, Q, def) {
  try {
    if (!b || b.flip == null) return def;
    if (Q.some((q, i) => q && bt25Giant(b, q, i) && !bt25Free(b, q, i))) return def;
    return b.flip ? "a" : "d";
  } catch (e) { return def; }
}
