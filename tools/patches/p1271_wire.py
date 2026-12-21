"""v1271 Void Pass pieces from the Locker stay untradeable until that season's pass is bought with Void Shards on the server (the purchase
records the cosmetics set and unbinds them); the Sell tab says so. The code lives in lk1_locker.js and sh1_wallet.js; this bumps the version."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1271;", s); assert k == 1
open(p, "w").write(s); print("p1271 ok")
