"""hv.py I N [keys] : every set assembles and fires, drawn by the game's own effect code, 4 at a time, 8 s mp4 each"""
import asyncio,sys,json,base64,os; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
I,N=int(sys.argv[1]),int(sys.argv[2]); D=json.load(open("C:/tmp/n1/gal/data.json",encoding="utf-8")); ks=sys.argv[3].split(",") if len(sys.argv)>3 else [d["k"] for d in D][I::N]
OUT="C:/tmp/n1/gal/hv4"; os.makedirs(OUT,exist_ok=True); ks=[k for k in ks if len(sys.argv)>3 or not os.path.exists(f"{OUT}/{k}.mp4")]
FAC={'ter':'terran','sol':'solar','nyx':'nyx','ver':'verdant'}; ks.sort(key=lambda k:FAC.get(k[2:5],"terran") if k[:2]=="fx" else "terran")
REC="""(async(ks,fac)=>{S.faction=fac;let art=null;for(let i=0;i<60&&!(art&&art.toDataURL);i++){art=shipArtSoon("flagship",myAcc(),"side");if(!(art&&art.toDataURL))await new Promise(r=>setTimeout(r,250))}
 const W=640,H=480,box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:1280px;height:960px;z-index:999999;background:#04101a;display:grid;grid-template-columns:640px 640px';document.body.appendChild(box);
 const AU=art.toDataURL('image/webp',.97);const U=ks.map(k=>{const h=document.createElement('div');h.style.cssText='position:relative;width:640px;height:480px;overflow:hidden';const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:.01';cv.dataset.lk=k+'3m';const im=new Image();im.src=AU;const w=W*.8,hh=w*art.height/art.width;im.style.cssText=`position:absolute;left:${(W-w)/2}px;top:${H*.5-hh/2}px;width:${w}px;height:${hh}px;opacity:.01`;h.appendChild(im);h.appendChild(cv);const o=document.createElement('canvas');o.width=W;o.height=H;o.style.cssText='position:absolute;inset:0';h.appendChild(o);box.appendChild(h);return {k,cv,o,x:o.getContext('2d',{alpha:false}),col:BSET[k].col}});
 await new Promise(r=>setTimeout(r,300));if(!window.__raf){window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0}
 const pn=performance.now.bind(performance),t0=pn();let vt=t0;performance.now=()=>vt;for(const u of U){u.cv.dataset.sfxrev=t0+500;u.fr=[]}const NF=192,A=art,dr=pn();
 for(let n=0;n<NF;n++){const e=n*1000/24;vt=t0+e;for(const u of U){const x=u.x;try{fsFxFrame(u.cv,e+700)}catch(er){u.er=String(er)}x.globalCompositeOperation='source-over';x.globalAlpha=1;const g=x.createRadialGradient(W/2,H*.5,20,W/2,H*.5,W*.62);g.addColorStop(0,'#0c2636');g.addColorStop(1,'#030912');x.fillStyle=g;x.fillRect(0,0,W,H);
   {const w=W*.8,h=w*A.height/A.width,y=H*.5-h/2;x.drawImage(A,(W-w)/2,y,w,h);x.globalCompositeOperation='color';x.globalAlpha=.3;const q=x.createRadialGradient(W/2,H*.55,10,W/2,H*.55,W*.5);q.addColorStop(0,u.col);q.addColorStop(1,'transparent');x.fillStyle=q;x.fillRect(0,0,W,H)}
   x.globalCompositeOperation='screen';x.globalAlpha=1;x.drawImage(u.cv,0,0,W,H);u.fr.push(await createImageBitmap(u.o))}if(n%8===0)await new Promise(r=>setTimeout(r,0))}
 performance.now=pn;const nf=pn()-dr;const mt=['video/mp4;codecs=avc1.4D401F','video/mp4','video/webm;codecs=vp9'].find(m=>MediaRecorder.isTypeSupported(m));
 const R=await Promise.all(U.map(u=>new Promise(res=>{u.x.globalCompositeOperation='copy';u.x.globalAlpha=1;u.x.drawImage(u.fr[0],0,0);const c=[],st=u.o.captureStream(24),r=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:410000});r.ondataavailable=e=>c.push(e.data);r.onstop=async()=>{u.fr.forEach(f=>f.close());const b=new Blob(c),f=new FileReader();f.onload=()=>res([u.k,f.result.split(',')[1],u.er||'']);f.readAsDataURL(b)};r.start();const s0=pn();const go=()=>{const i=(pn()-s0)*24/1000|0;if(i>=NF){r.stop();return}u.x.drawImage(u.fr[i],0,0);window.__raf(go)};go()})));box.remove();return JSON.stringify([mt,nf/192,!!(A&&A.width),R])})(@KS@,'@F@')"""
fo=lambda k:FAC[k[2:5]] if k[:2]=="fx" and k[2:5] in FAC else "terran"
async def main():
    async with async_playwright() as p:
        for f in ("terran","solar","nyx","verdant"):
            K=[k for k in ks if fo(k)==f]
            while K:
                b=None
                try:
                    b,g,ev=await opn(p,"pc"); await ev('rtAwShow=()=>{};advHolo=()=>{};bsCeremony=()=>{};toast=()=>{}'); await g.evaluate("()=>{for(const i of ['col3d','colfx']){const e=document.getElementById(i);if(e)e.style.display='none'}}")
                    for _ in range(12):
                        G=K[:2]
                        if not G: break
                        r=json.loads(await asyncio.wait_for(g.evaluate("q=>__E(q)",REC.replace("@KS@",json.dumps(G)).replace("@F@",f)),75))
                        for k,d,er in r[3]: open(f"{OUT}/{k}.mp4","wb").write(base64.b64decode(d)); print(k,f,"ms/frame",round(r[1]),len(d)*3//4096,"KB",er[:120],flush=True)
                        K=K[2:]
                except Exception as e:
                    print("ERR",K[:2],str(e)[:160],flush=True); K=K[2:]
                if b:
                    try: await b.close()
                    except Exception: pass
asyncio.run(main())
