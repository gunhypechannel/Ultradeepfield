"""evq.py SIZE [LIVEURL]: the Ascension film in the game: once by itself when she is Unbound, replay, skip, never early"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; H=f"C:/tmp/n1/cq/hall/ev_{SZ}.html"; T=open("C:/tmp/n1/cq/hall/test2.html",encoding="utf-8",newline="").read(); BAD=[]
if T.count("const tutOn =")==1: T=T.replace("const tutOn =","let tutOn =")
open(H,"w",encoding="utf-8",newline="").write(T)
def ok(n,c,x=""): print("PASS" if c else "FAIL",n,x,flush=True); c or BAD.append(n)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,H); q=lambda j:g.evaluate("q=>__E(q)",j); w=g.wait_for_timeout; tap=lambda:g.evaluate("()=>document.body.click()"); shot=lambda n:g.screenshot(path=f"C:/tmp/n1/cq/hall/ev_{SZ}_{n}.jpg",type="jpeg",quality=88)
        await ev("toast=()=>{};note=()=>{};advIntro=()=>false;S.loginNag=utcDay();S.evf={};if(S.tut)S.tut.off=1;closeSheet()"); await w(400)
        ok("version",await q("GAME_V")==1349)
        ok("players before the Eclipse: nothing",await q("(()=>{const o=eclDone;try{eclDone=()=>0;S.pnPrev=null;return !pnCqOn()&&!evfLive('cq',now())&&!shPn().includes('pn_cq')}finally{eclDone=o}})()"))
        await ev("window.__F=0;{const p0=pnState;pnState=function(T){const s=p0.apply(this,arguments);if(s.t.cq&&window.__F!=null)s.t.cq=Object.assign({},s.t.cq,{live:true,aw:1,dead:0,fi:__F,F:PN_BY.cq.forms[__F]});return s}};pnCqOn=()=>true"); await ev("PNL={}")
        ok("first form: no film",not await q("evfLive('cq',now())"))
        await ev("ACT.hcGo({id:'pn_cq'})"); await w(5000); await shot("p0"); ok("first form panel is open",await q("document.body.innerText.includes('Cube Queen')")); await tap(); await w(900); ok("first form panel: no film, no button",await q("!document.querySelector('.evf')&&!document.querySelector('[data-cqf]')"))
        await ev("say=()=>{};advLines=null;{const a=$('#adv');a&&a.remove()}"); await ev("window.__F=1;PNL={};closeSheet()"); await w(300); await ev("ACT.hcGo({id:'pn_cq'})")
        try: await g.wait_for_selector("[data-cqf]",state="attached",timeout=9000)
        except Exception: pass
        ok("new picture",await q("[...document.images].some(i=>i.src.includes('pn/cqb_w'))"))
        has=await q("!!document.querySelector('[data-cqf]')"); ok("Unbound panel has the film",has,await q("evfOpen()+' '+JSON.stringify(sheet&&[sheet.type,sheet.id])"))
        try: await g.wait_for_selector(".evf.on",timeout=15000); r=1
        except Exception: r=0
        ok("plays by itself",r,"" if r else await q("JSON.stringify({open:evfOpen(),film:!!EVFS.el,cine:G.cineOn,battle:!!battle,tut:tutOn(),wb:!!G.wbShow,lines:!!advLines,adv:($('#adv')||{}).innerText,seen:S.evf,no:EVFS.no})"))
        if r:
            await w(3000); await shot("a"); await w(6500); await shot("b"); await w(4300); await shot("c"); ok("name shows",await q("document.querySelector('.evfn.on b')&&document.querySelector('.evfn b').textContent==='The Cube Queen Unbound'")); print("   ",await q("JSON.stringify([EVFS.v.videoWidth,EVFS.v.videoHeight,EVFS.v.duration,EVFS.v.muted])")); bx=await q("(()=>{const r=document.querySelector('.evfn b').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})()"); ok("name fits",bx)
            await w(3500); ok("ends by itself",await q("!document.querySelector('.evf')&&!G.cineOn&&S.evf.cq===1"))
        await tap(); await w(900); ok("not twice",await q("!document.querySelector('.evf')"))
        await g.evaluate("()=>document.querySelector('.evfb[data-k=cq]').click()"); await w(1800); ok("replay",await q("!!document.querySelector('.evf.on')")); await g.click(".evf .cinex:not(.evfs)"); await w(1000); ok("skip",await q("!document.querySelector('.evf')&&!G.cineOn"))
        await shot("p"); ok("no errors",not g.errs,g.errs[:3]); print("BAD",BAD); await b.close()
asyncio.run(main())
