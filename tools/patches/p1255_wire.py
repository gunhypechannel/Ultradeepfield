"""v1255 THE CUBE QUEEN, BREADCRUMB (owner-approved, live): the Seal Ledger keeps one entry in a second hand. Once the first seal is held
or cracked, under the ring, small and faint, in handwriting that is not the ledger's: the real Advisor's own words, already canon
("I was left behind to remember."). Written, not voiced; nothing explains it."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1255;", s); assert k == 1
rep('<small>held</small><b class="c">${crk}</b><small>cracked</small></div></div>',
    '<small>held</small><b class="c">${crk}</b><small>cracked</small></div></div>${held + crk >= 1 ? `<p class="slkeep" style="margin:2px 14px 6px auto;width:max-content;max-width:80%;font-family:\'Segoe Script\',\'Bradley Hand\',\'Brush Script MT\',cursive;font-size:13px;color:rgba(186,206,236,.5);transform:rotate(-2deg);text-align:right">I was left behind to remember.</p>` : ""}')
open(p, "w").write(s); print("p1255 ok")
