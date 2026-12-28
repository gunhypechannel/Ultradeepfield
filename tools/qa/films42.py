"""films42.py SIZE PAGE : the story films in the Cinematic Chronicle (v1342). CH=msedge; films from C:/tmp/n1/fl42 (a missing one borrows stand.mp4, stand_w.mp4)"""
import asyncio,sys,os; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ,PG=sys.argv[1:3]; F="C:/tmp/n1/fl42/"; BAD=[]; REQ=[]; os.environ["DOCS"]="C:/home/claude/ultradeepfield/docs"
def ok(n,c,x=""): print("PASS" if c else "FAIL",SZ,n,x,flush=True); c or BAD.append(n)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); q=lambda j:g.evaluate("q=>__E(q)",j); w=g.wait_for_timeout; shot=lambda n:g.screenshot(path=f"C:/tmp/n1/fl42_{SZ}_{n}.jpg",type="jpeg",quality=88)
        async def film(r):
            n=r.request.url.split("/films/")[1].split("?")[0]
            if n=="youtube.json": return await r.fulfill(status=404)
            if n.endswith(".json"): return await r.continue_()
            REQ.append(n); f=F+n
            if not os.path.exists(f): f=F+("stand_w.mp4" if "_w" in n else "stand.mp4")
            d=open(f,"rb").read(); h=r.request.headers.get("range","bytes=0-").split("=")[1].split("-"); a=int(h[0]); z=min(int(h[1]) if h[1] else len(d)-1,a+(1<<20)-1)   # 1 MB pieces: whole films pushed through the debug channel crashed the test browser
            await r.fulfill(status=206,headers={"content-type":"video/mp4","accept-ranges":"bytes","content-range":f"bytes {a}-{z}/{len(d)}"},body=d[a:z+1])
        await g.route("**/films/**",film); W,H=g.viewport_size["width"],g.viewport_size["height"]; wide=W>H; sfx="_w" if wide else ""
        await ev("if(S.tut)S.tut.off=1;S.loginNag=utcDay();say=()=>{};toast=m=>{(window.__T=window.__T||[]).push(m)};closeSheet()"); await w(400)
        lib=lambda:q("JSON.stringify(fmLib().map(f=>[f.k,f.on,fm91Sil(f)]))")
        ok("version",await q("GAME_V")>=1342)
        import json
        ok("one pop-up for the new films",await q("(()=>{const t=toast,s=S.fmSeen,L=[];toast=m=>L.push(m);S.fmSeen={};try{fmNewCheck()}finally{toast=t;S.fmSeen=s}return L.length===1&&/3 new films/.test(L[0])})()"))
        L={k:(on,sil) for k,on,sil in json.loads(await lib())}
        ok("open now: trailer, Keeper, One Name",all(L[k]==(True,False) for k in("s2t","b7","b8")),str(L)); ok("sealed: recap, two signal films, chapters",not any(L[k][0] for k in("s1r","b9","b6","c:0","c:4")))
        for d,k in((8,"s1r"),(36,"b9"),(50,"b6")): ok(f"{k} opens on time",await q(f"(()=>{{const n=TSKEW;TSKEW=Date.UTC(2026,11,27)+{d}*DAY-Date.now();try{{return fmLib().find(f=>f.k==='{k}').on&&!fmLib().find(f=>f.k==='c:0').on}}finally{{TSKEW=n}}}})()"))
        
        for i in range(4):
            await ev("openSheet({type:'archives'})"); await w(1200)
            if await q("!!sheet"): break
            print("   sheet closed itself, try",i+1,await q("JSON.stringify(window.__T||0)"))
        try: await g.wait_for_selector(".fmlib",state="attached",timeout=8000)
        except Exception: print("no shelf:",await q("JSON.stringify({sheet,err:(()=>{try{return fmLibHTML().length}catch(e){return ''+e}})(),arch:(()=>{try{return shArch().length}catch(e){return ''+e}})(),dom:document.querySelector('.sheet')&&document.querySelector('.sheet').innerText.slice(0,200)})")); await shot("noshelf")
        await ev("document.querySelectorAll('#adv').forEach(e=>e.remove())"); await shot("top"); await g.evaluate("()=>document.querySelector('[data-act=flShelf]').click()"); await w(4600)
        ok("the button at the top reaches the shelf",await g.evaluate("()=>{const r=document.querySelector('.fmcard .fmp').getBoundingClientRect();return r.top>0&&r.top<innerHeight*.75&&r.height>80&&/3 ready/.test(document.querySelector('[data-act=flShelf]').textContent)}")); await shot("shelf")
        ok("shelf cards and pictures",await g.evaluate("async()=>{const c=[...document.querySelectorAll('.fmcard')];if(c.length<9||c.length>20)return false;for(const k of ['s2t','s1r','b7','b8','b9','b6']){const r=await fetch('art/film/'+k+'.webp');if(!r.ok)return false}return true}"))
        ok("no sideways overflow",await g.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"))
        async def play(k,name):
            n=len(REQ); await g.evaluate("k=>document.querySelector(`.fmplay[data-k=\"${k}\"]`).click()",k); await w(700); await g.evaluate("()=>document.getElementById('fm91')?.click()")
            try: await g.wait_for_function("()=>{const v=document.querySelector('#fmnewv.flv video');return v&&v.currentTime>.6}",timeout=9000); r=True
            except Exception: r=False
            ok(f"{k} plays {name}",r and name in REQ[n:],str(REQ[n:n+2])+" "+str(await g.evaluate("()=>{const v=document.querySelector('#fmnewv video');return v&&[v.videoWidth,v.videoHeight,v.muted,v.volume]}"))); return r
        async def fit(): return await g.evaluate("()=>{const v=document.querySelector('#fmnewv video').getBoundingClientRect(),b=document.querySelector('#fmnewv .btn').getBoundingClientRect();return [v.left>=-1&&v.right<=innerWidth+1&&v.top>=-1&&v.bottom<=innerHeight+1&&b.right<=innerWidth&&b.bottom<=innerHeight+1&&b.height>=43,Math.round(v.width),Math.round(v.height)]}")
        await play("b7",f"sf_b7{sfx}.mp4"); ok("story lock on",await q("G.cineOn===1")); await g.evaluate("()=>{document.querySelector('#fmnewv video').currentTime=13}"); await w(1300); r=await fit(); ok("player fits",r[0],str(r)); await shot("play")
        await g.click("#fmnewv .btn"); await w(500); ok("Close",await q("!document.getElementById('fmnewv')&&!G.cineOn&&!!sheet"))
        await play("b8",f"sf_b8{sfx}.mp4"); await g.keyboard.press("Escape"); await w(500); ok("Escape closes only the film",await q("!document.getElementById('fmnewv')&&!!sheet"))
        await play("s2t",f"sf_s2t{sfx}.mp4"); await g.evaluate("()=>{const v=document.querySelector('#fmnewv video');v.currentTime=v.duration-.6}"); 
        try: await g.wait_for_function("()=>!document.getElementById('fmnewv')",timeout=15000)
        except Exception: pass
        ok("closes at the end",await q("!document.getElementById('fmnewv')&&!G.cineOn"),str(await g.evaluate("()=>{const v=document.querySelector('#fmnewv video');return v&&[v.currentTime,v.duration,v.paused,v.ended,v.seeking,v.readyState]}")))
        await ev("ACT.fmWatch({k:'s1r'})"); await w(300); ok("sealed film cannot be opened",await q("!document.getElementById('fm91')&&!document.getElementById('fmnewv')"))
        # chapters: held or preview = the new film, cracked = the in-game edition
        await ev("window.__o=fmChOut;window.__c=null;fmChOut=c=>c<5?window.__c||'held':null;window.__chp=null;fmChPlay=(c,e)=>{__chp=c+e}"); await ev("render(true)"); await w(500)
        for c in range(5): await play(f"c:{c}",f"ch{c+1}{sfx}.mp4"); await g.keyboard.press("Escape"); await w(300)
        await ev("window.__c='cracked';ACT.fmWatch({k:'c:0'})"); await w(300); await g.evaluate("()=>document.getElementById('fm91')?.click()"); await w(500); ok("cracked chapter keeps the in-game edition",await q("__chp")=="0cracked")
        await ev("fmChOut=__o;openSheet({type:'archives'})"); await w(400)
        await g.unroute("**/films/**"); await g.route("**/films/**",lambda r:r.fulfill(status=404)); await ev("window.__T=[];flPlay('b6')"); await w(1500); ok("missing film says so",await q("!document.getElementById('fmnewv')&&__T.filter(x=>/didn't load/.test(x)).length===1&&!G.cineOn"),await q("JSON.stringify(__T)"))
        ok("no page errors",not g.errs,str(g.errs[:3])); print(SZ,"FAILED" if BAD else "all passed",BAD); await b.close()
asyncio.run(main())
