import asyncio,sys
from playwright.async_api import async_playwright
U="https://gunhypechannel.github.io/Ultradeepfield/"; H=open(sys.argv[1],encoding="utf-8").read(); n=sys.argv[2]; mob=n=="phone"
async def main():
    bad=tot=0; E=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge")
        for rnd in range(3):   # fresh profile each round: YouTube loads from nothing, as for a new player
            c=await b.new_context(viewport={"width":412,"height":915} if mob else {"width":1280,"height":720},is_mobile=mob,has_touch=mob,service_workers="block"); g=await c.new_page(); g.on("pageerror",lambda x:E.append(str(x)[:120]))
            await g.route(lambda u:u.split("?")[0]==U,lambda r:r.fulfill(status=200,content_type="text/html; charset=utf-8",body=H)); await g.goto(U,wait_until="domcontentloaded"); await g.wait_for_timeout(5000)
            q=lambda j:g.evaluate("j=>__E(j)",j); await q("if(S.tut)S.tut.off=1;closeSheet();flyLoad()"); 
            for i in range(100):
                if await q("!!FLY.L.s2t"): break
                if i%30==29: await q("FLY.at=0;flyLoad()")
                await g.wait_for_timeout(500)
            for k in (["s2t","b7"]):
                await q(f"void flPlay('{k}')"); see=[]; t=0
                for _ in range(110):
                    await g.wait_for_timeout(300)
                    f=next((x for x in g.frames if "youtube" in x.url),None)
                    try: t,cap=await f.evaluate("()=>{const v=document.querySelector('video');return [v?v.currentTime:0,[...document.querySelectorAll('.ytp-caption-segment')].filter(e=>e.offsetWidth).map(e=>e.textContent).join(' ')]}")
                    except Exception: continue
                    if cap: see.append(round(t,1))
                    if t>8.5: break
                tot+=1; bad+=bool(see); print(n,rnd,k,"reached",round(t,1),"captions seen at",see[:1],see[-1:],flush=True); await g.click("#fmnewv .btn"); await g.wait_for_timeout(300)
            await c.close()
        await b.close(); print(n,"plays",tot,"with YouTube captions",bad,"errors",E)
asyncio.run(main())
