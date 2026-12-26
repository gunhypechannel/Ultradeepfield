"""cine.py SIZE : the film player with the Cube clip standing in"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; SH=lambda n:f"C:/tmp/n1/ci_{SZ}_{n}.jpg"
B="""(()=>{const K='%s';let F=null;for(const D of PN_DEF)for(const f of D.forms)if(f.m===K)F=f;const D0=Object.assign({[K]:1},F.esc);const {res}=wbFightRise(()=>stacksOf(STRESS_FLEET,techOf(null),G.me),()=>stacksOf(D0,{wbSh:1},'wboss'),K,1);const rep=mkRep({at:now(),kind:'attack',test:1,title:'Vespera',aUids:[G.me],aName:'Test Fleet',dName:'Vespera',mon:K,pirate:true,lvl:25,ptype:'desert',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:'a',sim:res.sim,lossA:{},lossD:{}});playBattle(rep)})()"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ); q=lambda j:g.evaluate("q=>JSON.stringify(__E(q))",j)
        await ev("toast=()=>{}"); print("off:",await q("[cineSrc('set'),cineSrc('win',1),cineSrc('titan',0)]"))
        await ev("CINE.test='art/cube-event.mp4'")
        await ev("bsCeremony(Object.keys(BSET)[3],5)"); await g.wait_for_timeout(5200); await g.screenshot(path=SH("set"),type="jpeg",quality=88); print("set film:",await q("!!document.querySelector('#bsdone .cine.on')"))
        await g.click("#bsdone [data-x]"); await g.wait_for_timeout(1500); print("after close:",await q("[document.querySelectorAll('.cine').length,!!document.getElementById('bsdone')]"))
        K=await g.evaluate("()=>__E(\"PN_DEF.find(D=>D.k==='vesp'||/vesp/i.test(D.n)).forms[0].m\")"); await ev(B%K); await g.wait_for_timeout(6000); await ev("ACT.bskip()"); await g.wait_for_timeout(600); await ev("battle&&!battle.done&&finishBattle()"); await g.wait_for_timeout(2600)
        await g.screenshot(path=SH("titan"),type="jpeg",quality=88); print("titan film:",await q("[!!document.querySelector('.cine-full.on'),battle.done]"))
        await g.click(".cinex",timeout=5000); await g.wait_for_timeout(1800); await g.screenshot(path=SH("after"),type="jpeg",quality=80); print("skipped:",await q("[document.querySelectorAll('.cine').length,getComputedStyle(document.getElementById('bres')).opacity]"))
        await ev("closeBattle()"); await g.wait_for_timeout(1500); await ev("CINE.test='art/nope.mp4'"); await ev("bsCeremony(Object.keys(BSET)[4],5)"); await g.wait_for_timeout(3500); print("missing clip:",await q("[document.querySelectorAll('.cine').length,!!document.getElementById('bsdone')]"))
        print(g.errs[:5]); await b.close()
asyncio.run(main())
