"""v1208 THE ADVISOR IN A FULL UNIFORM (Google Play rejected the store update for "sexualized content" in a screenshot showing the
Advisor; owner: "Yes fix the advisor please. Use eleven labs if needed and please resubmit"). All 51 Advisor paintings were repainted
on ElevenLabs (gpt-image-2.5-sunburst, flow 84dc7V9Nx2AeZrQq7DuU, ids in tools/art/advisor/gens.txt) into a fully covering,
loose navy-and-silver officer's uniform with natural proportions: the 12 poses, the 5 celebration heads, the 6 talking-head frames
(original face kept above the collar so the lip sync stays aligned), the 26 season outfits (same colours and motifs, as long coats
over trousers) and the two shop/emblem pictures. Built by tools/art/advisor/proc.py. AF_V busts the cached talking heads. GAME_V 1208."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1208;", s); assert k == 1
s, k = re.subn(r"AF_V = 610\b", "AF_V = 1208", s); assert k == 1
open(p, "w").write(s); print("p1208 ok")
