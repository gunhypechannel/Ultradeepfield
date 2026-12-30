"""lev2.py TAG SIZE PAGE LV2 N GAP: the Leviathan's fight once its model is in; a still every GAP ms with the attack it is making"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ,PG,LV,N,GAP=sys.argv[1:7]
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1"); await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes,#upd,.upd{display:none!important}')
        await ev(f"G.lv2={LV}")

        await ev("(()=>{G.owner=1;const C=stressCases(),D=[C.find(c=>c.key==='lev')];stressCases=()=>D;stressRun();return 1})()"); await g.wait_for_function("()=>{const s=__E('G.stress');return s&&!s.busy}",timeout=60000)
        await ev("(()=>{if(battle)closeBattle();document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());playBattle(G.stress.out[0].rep);return 1})()"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000)
        for i in range(int(N)):
            await g.wait_for_timeout(int(GAP)); m=await ev("(()=>{const M=WBR.mv;return M?M.m+' '+((performance.now()-M.t0)/WB_STRIKE.lev[M.m][4]).toFixed(2):'-'})()"); await g.screenshot(path=f"{TAG}_{SZ}_{i}.jpg",type="jpeg",quality=88); print(i,m,flush=True)
        print("errors",g.errs[:4], await ev("JSON.stringify((S.errs||[]).slice(-3))")); await b.close()
asyncio.run(main())
