"""film the two sealed caches (cxStage, v1354) into 8x5 strips of 240 px frames: cache_strip.py PAGE OUTDIR"""
import asyncio,sys,os,io,base64; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
from PIL import Image
os.environ.setdefault("CH","msedge"); os.environ.setdefault("DOCS","C:/home/claude/ultradeepfield/docs")
JS="""async t=>{const S=240,N=40,box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;z-index:99999;width:460px;height:820px';const cv=document.createElement('canvas');cv.className='cxv';cv.style.cssText='position:absolute;inset:0;width:460px;height:820px';box.appendChild(cv);document.body.appendChild(box);const o=document.createElement('canvas');o.width=S*8;o.height=S*5;const x=o.getContext('2d');x.imageSmoothingQuality='high';
window.__cv=cv;__E("window.__R=cxStage(window.__cv,'"+t+"')");const raf=()=>new Promise(f=>requestAnimationFrame(f));for(let i=0;i<70;i++)await raf();const w=cv.width,h=cv.height,k=document.createElement('canvas');k.width=115;k.height=205;const y=k.getContext('2d');y.drawImage(cv,0,0,115,205);const D=y.getImageData(0,0,115,205).data;let X=[],Y=[];for(let j=0;j<205;j++)for(let i=0;i<115;i++){const q=(j*115+i)*4;if(Math.max(D[q],D[q+1],D[q+2])>(t==='void'?135:95)){X.push(i);Y.push(j)}}X.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);const pc=(A,f)=>A[Math.floor(A.length*f)],x0=pc(X,.005),x1=pc(X,.995),y0=pc(Y,.005),y1=pc(Y,.995),s=Math.max(x1-x0,y1-y0)*1.16*w/115,cx=(x0+x1)/2*w/115,cy=(y0+y1)/2*h/205;console.log('box',w,h,x0,x1,y0,y1);for(let i=0;i<N;i++){for(let q=0;q<4;q++)await raf();x.fillStyle='#05070f';x.fillRect(i%8*S,(i/8|0)*S,S,S);x.save();x.beginPath();x.rect(i%8*S,(i/8|0)*S,S,S);x.clip();x.drawImage(cv,cx-s/2,cy-s/2,s,s,i%8*S,(i/8|0)*S,S,S);x.restore()}__R.free();box.remove();return o.toDataURL('image/png')}"""
def fade(im):
    import numpy as np
    a=np.asarray(im).astype(float); y,x=np.mgrid[0:240,0:240]; d=np.maximum(abs(x-119.5),abs(y-119.5))/120; m=np.clip((1-d)/.16,0,1); m=np.tile(m*m*(3-2*m),(5,8))[...,None]; return Image.fromarray((a*m+np.array([5,7,15])*(1-m)).round().astype("uint8"))
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,"pc",sys.argv[1]); g.on("console",lambda m:print(m.text) if m.text.startswith("box") else None); await ev("closeSheet()"); await g.wait_for_timeout(500)
        for t in("void","astral"):
            d=await g.evaluate(JS,t); im=Image.open(io.BytesIO(base64.b64decode(d.split(",")[1]))).convert("RGB"); im=fade(im); f=f"{sys.argv[2]}/cache_{t}.webp"; im.save(f,quality=68,method=6); print(f,im.size,os.path.getsize(f)//1024,"KB",flush=True)
        await b.close()
asyncio.run(main())
