"""cine2.py SIZE : the shipped films in their real flows: set, Titan, the two bosses, victory, Cube event card"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; SH=lambda n:f"C:/tmp/n1/c2_{SZ}_{n}.jpg"
B="""(()=>{const K='%s',X=%s;const {res}=wbFightRise(()=>stacksOf(STRESS_FLEET,techOf(null),G.me),()=>stacksOf({[K]:1},{wbSh:1},'wboss'),K,1);const rep=mkRep(Object.assign({at:now(),kind:'attack',test:1,title:X.dName,aUids:[G.me],aName:'Test Fleet',pirate:true,lvl:25,ptype:'desert',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:'a',sim:res.sim,lossA:{},lossD:{}},X));delete rep.test;playBattle(rep);return 1})()"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ); q=lambda j:g.evaluate("q=>JSON.stringify(__E(q))",j); reqs=[]; g.on("response",lambda r:reqs.append((r.url.split("/")[-1],r.status)) if ".mp4" in r.url or "cube-" in r.url else None)
        await ev("toast=()=>{}"); print("clips:",await q("[cineSrc('set'),cineSrc('win',innerHeight>innerWidth),cineSrc('titan',innerHeight>innerWidth)]"))
        await ev("bsCeremony(Object.keys(BSET)[3],5)"); await g.wait_for_timeout(6200); await g.screenshot(path=SH("set"),type="jpeg",quality=88); print("set:",await q("!!document.querySelector('#bsdone .cine.on')")); await g.click("#bsdone [data-x]"); await g.wait_for_timeout(1500)
        K=await g.evaluate("()=>__E(\"PN_DEF.find(D=>/vesp/i.test(D.k+D.n+D.forms.map(f=>f.n))).forms[0].m\")")
        for n,k,x in (("titan",K,"{mon:'%s',dName:'Vespera'}"%K),("devourer","wbDev","{wb:'dev',dName:WB.dev.n}"),("overlord","wbOvl","{wb:'ovl',dName:WB.ovl.n}"),("win","wbWar","{wb:'war',dName:WB.war.n}"),("win2nd","wbWar","{wb:'war',dName:WB.war.n}")):
            try:
                await ev(B%(k,x)); await g.wait_for_timeout(3500); await ev("ACT.bskip()"); await g.wait_for_timeout(400); await ev("battle&&!battle.done&&finishBattle()"); await g.wait_for_timeout(3200); await g.screenshot(path=SH(n),type="jpeg",quality=88)
                print(n,await q("[!!document.querySelector('.cine-full.on'),(document.querySelector('.cinec')||{}).innerText]"))
                if n=="titan" or n=="win": await g.wait_for_timeout(5200); print("  played to its end:",await q("[document.querySelectorAll('.cine').length,getComputedStyle(document.getElementById('bres')).opacity,S.cineD||0]"))
                elif await g.query_selector(".cinex"): await g.click(".cinex"); await g.wait_for_timeout(1300); print("  skipped:",await q("document.querySelectorAll('.cine').length"))
            except Exception as e: print(n,"ERR",str(e)[:300])
            await ev("closeBattle()"); await g.wait_for_timeout(900)
        try:
            h=await g.evaluate("()=>__E(\"(()=>{const F=[typeof evCard=='function'&&'evCard',typeof evBan=='function'&&'evBan',typeof evBanner=='function'&&'evBanner'];return F.filter(Boolean).join()})()\")"); print("banner fn",h)
        except Exception as e: print(str(e)[:200])
        print("files:",sorted(set(reqs))); print("errors:",g.errs[:5]); await b.close()
asyncio.run(main())
