"""v1304 the Black Market and the Weekend Vault retired (owner: "Yeah remove those two"): both stalls sold pieces that should only be
earned (theme lines, set colours, Exotics). The Showroom no longer shows either box and never calls their server functions (execute was
revoked on the server: migration v1304_black_market_retired). Past feed lines ("bought ... from the Black Market") stay as history."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1304;", s); assert k == 1
rep('function pnFight(x, f) {', '''/* v1304 the Black Market and the Weekend Vault are retired */
setTimeout(() => { try { xsBlack = () => ""; } catch (e) {} try { bmLoad = async () => {}; bmHTML = () => null; } catch (e) {} try { if (window.udfXc) { window.udfXc.blackGet = null; window.udfXc.bmGet = null; } } catch (e) {} }, 400);
function pnFight(x, f) {''')
open(p, "w").write(s); print("p1304 ok")
