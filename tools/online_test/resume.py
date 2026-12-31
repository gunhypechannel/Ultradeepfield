"""resume.py SIZE : the game rests behind every kind of film and carries on after it, opened by real taps"""
import asyncio,sys,os; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; os.environ["DOCS"]="C:/home/claude/ultradeepfield/docs"; os.environ["CH"]="msedge"; U="https://gunhypechannel.github.io/udf-media/films/"; ok=bad=0
def chk(n,c,x=""):
    global ok,bad; ok+=bool(c); bad+=not c; print("PASS" if c else "FAIL",SZ,n,x,flush=True)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,"C:/tmp/n1/np/page.html")
        async def film(r): await r.fulfill(status=302,headers={"location":U+r.request.url.split("/films/")[1],"access-control-allow-origin":"*"})
        await g.route(lambda u:"/films/" in u and "github.io" not in u,film)
        await g.evaluate("()=>{for(const P of [WebGLRenderingContext.prototype,WebGL2RenderingContext.prototype]){const f=P.drawElements;P.drawElements=function(){window.__gl=(window.__gl||0)+1;return f.apply(this,arguments)}}}")
        gl=lambda:g.evaluate("()=>window.__gl||0"); st=lambda e:g.evaluate("e=>__E(e)",e)
        async def rate(ms=1500): a=await gl(); await g.wait_for_timeout(ms); return ((await gl())-a)*1000/ms
        playing=lambda s:g.wait_for_function("s=>{const v=document.querySelector(s);return v&&v.currentTime>.6}",arg=s,timeout=15000,polling=150)
        await ev("if(S.tut)S.tut.off=1;S.loginNag=utcDay();say=()=>{};advIntro=()=>false;G.owner=0;FLY.L={};FLY.at=Date.now();closeSheet();view='base';render()"); await g.wait_for_timeout(4000)
        r0=await rate(); await ev("openSheet({type:'archives'})"); await g.wait_for_timeout(1500)
        btn=g.locator('.sheet [data-act="fmWatch"][data-k="b7"]').first; await btn.scroll_into_view_if_needed(); await g.wait_for_timeout(500); SC="()=>Math.max(...[...document.querySelectorAll('.sheet,.sheet *')].map(e=>e.scrollTop))"; s0=await g.evaluate(SC); await btn.click(); await g.wait_for_timeout(1200); card=await rate(900)
        await playing('#fmnewv video'); r1=await rate(); chk("tap opens the film, game rests",r1==0,f"draws/s before {r0:.0f}, title card {card:.0f}, film {r1:.0f}"); await g.screenshot(path=f"r_{SZ}_film.jpg",type="jpeg",quality=70)
        await g.locator('[data-act="fmNewClose"]').click(); await g.wait_for_timeout(700); s7=await g.evaluate(SC); await g.wait_for_timeout(3500); s1=await g.evaluate(SC); vis=await btn.evaluate("e=>{const r=e.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight}"); chk("page is where it was",vis,f"{s0:.0f} -> {s7:.0f} -> {s1:.0f}"); await g.screenshot(path=f"r_{SZ}_after.jpg",type="jpeg",quality=70)
        await ev("closeSheet()"); await g.wait_for_timeout(1500); r2=await rate(); chk("base moves again",r2>min(r0*.5,800),f"{r2:.0f}/s"); chk("panel closed cleanly",await g.evaluate("()=>!document.querySelector('.sheet')||!document.querySelector('.sheet').offsetParent"))
        await ev("flPlay('c:0')"); await playing('#fmnewv video'); await g.evaluate("()=>{const v=document.querySelector('#fmnewv video');v.currentTime=v.duration-1}"); await g.wait_for_timeout(3000); chk("closes by itself at the end",await st("!document.getElementById('fmnewv')&&!FLR.on&&!G.cineOn"))
        await ev("flPlay('s2t')"); await playing('#fmnewv video'); await ev("openSheet({type:'archives'})"); await g.wait_for_timeout(500); await g.keyboard.press("Escape"); await g.wait_for_timeout(900); chk("a page asked for meanwhile appears after",await g.evaluate("()=>{const e=document.querySelector('.sheet');return !!e&&e.offsetHeight>50}")); await ev("closeSheet()")
        await ev("view='galaxy';render()"); await g.wait_for_timeout(5000); q0=await rate(); await ev("evfPlay('krk',false)"); await playing('.cine.evf video'); await g.wait_for_timeout(500); q1=await rate(1000); await g.screenshot(path=f"r_{SZ}_ev.jpg",type="jpeg",quality=70); await g.keyboard.press("Escape"); await g.wait_for_timeout(1500); q2=await rate(); chk("event film: map rests, then moves",q1==0 and q2>q0*.4,f"{q0:.0f} / {q1:.0f} / {q2:.0f}")
        await ev("window.__bo=0;anBoPlay({then:()=>{window.__bo=1}})"); await playing('#anbo video'); a1=await rate(900); await g.locator('[data-act="anBoSkip"]').click(); await g.wait_for_timeout(1800); chk("breakout film: rests, skips, carries on",a1==0 and await st("window.__bo===1&&!FLR.on") and (await rate())>q0*.3,f"{a1:.0f}")
        await ev("FLY.L={b8:{w:'VK_-38c9Uh4',t:'ysmvqG-tjHY'}};flPlay('b8')"); await g.wait_for_timeout(4000); y=await rate(1000); chk("YouTube film: game rests",y==0 and await st("!!document.querySelector('#fmnewv')"),f"{y:.0f} own file" if await st("!!document.querySelector('#fmnewv video')") else f"{y:.0f} YouTube"); await g.keyboard.press("Escape"); await ev("ACT.fmNewClose()"); await g.wait_for_timeout(800); chk("nothing left held",await st("!FLR.on&&FLR.q.size===0&&FLR.idle.length===0&&!document.documentElement.classList.contains('flrest')"))
        g.errs=[e for e in g.errs if "network error" not in e]; chk("no page errors",not g.errs,str(g.errs[:3])); print(SZ,"passed",ok,"failed",bad); await b.close()
asyncio.run(main())
