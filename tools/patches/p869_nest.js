/* v869 the Breach Nest shows its attacks in every fight (owner: "finish the rest"). Its missiles reach only ships that come close, so in
   stages 2-4 it never fired before the fight ended and its hatchlings, geyser and riptide were never seen. While it lives, the Nest now
   works its three attacks on its own rhythm, one every 5 s (the first at 3 s), each at one of our ships still flying; what it really
   fires still plays as before, and the fight's result is untouched. */
function nestAuto(b) { try { if (!b || !b.Q || b.intro > 0) return; const T = b.simT || 0;
    for (let i = 0; i < b.Q.length; i++) { const q = b.Q[i]; if (!q || q.k !== "cnest" || !(b.n[i] > 0)) continue; const nx = b.nsAuto || (b.nsAuto = {}), last = (b.nsT || {})[i];
      if (nx[i] == null) nx[i] = 3; if (T < nx[i]) continue; nx[i] = T + 5; if (last != null && T - last < 3) continue;
      const fo = kFoes(b, i); if (!fo.length) continue; nestAtkAdd(b, { s: i, e: fo[(Math.floor(T * 7) + i) % fo.length], t: T }); } } catch (e) {} }
