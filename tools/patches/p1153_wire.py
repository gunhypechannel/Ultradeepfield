"""v1153 THE CINEMATIC CHRONICLE, OPEN FOR THE OWNER AND SIZED FOR A PC (owner: "have all of the cinematic chronicle decrypted for me so i
can make sure all the videos have been optimized for PC, animas was still only showing phone version").
* The owner's Chronicle shelf shows every film as released (no encrypted cards), so each can be watched start to finish.
* The two Anima films (the Lost Chronicles teaser and the Breakout) were made upright for phones (720x1280). On a PC they now play full
  height in the middle of the screen over a blurred, darkened copy of the same film that fills the width and stays in sync, the same
  treatment the other Chronicle films got in v1130. (A true widescreen cut needs the film's source shots, which aren't on hand.)
GAME_V 1153."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1153;", s); assert k == 1
rep("const live = f.on && !fm91Sil(f), col = fm91Col(f, fi);", "const live = f.on && (!!G.owner || !fm91Sil(f)), col = fm91Col(f, fi);")
JS = r'''
/* ---------- v1153 upright films on a PC: full height over a blurred copy of themselves ---------- */
function fmPcWrap(w) { try { if (!w || w.dataset.pc || !cnPc()) return; const v = w.querySelector("video"); if (!v) return; w.dataset.pc = 1; w.classList.add("fmpc");
    const bg = document.createElement("video"); bg.className = "fmpcbg"; bg.muted = true; bg.playsInline = true; bg.preload = "auto"; bg.src = v.currentSrc || v.src; bg.setAttribute("aria-hidden", "true"); w.appendChild(bg);
    const sync = () => { try { if (Math.abs(bg.currentTime - v.currentTime) > .25) bg.currentTime = v.currentTime; if (v.paused !== bg.paused) (v.paused ? bg.pause() : bg.play().catch(() => {})); } catch (e) {} };
    ["play", "pause", "seeked", "timeupdate", "ratechange"].forEach(ev => v.addEventListener(ev, sync)); bg.play().catch(() => {}); } catch (e) {} }
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n && (n.id === "fmnewv" || n.id === "anbo")) setTimeout(() => fmPcWrap(n), 0); }).observe(document.body, { childList: true });
addEventListener("resize", () => { try { for (const id of ["fmnewv", "anbo"]) { const w = document.getElementById(id); if (w && !w.dataset.pc) fmPcWrap(w); } } catch (e) {} });
document.head.insertAdjacentHTML("beforeend", `<style>
.fmpc{overflow:hidden}
#fmnewv.fmpc .fmpcbg,#anbo.fmpc .fmpcbg{position:absolute;max-width:none;max-height:none;border-radius:0;box-shadow:none;background:none;inset:-6%;width:112%;height:112%;object-fit:cover;filter:blur(38px) brightness(.38) saturate(1.15);pointer-events:none;z-index:0}
#fmnewv.fmpc .fmnv-in{z-index:1}
#fmnewv.fmpc video:not(.fmpcbg){max-height:calc(100vh - 72px);height:calc(100vh - 72px);width:auto;border-radius:10px;box-shadow:0 24px 70px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.06)}
#anbo.fmpc video:not(.fmpcbg){position:relative;z-index:1;height:100vh;width:auto;max-width:none;box-shadow:0 0 90px rgba(0,0,0,.8)}
#anbo.fmpc>button{z-index:2}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1153")
