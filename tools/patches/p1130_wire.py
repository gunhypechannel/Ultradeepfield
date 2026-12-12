"""v1130 THE CINEMATIC CHRONICLE ON A PC (owner: "all cinematic chronicles need to be optimized for PC viewing as well").
* Picture films (the Omens, the archive and story slideshows) on a wide screen: the painting is shown whole and sharp in the middle,
  never blown up past 1.6x its own size, over a soft blurred, darkened copy of itself that fills the screen. Before, a portrait painting
  was cropped to the screen's width and enlarged about 3x, so on a PC most of it was cut away and the rest was soft. Phones are unchanged.
* Text sized for big screens: subtitles, chapter titles, chips, the terminal-style captions and the Skip button grow with the screen on a
  PC (up to about 1.5x), and the subtitle lines are allowed wider, so they read from a desk.
* The Feedback button no longer sits on top of a film.
* The 3D chapter films already render at the screen's full resolution on a PC; they get the same larger text.
GAME_V 1130."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1130;", s); assert k == 1
rep('img.dataset.src = src(b.img); img.style.backgroundImage = `url("${src(b.img)}")`;', 'img.dataset.src = src(b.img); img.style.backgroundImage = `url("${src(b.img)}")`; cnPcFit(img, src(b.img));')
rep('img.dataset.src = qs; img.style.backgroundImage = `url("${qs}")`;', 'img.dataset.src = qs; img.style.backgroundImage = `url("${qs}")`; cnPcFit(img, qs);')
rep('$("#app").appendChild(w); let i = -1, tmr = 0, live = true, flip = 0, waitChoice = false, token = 0;', '$("#app").appendChild(w); if (cnPc()) w.classList.add("pc"); let i = -1, tmr = 0, live = true, flip = 0, waitChoice = false, token = 0;')
JS = r'''
/* ---------- v1130 the Cinematic Chronicle on a PC ---------- */
const cnPc = () => innerWidth >= 900 && innerWidth / Math.max(1, innerHeight) > 1.2;
function cnPcFit(el, url) { try { el.style.setProperty("--im", `url("${url}")`); el.style.removeProperty("--fs"); if (!cnPc()) return; const im = new Image(); im.onload = () => { const bw = innerWidth * 1.12 * .88, bh = innerHeight * 1.12 * .72, k = Math.min(bw / im.naturalWidth, bh / im.naturalHeight, 1.6); el.style.setProperty("--fs", `${Math.round(im.naturalWidth * k)}px ${Math.round(im.naturalHeight * k)}px`); }; im.src = url; } catch (e) {} }
addEventListener("resize", () => { try { const w = document.getElementById("cine"); if (!w) return; w.classList.toggle("pc", cnPc()); w.querySelectorAll(".cnimg").forEach(e => { if (e.dataset.src) cnPcFit(e, e.dataset.src); }); } catch (e) {} });
document.head.insertAdjacentHTML("beforeend", `<style>
body:has(#cine) #fbBtn,body:has(#cine) #fbW,body:has(#chr.on) #fbBtn,body:has(#chr.on) #fbW{display:none!important}
#cine.pc .cnimg{background-image:none!important}
#cine.pc .cnimg::before{content:"";position:absolute;inset:0;background:var(--im) center/cover no-repeat;filter:blur(34px) brightness(.4) saturate(1.15);transform:scale(1.08)}
#cine.pc .cnimg::after{content:"";position:absolute;inset:14% 6%;background:var(--im) center/var(--fs,contain) no-repeat;filter:drop-shadow(0 18px 40px rgba(0,0,0,.65))}
#cine.pc .cnimg.wide::after{inset:10% 4%}
@media (min-width:1000px) and (orientation:landscape){
 #cine .cnsub p,#chr .chsub p{max-width:min(1100px,72vw);font-size:clamp(18px,.9vw + 9px,30px)}
 #cine .cnsub.tx p,#cine .cnsub.tx small{max-width:min(980px,64vw)}#cine .cnsub.tx p{font-size:clamp(16px,.75vw + 8px,26px);padding:16px 20px}
 #cine .cnchip,#chr .chtitle small,#chr .chband b,#chr .chband span{font-size:clamp(12px,.45vw + 6px,18px)}
 #cine .cnsub small{font-size:clamp(11px,.4vw + 6px,16px)}
 #cine .cnq{max-width:min(900px,60vw);font-size:clamp(18px,.8vw + 8px,28px)}
 #chr .chtitle h2{font-size:clamp(54px,3.6vw,96px)}#chr .chtitle p{font-size:clamp(18px,.9vw + 8px,30px)}
 #cine .cnskip,#chr .chskip{font-size:clamp(13px,.4vw + 8px,18px);padding:9px 18px}
 #chr .chgt{font-size:clamp(12.5px,.4vw + 8px,17px)}#chr .chg small{font-size:clamp(11px,.35vw + 7px,15px)}
 #chr .chcost b{font-size:clamp(28px,1.6vw + 8px,44px)}#chr .chcost span,#chr .chcred p{font-size:clamp(13px,.45vw + 8px,18px)}
}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1130")
