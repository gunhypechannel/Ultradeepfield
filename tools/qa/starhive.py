"""hv.py TAG SIZE PAGE [levels]: Starhive test fights: a still at 3 moments, the nest's drawn size against the picture, overlaps, frame times"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ,PG=sys.argv[1:4]; LV=[int(x) for x in (sys.argv[4] if len(sys.argv)>4 else "12").split(",")]
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes{display:none!important}'); await ev('toast=()=>{};note=()=>{}')
        for lv in LV:
            r=await ev("""(()=>{const x={mon:'swasp',lvl:%d,id:'w1'};let D;try{D=x.lvl===99?{drone:4000,spitter:900,brute:60,swasp:8,snest:1}:xForce(x)}catch(e){D={swasp:%d,snest:1}}const res=simulate(stacksOf({fighter:60,heavyFighter:30,corvette:16,destroyer:8,battleship:5,dreadnought:1},techOf(null),G.me),stacksOf(D,{},'swasp'));const rep=mkRep({at:now(),kind:'attack',test:1,title:'Starhive test',aUids:[G.me],aName:'Test Fleet',dName:'Starhive',mon:'swasp',lvl:%d,site:'monster',ptype:'desert',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());if(battle)closeBattle();playBattle(rep);return JSON.stringify(D)+' rounds '+res.rounds.length})()"""%(lv,lv,lv)); print(SZ,"Lv",lv,r,flush=True)
            await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000,polling=200)
            for i,t in enumerate((1500,4500,5000)):
                await g.wait_for_timeout(t); await g.screenshot(path=f"C:/tmp/n1/hv_{TAG}_{SZ}_{lv}_{i}.jpg",type="jpeg",quality=84)
                if i==1: print(await g.evaluate("""async()=>{const b=__E('battle'),c=document.getElementById('bcv'),R=c.getBoundingClientRect(),P=b.l25,F=[];let l=performance.now(),e=l+2000;while(l<e){await new Promise(requestAnimationFrame);const t=performance.now();F.push(t-l);l=t}F.sort((a,b)=>a-b);return JSON.stringify({scr:[R.width|0,R.height|0],med:+F[F.length>>1].toFixed(1),p95:+F[F.length*.95|0].toFixed(0),u:b.Q.map((q,i)=>[q.side,q.k,q.role,b.n[i],b.scr25&&b.scr25[i]?[+(b.scr25[i].x/c.width).toFixed(2),+(b.scr25[i].y/c.height).toFixed(2)]:0,b.geo&&b.geo[i]?+((b.geo[i].L||0)/c.width).toFixed(3):0].join(' '))})}"""),flush=True)
        print("errors",g.errs[:4]); await b.close()
asyncio.run(main())
