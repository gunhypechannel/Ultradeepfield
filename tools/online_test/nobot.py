"""nobot.py A|B : the galaxy without bots: every page opens, nothing empty or broken, no word about bots; then the fresh start"""
import asyncio,sys,os,re; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
PT=sys.argv[1]; os.environ["DOCS"]="C:/home/claude/ultradeepfield/docs"; os.environ["CH"]="msedge"
def chk(n,c,x=""): print("PASS" if c else "FAIL",n,str(x)[:300],flush=True)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,"phone","C:/tmp/n1/np/page.html"); st=lambda e:g.evaluate("e=>__E(e)",e)
        await ev("if(S.tut)S.tut.off=1;S.loginNag=utcDay();say=()=>{};advIntro=()=>false;G.owner=0;closeSheet();view='base';render()"); await g.wait_for_timeout(2500)
        chk("no bots",await st("BOTS.length===0&&!G.list.some(p=>p.owner&&isBot(p.owner))"),await st("JSON.stringify([G.list.length,G.list.filter(p=>p.owner).length])"))
        if PT=="A":
            for e,n in [("BOTS.length","n"),("JSON.stringify((AR.me={rating:1000,fleet:{fighter:50}},arenaRivals().map(x=>x.name)))","arena opponents"),("G.list.filter(n=>{try{return botOcc(n,now())}catch(e){return 0}}).length","field occupiers"),("hostileBots().length+friendBots().length+allyBots().length","bot lists"),("allCommanders().length","rankings"),("botRecord?1:0","rec"),("1","-")]:
                try: print("  ",n,await st(e))
                except Exception as x: print("   ERR",n,str(x)[:160])
            for v in ("base","galaxy"):
                try: await ev(f"view='{v}';render()"); await g.wait_for_timeout(1500)
                except Exception as x: print("view",v,str(x)[:120])
            for t in ("map","galaxy"): await ev("view='galaxy';render()"); await g.wait_for_timeout(1500)
            await g.screenshot(path="nb_map.jpg",type="jpeg",quality=75)
        else:
            T=await st("JSON.stringify([...new Set((renderSheet0+'').match(/[a-zA-Z0-9]+: ?sh[A-Z]/g).map(x=>x.split(':')[0]))])"); import json; T=json.loads(T)+["ranks","rank","arena","layers","strike","joint","friends","omens","omen","ally","players"]
            await ev("S.ally='alx';G.alliances=G.alliances||{};G.alliances.alx=cleanAlly('alx',{name:'Test',tag:'TST',leader:G.me,members:{[G.me]:now()},created:now(),crest:1});S.soloAlly=Object.assign({id:'alx'},G.alliances.alx)"); hit=[];n=0
            for t in dict.fromkeys(T):
                g.errs.clear()
                try: await ev(f"closeSheet();openSheet({{type:'{t}'}})"); await g.wait_for_timeout(120)
                except Exception as x: continue
                tx=await g.evaluate("()=>{const e=document.querySelector('.sheet');return e?e.innerText:''}"); n+=1
                m=re.findall(r".{0,40}\bbots?\b.{0,40}",tx,re.I); m and hit.append((t,m[:3])); re.search(r"undefined|NaN",tx) and print("  odd",t,re.findall(r".{0,30}(?:undefined|NaN).{0,30}",tx)[:2]); g.errs and print("  err",t,g.errs[:1])
            chk(f"no page mentions bots ({n} opened)",not hit,hit)
            await ev("closeSheet()"); await st("(()=>{S.t=now()-5e6;S.shards=500;G.flags=Object.assign({},G.flags,{lr:now()-1000});return 1})()")
            chk("old device waits before sending anything up",await st("frDue()")); await g.wait_for_timeout(max(0,16000-int(await g.evaluate("()=>performance.now()")))); await st("(lr98(),1)"); await g.wait_for_timeout(2500)
            chk("fresh start: empire new, intro plays",await st("(S.shards||0)<=100&&!!S.lr98&&!frDue()&&!!(G.opn||G.cineOn||document.getElementById('cine')||document.getElementById('opn')||(sheet&&sheet.type))"),await st("JSON.stringify([S.shards,S.lr98,!!G.opn,G.cineOn,sheet&&sheet.type,S.fac])")); await g.screenshot(path="nb_fresh.jpg",type="jpeg",quality=75)
        chk("no page errors",not [e for e in g.errs if "network error" not in e],g.errs[:3]); await b.close()
asyncio.run(main())
