"""bat39.py PAGE: v1339 checks on the raid: with a fortress; a forced resolution step mid-fight moves nothing; every ship inside the open field; speed remembered; pause and close clean"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
src=open(__file__.replace("bat39","raidbat"),encoding="utf-8").read(); JS=src.split('JS=r"""')[1].split('"""')[0]
POS="(()=>{const b=battle,c=document.getElementById('bcv'),o={};for(const i in b.l39.u){const e=b.scr25[i];o[i]=[e.x/c.width,e.y/c.height]}(b.flags.d||[]).forEach((e,j)=>o['f'+j]=[e.x/c.width,e.y/c.height]);return JSON.stringify([c.width,o,b.bgV])})()"
async def main():
    ok=[]
    def chk(n,v,x=""): ok.append(v); print("ok " if v else "FAIL",n,x)
    async with async_playwright() as p:
        b,g,ev=await opn(p,"phone",sys.argv[1]); await g.set_viewport_size({"width":412,"height":1010}); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1;S.b.fortress=6;localStorage.removeItem('udfBq')"); await ev(JS)
        await g.wait_for_function("()=>{const b=__E('battle');return b&&b.l39&&b.setl&&b.simT>.1}",timeout=30000); q=await ev("JSON.stringify([battle.l39.bad||0,battle.Q.filter(q=>q.role==='station').length])"); chk("plan used, defences in",json.loads(q)[0]==0,q)
        out=await ev("""(()=>{const b=battle,P=b.l39,T=P.H*P.ft,B=P.H*P.fb,o=[];for(const i in P.u){const e=P.u[i];if(e.x-e.rx<-P.W*.02||e.x+e.rx>P.W*1.02||e.y-e.ry<T-P.H*.012||e.y+e.ry>B+P.H*.012)o.push(b.Q[i].k)}return o.join()})()"""); chk("every ship inside the open field",out=="",out)
        ov=await ev("""(()=>{const b=battle,P=b.l39,L=[...new Set(Object.values(P.u))],o=[];L.forEach((a,i)=>L.slice(i+1).forEach(c=>{const x=(a.rx+c.rx)-Math.abs(a.x-c.x),y=(a.ry+c.ry)-Math.abs(a.y-c.y);if(x>P.W*.02&&y>P.H*.008)o.push([Math.round(x),Math.round(y)])}));return JSON.stringify(o)})()"""); chk("no formation on top of another",ov=="[]",ov)
        await g.wait_for_timeout(1500); A=json.loads(await ev(POS)); await ev("battle.qs*=.75"); await g.wait_for_timeout(120); C=json.loads(await ev(POS)); mv=max(abs(A[1][k][0]-C[1][k][0])+abs(A[1][k][1]-C[1][k][1]) for k in A[1] if k in C[1]); chk("a resolution step moves nothing",A[0]!=C[0] and mv<.006,"%d>%d moved %.4f"%(A[0],C[0],mv)); chk("the backdrop is not repainted",A[2]==C[2])
        await g.screenshot(path="C:/tmp/n1/bt39_tall.jpg",type="jpeg",quality=86); await ev("battle.paused=true"); a=await ev("battle.lv39?battle.lv39.t:0"); await g.wait_for_timeout(500); chk("pause stops the volleys",a==await ev("battle.lv39?battle.lv39.t:0"))
        await ev("battle.paused=false;battle.f39={ms:9000,n:300};battle.qs=2;closeBattle()"); chk("a slow fight lowers the next one's start",await ev("localStorage.getItem('udfBq')")=="1.500",await ev("localStorage.getItem('udfBq')")); await ev("GLB.zz39={};GLB_Q.push('zz39');glbNext()"); L=[]
        for _ in range(16):
            await g.wait_for_timeout(500); L.append(await ev("JSON.stringify([!!battle,GLB_Q.length,GLB_RUN])"))
            if await ev("!GLB_Q.includes('zz39')"): break
        chk("model loading runs again after the fight",await ev("!GLB_Q.includes('zz39')"),L[0]+" .. "+L[-1]); g.errs=[e for e in g.errs if "zz39" not in e]; chk("no page errors",not g.errs,str(g.errs[:2])); await b.close()
    print(sum(ok),"/",len(ok))
asyncio.run(main())
