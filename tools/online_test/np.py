"""np.py SIZE SECS : a brand-new player on the released page: what plays, in order and when (nothing is injected; taps only what a player would)"""
import asyncio,sys,os,json,time,functools,threading,http.server; sys.path.insert(0,"C:/tmp/n1"); from pg import Q,SIZES
from playwright.async_api import async_playwright
SZ=sys.argv[1]; SEC=int(sys.argv[2]); W,H,D,M=SIZES[SZ]
P="""()=>{const q=s=>document.querySelector(s),t=e=>e?(e.innerText||'').replace(/\\s+/g,' ').trim().slice(82,330):null,E=c=>{try{return __E(c)}catch(e){return null}};
 return JSON.stringify({opn:q("#opn")?t(q("#opn"))||"playing":null,sheet:E("sheet&&sheet.type"),cine:t(q('#cine')),battle:!!E('battle'),adv:t(q('#adv')),celeb:t(q('#celeb')),chr:!!q('#chr'),film:q('video')?[...document.querySelectorAll('video')].filter(v=>!v.paused&&v.offsetParent).map(v=>v.src.split('/').pop().slice(0,40)):[],toast:[...document.querySelectorAll('.toast,#toast,.tst')].map(t).filter(Boolean).slice(0,3),tut:E('S&&S.tut?S.tut.i:null'),seen:E('S&&S.fmSeen?Object.keys(S.fmSeen).join():null'),cin:E('S&&S.cinSeen'),pro:E('S&&S.proWin')})}"""
async def main():
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory="C:/tmp/udfmain/docs")); threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge",args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=min(D,1.5),is_mobile=M,has_touch=M)
        html=open("C:/tmp/n1/np/page.html",encoding="utf-8").read().replace('const GAME_V','window.__T=[];const GAME_V',1); T=open("C:/tmp/poses/three.min.js",encoding="utf-8").read()
        async def page(r): await r.fulfill(status=200,content_type="text/html; charset=utf-8",body=html)
        await c.route("**/test2.html",page); await c.route("https://cdnjs.cloudflare.com/**",lambda r:r.fulfill(status=200,content_type="application/javascript",body=T))
        for u in("https://www.gstatic.com/**","https://cdn.jsdelivr.net/**","https://fonts.g*/**"): await c.route(u,lambda r:r.abort())
        async def yt(r): await r.fulfill(status=200,content_type="application/json",body=open("C:/tmp/n1/cq/swap/youtube.json").read())
        await c.route("**/films/youtube.json",yt); g=await c.new_page(); er=[]; g.on("pageerror",lambda e:er.append(str(e)[:200]))
        await g.goto(f"http://127.0.0.1:{srv.server_address[1]}/test2.html",wait_until="domcontentloaded"); t0=time.time(); last=None; n=0; hook=0
        while time.time()-t0<SEC:
            try:
                if not hook: hook=await g.evaluate("()=>{try{__E('{const t0=toast;toast=function(m){window.__T.push([Math.round(performance.now()/1000),m]);return t0.apply(this,arguments)}}');return 1}catch(e){return 0}}")
                s=json.loads(await g.evaluate(P))
            except Exception as e: s={"err":str(e)[:80]}
            k=json.dumps({a:(bool(v) if a in("opn","cine","adv","celeb") else v) for a,v in s.items()})
            if k!=last or ((s.get("cine") or s.get("opn")) and n%6==0): 
                print(f"{time.time()-t0:5.1f}s",json.dumps({a:v for a,v in s.items() if v not in(None,False,[],"")},ensure_ascii=False)[:420],flush=True)
                if (k!=last or n%10==0) and n<900: await g.screenshot(path=f"run3/{SZ}_{int(time.time()-t0):03d}.jpg",type="jpeg",quality=60)
            last=k; n+=1
            # what a player taps: Begin, the choice, Continue; films and battles are left to play
            await g.evaluate("""()=>{const v=e=>e&&e.offsetParent!==null; const o=document.querySelector('#opn [data-op=go]'); if(v(o)&&!o.closest('.out'))return o.click();
              const w=[...document.querySelectorAll('#opn [data-op=fac].go,#opn .opch [data-op]')].filter(b=>b.getClientRects().length&&!/skip/i.test(b.innerText)); if(w.length){const x=document.querySelector('#opn [data-op=fac].go')||w[0]; if(!x.__t)x.__t=Date.now(); else if(Date.now()-x.__t>2500){x.__t=Date.now();x.click()} return}
              const a=document.querySelector('#adv'); if(a&&!a.__t){a.__t=Date.now()} if(a&&Date.now()-a.__t>5000){a.__t=Date.now();const n=a.querySelector('[data-act*=dv]:not([data-act*=kip])')||a;n.click();return}
              const c=document.querySelector('#celeb button'); if(v(c)){if(!c.__t)c.__t=Date.now(); else if(Date.now()-c.__t>4000)c.click(); return}
              const h=[...document.querySelectorAll('#cine button')].filter(b=>b.getClientRects().length&&!/skip/i.test(b.innerText)); if(h.length){const x=h[0]; if(!x.__t)x.__t=Date.now(); else if(Date.now()-x.__t>2500){x.__t=Date.now();x.click()}}}""")
            await g.wait_for_timeout(900)
        print("toasts",json.dumps(await g.evaluate("()=>window.__T"),ensure_ascii=False)[:900]); print("errors",er[:4])
        print("shelf",await g.evaluate("()=>{try{return __E(\"FL_SH.on=1,JSON.stringify(fmLib().map(f=>[f.k,f.n,f.on?'READY':f.lock]))\")}catch(e){return ''+e}}")); await b.close()
asyncio.run(main())
