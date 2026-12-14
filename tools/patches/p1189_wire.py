"""v1189 TITANS 1.5x BIGGER (owner: "titan bosses need to be 1.5x bigger and where is titan boss music?").
* Every Titan is drawn 1.5 times its v1039 fitted size. The crown stays where it was (just under the header) and the extra size
  grows downward, behind the fleet, so nothing is cut at the top. The size is capped so a Titan never runs off the sides of the
  screen or past the bottom of the field (on a phone it is already as wide as the screen, so it grows only as far as the edges allow).
* Effects drawn over a Titan follow its fitted size (PNR.fitLr), so they grow with it. The ships' places are unchanged.
* Music: unchanged, already wired (v1040/v1044): every Titan fight plays music_titan_c.mp3 (the owner's third remix) with the music on.
GAME_V 1189."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1189;", s); assert k == 1
rep('Lr = Math.min(Lw, Lh) / (z * k); PNR.fitQ = q; PNR.fitLr = Lr;',
    'Lr = Math.min(Lw, Lh) / (z * k); { const L0 = Lr, ph = Hd > Wd, Lc = Math.min(L0 * PN_BIG, Lw * (ph ? 1 : .98) / (z * k), Hd * .9 / Math.max(.2, F.fy) / (z * k)); if (Lc > L0) { Lr = Lc; cy += (Lr - L0) * F.fy * .74 * z * k; } } /* v1189 1.5x, crown held, grows down */ PNR.fitQ = q; PNR.fitLr = Lr;')
rep('function shEvents(inline) {', 'const PN_BIG = 1.5; /* v1189 the owner: Titans 1.5x bigger */\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
