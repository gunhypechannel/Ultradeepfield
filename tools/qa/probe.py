import asyncio, subprocess, sys, time
from playwright.async_api import async_playwright
async def main():
    srv=subprocess.Popen([sys.executable,"-m","http.server","8842","-d","/home/claude/ultradeepfield/docs"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
    try:
      async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader"]); ctx=await b.new_context(viewport={"width":412,"height":915})
        await ctx.route("https://cdnjs.cloudflare.com/**",lambda r: r.fulfill(status=200,content_type="application/javascript",body=open("/tmp/poses/three.min.js").read()))
        await ctx.route("https://www.gstatic.com/**",lambda r: r.abort()); await ctx.route("https://cdn.jsdelivr.net/**",lambda r: r.abort())
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)[:300]))
        await pg.goto("http://localhost:8842/test2.html",wait_until="domcontentloaded"); await pg.wait_for_timeout(12000)
        print(await pg.evaluate("()=>[typeof GAME_V!=='undefined'?GAME_V:'none', !!document.querySelector('#opn'), document.title]")); print(errs[:5])
    finally: srv.terminate()
asyncio.run(main())
