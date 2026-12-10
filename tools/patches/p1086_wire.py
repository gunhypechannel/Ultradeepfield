"""v1086 (owner: "the omens cinematic chronicle is hidden and not viewable on pc"): the Cinematic Chronicle shelf was a sideways-swipe
strip (14 films, ~2,960 px wide in a ~690 px sheet); with a mouse it could not be scrolled, so only the first 3 films (not the Omens)
showed. On screens 600 px and wider it is now a wrapping grid, every film visible. And everywhere: any sideways strip (the films on
phones, the Seasons & Rankings tiles, tab rows) scrolls sideways with a mouse wheel or trackpad. GAME_V 1086."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1086;", s); assert k == 1
JS = r"""
/* v1086 the Cinematic Chronicle on wide screens, and sideways strips with a mouse wheel */
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `@media (min-width:600px){div.fmlib{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(170px,1fr))!important;overflow:visible!important;scroll-snap-type:none!important}div.fmlib>.fmcard{flex:none!important;min-width:0!important;width:auto!important}}`; document.head.appendChild(st); } catch (e) {} }, 0);
document.addEventListener("wheel", ev => { try { if (ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return; let el = ev.target;
    for (let i = 0; el && el !== document.body && i < 12; i++, el = el.parentElement) { if (el.scrollWidth > el.clientWidth + 4 && el.scrollHeight <= el.clientHeight + 4) { const cs = getComputedStyle(el); if (/(auto|scroll)/.test(cs.overflowX)) { const max = el.scrollWidth - el.clientWidth, d = ev.deltaY * (ev.deltaMode === 1 ? 16 : 1); if ((d > 0 && el.scrollLeft < max - 1) || (d < 0 && el.scrollLeft > 1)) { el.scrollLeft += d; ev.preventDefault(); } return; } } } } catch (e) {} }, { passive: false });
"""
rep("function fmLibHTML() {", JS + "\nfunction fmLibHTML() {")
open(p, "w", encoding="utf-8").write(s); print("ok v1086")
