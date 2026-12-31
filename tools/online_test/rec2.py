"""rec.py : what someone sees after tapping the emailed password link (the server's answers are played by this script; no account is touched)"""
import asyncio,json,time,base64
from playwright.async_api import async_playwright
b64=lambda o:base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip("=")
U={"id":"00000000-0000-4000-8000-000000000001","aud":"authenticated","role":"authenticated","email":"t@example.com","user_metadata":{"name":"Test"},"app_metadata":{},"created_at":"2026-01-01T00:00:00Z"}
T=b64({"alg":"HS256","typ":"JWT"})+"."+b64({"sub":U["id"],"exp":int(time.time())+3600,"role":"authenticated"})+".c2ln"
H=[("good",f"#access_token={T}&expires_at={int(time.time())+3600}&expires_in=3600&refresh_token=abc&token_type=bearer&type=recovery"),("used","#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired")]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge")
        for n,h in H:
            c=await b.new_context(viewport={"width":412,"height":860},is_mobile=True,has_touch=True,service_workers="block"); g=await c.new_page()
            async def sb(r):
                if r.request.method=="OPTIONS": return await r.fulfill(status=200,headers={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"})
                await r.fulfill(status=200,content_type="application/json",headers={"access-control-allow-origin":"*"},body=json.dumps(U if "/auth/v1/user" in r.request.url else []))
            await c.route("**/*.supabase.co/**",sb)
            async def me(r): await r.fulfill(status=200,content_type="application/javascript",body=open("C:/home/claude/ultradeepfield/docs/udf-supabase.js",encoding="utf-8").read())
            await c.route("**/udf-supabase.js*",me)
            await g.goto("https://gunhypechannel.github.io/Ultradeepfield/"+h,wait_until="domcontentloaded",timeout=40000)
            for s in(6,):
                await g.wait_for_timeout(s*1000); print(n,s,await g.evaluate("()=>{const e=document.querySelector('#udfAuth');return (e?'AUTH: '+e.innerText.replace(/\\s+/g,' ').slice(0,160):'no sign-in box')+' | opening:'+!!document.querySelector('#opn')+' | hash:'+location.hash.slice(0,14)}"),flush=True)
            await g.screenshot(path=f"C:/tmp/n1/np/rec_{n}.png")
            if n=="good":
                S="()=>{const e=document.querySelector('#udfAuth');return e?e.innerText.replace(/\\s+/g,' ').slice(0,190):'IN THE GAME'}"
                await g.reload(wait_until="domcontentloaded"); await g.wait_for_timeout(6000); print("after a reload:",await g.evaluate(S))
                await g.fill("#udfAuth input[name=p]","test-only-123"); await g.click("#udfAuth button[type=submit]"); await g.wait_for_timeout(1500); print("after saving:",await g.evaluate(S)); await g.screenshot(path="C:/tmp/n1/np/rec_saved.png")
                await g.click("#udfAuth button"); await g.wait_for_timeout(1500); print("play here:",await g.evaluate(S)); await g.reload(wait_until="domcontentloaded"); await g.wait_for_timeout(6000); print("next visit:",await g.evaluate(S))
            await c.close()
        await b.close()
asyncio.run(main())
