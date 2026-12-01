"""v919: three more Chamber companions drawn in code (a reconnaissance drone, a miniature orbital station, an energy familiar)."""
import sys, json
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 918;", "const GAME_V = 919;")
# the content: appended to the companions list in CM_CFG before CM_CP is built
rep('["eye","Floating Celestial Eye","#ffd47a","eye","mythic",{"sea":[20,21]}]]', '["eye","Floating Celestial Eye","#ffd47a","eye","mythic",{"sea":[20,21]}],["drone","Reconnaissance Drone","#ff5a4a","drone","rare",{"lv":15}],["station","Miniature Orbital Station","#bfe8ff","station","epic",{"vt":30}],["wisp","Energy Familiar","#ff6ad5","wisp","legendary",{"sea":[4]}]]')
rep('if (it.st === "eye") return `<div class="cmcp eye" style="${st}"><i></i><b></b></div>`;', 'if (it.st === "eye") return `<div class="cmcp eye" style="${st}"><i></i><b></b></div>`; if (it.st === "drone" || it.st === "station" || it.st === "wisp") return `<div class="cmcp ${it.st}" style="${st}"><i></i><b></b><u></u></div>`;')
CSS = """
.cmcp.drone i{position:absolute;left:9px;top:16px;width:28px;height:14px;border-radius:50% 50% 40% 40%;background:linear-gradient(180deg,#9aa6b2,#3a4450 60%,#1a2028);box-shadow:inset 0 1px 0 #fff6}
.cmcp.drone b{position:absolute;left:19px;top:22px;width:8px;height:8px;border-radius:50%;background:radial-gradient(circle,#fff,var(--cc) 45%,transparent 70%);box-shadow:0 0 10px var(--cc);animation:cmpulse 3s ease-in-out infinite}
.cmcp.drone u{position:absolute;left:1px;top:10px;width:44px;height:6px;border-radius:50%;border:1px solid rgba(220,235,255,.5);box-shadow:0 0 6px rgba(200,230,255,.4);animation:cmrotor .5s linear infinite}
.cmcp.station i{position:absolute;inset:6px 0;border-radius:50%;border:3px solid #cfd8e2;box-shadow:0 0 8px var(--cc),inset 0 0 4px #0008;transform:rotateX(62deg);animation:cmspin 40s linear infinite}
.cmcp.station b{position:absolute;left:19px;top:13px;width:8px;height:20px;border-radius:3px;background:linear-gradient(90deg,#8a96a2,#e8f0f8,#8a96a2)}
.cmcp.station u{position:absolute;left:21px;top:19px;width:4px;height:4px;border-radius:50%;background:var(--cc);box-shadow:0 0 8px var(--cc);animation:cmpulse 4s ease-in-out infinite}
.cmcp.wisp i{position:absolute;inset:13px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff,var(--cc) 45%,transparent 72%);box-shadow:0 0 18px var(--cc),0 0 36px color-mix(in srgb,var(--cc) 50%,transparent);animation:cmbreath 4s ease-in-out infinite}
.cmcp.wisp b,.cmcp.wisp u{position:absolute;width:6px;height:6px;border-radius:50%;background:var(--cc);box-shadow:0 0 8px var(--cc);left:20px;top:20px;animation:cmwisp 6s linear infinite}
.cmcp.wisp u{animation-delay:-3s;width:4px;height:4px}
.cmst:not(.mini)>.cmcp{right:17%}
.cmst.calm .cmcp.drone u,.cmst.calm .cmcp.wisp b,.cmst.calm .cmcp.wisp u{animation:none}
@keyframes cmrotor{from{transform:scaleX(1)}50%{transform:scaleX(.6)}to{transform:scaleX(1)}}
@keyframes cmwisp{from{transform:rotate(0) translateX(20px) scale(1);opacity:1}to{transform:rotate(360deg) translateX(20px) scale(.6);opacity:.4}}"""
A = 'el.id = "cmcss4"; el.textContent = `'
rep(A, A + CSS)
open(p, "w", encoding="utf-8").write(s); print("ok")
