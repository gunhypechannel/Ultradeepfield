"""bt.py old|new pc|phone : play one mixed battle on the built page, record the real sound the player hears, and count which weapon sounds fire"""
import asyncio,sys,json,base64,os; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
V,SZ=sys.argv[1:3]; G="C:/tmp/n1/br/wsnd/"
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,G+f"game_t/{V}.html")
        await g.route("**/sfx/wp_*",lambda r:r.fulfill(status=200,content_type="audio/mpeg",body=open(G+"game/"+r.request.url.split("/")[-1].split("?")[0],"rb").read()))
        await g.mouse.click(5,5); await ev("AU.sfxOn=true;AU.muted=false;AU.musicOn=false;VOICE.on=false;unlockAudio();1"); await g.wait_for_timeout(1500); await ev("sbPrep();sfxLoadF();1"); await g.wait_for_timeout(3500)
        print(V,SZ,"audio",await ev("AU.ctx.state"),"loaded",await ev("Object.keys(SB.f||{}).filter(k=>/wp_/.test(k)).length"))
        await ev("""(()=>{window.__L=[];const o=SFX.pb;SFX.pb=(F,t,pk,...r)=>{const k=Object.keys(SB.f).find(k=>SB.f[k]===F)||'synth';const n=(SFX.bus().starts||[]).length,x=o(F,t,pk,...r);__L.push([k,+AU.ctx.currentTime.toFixed(2),(SFX.bus().starts||[]).length>n||n>=0]);return x};
          const d=AU.ctx.createMediaStreamDestination();AU.sfx.connect(d);const c=window.__C=[];const m=window.__M=new MediaRecorder(d.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000});m.ondataavailable=e=>c.push(e.data);m.start(500)})()""")
        print(await ev("""(()=>{const A=stacksOf(({fighter:3000,lancer:900,corvette:900,battleship:600,destroyer:300,bomber:2500,bastion:400,dreadnought:60}),techOf(null),G.me),res=simulate(A,stacksOf({bomber:2000,battleship:500,rail:150,plasma:300,drone:5000,bastion:300},techOf(null),G.me),'snd');
          const rep=mkRep({at:now(),kind:'attack',test:1,title:'Sound test',aUids:[G.me],aName:'Test Fleet',dName:'Guardians',lvl:9,site:'planet',ptype:'desert',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());playBattle(rep);return res.rounds.length})()"""))
        await g.wait_for_timeout(26000); L=json.loads(await ev("JSON.stringify(__L)"))
        d=await g.evaluate("""async()=>{__M.stop();await new Promise(r=>setTimeout(r,400));const b=new Blob(__C);const a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)}""")
        open(G+f"game_t/{V}2_{SZ}.webm","wb").write(base64.b64decode(d)); C={}
        for k,*_ in L: C[k]=C.get(k,0)+1
        print(V,SZ,len(L),"sounds",dict(sorted(C.items(),key=lambda x:-x[1])),"errors",g.errs[:3]); await g.screenshot(path=G+f"game_t/{V}_{SZ}.jpg",type="jpeg",quality=70); await b.close()
asyncio.run(main())
