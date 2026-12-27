"""tit40.py PAGE: v1340: a resolution step moves nothing, a Titan after the Cube Queen is live 3D, page animations rest in a fight and resume, the fleet stands inside the field, two fights in a row, no errors"""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
ST=open("C:/home/claude/ultradeepfield/tools/qa/titan_measure.py",encoding="utf-8").read().split('START = r"""')[1].split('"""')[0].replace("window.__TM.box = null; window.__TM.err = null;","")
W="()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0&&b.l39}"
async def main():
    ok=[]
    def chk(n,v,x=""): ok.append(bool(v)); print("ok " if v else "FAIL",n,x)
    async with async_playwright() as p:
        b,g,ev=await opn(p,"phone",sys.argv[1]); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1;localStorage.removeItem('udfBq')")
        run="document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target&&!a.effect.target.closest('#battle,.battle,#advh,#adv')).length"; a0=await g.evaluate("()=>"+run)
        await ev(ST%"cq"); await g.wait_for_function(W,timeout=60000); await g.wait_for_timeout(2500); a1=await g.evaluate("()=>"+run); await ev("closeBattle()"); await g.wait_for_timeout(1800); a2=await g.evaluate("()=>"+run); chk("page animations rest and resume",a1<=1 and a2>=min(1,a0),(a0,a1,a2))
        await ev(ST%"vora"); await g.wait_for_function(W,timeout=60000); await g.wait_for_timeout(1500); chk("live 3D after the Cube Queen",await ev("!!PNR.M&&PNR.k==='pn_vora'"))
        out=await ev("""(()=>{const b=battle,P=b.l39,o=[];for(const i in P.u){const e=P.u[i];if(e.free)continue;if(e.x-e.rx<-P.W*.02||e.x+e.rx>P.W*1.02||e.y+e.ry>P.H*P.fb+P.H*.012)o.push(b.Q[i].k)}return JSON.stringify([P.bad||0,o])})()"""); chk("fleet planned and inside the field",out=="[0,[]]",out)
        await ev("""(()=>{window.__Y=[];const d0=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im,x,y,w,h){if(PNR.r&&im===PNR.r.domElement&&arguments.length===5){const m=this.getTransform();__Y.push([(m.b*(x+w/2)+m.d*(y+h/2)+m.f)/this.canvas.height,Math.abs(w)*Math.hypot(m.a,m.b)/this.canvas.width])}return d0.apply(this,arguments)};battle.qs*=.75;return 1})()"""); await g.wait_for_timeout(700); Y=await g.evaluate("()=>__Y"); d=lambda i:max(y[i] for y in Y)-min(y[i] for y in Y); chk("a resolution step leaves the Titan alone",len(Y)>5 and d(0)<.02 and d(1)<.05,(len(Y),round(d(0),4),round(d(1),4)))
        lv=await ev("JSON.stringify([battle.lv39.sh.length,battle.lv39.wg.length])"); await g.wait_for_timeout(2500); lv2=await ev("JSON.stringify([battle.lv39.sh.length,battle.lv39.wg.length])"); chk("shots and fighter runs",lv2!="[0,0]",lv+lv2)
        await ev("closeBattle()"); chk("no page errors",not g.errs,g.errs[:3]); await b.close()
    print(sum(ok),"/",len(ok))
asyncio.run(main())
