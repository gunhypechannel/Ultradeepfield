"""f.py TAG PAGE SIZES MODES : the user's fleet against a Cube (and a big raid / boss) at foldable sizes; stills + where each side stands"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); import pg; from pg import opn
from playwright.async_api import async_playwright
pg.SIZES.update({"unf":(773,808,2.4,True),"unfl":(808,680,2.4,True),"cov":(384,840,2.6,True),"tabl":(1180,820,1.5,True)})
TAG,PG,SZ,MD=sys.argv[1:5]
JS=r"""(m=>{const f=o=>{const r={};for(const k in o)if(SH[k])r[k]=o[k];return r};
const me=f(m==='big'?{fighter:61314,heavyFighter:13282,corvette:4000,battleship:2400,destroyer:934,bomber:1500,lancer:900,dreadnought:2824,bastion:300,reaper:834,ark:12,cruiser:900,frigate:700}:{fighter:598,dreadnought:28,reaper:8,heavyFighter:131,destroyer:9,corvette:41,battleship:11,lancer:12,bomber:14,cruiser:41,frigate:20,ark:1});
const def=m==='def',foe=m==='big'?stacksOf({drone:900,spitter:500,brute:260,lord:60,leviathan:8},{hive:16},null):stacksOf(cubeForce(9),{cube:9},'cube'),mine=stacksOf(me,techOf(null),G.me),res=def?simulate(foe,mine):simulate(mine,foe);
const rep=mkRep({at:now(),kind:def?'raid':'attack',title:'Fold test',aUids:def?[]:[G.me],dUid:def?G.me:undefined,aName:def?'Cube':'You',dName:def?S.homeName:'Cube Kappa-9',lvl:9,ptype:'gas',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});
document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());if(battle)closeBattle();playBattle(rep);return battle.Q.length})"""
WH=r"""(()=>{const b=battle,c=document.getElementById('bcv'),o={};for(const s of ['a','d']){let x=0,y=0,n=0;b.Q.forEach((q,i)=>{const p=b.scr25&&b.scr25[i];if(q.side===s&&p&&b.n[i]>0){x+=p.x/c.width;y+=p.y/c.height;n++}});o[s]=[+(x/n).toFixed(2),+(y/n).toFixed(2)]}const P=b.l39||{};const S=P.u?[...new Set(Object.values(P.u))]:[];let ov=0;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const e=S[i],f=S[j];if(e.free||f.free)continue;if(Math.min(e.x+e.rx,f.x+f.rx)-Math.max(e.x-e.rx,f.x-f.rx)>3&&Math.min(e.y+e.ry,f.y+f.ry)-Math.max(e.y-e.ry,f.y-f.ry)>3)ov++}return JSON.stringify({cv:[c.width,c.height],sides:o,Sa:P.Sa,Sd:P.Sd,bad:P.bad,forms:S.length,ov,fdir:b.fdir})})()"""
async def main():
    async with async_playwright() as p:
        for sz in SZ.split(","):
            b,g,ev=await opn(p,sz,PG); await g.add_style_tag(content='#toast,#toasts,.toast,.note,#note{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1")
            for m in MD.split(","):
                await ev(JS+f"('{'std' if m=='turn' else m}')"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000); await g.wait_for_timeout(3500)
                print(TAG,sz,m,await ev(WH)); await g.screenshot(path=f"{TAG}_{sz}_{m}.jpg",type="jpeg",quality=85)
                if m=="turn":
                    for i,(w,h) in enumerate([(384,840),(773,808),(840,384),(773,808)]):
                        await g.set_viewport_size({"width":w,"height":h}); await g.wait_for_timeout(2500); print("  ->",w,h,await ev(WH)); await g.screenshot(path=f"{TAG}_{sz}_turn{i}.jpg",type="jpeg",quality=85)
            print("errs",g.errs[:3],await ev("JSON.stringify((S.errs||[]).slice(-3))")); await b.close()
asyncio.run(main())
