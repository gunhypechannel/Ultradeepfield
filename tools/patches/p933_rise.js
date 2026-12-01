/* v933 the hunts rise to meet a fleet (the Firstborn Titans and every Anima fight). Like a world boss (wbRiseK), a fleet far stronger than
   the force it attacks makes that force tougher and stronger; here the factor is chosen so the attacker still wins, in about four rounds,
   instead of erasing it in the first volley. A fleet that is not much stronger meets it as it is. */
const HUNT_ROUNDS = 4;
function huntSim(A, D, tac, who) { const { F } = wbRiseK(A, D); if (F <= 1.05) return simulate(A, D);
  const cp = st => st.map(s => Object.assign({}, s)), run = G => { const a = cp(A), d = cp(D); for (const s of d) { s.atk *= G; s.hull *= G; s.sh *= Math.sqrt(G); } const r = simulate(a, d); r.huntRise = G; return r; };
  let lo = 1, hi = F * 4, best = null, G = Math.sqrt(F);
  for (let i = 0; i < 9; i++) { const r = run(G), win = r.winner === "a", n = r.rounds.length, sc = win ? Math.abs(n - HUNT_ROUNDS) : 99;
    if (!best || sc < best.sc || (sc === best.sc && G > best.G)) best = { r, sc, G };
    if (win && n < HUNT_ROUNDS) lo = G; else if (!win || n > HUNT_ROUNDS) hi = G; else break;
    G = Math.sqrt(lo * hi); if (hi / lo < 1.08) break; }
  if (!best || best.sc === 99) return simulate(A, D); /* it could not be made to last without beating the fleet: meet it as it is */
  if (best.G > 1.05 && tac) tac.push(`${who} rose to meet a fleet this size: ×${fmt(Math.round(best.G * 10) / 10)} toughness and firepower.`); return best.r; }
