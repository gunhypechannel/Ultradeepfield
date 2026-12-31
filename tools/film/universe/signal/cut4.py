# cut4.py w|t OUT.mp4 : film 004 with its new shots. Kept shots come straight from the finished film; sound untouched
import sys,os,subprocess,numpy as np; from PIL import Image
B="C:/tmp/n1/"; K=os.environ.get("FILM","S2"); v,OUT=sys.argv[1:3]; tall=v=="t"; OLD=B+f"cu/st/hx_{K}/{v}.mp4"; FF=os.environ["FF"]; N0=sys.argv[3:]
OUT=os.path.abspath(OUT); os.chdir(B+"cu/st"); sys.path.insert(0,B+"cu/st"); s=open("cut.py",encoding="utf-8").read(); sys.argv=["cut.py",K,B+f"f004/tmp_{K}{v}.mp4"]+(["tall"] if tall else [])
c="SEASON TWO  ·  4 JANUARY"; assert s.count(c)==1; s=s.replace(c,"SEASON TWO") if K=="S2" else s
i=s.index("enc=subprocess.Popen("); j=s.index("\n",i); s=s[:i]+s[j+1:]; s=s.replace("for n in range(A0,A1):","def comp(n):",1); i=s.index("    enc.stdin.write("); s=s[:i]+"    return c\n"
import re; i=re.search(r"^im=lambda k,i:.*$",s,re.M); s=s[:i.start()]+"LN={}"+s[i.end():]
G={"__name__":"cut"}; exec(compile(s,"cut.py","exec"),G); W,H=G["W"],G["H"]; D=B+"f004/"+("tall/" if tall else "full/"); X=B+"f004/ex_"+v+"/"; NEW=set(os.listdir(D)); cnt={}
def im(k,i):
    if k not in cnt: cnt[k]=len(os.listdir((D if k in NEW else X)+k))
    p=D+f"{k}/{max(0,min(i,cnt[k]-1)):04d}.jpg" if k in NEW else X+f"{k}/{i:04d}.jpg"; return np.asarray(Image.open(p).convert("RGB")).astype(np.float32)
G["im"]=im; SEG,XF,NF=G["SEG"],G["XF"],G["NF"]; xf={round(k*24) if isinstance(k,float) else k:n for k,n in XF.items()}
for a,b,k in SEG: assert k not in NEW or len(os.listdir(D+k))>=b-a,(k,b-a,len(os.listdir(D+k)))
use=set()
for q,(a,b,k) in enumerate(SEG):
    if k in NEW: use|=set(range(a,b+(xf.get(b,0))))
    if q and SEG[q-1][2] in NEW: use|=set(range(a,a+xf.get(a,0)))
use|=set(range(SEG[-1][1]-1,NF)) if K=="S2" else set(); print("new frames",len(use),"of",NF,"kept shots",[k for _,_,k in SEG if k not in NEW],flush=True)
raw=subprocess.Popen([FF,"-v","error","-i",OLD,"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
enc=subprocess.Popen([FF,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r","24","-i","-","-i",OLD,"-map","0:v","-map","1:a","-c:a","copy","-c:v","libx264","-preset","medium","-crf","16","-maxrate","24M","-bufsize","34M","-profile:v","high","-pix_fmt","yuv420p","-map_metadata","-1","-movflags","+faststart",OUT],stdin=subprocess.PIPE)
for n in range(NF):
    c=raw.stdout.read(W*H*3)
    if n in use: c=np.clip(G["comp"](n)+.5,0,255).astype(np.uint8).tobytes()
    enc.stdin.write(c)
enc.stdin.close(); assert enc.wait()==0; print("done",v)
