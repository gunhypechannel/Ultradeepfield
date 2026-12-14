"""v1195 COMPANIONS COME ALIVE (owner: "The companions look boring how can we bring them to life to be fun and highly engaging and
visually masterful. Use glows effects"). Inserts tools/patches/p1195_live.js (see its header) after p1193's companions. GAME_V 1195."""
import sys, re, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1195;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1195_live.js"), encoding="utf-8").read()
rep('\nsetTimeout(() => boot((window.claude && window.claude.hot', '\n' + JS + '\nsetTimeout(() => boot((window.claude && window.claude.hot')
CSS = ('.cmcp{isolation:isolate}.cmcp>canvas.cplive{position:absolute;left:-100%;top:-100%;width:300%;height:300%;pointer-events:none;z-index:-1}'
  '.cmcp.cphop>:not(canvas){animation:cphop 1.3s cubic-bezier(.3,.7,.4,1)}@keyframes cphop{0%{transform:translateY(0)}35%{transform:translateY(-11px) rotate(-6deg)}65%{transform:translateY(-3px) rotate(4deg)}100%{transform:translateY(0)}}'
  '.cmcp.cpidle>:not(canvas){animation:cpidle 2.6s ease-in-out}@keyframes cpidle{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-9deg) translateY(-3px)}60%{transform:rotate(7deg) translateY(-1px)}}'
  '@media (prefers-reduced-motion: reduce){.cmcp.cphop>:not(canvas),.cmcp.cpidle>:not(canvas){animation:none}}')
rep('.lkfxc{display:grid;gap:8px}', CSS + '.lkfxc{display:grid;gap:8px}')
open(p, "w", encoding="utf-8").write(s)
