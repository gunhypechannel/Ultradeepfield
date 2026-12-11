"""v1102 privacy and terms in the game (owner: "build all"): a Privacy & terms section in the Command menu (Settings) linking the
Privacy Policy, the new Terms of Service (gunhypechannel.github.io/terms.html), Delete your account, and the contact email; the sign-in
screen (docs/udf-supabase.js) links the terms and privacy policy, and Create account says signing up means agreeing to them. GAME_V 1102."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1102;", s); assert k == 1
L = "https://gunhypechannel.github.io/"
rep('<button class="btn ghost wide" data-act="replayIntro">Watch the opening</button>\n    <h2 class="sec">Combat engine</h2>',
    '<button class="btn ghost wide" data-act="replayIntro">Watch the opening</button>\n    <h2 class="sec">Privacy &amp; terms</h2><p class="note legal"><a style="color:#7fd8ff" href="' + L + 'privacy.html" target="_blank" rel="noopener">Privacy Policy</a> · <a style="color:#7fd8ff" href="' + L + 'terms.html" target="_blank" rel="noopener">Terms of Service</a> · <a style="color:#7fd8ff" href="' + L + 'delete-account.html" target="_blank" rel="noopener">Delete your account</a><br>Questions: udeepfield@gmail.com</p>\n    <h2 class="sec">Combat engine</h2>')
open(p, "w", encoding="utf-8").write(s); print("ok v1102")
