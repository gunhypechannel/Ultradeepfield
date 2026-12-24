"""v1313 THE LOT PAGE (owner: "When I click buy nothing happens, and what could we do with the black space up top? Seem wasted").
Buy fixed: Locker cosmetics (lk:* defs) were stopped by the Armory-only "update the game" guard on xcConf, and every answer (that guard,
not enough credits, a finished purchase, gone / own / funds / sign-in refusals) was a toast drawn under the opaque lot sheet. Now Locker
cosmetics go straight to Confirm, every tap answers on the page (Confirm with the balance after, Buying..., a "Yours" reveal, or a plain
reason) and toasts raised while the lot is open show on top of it. The lot is a full-screen page: a big live stage of the piece on top
(the preview's 3D scene, the Armory's live stage or the turning card on the pedestal) with rarity glow, serial, badges and name; details,
set count, Record, Prices, Inspect, Preview / try on, price and Buy pinned at the bottom; side by side on wide screens. Code in lt1_lot.js."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1313;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/lt1_lot.js").read() + mk)
open(p, "w").write(s); print("p1313 ok")
