# Hull finish check: set finishes the way the buttons do, then screenshot the Premium page's hull section, a ship's page and a battle.
import asyncio, sys, os, subprocess, time
from playwright.async_api import async_playwright
SITE=os.environ.get('SITE','/home/claude/ultradeepfield/docs'); PORT=os.environ.get('PORT','8841'); OUT=sys.argv[1]; PAGE=sys.argv[2] if len(sys.argv)>2 else 'test2.html'
W,H=int(os.environ.get('VW','412')),int(os.environ.get('VH','915'))
INIT=open('/tmp/op/cap3.py').read().split('INIT = (r"""')[1].split('""" %')[0] % "400"
STEPS=[x for x in os.environ.get('STEPS','').split('\n') if x.strip()]
async def main():
    os.makedirs(OUT,exist_ok=True); srv=subprocess.Popen([sys.executable,"-m","http.server",PORT,"-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"])
        ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=float(os.environ.get("DPR","2")),is_mobile=os.environ.get("MOB","1")=="1",has_touch=os.environ.get("MOB","1")=="1"); await ctx.add_init_script(INIT); await ctx.add_init_script("Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8}); Object.defineProperty(navigator,'deviceMemory',{get:()=>8});")
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:300])); pg.on("console",lambda m: m.type in ("error","warning") and errs.append(m.type+": "+m.text[:300]))
        await pg.goto(f"http://localhost:{PORT}/{PAGE}",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
        await pg.evaluate("() => { document.querySelector('#opn [data-op=go]').click(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => { document.querySelector('#opn .opskip').click(); }"); await pg.wait_for_timeout(4000)
        await pg.evaluate("() => { try{ closeSheet(); }catch(e){} document.querySelectorAll('#celeb').forEach(e=>e.remove()); }"); await pg.wait_for_timeout(1000)
        for i,s in enumerate(STEPS):
            js, _, wait = s.partition('@@')
            try: r = await pg.evaluate("q => __E(q)", js)
            except Exception as e: r = 'ERR '+str(e)[:200]
            print(i, str(r) if os.environ.get("FULL") else str(r)[:300], flush=True); await pg.wait_for_timeout(int(wait or 2500)); await pg.screenshot(path=f"{OUT}/{i:02d}.jpg",type="jpeg",quality=85,timeout=120000)
        print('errs', [e for e in errs if 'Failed to load' not in e and 'GPU stall' not in e and 'GL Driver' not in e][:15])
    finally: srv.terminate()
asyncio.run(main())
