import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, map_coordinates
from skimage.graph import route_through_array
def gold(im):
    a=np.asarray(im).astype(np.float32)/255; r,g,b=a[...,0],a[...,1],a[...,2]
    v=np.maximum(r,g); s=np.clip((r*.6+g*.4)-b,0,1)   # warm
    return np.clip(s*1.6,0,1)*np.clip(v*1.3,0,1)
CORR=14
def run(src, chains, W=900):
    im=Image.open(src).convert('RGB'); sc=W/im.width; im2=im.resize((W,int(im.height*sc))); G=gold(im2); Gb=gaussian_filter(G,1.6)
    cost=1.0/(0.04+Gb)**1.5; H,Wd=G.shape; out=[]
    for ch in chains:
        path=[]
        for (a,b) in zip(ch[:-1],ch[1:]):
            s=(int(a[1]*(H-1)),int(a[0]*(Wd-1))); e=(int(b[1]*(H-1)),int(b[0]*(Wd-1)))
            yy,xx=np.mgrid[0:H,0:Wd]; ax,ay,bx,by=s[1],s[0],e[1],e[0]; vx,vy=bx-ax,by-ay; L2=vx*vx+vy*vy or 1; tt=np.clip(((xx-ax)*vx+(yy-ay)*vy)/L2,0,1); dist=np.hypot(xx-ax-tt*vx,yy-ay-tt*vy)
            c2=cost*np.where(dist>CORR,30.0,1.0)
            p,_=route_through_array(c2,s,e,fully_connected=True,geometric=True); path+=p if not path else p[1:]
        P=np.array(path,float)[:,::-1]  # x,y
        # resample every ~6px and smooth
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; n=max(2,int(d[-1]/6)); t=np.linspace(0,d[-1],n)
        Q=np.c_[np.interp(t,d,P[:,0]),np.interp(t,d,P[:,1])]
        from scipy.ndimage import gaussian_filter1d
        Q[1:-1]=np.c_[gaussian_filter1d(Q[:,0],1.5),gaussian_filter1d(Q[:,1],1.5)][1:-1]
        # width: perpendicular goldness profile
        ws=[]
        for i in range(1,len(Q)-1):
            tx,ty=Q[i+1]-Q[i-1]; L=np.hypot(tx,ty) or 1; nx,ny=-ty/L,tx/L; o=np.arange(-14,15)
            prof=map_coordinates(Gb,[Q[i,1]+ny*o,Q[i,0]+nx*o],order=1); m=prof.max()
            if m>.15: ws.append(((prof>m*.5).sum()))
        w=float(np.median(ws)) if ws else 6
        out.append({'pts':[[round(x/(Wd-1),4),round(y/(H-1),4)] for x,y in Q[::2]] , 'w':round(w/W,4), 'gold':round(float(np.mean([map_coordinates(Gb,[[y],[x]],order=1)[0] for x,y in Q])),3)})
    return im2,out
if __name__=='__main__':
    src=sys.argv[1]; chains=json.loads(open(sys.argv[2]).read()); dbg=sys.argv[3]
    im2,out=run(src,chains); d=ImageDraw.Draw(im2); W,H=im2.size
    for c in out:
        P=[(x*(W-1),y*(H-1)) for x,y in c['pts']]; d.line(P,fill=(255,0,60),width=2)
        for x,y in P[::3]: d.ellipse([x-1.5,y-1.5,x+1.5,y+1.5],fill=(0,255,0))
    im2.save(dbg,quality=85); print(json.dumps([{'n':len(c['pts']),'w':c['w'],'gold':c['gold']} for c in out]))
    json.dump(out,open(sys.argv[3]+'.json','w'))
