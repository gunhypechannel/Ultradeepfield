"""omgmv.py TAG SIZE PAGE: v1341 each of the Omega Cube's moves at its peak: a still, and how much of the picture is near white"""
import asyncio,sys,io; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from PIL import Image
from playwright.async_api import async_playwright
TAG,SZ,PG=sys.argv[1:4]
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1"); await ev("(()=>{G.owner=1;const D=stressCases().filter(c=>c.key==='omg').slice(0,1);stressCases=()=>D;stressRun();return 1})()"); await g.wait_for_function("()=>{const s=__E('G.stress');return s&&!s.busy}",timeout=60000)
        await ev("playBattle(G.stress.out[0].rep)"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000); await g.wait_for_timeout(800); o=[]
        for m,D in (("tractor",(1000,700)),("burst",(500,400)),("wave",(500,500)),("storm",(1000,800))):
            await ev(f"WBR.cy&&(WBR.cy.fired=1,WBR.cy.end=performance.now()+9e3);WBR.b.act('{m}')"); w=0
            for k,d in enumerate(D):
                await g.wait_for_timeout(d); s=await g.screenshot(type="jpeg",quality=82); h=Image.open(io.BytesIO(s)).convert("L").resize((200,200)).histogram(); q=sum(h[225:])/400
                if q>=w: w=q; open(f"C:/tmp/n1/om_{TAG}_{SZ}_{m}.jpg","wb").write(s)
            o.append(f"{m} {w:.0f}%"); await g.wait_for_timeout(1300)
        print(TAG,SZ,"near white:",*o,g.errs[:3]); await b.close()
asyncio.run(main())
