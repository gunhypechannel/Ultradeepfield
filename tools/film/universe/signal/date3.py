# date3.py w|t OUT : film 003's end card says "BEGINS 1 MARCH"; only the date line's pixels change
import sys,os,subprocess,re,numpy as np
v,OUT=sys.argv[1:3]; B="C:/tmp/n1/"; OLD=B+f"cu/st/hx_S1/{v}.mp4"; FF=os.environ["FF"]; tall=v=="t"
os.chdir(B+"cu/st"); sys.path.insert(0,B+"cu/st"); s=open("cut.py",encoding="utf-8").read(); i=re.search(r"^T=",s,re.M).start()
sys.argv=["cut.py","S1","x"]+(["tall"] if tall else []); G={"__name__":"cut"}; exec(compile(s[:i],"cut.py","exec"),G); W,H=G["W"],G["H"]
f=lambda t:G["layer"](G["big"]("SEASON TWO","THE SIGNAL",G["TEAL"],t))
o,n=f("BEGINS 4 JANUARY"),f("BEGINS 1 MARCH"); print("card",o.shape,W,H)
if o.shape[-1]==4: o,n=[a[...,:3]*a[...,3:]/255 for a in(o,n)]
if o.shape[0]!=H: Y=G.get("Y",0); print("offset needed"); sys.exit(1)
d=np.abs(o-n).sum(2)>0; ys,xs=np.where(d); y0,y1,x0,x1=max(0,ys.min()-6),ys.max()+7,xs.min()-6,xs.max()+7; print("date box",y0,y1,x0,x1)
M=(o.sum(2)>300); M[y0:y1]=0; ref=o[M].sum()
raw=subprocess.Popen([FF,"-v","error","-i",OLD,"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
enc=subprocess.Popen([FF,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r","24","-i","-","-i",OLD,"-map","0:v","-map","1:a","-c:a","copy","-c:v","libx264","-preset","medium","-crf","14","-maxrate","28M","-bufsize","40M","-profile:v","high","-pix_fmt","yuv420p","-map_metadata","-1","-movflags","+faststart",os.path.abspath(OUT)],stdin=subprocess.PIPE)
q=0; ks=[]
while 1:
    c=raw.stdout.read(W*H*3)
    if len(c)<W*H*3: break
    if q>=round(106.9*24):
        a=np.frombuffer(c,np.uint8).reshape(H,W,3).astype(np.float32).copy(); k=float(np.clip((a[M]*o[M]).sum()/(o[M]**2).sum(),0,1)); ks.append(round(k,2)); bx=np.s_[y0:y1,x0:x1]
        if k>.004: r=a[bx]-k*o[bx]; r[np.abs(r)<14]=0; assert np.percentile(np.abs(r),99)<30,(q,k,float(np.abs(r).max())); r*=0; a[bx]=r+k*n[bx]
        c=np.clip(a+.5,0,255).astype(np.uint8).tobytes()
    enc.stdin.write(c); q+=1
enc.stdin.close(); assert enc.wait()==0; print("done",v,q,ks[::12])
