"""gp.py SCENE SECONDS : records the real game on a stepped clock, so every frame is drawn in full (1920x1080, 25 fps jpegs)"""
import asyncio,sys,base64,os,time; sys.path.insert(0,"C:/tmp/n1"); import pg; from pg import opn; pg.SIZES['wide']=(1280,720,1.5,False)
from playwright.async_api import async_playwright
ZA,ZB=[float(q) for q in os.environ.get('ZZ','1,1.5').split(',')]
SC,SEC=sys.argv[1],float(sys.argv[2]); OUT=f"C:/tmp/n1/gpw/{SC}"; os.makedirs(OUT,exist_ok=True)
B=[l for l in open("C:/tmp/n1/cine2.py",encoding="utf-8") if l.startswith('B="""')][0].strip()[5:-3]
CLK="""()=>{const pn=performance.now.bind(performance),dn=Date.now.bind(Date),t0=pn(),d0=dn();let v=0,id=1e6;const RQ=new Map(),TM=new Map();window.__rr=requestAnimationFrame.bind(window);
performance.now=()=>t0+v;Date.now=()=>d0+v;window.requestAnimationFrame=f=>{RQ.set(++id,f);return id};const ca=cancelAnimationFrame.bind(window);window.cancelAnimationFrame=i=>{RQ.delete(i)||ca(i)};
const ct=clearTimeout.bind(window);window.setTimeout=(f,d=0,...a)=>{TM.set(++id,{f,a,at:v+(+d||0)});return id};window.setInterval=(f,d=0,...a)=>{TM.set(++id,{f,a,at:v+(+d||0),ev:Math.max(10,+d||10)});return id};window.clearTimeout=window.clearInterval=i=>{TM.delete(i)||ct(i)};
window.__step=async dt=>{v+=dt;for(const[i,t]of[...TM])if(t.at<=v&&TM.has(i)){if(t.ev)t.at=v+t.ev;else TM.delete(i);try{typeof t.f=='function'?t.f(...t.a):0}catch(e){}}
const q=[...RQ.values()];RQ.clear();for(const f of q)try{f(t0+v)}catch(e){}for(const a of document.getAnimations())try{if(a.playState!='finished'){a.pause();a.currentTime=(+a.currentTime||0)+dt}}catch(e){}await new Promise(r=>__rr(()=>r()))}}"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,"wide"); cd=await g.context.new_cdp_session(g);  await g.add_style_tag(content="#adv,.toast,.cpill,.cpx{display:none!important}"); await ev("toast=()=>{};rtAwShow=()=>{};advHolo=()=>{};S.faction=S.faction||'terran'"); await ev("closeSheet()"); await g.wait_for_timeout(1500)
        if SC=="base": await ev("holBase=()=>'';1"); await ev('ACT.nav({v:"base"})'); await g.wait_for_timeout(5000)
        if SC=="gal": await ev('ACT.nav({v:"galaxy"})'); await g.wait_for_timeout(6000); await ev("closeSheet()"); await g.wait_for_timeout(1500)
        if SC[:3]=="bat":
            k,x={"batovl":("wbOvl","{wb:'ovl',dName:WB.ovl.n}"),"batdev":("wbDev","{wb:'dev',dName:WB.dev.n}")}[SC]; await ev(B%(k,x)); await g.wait_for_timeout(int(sys.argv[3])*1000 if len(sys.argv)>3 else 6000)
        await g.evaluate("()=>{for(const e of document.querySelectorAll('#app *,body>*'))if(!e.children.length&&/Claim reward/.test(e.textContent)){let q=e;while(q.parentElement&&getComputedStyle(q).position!=='fixed'&&getComputedStyle(q).position!=='absolute')q=q.parentElement;const r=q.getBoundingClientRect();if(r.width<420&&r.height<200)q.style.display='none'}}"); await g.evaluate("()=>{const e=document.elementFromPoint(1175,625);let q=e;while(q&&q.parentElement&&q.getBoundingClientRect().width<300&&q.parentElement.getBoundingClientRect().width<300)q=q.parentElement;if(q&&q.getBoundingClientRect().width<300&&/Claim/.test(q.textContent))q.style.display='none'}"); await g.evaluate(CLK); c=await g.context.new_cdp_session(g); N=int(SEC*25); t=time.time()
        if SC=="base": [await g.evaluate("()=>__step(40)") for _ in range(110)]
        if SC=="base": await g.mouse.move(860,420); await g.mouse.down()
        if SC=="gal": z0=await ev("G3.cam.dist"); print("cam",await ev("JSON.stringify(G3.cam)"))
        for n in range(N):
            if SC=="gal": e=n/N; e=e*e*(3-2*e); await ev(f"G3.cam.tx=0;G3.cam.tz={float(os.environ.get('TZ','60'))*(1-e)};G3.cam.dist={z0*(ZA+(ZB-ZA)*e)}")
            if SC=="base": e=n/N; await g.mouse.move(860-(210 if SC=="base" else 260)*(e*e*(3-2*e)),420-90*(e*e*(3-2*e)))
            await g.evaluate("()=>__step(40)"); r=await c.send("Page.captureScreenshot",{"format":"jpeg","quality":90,"clip":{"x":0,"y":0,"width":1280,"height":720,"scale":1.5}}); open(f"{OUT}/{n:04d}.jpg","wb").write(base64.b64decode(r["data"]))
            if n==20: print(SC,"s/frame",round((time.time()-t)/21,3),flush=True)
        print(SC,N,"frames",round(time.time()-t),"s",g.errs[:3]); await b.close()
asyncio.run(main())
