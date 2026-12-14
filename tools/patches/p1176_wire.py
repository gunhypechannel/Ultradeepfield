"""v1176 MORE ROOM IN BATTLES ON WIDE SCREENS (owner: "Everything is bunched up again ... all i asked was for more spacing to avoid
overlapping, please dont change the way the battle simulation has always looked").
* The battle looks exactly as it always has (same sides, same rows, same movement). Only the ship size changes on a field wider than it
  is tall (an unfolded Fold with both rosters open, a tablet, a PC): ships were grown to fill the field's area, so on the short height
  every row overlapped the next and the push apart could only go sideways into one long line. There, ships are now sized so their
  formations cover less of the field, leaving clear space between rows and squadrons. Narrow (portrait) fields are unchanged.
* The Xeno Sanctuary and the Locker are in the Game Menu's top icons (owner: "this is the game menu im talking about"); the Sanctuary
  tile added to the Commander page in v1174 is taken out again.
GAME_V 1176."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1176;", s); assert k == 1
rep('const top = mg.top, bot = mg.bot, xl = mg.xl, xr = mg.xl, T = b.simT, Q = b.Q, r = b.r, lo = b.lowFx; bFitL.H = bot - top;',
    'const top = mg.top, bot = mg.bot, xl = mg.xl, xr = mg.xl, T = b.simT, Q = b.Q, r = b.r, lo = b.lowFx; b.wideF = W / Math.max(1, bot - top) > 1.3; /* v1176 a wide field: size the ships to the height so rows do not overlap */ bFitL.H = bot - top;')
rep("(busy ? .6 : .58) * (W > H * 1.6 ? 1.45 : 1) / A0", "(b.wideF ? (busy ? .46 : .44) : (busy ? .6 : .58) * (W > H * 1.6 ? 1.45 : 1)) / A0")
rep('<button class="ctile xstile" style="--c:#6fffb0" data-act="xsMenu"><span class="ctic xsic">❋</span><b>Xeno Sanctuary</b><small>${xsTileTxt()}</small></button>', '')
rep(', "Exchange", 0, \'data-xcglow="1"\')}</div>', ', "Exchange", 0, \'data-xcglow="1"\')}${gi("xsMenu", \'<span style="font-size:21px;line-height:1;color:#6fffb0;text-shadow:0 0 8px rgba(111,255,176,.6)">❋</span>\', "Sanctuary", 0, "")}${gi("lkOpen", \'<span style="font-size:21px;line-height:1;color:#c9a6ff;text-shadow:0 0 8px rgba(201,166,255,.6)">◈</span>\', "Locker", 0, "")}</div>')
open(p, "w", encoding="utf-8").write(s)
print("p1176 ok")
