"""shots.py TAG PAGE SIZE KEYS N GAP: stills of boss fights; aexw = Aexion's Warform; also logs Aexion's facing"""
import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); import pg; from playwright.async_api import async_playwright
pg.SIZES["iph"]=(393,852,3,True); TAG,PG,SZ,KS,N,GAP=sys.argv[1:7]; N=int(N); GAP=int(GAP)
ST=open("C:/home/claude/ultradeepfield/tools/qa/titan_measure.py",encoding="utf-8").read().split('START = r"""')[1].split('"""')[0].replace("window.__TM.box = null; window.__TM.err = null;","")
AX="""(()=>{G.owner=1;try{closeSheet()}catch(e){}document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());const K='aex',n0=55;const {res,left}=sbSim();return 1})()"""
SRC=None
async def main():
    async with async_playwright() as p:
        b,g,ev=await pg.opn(p,SZ,PG)
        if TAG!='old':
            for f in('a','d'): await g.route(f'**/vor_{f}.pup*',(lambda f:lambda r:r.fulfill(status=200,body=open(f'vor_{f}.pup','rb').read()))(f))
        await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes{display:none!important}'); await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1")
        for K in KS.split(","):
            await ev("battle&&closeBattle()")
            if K=="aexw":
                await ev("""(()=>{G.owner=1;try{closeSheet()}catch(e){}document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());window.__sc=stressCases().find(c=>c.key==='aex'&&c.sbForm);const D=SBW.aex,c=__sc;const f=wbFightRise(()=>stacksOf(STRESS_FLEET,techOf(null),G.me),()=>stacksOf({[D.u]:1},{wbSh:1,sbN:c.n0},'wboss'),D.u,1),res=f.res;const rep=mkRep({at:now(),kind:'attack',test:1,title:'t',aUids:[G.me],aName:'Test Fleet',dName:D.n,sbk:'aex',sbForm:1,sbSeg:[55,40],sbT:'core',lvl:25,ptype:'gas',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});playBattle(rep)})()""")
            else: await ev(ST%K)
            await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=60000,polling=30)
            if K=="aexw": await ev("window.__fa=[];window.__fi=setInterval(()=>{if(battle)__fa.push(+(WBR.yaw-(WBR.y0||0)).toFixed(2))},250)")
            if K.startswith("qtz"): await ev("window.__hd=[];window.__hi=setInterval(()=>{try{const F=PNR.qzMap;let h=null;PNR.o.traverse(c=>{if(c.name==='pj_head')h=c});const v=h.localToWorld(new TH.Vector3(.7,0,0)).project(PNR.cam);__hd.push([+(F.a*v.x+F.b).toFixed(2),+(F.c*v.y+F.d).toFixed(2)])}catch(e){}},200)")
            for n in range(N): await g.wait_for_timeout(GAP); await g.screenshot(path=f"s_{TAG}_{SZ}_{K}_{n}.jpg",type="jpeg",quality=85,scale="css" if SZ=="pc" else "device")
            if K=="aexw":
                f=await ev("(clearInterval(__fi),__fa)"); print("facing: head-on",round(100*sum(abs(x)<.12 for x in f)/max(1,len(f))),"%  turns",sum((abs(a)<.3)!=(abs(c)<.3) for a,c in zip(f,f[1:])),f[::8])
            if K.startswith("qtz"):
                h=await ev("(clearInterval(__hi),__hd)"); print("head in view",round(100*sum(abs(x)<1 and abs(y)<1 for x,y in h)/max(1,len(h))),"%",h[::6])
            print(SZ,K,g.errs[:3],flush=True)
        await b.close()
asyncio.run(main())
