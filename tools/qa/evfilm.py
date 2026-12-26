"""evfilm.py SIZE : event cutscenes in their real flows. Needs CH=msedge (MP4) and C:/tmp/n1/test2.html = the build"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; H=f"C:/tmp/n1/test_ev_{SZ}.html"; T0=open("C:/tmp/n1/test2.html",encoding="utf-8",newline="").read()
for a in ("evfLive","tutOn"): assert T0.count(f"const {a} =")==1; T0=T0.replace(f"const {a} =",f"let {a} =") # the test sets these two by hand
open(H,"w",encoding="utf-8",newline="").write(T0); SH=lambda n:f"C:/tmp/n1/ev_{SZ}_{n}.jpg"; BAD=[]
def ok(n,c,x=""): print("PASS" if c else "FAIL",n,x,flush=True); c or BAD.append(n)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,H); q=lambda j:g.evaluate("q=>__E(q)",j); w=g.wait_for_timeout; shot=lambda n:g.screenshot(path=SH(n),type="jpeg",quality=85)
        async def on(ms=6000):
            try: await g.wait_for_selector(".evf.on",timeout=ms); return True
            except Exception: print("   no film:",await q("JSON.stringify({sheet:sheet&&[sheet.type,sheet.id],adv:($('#adv')||{}).innerText,lines:!!advLines,cine:G.cineOn,wb:!!G.wbShow,open:evfOpen(),el:!!EVFS.el,no:EVFS.no,battle:!!battle,tut:tutOn(),seen:S.evf})")); return False
        tap=lambda:g.evaluate("()=>document.body.click()")
        await ev("toast=m=>{(window.__T=window.__T||[]).push(m)};advIntro=()=>false;S.loginNag=utcDay();window.__say=say;say=()=>{};window.__os=[];{const o=openSheet;openSheet=function(s){__os.push([s&&s.type,new Error().stack.split('\\n').slice(2,6).map(x=>x.trim().slice(0,60))]);return o.apply(this,arguments)}};S.evf={};if(S.tut)S.tut.off=1;closeSheet()"); await w(500)
        print("audio",await q("JSON.stringify([AU.muted,AU.sfxOn,AU.vol,AU.sv,!!AU.ctx])"),"version",await q("GAME_V"))
        # every film reached its end and drew its name
        print("live now, by the game's own calendar:",await q("Object.keys(EVF).filter(k=>evfLive(k,now())).join()||'none'"),"| next:",await q("Object.keys(EVF).filter(k=>k!=='cube').map(k=>[k,wbNext(k,now())]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]+' '+new Date(x[1]).toISOString().slice(0,16)).join()"))
        ok("live check follows the game's calendar",await q("(()=>{const k='dev',t=wbNext(k,now())+6e4;return evfLive(k,t)===(wbOn(k,t)&&(wbState(t).hp[k]|0)>0)&&!evfLive(k,t-12e4)&&evfLive('cube',evStart(evWeek(now())+1)+6e4)})()"))
        await ev("window.__L='dev';evfLive=k=>k===__L")
        await ev("window.__said=[];S.evf={};S.arch=S.arch||{};window.__k=archKeyOf('dev');S.arch[__k]=0;archUnlock=(k,l)=>{k===__k&&__said.push('record '+(EVFS.el?'early':'after'));S.arch[k]=l};advHolo=()=>__said.push('line '+(EVFS.el?'early':'after'));openSheet({type:'wboss',id:'dev'})"); await tap(); r=await on(); ok("first open plays",r)
        ok("game music down, story lock on",await q("G.cineOn===1"))
        await w(6400); ok("name shows",await q("document.querySelector('.evfn.on b').textContent==='Orbital Devourer'")); await shot("dev")
        bx=await q("(()=>{const r=document.querySelector('.evfn b').getBoundingClientRect();return JSON.stringify([r.left>=0&&r.right<=innerWidth&&r.bottom<innerHeight,Math.round(r.width),innerWidth,EVFS.v.videoWidth,EVFS.v.muted,+EVFS.v.volume.toFixed(2)])})()"); ok("name fits",bx.startswith("[true"),bx)
        await w(4600); ok("ends by itself",await q("!document.querySelector('.evf')&&!G.cineOn&&S.evf.dev===1&&sheet.type==='wboss'"))
        ok("first visit: the record comes after the film",await q("window.__said.join()")=="record after",await q("window.__said.join()")); await w(300); await shot("sheet"); ok("Replay on the boss page",await q("!!document.querySelector('.evfb')"))
        await ev("closeSheet()"); await w(300); await ev("openSheet({type:'wboss',id:'dev'})"); await tap(); await w(1500); ok("does not play twice",await q("!document.querySelector('.evf')"))
        await g.evaluate("()=>document.querySelector('.evfb').click()"); ok("Replay plays",await on()); await w(800); await g.click(".evf .cinex:not(.evfs)"); await w(1000); ok("Skip closes it",await q("!document.querySelector('.evf')&&!G.cineOn&&sheet&&sheet.type==='wboss'"))
        await g.evaluate("()=>document.querySelector('.evfb').click()"); await on(); await w(500); await g.keyboard.press("Escape"); await w(1000); ok("Escape closes only the film",await q("!document.querySelector('.evf')&&!!sheet"))
        await ev("closeSheet()"); await w(300)
        await ev("__said=[];S.evf={};openSheet({type:'wboss',id:'dev'})"); await tap(); r=await on(); await w(900); r and await g.click(".evf .cinex:not(.evfs)",timeout=3000); await w(1800); ok("later visit: the boss line comes after the film",await q("__said.join()")=="line after",await q("__said.join()"))
        await ev("closeSheet()"); await w(300); await ev("__said=[];S.evf={};openSheet({type:'wboss',id:'dev'})"); await w(2200); ok("no film started: the line is not lost",await q("__said.join()")=="line after"); await ev("closeSheet()"); await w(300)
        await ev("S.evf={};__say(['Test line.']);openSheet({type:'wboss',id:'dev'})"); await tap(); await w(1200); a=await q("!!document.querySelector('#adv')&&!document.querySelector('.evf')"); ok("waits while the Advisor talks",a)
        for _ in range(4):
            if await q("!!document.querySelector('#adv')"): await g.evaluate("()=>{const a=document.querySelector('#adv');(a.querySelector('[data-act=advNext],[data-act=advSkip],.x,button')||a).click()}"); await w(700)
        await tap(); ok("then plays when she is done",await on()); await g.keyboard.press("Escape"); await w(1200); await ev("closeSheet()"); await w(300)
        # the Events page tabs
        for tab,k in (("sboss","war"),("tboss","tyr"),("cube","cube")):
            await ev(f"window.__L='{k}';closeSheet();window.__os=[];ACT.events({{ev:'{tab}'}})"); await w(500); await tap(); shown=await q("evfShown()")==tab; r=await on(6000 if shown else 1500)
            if tab=="cube" and not shown: print("   opened by:",await q("JSON.stringify(__os)"))
            if not shown: ok(f"events page {tab}: tab not open this season, no film",not r); continue
            ok(f"events page {tab}",r and await q(f"EVFS.v.src.includes('ev-{k}-')"))
            if r: await w(700); await g.keyboard.press("Escape"); await w(1000)
            await ev("render(true)"); await w(400); await shot("tab_"+tab); ok(f"replay button on {tab}",await q("/Replay/.test((document.querySelector('.evx .evfb')||{}).textContent)"))
        ok('cube tab really shown',shown)
        await ev("openSheet({type:'events',ev:'cube'});S.evf={}"); await w(400); ok('events window over the page: the front tab counts',await q('evfShown()')=='cube'); await tap(); ok('events window plays the film',await on()); await g.keyboard.press('Escape'); await w(1000)
        await ev("closeSheet()"); await w(200)
        # not while it is away, in the Academy, or in reduced motion
        await ev("window.__L='none';S.evf={};openSheet({type:'wboss',id:'krk'})"); await tap(); await w(1200); ok("quiet when the event is not live",await q("!document.querySelector('.evf')")); await ev("closeSheet()")
        await ev("window.__L='krk';window.__to=tutOn;tutOn=()=>true;openSheet({type:'wboss',id:'krk'})"); await tap(); await w(1200); ok("quiet in the Academy",await q("!document.querySelector('.evf')")); await ev("tutOn=__to;closeSheet()")
        # leaving the page before it loads cancels it; a missing file says so
        await ev("openSheet({type:'wboss',id:'krk'})"); await ev("evfPlay('krk',true);closeSheet()"); await w(2500); ok("closed page cancels it",await q("!document.querySelector('.evf')&&!(S.evf||{}).krk"))
        await g.route("**/ev-lev-*",lambda r:r.fulfill(status=404)); await ev("window.__T=[];evfPlay('lev',false)"); await w(2500); ok("missing file: message, no block",await q("!document.querySelector('.evf')&&__T.length===1&&!G.cineOn")); await g.unroute("**/ev-lev-*")
        # all ten: load, name, frame at the reveal
        for k in "war ovl dev krk lev brd tyr wym col cube".split():
            await ev(f"evfPlay('{k}',false)"); r=await on(9000)
            if r: await ev("EVFS.v.playbackRate=4"); await g.wait_for_function("()=>__E('EVFS.v.currentTime>8')",timeout=9000); await ev("EVFS.v.pause()"); await w(700); await shot("f_"+k); bx=await q("(()=>{const r=document.querySelector('.evfn b').getBoundingClientRect();return document.querySelector('.evfn.on')&&r.left>=0&&r.right<=innerWidth})()"); await g.keyboard.press("Escape"); await w(900)
            ok("film "+k,r and bx)
        ok("no page errors",not g.errs,str(g.errs[:3])); print(SZ,"FAILED:" if BAD else "all passed",BAD); await b.close()
asyncio.run(main())
