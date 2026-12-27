"""joint40.py TAG SIZE PAGE [cube|hunt|solo,...]: v1340 the Super Cube fight and joint strikes of three commanders: stills, sizes, overlaps, steadiness, frame times"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ,PG=sys.argv[1:4]; MD=(sys.argv[4] if len(sys.argv)>4 else "solo,cube,hunt").split(",")
JS=r"""(m=>{const B=[];for(const id of Object.keys(G.players||{}).concat((typeof BOTS!=='undefined'?(Array.isArray(BOTS)?BOTS:Object.values(BOTS)):[]).map(x=>x&&(x.id||x.uid)||x)))if(typeof id==='string'&&id!==G.me&&(G.players[id]||isBot(id))&&!B.includes(id)){B.push(id);if(B.length>5)break}
if(B.length<2){for(const k of ['bot1','bot2','b1','b2','bot_1','bot_2','bot:1','bot:2'])if(isBot(k))B.push(k)}
const me={fighter:9000,heavyFighter:4000,corvette:1500,battleship:700,destroyer:300,bomber:500,dreadnought:180,reaper:80,worldbreaker:6,ark:4},x={fighter:6000,corvette:900,battleship:500,lancer:300,dreadnought:120,bomber:300,ark:7,worldbreaker:4},y={fighter:5000,heavyFighter:3000,destroyer:260,battleship:300,reaper:60,dreadnought:90,bastion:40};
const f=o=>{const r={};for(const k in o)if(SH[k])r[k]=o[k];return r};let A=stacksOf(f(me),techOf(null),G.me);if(m!=='solo'){A=A.concat(stacksOf(f(x),techOf(null),B[0]||'p1'),stacksOf(f(y),techOf(null),B[1]||'p2'));for(const u of B.slice(2,4))A=A.concat(stacksOf(f({fighter:2000,battleship:100}),techOf(null),u))}
const D=m==='hunt'?stacksOf({drone:900,spitter:500,brute:260,lord:60,leviathan:8},{hive:16},null):stacksOf(cubeForce(24),{cube:24},'cube'),res=simulate(A,D);
const rep=mkRep({at:now(),kind:'attack',title:m==='hunt'?'Joint strike on the Hive':'Joint strike on the Cube',aUids:m==='solo'?[G.me]:[G.me].concat(B.slice(0,2)),aName:'joint strike',dName:m==='hunt'?'Hive Nest':'Collective Warden',lvl:16,ptype:'gas',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});
document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());if(battle)closeBattle();playBattle(rep);return JSON.stringify([B.slice(0,4),battle.superSide,battle.Q.length])})"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await g.add_style_tag(content='#toast,#toasts,.toast,.note,#note{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1")
        for m in MD:
            print("==",SZ,m,await ev(JS+f"('{m}')")); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl}",timeout=40000); await g.wait_for_timeout(500); await g.screenshot(path=f"C:/tmp/n1/jt_{TAG}_{SZ}_{m}_0.jpg",type="jpeg",quality=82)
            await g.wait_for_function("()=>{const b=__E('battle');return b&&b.intro<=0}",timeout=40000); await g.wait_for_timeout(1500)
            await g.evaluate("""async()=>{const E=window.__E,F=[],P0={};let st=0,wh='',l=performance.now(),t0=l;const b=E('battle'),c=document.getElementById('bcv');while(l-t0<5000&&E('battle')===b){await new Promise(requestAnimationFrame);const t=performance.now();F.push(t-l);l=t;b.Q.forEach((q,i)=>{const s=b.scr25&&b.scr25[i];if(!s||!(b.n[i]>0)||q.side===b.superSide)return;const v=[s.x/c.width,s.y/c.height];if(P0[i]){const d=Math.hypot(v[0]-P0[i][0],v[1]-P0[i][1]);if(d>st){st=d;wh=q.k}}P0[i]=v})}window.__J=[F,st,wh]}""")
            F,st,wh=await g.evaluate("()=>__J"); F.sort(); n=len(F)
            print("  frames",n,"median %.1f 95%% %.0f worst %.0f"%(F[n//2],F[int(n*.95)],F[-1]),"biggest step %.4f %s"%(st,wh))
            print("  plan",await ev("""(()=>{const b=battle,P=b.l39;if(!P)return 'none';const S=[...new Set(Object.values(P.u))],o=[],off=[];for(let i=0;i<S.length;i++){const e=S[i];if(e.free)continue;if(e.x-e.rx<-P.W*.02||e.x+e.rx>P.W*1.02||e.y+e.ry>P.H*P.fb+P.H*.012)off.push(i);for(let j=i+1;j<S.length;j++){const f=S[j];if(f.free)continue;const x=Math.min(e.x+e.rx,f.x+f.rx)-Math.max(e.x-e.rx,f.x-f.rx),y=Math.min(e.y+e.ry,f.y+f.ry)-Math.max(e.y-e.ry,f.y-f.ry);if(x>3&&y>3)o.push([Math.round(x),Math.round(y)])}}return JSON.stringify({bad:P.bad||0,Sa:P.Sa,wings:P.wg?[...new Set(Object.values(P.wg))].length:0,formations:S.length,overlaps:o,off,flags:P.fl.a.length,cr:(S2=>S2)( (b.wbBox&&[b.wbBox.aw/P.W,b.wbBox.ah/P.H].map(v=>+v.toFixed(2))))})})()"""))
            if m!="solo":
                try: await g.wait_for_function("()=>{const b=__E('battle');return b.done||b.Q.every((q,i)=>q.side!=='a'||!(b.n[i]>0)||!b.pos40||!(b.pos40[i].fl&4))}",timeout=16000)
                except Exception: print("  allies not all in after 16 s")
                await g.wait_for_timeout(700); await g.screenshot(path=f"C:/tmp/n1/jt_{TAG}_{SZ}_{m}_a.jpg",type="jpeg",quality=82); await g.wait_for_timeout(2000)
            print("  sim",await ev("battle&&battle.simT.toFixed(1)"))
            await g.screenshot(path=f"C:/tmp/n1/jt_{TAG}_{SZ}_{m}_1.jpg",type="jpeg",quality=82)
        print("errors",g.errs[:3], await ev("JSON.stringify((S.errs||[]).slice(-3))")); await b.close()
asyncio.run(main())
