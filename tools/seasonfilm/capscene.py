# Capture a scene from the game on a virtual clock (30 fps), UI hidden, 1080x1920 frames.
# env: START (js run once), PER (js run before each frame, gets k), FRAMES, OUT, HIDE (1 = hide all DOM except the 3D canvas), PORT
import asyncio, json, sys, subprocess, time, os
from playwright.async_api import async_playwright
SITE='/home/claude/ultradeepfield/docs'; OUT=os.environ['OUT']; N=int(os.environ.get('FRAMES','300')); PORT=os.environ.get('PORT','8791')
W,H,DPR=int(os.environ.get('VW','360')),int(os.environ.get('VH','640')),float(os.environ.get('DPR','3'))
os.makedirs(OUT,exist_ok=True)
INIT=open('/tmp/op/cap3.py').read().split('INIT = (r"""')[1].split('""" %')[0] % os.environ.get("ALEN","400")
async def main():
    srv=subprocess.Popen([sys.executable,"-m","http.server",PORT,"-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"])
        ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=DPR,is_mobile=True,has_touch=True)
        await ctx.add_init_script(INIT)
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:200]))
        await pg.goto(f"http://localhost:{PORT}/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
        E=lambda js: pg.evaluate("q => __E(q)", js)
        await pg.evaluate("() => { document.querySelector('#opn [data-op=go]').click(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => { document.querySelector('#opn .opskip').click(); }"); await pg.wait_for_timeout(3000)
        await E("(()=>{ const b=[...document.querySelectorAll('[data-v],button')].find(x=>x.offsetParent && /solar/i.test(x.outerHTML)); if(b) b.click(); })()"); await pg.wait_for_timeout(6000)
        await E("(()=>{ try{ closeSheet(); }catch(e){} document.querySelectorAll('#celeb').forEach(e=>e.remove()); G.owner=1; speak=function(){}; try{ toast=function(){}; }catch(e){} })()"); await pg.wait_for_timeout(1500)
        await E("(()=>{ G.fmTier = 0; try { fmPlanetTex(); fmPlanetNrm(); fmCloudTex(); } catch (e) {} })()"); await pg.wait_for_timeout(2000)
        if os.environ.get('HIDE','1')=='1':
            await pg.add_style_tag(content="body *{visibility:hidden!important} canvas{visibility:visible!important} #toasts,#adv,#advh,#advbar{display:none!important}")
        if os.environ.get('PRE'): print('pre',str(await E(os.environ['PRE']))[:300]); await pg.wait_for_timeout(int(os.environ.get('PREWAIT','2000')))
        await E("__V.start(30)")
        print('start',str(await E(os.environ.get('START','1')))[:300],flush=True)
        PER=os.environ.get('PER'); t0=time.time(); log=[]
        for i in range(N):
            if PER: log.append(await E(f"(()=>{{ const k={i}; {PER} }})()"))
            await E("(async () => { await __V.step(); return 1; })()")
            await pg.screenshot(path=f"{OUT}/{i:05d}.jpg",type="jpeg",quality=92)
            if i%60==0: print(i,round(time.time()-t0),flush=True)
        json.dump(log,open(OUT+'/log.json','w')); print('done',N,'errs',errs[:5])
    finally: srv.terminate()
asyncio.run(main())
