import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; B=[l for l in open("C:/tmp/n1/cine2.py",encoding="utf-8") if l.startswith('B="""')][0].strip()[5:-3]
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ); q=lambda j:g.evaluate("q=>JSON.stringify(__E(q))",j); rq=[]; g.on("response",lambda r:rq.append((r.url.split("/")[-1],r.status)) if ".mp4" in r.url else None); await ev("toast=()=>{}")
        for f in ("solar","nyx","verdant","terran"):
            await ev("S.faction='%s';S.cineD=0"%f); await ev(B%("wbWar","{wb:'war',dName:WB.war.n}")); await g.wait_for_timeout(2500); await ev("ACT.bskip()"); await g.wait_for_timeout(400); await ev("battle&&!battle.done&&finishBattle()"); await g.wait_for_timeout(3200)
            await g.screenshot(path=f"C:/tmp/n1/c4_{SZ}_{f}.jpg",type="jpeg",quality=88)
            print(SZ,f,await q("(()=>{const v=document.querySelector('.cine-full.on video');return v&&[v.currentSrc.split('/').pop(),v.currentTime>1,v.videoWidth,document.querySelector('.cinec').innerText,getComputedStyle(document.getElementById('adv')||document.body).opacity]})()"))
            await g.wait_for_timeout(5200 if f=="solar" else 0)
            if f!="solar" and await g.query_selector(".cinex"): await g.click(".cinex"); await g.wait_for_timeout(1300)
            print("   ended:",await q("document.querySelectorAll('.cine').length")); await ev("closeBattle()"); await g.wait_for_timeout(700)
        print(sorted(set(rq)),"errors:",g.errs[:4]); await b.close()
asyncio.run(main())
