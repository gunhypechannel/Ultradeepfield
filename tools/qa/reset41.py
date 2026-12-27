"""reset41.py TAG SIZE PAGE cube|<boss key>|t:<titan>  (PRE=1: the reset comes between two fights): kill the browser's graphics process mid-fight; list what the battle still draws from blank canvases, by where each was made; stills before/after"""
import asyncio,sys,time,json,os; sys.path.insert(0,"C:/tmp/n1"); import pg
from playwright.async_api import async_playwright
T,SZ,PG,MODE=sys.argv[1:5]; Q="C:/home/claude/ultradeepfield/tools/qa/"
JS=open(Q+"joint40.py",encoding="utf-8").read().split('JS=r"""')[1].split('"""')[0]
INIT="""(()=>{const o=Document.prototype.createElement;Document.prototype.createElement=function(t){const e=o.apply(this,arguments);if(String(t).toLowerCase()==='canvas'){const l=(new Error().stack||'').split('\\n').slice(2,7).map(s=>(s.match(/at (?:Object\\.|new )?([\\w$.<>]+)?.*?:(\\d+):\\d+/)||[]).slice(1).join(':')).join(' < ');e.__mk=l}return e}})()"""
SCAN="""(()=>{const c=document.getElementById('bcv'),p=CanvasRenderingContext2D.prototype,o=p.drawImage,M=new Map();const t=document.createElement('canvas');t.width=t.height=16;const y=t.getContext('2d',{willReadFrequently:true});
p.drawImage=function(s){try{if(this!==y&&s instanceof HTMLCanvasElement){let e=M.get(s);if(!e){y.clearRect(0,0,16,16);o.call(y,s,0,0,16,16);const d=y.getImageData(0,0,16,16).data;let a=0;for(let i=3;i<d.length;i+=4)a+=d[i];e={n:0,a,w:s.width+'x'+s.height,mk:s.__mk,to:this.canvas.id||this.canvas.className||this.canvas.__mk};M.set(s,e)}e.n++}}catch(_){}return o.apply(this,arguments)};
return new Promise(r=>setTimeout(()=>{p.drawImage=o;const L=[...M.values()],B={};for(const e of L)if(!e.a){const k=e.mk;(B[k]=B[k]||{n:0,w:e.w}).n++}r(JSON.stringify({sources:L.length,blank:L.filter(e=>!e.a).length,B,glf:battle.glFail,glOn:battle.glOn}))},1500))})()"""
ST=open(Q+"titan_measure.py",encoding="utf-8").read().split('START = r"""')[1].split('"""')[0].replace("window.__TM.box = null; window.__TM.err = null;","")
TI=MODE.startswith("t:")
async def main():
    async with async_playwright() as p:
        L0=p.chromium.launch
        class C: pass
        c=C(); c.chromium=C()
        async def launch(**k):
            b=await L0(**k); nc=b.new_context
            async def ctx(**q): x=await nc(**q); await x.add_init_script(INIT); return x
            b.new_context=ctx; return b
        c.chromium.launch=launch; b,g,ev=await pg.opn(c,SZ,PG); s=await b.new_browser_cdp_session()
        await ev("toast=()=>{};note=()=>{};S.loginNag=utcDay();if(S.tut)S.tut.off=1;window.__cr=[];crumb=(c0=>x=>{__cr.push(x);return c0(x)})(crumb)")
        if MODE!="cube" and not TI: await ev("(()=>{G.owner=1;const D=stressCases().filter(c=>c.key==='%s').slice(0,1);stressCases=()=>D;stressRun();return 1})()"%MODE); await g.wait_for_function("()=>{const s=__E('G.stress');return s&&!s.busy}",timeout=60000)
        await ev(ST%MODE[2:] if TI else JS+"('cube')" if MODE=="cube" else "playBattle(G.stress.out[0].rep)"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=60000); await g.wait_for_timeout(2500)
        sc=lambda: g.evaluate("c=>window.__E(c)",SCAN)
        async def shot(n):
            for _ in range(6):
                try: await g.screenshot(type="jpeg",quality=85,path=f"C:/tmp/n1/rs41_{T}_{SZ}_{MODE.replace(':','')}_{n}.jpg"); return
                except Exception: await g.wait_for_timeout(300)
            print("no picture",n)
        j=json.loads(await sc()); print(T,SZ,MODE,"before",j["sources"],"blank",j["blank"],list(j["B"])[:3]); await shot(0)
        if os.environ.get("PRE"): await ev("closeBattle()"); await g.wait_for_timeout(500)
        try: await asyncio.wait_for(s.send("Browser.crashGpuProcess"),3)
        except Exception as e: print("crash call",str(e)[:80])
        if os.environ.get("PRE"): await g.wait_for_timeout(2500); await ev(ST%MODE[2:] if TI else JS+"('cube')" if MODE=="cube" else "playBattle(G.stress.out[0].rep)"); await g.wait_for_function("()=>{const b=__E('battle');return b&&b.setl&&b.intro<=0}",timeout=60000)
        for k,d in ((1,1200),(2,3000),(3,4000)):
            await g.wait_for_timeout(d); j=json.loads(await sc()); await shot(k); print("after",k,"sources",j["sources"],"blank",j["blank"],"glFail",j.get("glf",0),"glOn",j["glOn"])
        for q,v in sorted(j["B"].items(),key=lambda x:-x[1]["n"]): print("  ",v["n"],v["w"],q)
        print([x for x in await g.evaluate("()=>__cr")][-6:],g.errs[:4]); await b.close()
asyncio.run(main())
