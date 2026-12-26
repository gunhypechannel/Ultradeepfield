"""raidbat.py TAG SIZE [PAGE] [SECS] [THROTTLE]: the owner's Hive raid (56 Hive ships against a 32-type home fleet): tracks every giant, flagship and squadron,
prints how far each one slides, how far off the field it goes, drawn sizes, frame times; saves stills."""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ=sys.argv[1:3]; PG=sys.argv[3] if len(sys.argv)>3 else "C:/tmp/n1/v1338/test2.html"; SEC=float(sys.argv[4]) if len(sys.argv)>4 else 16; TH=float(sys.argv[5]) if len(sys.argv)>5 else 1
JS=r"""(()=>{const F={fighter:61314,heavyFighter:13282,corvette:4000,battleship:2400,destroyer:934,bomber:1500,lancer:900,dreadnought:2824,bastion:300,reaper:834,worldbreaker:10,ark:12,eliteHarbinger:17};
const h={};for(const k in F)if(SH[k])h[k]=F[k];let n=0;for(const k of Object.keys(SH)){if(h[k]||n>=9||/probe|sat|colony|flagship|hauler|recycler|cargo|freight/i.test(k)||!SH[k].atk)continue;h[k]=20+7*n;n++;}let m=0;for(const k in (typeof DF!=='undefined'?DF:{})){if(m++>7)break;h[k]=200;}for(const k of Object.keys(S.def||{}))if(m++<8)h[k]=200;
const R={drone:34,brute:14,lord:6,leviathan:2};const res=simulate(stacksOf(R,{hive:10},null),stacksOf(h,techOf(null),G.me,S.b.fortress));
const rep=mkRep({at:now(),kind:'raid',title:'Hive raid test',aName:'Hive Raiders',dName:S.homeName,dUid:G.me,lvl:10,site:'planet',ptype:'terran',fortL:S.b.fortress,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});
document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());playBattle(rep);window.__tr=[];window.__ft=[];let l=performance.now(),f=0;const tick=()=>{const b=battle;if(!b)return;const t=performance.now();if(b.setl&&b.intro<=0)__ft.push(t-l);l=t;if(b.setl&&b.scr25&&f++%4===0){const cv=document.getElementById('bcv'),o={t:+b.simT.toFixed(2),r:t,g:{}};b.Q.forEach((q,i)=>{const s=b.scr25[i];if(!s||!(b.n[i]>0))return;const k=q.side+q.k;if(!o.g[k])o.g[k]=[s.x/cv.width,s.y/cv.height,s.s]});for(const sd of ['a','d'])for(const [j,e] of ((b.flags||{})[sd]||[]).entries())if(e.x!=null&&e.dead==null)o.g[sd+'FLAG'+j]=[e.x/cv.width,e.y/cv.height,1];__tr.push(o)}requestAnimationFrame(tick)};tick();return JSON.stringify([Object.keys(h).length,battle.Q.length,Object.keys(h)])})()"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1")
        if TH>1: await (await g.context.new_cdp_session(g)).send("Emulation.setCPUThrottlingRate",{"rate":TH})
        print(await ev(JS)); await g.wait_for_function("()=>window.__tr&&__tr.length>2",timeout=30000)
        for k in range(8): await g.wait_for_timeout(int(SEC*1000/8)); await g.screenshot(path=f"C:/tmp/n1/rb_{TAG}_{SZ}_{k}.jpg",type="jpeg",quality=82)
        tr=await g.evaluate("()=>__tr"); ft=await g.evaluate("()=>__ft"); keys=set(k for o in tr for k in o["g"]); W=[]
        for k in keys:
            P=[o["g"][k] for o in tr if k in o["g"]]
            if len(P)<3: continue
            xs=[q[0] for q in P]; ys=[q[1] for q in P]; st=max([abs(a[1]-c[1])+abs(a[0]-c[0]) for a,c in zip(P,P[1:])]); W.append((max(ys)-min(ys)+max(xs)-min(xs),k,round(min(xs),3),round(max(xs),3),round(min(ys),3),round(max(ys),3),round(st,3)))
        W.sort(reverse=True); print("slides (share of screen) key x0 x1 y0 y1 biggest step"); [print("  %.3f"%w[0],*w[1:]) for w in W[:12]]
        ft.sort(); n=len(ft); print("frames",n,"median %.1f ms, 95%% %.1f, 99%% %.1f, worst %.0f, over 50ms %d"%(ft[n//2],ft[int(n*.95)],ft[int(n*.99)],ft[-1],sum(x>50 for x in ft)) if n else ""); print("sim to",tr[-1]["t"],"end",await ev("battle?battle.end:0"))
        print(await ev("(()=>{const b=battle;if(!b)return'';const cv=document.getElementById('bcv');return JSON.stringify([b.qs,b.lowFx,b.l25&&b.l25.side,Object.entries(b.Q.reduce((o,q,i)=>{const g=b.geo&&b.geo[i];if(g&&g.L&&!o[q.side+q.k])o[q.side+q.k]=+(g.L/cv.width).toFixed(3);return o},{}))])})()")); print(g.errs[:3]); await b.close()
asyncio.run(main())
