"""titbat.py TAG SIZE PAGE [keys] [SECS] [THROTTLE] [prof]: Titan fights as the owner watches them: frame times, every slide and resize of the Titan and the fleet,
resolution changes, how often the Titan's 3D picture is really redrawn; stills. prof = also where the script time goes."""
import asyncio,sys,json; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
A=sys.argv; TAG,SZ,PG=A[1:4]; KEYS=(A[4] if len(A)>4 else "vora").split(","); SEC=float(A[5]) if len(A)>5 else 14; TH=float(A[6]) if len(A)>6 else 1; PROF=len(A)>7
ST=open("C:/home/claude/ultradeepfield/tools/qa/titan_measure.py",encoding="utf-8").read().split('START = r"""')[1].split('"""')[0].replace("window.__TM.box = null; window.__TM.err = null;","")
HOOK=r"""(()=>{window.__o=null;const D0=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im,x,y,w,h){if(__o&&PNR.r&&im===PNR.r.domElement&&arguments.length===5&&this.canvas.width>300){const m=this.getTransform(),W=this.canvas.width,H=this.canvas.height,cx=x+w/2,cy=y+h/2;__o.ti.push([Math.round(performance.now()-__o.t0),(m.a*cx+m.c*cy+m.e)/W,(m.b*cx+m.d*cy+m.f)/H,Math.abs(w)*Math.hypot(m.a,m.b)/W,1])}return D0.apply(this,arguments)};const r1=pnPupPose;pnPupPose=function(){if(__o){const t=performance.now();if(__o.lp!=null)__o.po.push(Math.round(t-__o.lp));__o.lp=t}return r1.apply(this,arguments)};const p0=pnPupLive;pnPupLive=function(){const t=performance.now(),c=p0.apply(this,arguments);if(__o){__o.pn++;__o.pms+=performance.now()-t}return c};return 1})()"""
TICK=r"""()=>{const E=__E;window.__o={t0:performance.now(),ti:[],ft:[],qs:[],u:{},pn:0,po:[],lp:null,pms:0,g:[]};let l=__o.t0;const k=()=>{const b=E('battle');if(!b)return;const t=performance.now(),d=t-l;l=t;__o.ft.push(d);if(d>45)__o.g.push([Math.round(t-__o.t0),Math.round(d)]);const cv=document.getElementById('bcv');const L=__o.qs[__o.qs.length-1];if(!L||L[1]!==cv.width)__o.qs.push([Math.round(t-__o.t0),cv.width]);if(b.scr25)b.Q.forEach((q,i)=>{const s=b.scr25[i];if(!s||!(b.n[i]>0))return;(__o.u[q.side+q.k+(b.Q.filter(x=>x.k===q.k&&x.side===q.side).length>1?i:'')]||(__o.u[q.side+q.k+(b.Q.filter(x=>x.k===q.k&&x.side===q.side).length>1?i:'')]=[])).push([s.x/cv.width,s.y/cv.height,s.s])});requestAnimationFrame(k)};k()}"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,PG); await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1"); await ev(HOOK)
        c=await g.context.new_cdp_session(g)
        if TH>1: await c.send("Emulation.setCPUThrottlingRate",{"rate":TH})
        for K in KEYS:
            await ev("battle&&closeBattle()"); await ev(ST%K); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=60000,polling=16)
            if PROF: await c.send("Profiler.enable"); await c.send("Profiler.setSamplingInterval",{"interval":500}); await c.send("Profiler.start")
            await g.evaluate(TICK)
            if PROF: await g.wait_for_timeout(int(SEC*1000))
            else:
                for n in range(4): await g.wait_for_timeout(int(SEC*250)); await g.screenshot(path=f"C:/tmp/n1/tb_{TAG}_{SZ}_{K}_{n}.jpg",type="jpeg",quality=84)
            P=(await c.send("Profiler.stop"))["profile"] if PROF else None
            o=await g.evaluate("()=>__o"); ft=sorted(o["ft"][1:]); n=len(ft)
            print(f"== {K} {SZ}: {n} frames, median {ft[n//2]:.1f}, 95% {ft[int(n*.95)]:.1f}, 99% {ft[int(n*.99)]:.1f}, worst {ft[-1]:.0f}, over 45ms {sum(x>45 for x in ft)}"); print("  long",o["g"][:24]); print("  widths",o["qs"][:12],"3D calls",o["pn"],"ms each %.1f"%(o["pms"]/max(1,o["pn"])),"model redraws",len(o["po"]),"gaps",sorted(o["po"])[-8:],"median",sorted(o["po"])[len(o["po"])//2] if o["po"] else "")
            t=[q for q in o["ti"] if q[4]]
            if t:
                f=lambda j:(min(q[j] for q in t),max(q[j] for q in t)); st=max((abs(a[1]-d[1])+abs(a[2]-d[2]),a[0]) for a,d in zip(t[1:],t)) if len(t)>1 else 0; sz=max((abs(a[3]/max(1e-9,d[3])-1),a[0]) for a,d in zip(t[1:],t)) if len(t)>1 else 0
                print("  titan x %.3f..%.3f y %.3f..%.3f"%(*f(1),*f(2)),"size %.3f..%.3f"%f(3),"biggest step",st,"biggest resize",sz,"missing",len(o["ti"])-len(t))
            if not K.startswith(('qtz','cq')): ok=len(t)>10 and st[0]<.02 and sz[0]<.02 and len(o['po'])>=.95*o['pn']; print('  STEADY' if ok else '  FAIL not steady')
            W=[]
            for k,P0 in o["u"].items():
                x=[q[0] for q in P0]; y=[q[1] for q in P0]; W.append((round(max(x)-min(x)+max(y)-min(y),3),k,round(min(q[2] for q in P0),2),round(max(q[2] for q in P0),2)))
            print("  slides",sorted(W,reverse=True)[:7]); print("  qs/lowFx/fps",await ev("(()=>{const b=battle;return b?JSON.stringify([b.qs,b.lowFx,b.tier,Math.round(b.ft),frame.rawEma&&Math.round(frame.rawEma)]):''})()"))
            if P:
                N={q["id"]:q for q in P["nodes"]}; par={h:q["id"] for q in P["nodes"] for h in q.get("children",[])}; S={}; I={}
                nm=lambda i:(N[i]["callFrame"]["functionName"] or "anon")+":"+str(N[i]["callFrame"]["lineNumber"]+1)
                for s,dt in zip(P["samples"],P["timeDeltas"]):
                    q=[]; i=s
                    while i in par: q.append(nm(i)); i=par[i]
                    if not q or q[0][0]=="(" and "garbage" not in q[0]: continue
                    S[q[0]]=S.get(q[0],0)+dt/1000
                    for m in set(q): I[m]=I.get(m,0)+dt/1000
                print("  self",[(k,round(v)) for k,v in sorted(S.items(),key=lambda x:-x[1])[:22]]); print("  incl",[(k,round(v)) for k,v in sorted(I.items(),key=lambda x:-x[1])[:45]])
        print(g.errs[:4]); await b.close()
asyncio.run(main())
