"""v1250 NO CUBE WAR IN THE FILMS (owner: "during all the omens videos it shows the siege fleet in the center shooting at nothing, we need to
remove them, they should only be during kingdom event"): the films are shot on the live map, so on a Battle for the Cube weekend (Friday to
Sunday) the defenders at the Cube showed in every film, firing at attackers the film never shows. While a film plays the Cube war is hidden;
on the map itself it runs as before, only during the event."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1250;", s); assert k == 1
rep('  if (!on || reduced) { if (C) C.grp.visible = false; return; }\n  if (!C) { if ((W.cwF',
    '  if (!on || reduced || G.chr) { if (C) C.grp.visible = false; return; } /* v1250 never in a film */\n  if (!C) { if ((W.cwF')
open(p, "w").write(s); print("p1250 ok")
