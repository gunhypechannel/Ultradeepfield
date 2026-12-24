"""v1314 FLEET CARD REMASTER (owner, on the Fleets tab card "Transfer · FEARED": "How else can we remaster this page to be more visually
engaging, can you give me a few mock ups and ideas" then "build it all fix it all"). Each fleet in flight is a "flight hero" card: a
starfield route strip with both worlds drawn, the lead hull gliding slowly along the track, an ETA ring on the destination, ship and
cargo chips, formation chips, stat tiles and every action as an even grid of tiles. The floating Advisor pill, the Advisor log avatar
and the Feedback pill get a strip of their own above the dock while these cards are on screen (the talking bubble moves up over the
HUD), so they never cover a button. Every capability of the old card is kept. Code in fl1_card.js."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1314;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fl1_card.js")).read()
rep("  const cards = sorted.map(f => {\n    const tg = fleetTarget(f), o = f.from && G.byId[f.from]",
    "  const cards = typeof fl14Cards === \"function\" ? fl14Cards(sorted, T, hw) : sorted.map(f => {\n    const tg = fleetTarget(f), o = f.from && G.byId[f.from]")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1314 ok")
