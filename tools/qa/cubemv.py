"""cubemv.py PAGE: v1340 each of the Super Cube's moves at its peak (stills mv_*.jpg), and a picture that fails twice comes back"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
JS=open("C:/home/claude/ultradeepfield/tools/qa/joint40.py",encoding="utf-8").read().split('JS=r"""')[1].split('"""')[0]
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,"phone",sys.argv[1]); await g.add_style_tag(content='#toast,#toasts,.toast,.note,#note{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay()")
        n=[0]
        async def flaky(r):
            n[0]+=1
            await (r.abort() if n[0]<=2 else r.continue_())
        await g.route("**/avatars/full/admiral.webp*",flaky)
        await g.evaluate("()=>{for(const [i,s] of [['tst40','avatars/full/admiral.webp'],['tst41','avatars/full/none40.webp']]){const m=document.createElement('img');m.id=i;m.src=s;document.body.appendChild(m)}}")
        await g.wait_for_timeout(400); a=await g.evaluate("()=>[tst40.naturalWidth,tst40.style.visibility]"); await g.wait_for_timeout(4500); c=await g.evaluate("()=>[tst40.naturalWidth,tst40.style.visibility,tst41.style.visibility]"); print("ok " if a==[0,"hidden"] and c[0]>0 and c[1]=="" and c[2]=="hidden" else "FAIL","a failed picture is hidden, then comes back",a,c,"requests",n[0]); await g.evaluate("()=>{tst40.remove();tst41.remove()}")
        await ev(JS+"('cube')"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000); await g.wait_for_timeout(800)
        for m,d in (("tractor",1500),("burst",900),("wave",1200)):
            await ev(f"WBR.cy&&(WBR.cy.fired=1,WBR.cy.end=performance.now()+9e3);WBR.b.act('{m}')"); await g.wait_for_timeout(d); await g.screenshot(path=f"C:/tmp/n1/mv_{m}.jpg",type="jpeg",quality=82); await g.wait_for_timeout(1500)
        print(g.errs[:3]); await b.close()
asyncio.run(main())
