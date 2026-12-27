"""boss41.py TAG SIZE PAGE keys [SECONDS]: world bosses, super bosses, Omega Cube: a still of each, the fleet plan, steadiness and frame times"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ,PG,KS=sys.argv[1:5]; SEC=float(sys.argv[5]) if len(sys.argv)>5 else 2.5
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1")
        await ev("(()=>{G.owner=1;const C=stressCases(),D=%s.map(k=>C.find(c=>c.key===k)).filter(Boolean);stressCases=()=>D;stressRun();return 1})()"%json.dumps(KS.split(","))); await g.wait_for_function("()=>{const s=__E('G.stress');return s&&!s.busy}",timeout=60000)
        for i in range(await ev("G.stress.out.length")):
            k=await ev(f"G.stress.out[{i}].c.key"); await ev(f"(()=>{{if(battle)closeBattle();document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());playBattle(G.stress.out[{i}].rep);return 1}})()"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=40000); await g.wait_for_timeout(900)
            r=await g.evaluate("""async ms=>{const E=window.__E,F=[],P0={};let st=0,wh='',l=performance.now(),t0=l;const b=E('battle'),c=document.getElementById('bcv'),S9=b.scC||(b.scC={x:0,y:0}),s0=[b.scC.x/c.width,b.scC.y/c.height];while(l-t0<ms&&E('battle')===b){await new Promise(requestAnimationFrame);const t=performance.now();F.push(t-l);l=t;b.Q.forEach((q,i)=>{const s=b.scr25&&b.scr25[i];if(!s||!(b.n[i]>0)||q.side===b.superSide)return;const v=[s.x/c.width,s.y/c.height];if(P0[i]){const d=Math.hypot(v[0]-P0[i][0],v[1]-P0[i][1]);if(d>st){st=d;wh=q.k}}P0[i]=v})}F.sort((a,b)=>a-b);const n=F.length,P=b.l39,S=P?[...new Set(Object.values(P.u))].filter(e=>!e.free):[],o=[],off=[];S.forEach((e,i)=>{if(e.x-e.rx<-P.W*.02||e.x+e.rx>P.W*1.02||e.y+e.ry>P.H*P.fb+P.H*.012)off.push(i);for(let j=i+1;j<S.length;j++){const f=S[j],x=Math.min(e.x+e.rx,f.x+f.rx)-Math.max(e.x-e.rx,f.x-f.rx),y=Math.min(e.y+e.ry,f.y+f.ry)-Math.max(e.y-e.ry,f.y-f.ry);if(x>3&&y>3)o.push([Math.round(x),Math.round(y)])}});
              return [P?(P.bad?'BAD':'plan'):'none','ship '+(P&&P.Sa),'form '+S.length,'overlap '+JSON.stringify(o),'off '+off.length,'step '+st.toFixed(4)+' '+wh,'boss moved '+Math.hypot(b.scC.x/c.width-s0[0],b.scC.y/c.height-s0[1]).toFixed(4),'median '+F[n>>1].toFixed(1),'95% '+F[Math.floor(n*.95)].toFixed(0)].join(' | ')}""",SEC*1000)
            await g.screenshot(path=f"C:/tmp/n1/b41_{TAG}_{SZ}_{k}.jpg",type="jpeg",quality=82); print(SZ,k,r,flush=True)
        print("errors",g.errs[:4], await ev("JSON.stringify((S.errs||[]).slice(-3))")); await b.close()
asyncio.run(main())
