import numpy as np, json, os
from PIL import Image, ImageFilter
A="/tmp/claude-0/-home-claude/59785d42-49cf-5378-902e-179290e8c617/scratchpad/nsk/"
OUT="/home/claude/ultradeepfield/docs/skins/"
STARBG={1,2,3,4,5}
def unwrap(D,cx,cy,R,W=1024,H=512,f=.85):
  u=(np.arange(W)+.5)/W; v=(np.arange(H)+.5)/H; U,V=np.meshgrid(u,v)
  lat=(.5-V)*np.pi; lon=(U*2*np.pi+np.pi)%(2*np.pi)-np.pi
  lon=np.where(np.abs(lon)>np.pi/2, np.sign(lon)*(np.pi-np.abs(lon)), lon)
  x=np.cos(lat)*np.sin(lon)*f; y=np.sin(lat)*f; px=cx+x*R; py=cy-y*R
  x0=np.floor(px).astype(int); y0=np.floor(py).astype(int); fx=(px-x0)[...,None]; fy=(py-y0)[...,None]
  g=lambda yy,xx: D[np.clip(yy,0,D.shape[0]-1),np.clip(xx,0,D.shape[1]-1)]
  return g(y0,x0)*(1-fx)*(1-fy)+g(y0,x0+1)*fx*(1-fy)+g(y0+1,x0)*(1-fx)*fy+g(y0+1,x0+1)*fx*fy
C=json.load(open("/home/claude/ultradeepfield/tools/evskin_circ3.json")); tot=0
for n,(f,cx,cy,R,bg,_) in enumerate(C,1):
  k=["elvolt","elign","elaur","elgrave","elvir"][n-1]; src=Image.open(A+f+".png").convert("RGB"); D=np.asarray(src).astype(np.float32)
  m=Image.fromarray(np.clip(unwrap(D,cx,cy,R),0,255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(2,60,2)); m.save(OUT+k+"-map.webp",quality=86,method=6)
  sc=348/R; H0,W0=D.shape[:2]; big=src.resize((int(W0*sc),int(H0*sc)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,60,2))
  B=np.asarray(big).astype(np.float32)/255; ox=int(round(512-cx*sc)); oy=int(round(512-cy*sc))
  O=np.zeros((1024,1024,3),np.float32); x0,y0=max(0,ox),max(0,oy); x1,y1=min(1024,ox+B.shape[1]),min(1024,oy+B.shape[0]); O[y0:y1,x0:x1]=B[y0-oy:y1-oy,x0-ox:x1-ox]
  yy,xx=np.mgrid[0:1024,0:1024]; r=np.hypot(xx-512,yy-512)
  disc=np.clip((349-r)/2.5,0,1)
  if n in STARBG: glow=np.zeros_like(disc)
  else: glow=np.clip((O.max(2)-.04)/.5,0,1)**.85
  Aa=np.maximum(disc,glow)*np.clip((500-r)/40,0,1)
  col=np.where((disc>=glow)[...,None],O,np.clip(O/np.clip(glow,.05,1)[...,None],0,1))
  Image.fromarray((np.dstack([col,Aa])*255).round().astype(np.uint8),'RGBA').save(OUT+k+".webp",quality=90,method=6)
  tot+=os.path.getsize(OUT+k+".webp")+os.path.getsize(OUT+k+"-map.webp")
print("ok",tot//1024,"KB")
