# fb-20261209: five iPhone crash reports (owner, v1062) in 17 minutes, the last three while replaying stress tests one after
# another (Titans and world bosses), each killed at the start of the next fight. Measured in the headless harness (iPhone UA,
# 440x894): every Titan fought keeps its decoded puppet (PN_PUPD, 24-45 MB of vertex arrays each) and its merged model
# (MMERGE.pn_*, ~30 MB for Solarion) for the rest of the session, so the JS heap went 225 -> 416 MB over four different Titans
# and never came down. On iPhone/iPad, closing a battle now lets go of the loaded Titan puppets and merged Titan models.
# They are only cache entries: nothing is disposed (a model still on screen keeps its own geometry), and the next fight or the
# map loads them again (pnBuild/pnPupLive call pnPupLoad; until it lands the sculpt stands in, as at first load). Nivalor's
# opening-film puppet (niv_a, read directly by opnNiv) is kept. A load still in flight (null) is left alone.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('{ const f0 = wbArtFree; wbArtFree = () => { try { pnPupLiveFree(); } catch (e) {} return f0(); }; }',
  'function pnMemFree() { let n = 0; try { for (const f in PN_PUPD) if (PN_PUPD[f] && f !== "niv_a") { delete PN_PUPD[f]; n++; } for (const k in MMERGE) if (/^pn_/.test(k)) { delete MMERGE[k]; n++; } } catch (e) {} if (n) crumb("titan models released (" + n + ")"); } /* fb-20261209 iOS: Titan puppets and merged models are not kept after a battle */ '
  '{ const f0 = wbArtFree; wbArtFree = () => { try { pnPupLiveFree(); } catch (e) {} return f0(); }; }'),
 ('crumb("battle closed"); battleFree(battle); wbArtFree();',
  'crumb("battle closed"); battleFree(battle); wbArtFree(); if (IOS) pnMemFree();'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
