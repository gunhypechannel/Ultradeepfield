"""v1155 THE VOID EXCHANGE IN THE GAME MENU, GLOWING (owner, with a screenshot of the menu: "the void exchange needs to be here to and glow
for easier visability").
* A Void Exchange tile joins the menu's top grid, after Chat, with a cyan glow ring that breathes slowly (opacity only, no size change).
GAME_V 1155."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1155;", s); assert k == 1
rep('${gi("chat", ic2(TRAY_I.chat), "Chat", un, "")}</div>',
    '${gi("chat", ic2(TRAY_I.chat), "Chat", un, "")}${gi("xcOpen", \'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/><circle cx="12" cy="12" r="10.2" opacity=".35"/></svg>\', "Exchange", 0, \'data-xcglow="1"\')}</div>')
JS = r'''
document.head.insertAdjacentHTML("beforeend", `<style>
.gm-top .ti[data-xcglow]{position:relative}
.gm-top .ti[data-xcglow] .tic{color:#5ff0ff;filter:drop-shadow(0 0 6px rgba(95,240,255,.9)) drop-shadow(0 0 14px rgba(95,240,255,.5))}
.gm-top .ti[data-xcglow] .tl{color:#bff8ff;text-shadow:0 0 8px rgba(95,240,255,.8)}
.gm-top .ti[data-xcglow]::before{content:"";position:absolute;left:50%;top:6px;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:radial-gradient(circle,rgba(95,240,255,.28),rgba(95,240,255,0) 70%);box-shadow:0 0 18px rgba(95,240,255,.35);animation:xcglow 3.2s ease-in-out infinite;pointer-events:none}
@keyframes xcglow{0%,100%{opacity:.55}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.gm-top .ti[data-xcglow]::before{animation:none}}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1155")
