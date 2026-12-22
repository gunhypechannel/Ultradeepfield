# Persistent game session for store captures. Control: POST /eval (body=js, run via __E), GET /shot?f=path, GET /reset?w=&h=&dpr=&mob=
import asyncio, sys, os, subprocess, time, json
from aiohttp import web
from playwright.async_api import async_playwright
SITE='/home/claude/ultradeepfield/docs'; PORT='8851'
INIT=open('/tmp/op/cap3.py').read().split('INIT = (r"""')[1].split('""" %')[0] % "400"
st={}
async def boot(p,W,H,DPR,MOB):
    if st.get('b'): await st['b'].close()
    b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=DPR,is_mobile=MOB,has_touch=MOB)
    await ctx.add_init_script(INIT); await ctx.add_init_script("Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8}); Object.defineProperty(navigator,'deviceMemory',{get:()=>8});")
    await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
    await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
    import glob as _g
    await ctx.route("https://fonts.googleapis.com/**",lambda r: r.fulfill(status=200,content_type="text/css",body=open("/tmp/fonts/all.css").read()))
    await ctx.route("https://fonts.gstatic.com/**",lambda r: r.fulfill(status=200,content_type="font/woff2",body=open(_g.glob("/tmp/fonts/*/package/files/"+r.request.url.split("/")[-1])[0],"rb").read()))
    pg=await ctx.new_page(); st['errs']=[]; pg.on("pageerror",lambda e: st['errs'].append(str(e)[:300]))
    await pg.goto(f"http://localhost:{PORT}/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(9000)
    st.update(b=b,pg=pg)
async def main():
    srv=subprocess.Popen([sys.executable,"-m","http.server",PORT,"-d",SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    async with async_playwright() as p:
        await boot(p,412,915,2,True)
        async def ev(req):
            js=await req.text()
            try: r=await st['pg'].evaluate("q => { try { return JSON.stringify(__E(q)) } catch(e) { return 'ERR '+e.stack } }", js)
            except Exception as e: r='PWERR '+str(e)[:500]
            return web.Response(text=str(r))
        async def raw(req):
            js=await req.text()
            try: r=await st['pg'].evaluate(js)
            except Exception as e: r='PWERR '+str(e)[:500]
            return web.Response(text=json.dumps(r))
        async def shot(req):
            f=req.query['f']; await st['pg'].screenshot(path=f,type='png',timeout=180000); return web.Response(text='ok')
        async def reset(req):
            q=req.query; await boot(p,int(q['w']),int(q['h']),float(q.get('dpr','2')),q.get('mob','1')=='1'); return web.Response(text='ok')
        async def errs(req): return web.Response(text=json.dumps(st['errs'][-20:]))
        async def wait(req): await st['pg'].wait_for_timeout(int(req.query['ms'])); return web.Response(text='ok')
        app=web.Application(client_max_size=50_000_000); app.add_routes([web.post('/eval',ev),web.post('/raw',raw),web.get('/shot',shot),web.get('/reset',reset),web.get('/errs',errs),web.get('/wait',wait)])
        r=web.AppRunner(app); await r.setup(); await web.TCPSite(r,'127.0.0.1',9100).start(); print('ready',flush=True)
        await asyncio.Event().wait()
asyncio.run(main())
