"""yt43.py SIZE PAGE [real | real=LIST.json]: story films from YouTube (v1343). 'real' plays the owner's public Announcement Trailer; with a list file it plays every film in it; otherwise a stand-in YouTube page answers."""
import asyncio,sys,os,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ,PG=sys.argv[1:3]; LIST=next((json.load(open(a[5:])) for a in sys.argv if a.startswith("real=")),None); REAL="real" in sys.argv or bool(LIST); F="C:/tmp/n1/fl42/"; BAD=[]; OWN=[]; YT=[]; MODE=["ok"]; os.environ["DOCS"]="C:/home/claude/ultradeepfield/docs"; ID="XDHyAJPFcwA"
def ok(n,c,x=""): print("PASS" if c else "FAIL",SZ,n,x,flush=True); c or BAD.append(n)
FAKE="""<body style="background:#123;color:#fff">stand-in<script>const M=%s;let on=0;const S=o=>parent.postMessage(JSON.stringify(o),'*');window.C=[];onmessage=e=>{const d=JSON.parse(e.data);C.push(d);if(M==='silent')return;if(d.event==='listening'&&!on){on=1;S({event:'onReady'});if(M==='end')setTimeout(()=>S({event:'infoDelivery',info:{playerState:0}}),1200)}if(M==='error'&&d.func==='addEventListener'&&d.args[0]==='onError')S({event:'onError',info:150})}</script>"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); q=lambda j:g.evaluate("q=>__E(q)",j); w=g.wait_for_timeout; ST=[]; g.on('pageerror',lambda e:ST.append(str(e)[:80]+' @ '+(e.stack or '')[:300]))
        async def film(r):
            n=r.request.url.split("/films/")[1].split("?")[0]
            if n=="youtube.json": return await r.fulfill(status=200,content_type="application/json",body=json.dumps(LIST or {"s2t":{"w":ID,"t":ID},"b7":{"w":ID},"b8":{"w":"<bad>","t":"x"},"s1r":{"w":ID,"t":ID}}))
            if n.endswith(".json"): return await r.continue_()
            OWN.append(n); d=open(F+n,"rb").read(); h=r.request.headers.get("range","bytes=0-").split("=")[1].split("-"); a=int(h[0]); z=int(h[1]) if h[1] else len(d)-1
            await r.fulfill(status=206,headers={"content-type":"video/mp4","accept-ranges":"bytes","content-range":f"bytes {a}-{z}/{len(d)}"},body=d[a:z+1])
        await g.route("**/films/**",film); wide=g.viewport_size["width"]>g.viewport_size["height"]
        if REAL: # the shared test page blocks Google's fonts; YouTube's own page needs them
            for u in ('https://www.gstatic.com/**','https://fonts.g*/**'): await g.route(u,lambda r:r.continue_())
        else:
            async def yt(r): YT.append(r.request.url); await r.fulfill(status=200,content_type="text/html",body=FAKE%json.dumps(MODE[0]))
            await g.route("https://www.youtube-nocookie.com/**",yt)
        await ev("if(S.tut)S.tut.off=1;S.loginNag=utcDay();say=()=>{};closeSheet()"); await w(500); ok("version",await q("GAME_V")==1343)
        await ev("flyLoad()"); 
        for _ in range(40):
            if await q("!!FLY.L.s2t"): break
            await w(250)
        ok("list loaded",await q("!!FLY.L.s2t"))
        async def until(js,t=14000):
            try: await g.wait_for_function(js,timeout=t); return True
            except Exception: return False
        own="()=>{const v=document.querySelector('#fmnewv video');return v&&v.currentTime>.3}"; gone="()=>!document.getElementById('fmnewv')"
        await ev("flPlay('s2t')"); await w(1500)
        r=await g.evaluate("()=>{const f=document.querySelector('#fmnewv iframe'),b=document.querySelector('#fmnewv .btn');if(!f)return null;const a=f.getBoundingClientRect(),c=b.getBoundingClientRect();return [a.left>=-1&&a.right<=innerWidth+1&&a.bottom<=innerHeight+1&&a.height>180&&c.bottom<=innerHeight+1&&c.right<=innerWidth+1&&c.height>=43,Math.round(a.width),Math.round(a.height),f.src]}"); ok("YouTube window fits",bool(r and r[0]),str(r))
        if REAL:
            fr=next((f for f in g.frames if "youtube" in f.url),None); t=None
            for i in range(40):
                try: t=await fr.evaluate("()=>{const v=document.querySelector('video'),e=document.querySelector('.ytp-error');return [v&&v.currentTime,v&&v.videoWidth,e&&e.innerText,document.body.innerText.slice(0,160)]}")
                except Exception as x: t=str(x)[:100]
                if isinstance(t,list) and (t[0] or 0)>2: break
                await w(500)
            ok("the real video plays",isinstance(t,list) and (t[0] or 0)>2,str(t)); await g.screenshot(path=f"C:/tmp/n1/yt43_{SZ}.jpg",type="jpeg",quality=88)
        else:
            f=next(f for f in g.frames if "youtube" in f.url);
            for _ in range(24):
                C=await f.evaluate("()=>C.map(c=>c.func||c.event)")
                if "setVolume" in C: break
                await w(250)
            ok("talks to the player",{"listening","addEventListener","setVolume"}<=set(C),str(C[:5]))
        for k in [k for k in (LIST or {}) if k!='s2t']:
            await g.click("#fmnewv .btn"); await w(400); await ev(f"flPlay('{k}')"); await w(1500); t=None
            for i in range(40):
                try: t=await next(f for f in g.frames if "youtube" in f.url).evaluate("()=>{const v=document.querySelector('video'),e=document.querySelector('.ytp-error');return [v&&v.currentTime,v&&v.videoWidth,v&&v.videoHeight,Math.round(v&&v.duration),e&&e.innerText]}")
                except Exception as x: t=str(x)[:100]
                if isinstance(t,list) and (t[0] or 0)>2: break
                await w(500)
            ok("the real "+k+" plays",isinstance(t,list) and (t[0] or 0)>2 and (await g.evaluate("()=>document.querySelector('#fmnewv iframe').src")).find(LIST[k]['w' if wide else 't'])>0,str(t)); await g.screenshot(path=f"C:/tmp/n1/yt43_{SZ}_{k}.jpg",type="jpeg",quality=88)
        ok("story lock on",await q("G.cineOn===1")); await g.click("#fmnewv .btn"); await w(400); ok("Close",await q("!document.getElementById('fmnewv')&&!G.cineOn"))
        if not REAL:
            MODE[0]="end"; await ev("flPlay('s2t')"); ok("closes at the end",await until(gone) and await q("!G.cineOn"))
            MODE[0]="error"; n=len(OWN); await ev("flPlay('s2t')"); ok("video gone: our file plays",await until(own) and any("s2t" in x for x in OWN[n:])); await g.keyboard.press("Escape"); await w(400)
            MODE[0]="silent"; await ev("flPlay('s2t')"); ok("YouTube silent: our file plays",await until(own,20000)); await g.keyboard.press("Escape"); await w(400); MODE[0]="ok"
            await ev("flPlay('b7')"); await w(1200); ok("wide-only film: "+("YouTube" if wide else "our tall file"),await g.evaluate("()=>!!document.querySelector('#fmnewv iframe')")==wide); await g.keyboard.press("Escape"); await w(400); ok("Escape",await q("!document.getElementById('fmnewv')"))
            n=len(YT); await ev("flPlay('b8')"); ok("bad link: our file plays",await until(own) and len(YT)==n); await g.keyboard.press("Escape"); await w(400)
            await ev("G.owner=1;flPlay('s1r')"); ok("sealed preview never uses YouTube",await until(own) and len(YT)==n); await g.keyboard.press("Escape")
        mine=[x for x in ST if "youtube-nocookie.com" not in x and "youtube.com" not in x]; print("   errors inside YouTube's own page:",len(ST)-len(mine)); ok("no errors in the game",not mine and len(g.errs)<=len(ST),str(mine[:3])+str(g.errs[:3])); print(SZ,"FAILED" if BAD else "all passed",BAD); await b.close()
asyncio.run(main())
