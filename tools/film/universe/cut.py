"""cut.py S1|S2 OUT [tall] : frames + titles + subtitles + mix -> film. Wide: 1920x1080 with a 2.39:1 picture; tall: 1080x1920 full frame"""
import sys,os,subprocess,glob,numpy as np; from PIL import Image,ImageDraw,ImageFont
from edit import S1,S2,C1,vo
K,OUT=sys.argv[1:3]; TALL=len(sys.argv)>3; F=dict(S1=S1,S2=S2,C1=C1)[K]; FF=os.environ["FF"]; W,H=(1080,1920) if TALL else (1920,1080); Y=0 if TALL else 138; SRC="tall" if TALL else "full"
def fo(z,w=600): f=ImageFont.truetype("C:/tmp/n1/dl/clips/ox.ttf",z); f.set_variation_by_axes([w]); return f
def tx(d,cx,y,s,z,fill,tr=0,w=600,an="c"):
    f=fo(z,w); L=sum(d.textlength(c,font=f)+tr for c in s)-tr; x=cx-L/2 if an=="c" else cx
    for c in s: d.text((x,y),c,font=f,fill=fill,anchor="lm"); x+=d.textlength(c,font=f)+tr
    return L
GOLD=(255,214,150); ICE=(222,234,255); TEAL=(120,255,226); q=.56 if TALL else 1; cx=W/2; mid=H/2
def layer(fn):
    im=Image.new("RGBA",(W,H),(0,0,0,0)); fn(ImageDraw.Draw(im)); return np.asarray(im).astype(np.float32)
def big(a,b,col,c=None):
    def fn(d):
        tx(d,cx,mid-74*q,a,int(30*max(q,.8)),ICE+(235,),10*q,500); tx(d,cx,mid+6*q,b,int((104 if len(b)<14 else 84)*q),col+(255,),(22 if len(b)<14 else 14)*q,700)
        if c: tx(d,cx,mid+92*q,c,int(30*max(q,.8)),ICE+(235,),8*q,500)
    return fn
def name(a,b,col):
    def fn(d):
        x=70 if TALL else 110; y=1430 if TALL else 838; d.line((x,y-34,x,y+44),fill=col+(255,),width=3); tx(d,x+22,y-14,a,34,(255,255,255,255),4,700,"l"); tx(d,x+22,y+28,b,22,ICE+(230,),4,500,"l")
    return fn
T={"S1":[(11.6,15.7,big("ULTRA DEEP FIELD","OMENS",GOLD,"SEASON ONE: THE STORY SO FAR"),.9),(25.4,29.4,name("KEEPER ILSA VARN","LANTERN NINE, THE RIM",GOLD),.4),(53.2,57.0,name("CAPTAIN OREN HALE","RIM FLEET",GOLD),.4),(107.0,112.3,big("SEASON TWO","THE SIGNAL",TEAL,"BEGINS 4 JANUARY"),.7)],
"S2":[(1.0,4.4,big("","",ICE),.8),(21.6,25.6,name("KEEPER ILSA VARN","LANTERN NINE, THE RIM",TEAL),.4),(57.9,61.6,name("CAPTAIN OREN HALE","RIM FLEET",TEAL),.4),(91.1,97.3,big("ULTRA DEEP FIELD","THE SIGNAL",TEAL,"SEASON TWO  ·  4 JANUARY"),.35)],
"C1":[(20.7,24.9,big("THE TEN SEALS  ·  CHAPTER ONE","THE WALL BREAKS",(255,176,96),"SEASON OF THE LEVIATHAN"),.35),(50.0,54.0,name("KEEPER ILSA VARN","LANTERN NINE, THE RIM",GOLD),.4),(67.3,70.3,name("CAPTAIN OREN HALE","RIM FLEET",GOLD),.35),(176.15,182.2,big("CHAPTER TWO","THE COUNT SPEEDS UP",(150,255,190),"SEASON OF THE CUBE"),.3)]}[K]
if K=="S2": T[0]=(1.0,4.4,lambda d:tx(d,cx,mid+(420 if TALL else 285),"THE COMETS STOPPED",int(64*q),ICE+(255,),18*q,600),.8)
T=[(a,b,layer(f),e) for a,b,f,e in T]
# subtitles: split long lines at sentence ends, timed by length
WHO=dict(adv="ADVISOR",varn="VARN",hale="HALE",log="ARCHITECT RECORD"); COL=dict(adv=(150,205,255),varn=GOLD,hale=GOLD,log=(205,170,255)); subs=[]; srt=[]
import re
for l,t,w in F["V"]:
    P=re.split(r"(?<=[.!?]) (?=[A-Z])",vo[l]["l"]); G=[]
    for p in P:
        if G and len(G[-1])+len(p)<(46 if TALL else 78): G[-1]+=" "+p
        else: G.append(p)
    n=sum(map(len,G)); a=t
    for g in G:
        b=a+vo[l]["t"]*len(g)/n; subs.append((a,b,g,w)); srt.append((a,b,WHO[w].title()+": "+g)); a=b
def ts(x): return f"{int(x//3600):02}:{int(x//60%60):02}:{int(x%60):02},{int(x%1*1000):03}"
open(OUT.replace(".mp4",".srt"),"w",encoding="utf-8").write("\n".join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{s}\n" for i,(a,b,s) in enumerate(srt)))
def sub(g,w):
    def fn(d):
        z=34 if TALL else 31; f=fo(z,500); L=[""]
        for x in g.split():
            if d.textlength(L[-1]+" "+x,font=f)<(W-150 if TALL else 1640): L[-1]=(L[-1]+" "+x).strip()
            else: L.append(x)
        y=1560 if TALL else 1012-(20 if len(L)>1 else 0); tx(d,cx,y-(40 if TALL else 40),WHO[w],18,COL[w]+(235,),6,600)
        for i,x in enumerate(L):
            if False: [d.text((cx+ox,y+4+i*44+oy),x,font=f,fill=(0,0,0,170),anchor="mm") for ox,oy in((2,2),(-2,2),(0,3))]
            d.text((cx,y+4+i*(44 if TALL else 38)),x,font=f,fill=(240,244,252,255),anchor="mm")
    return fn
def shade(L):
    if not TALL: return L
    y=np.arange(H)[:,None]; g=np.exp(-((y-1585)/95.)**4)*150; A=L[...,3:]; k=np.repeat(g,W,1)[...,None]; o=A+k*(1-A/255); L=L.copy(); L[...,:3]=L[...,:3]*A/np.maximum(o,1e-3); L[...,3:]=o; return L
SUB=[(a,b,shade(layer(sub(g,w)))) for a,b,g,w in subs]
P=F["P"]; SEG=[]
for (k,a),(_,b) in zip(P,P[1:]): SEG.append((round(a*24),round(b*24),k))
NF=round(F["end"]*24); XF={"S1":{9.6:14,24.4:8,40.6:10,86.0:12,93.0:14,99.4:10},"S2":{6.6:10,20.6:8,30.0:10,43.6:14,57.2:8,62.0:10,82.6:14},"C1":{8.0:14,12.4:16,25.0:12,33.2:12,40.8:10,48.8:12,66.8:8,75.0:12,82.6:10,122.6:8,153.0:16,160.8:18,169.4:8}}[K]; XF={round(a*24):n for a,n in XF.items()}
im=lambda k,i:np.asarray(Image.open(f"{SRC}/{k}/{max(0,min(i,len(LN[k])-1)):04d}.jpg").convert("RGB")).astype(np.float32); LN={k:glob.glob(f"{SRC}/{k}/*.jpg") for _,_,k in SEG}
AF="loudnorm=I=-15:TP=-1.2:LRA=14"
if K=="C1":
    import re as _r; e=subprocess.run([FF,"-hide_banner","-nostats","-i",f"aud/{K}.wav","-af","ebur128=framelog=quiet","-f","null","-"],capture_output=True,text=True).stderr; I=float(_r.findall(r"I:\s+(-[\d.]+) LUFS",e)[-1]); AF=f"volume={-14.6-I:.2f}dB,alimiter=limit=0.84:level=false:attack=3:release=120"; print("loudness",I,AF)
A0,A1=(int(x*NF/3) for x in map(int,os.environ["PART"].split(","))) if "PART" in os.environ else (0,NF)
enc=subprocess.Popen([FF,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r","24","-i","-","-ss",str(A0/24),"-i",f"aud/{K}.wav","-map","0:v","-map","1:a","-af",AF,"-ar","48000","-c:v","libx264","-preset","medium","-crf","17","-maxrate","22M","-bufsize","30M","-profile:v","high","-pix_fmt","yuv420p","-c:a","aac","-b:a","256k","-movflags","+faststart","-shortest",OUT],stdin=subprocess.PIPE)
def over(c,L,o): a=L[...,3:]/255*o; return c*(1-a)+L[...,:3]*a
for n in range(A0,A1):
    t=n/24; c=np.zeros((H,W,3),np.float32); hit=[s for s in SEG if s[0]<=n<s[1]]
    if hit:
        a,b,k=hit[0]; p=im(k,n-a)
        if a in XF and n-a<XF[a]:
            pk=[s for s in SEG if s[1]==a][0]; m=(n-a+1)/(XF[a]+1); m=m*m*(3-2*m); p=im(pk[2],pk[1]-pk[0]-1)*(1-m)+p*m
        c[Y:Y+p.shape[0]]=p
    f=min(1,t/2.0); 
    if K=="S1" and 11.6<t<15.8: f*=1-.55*min(1,(t-11.6)/1.2)
    if K=="S2" and 88.6<t<89.6: f*=1-(t-88.6)/1.0
    if K=="C1":
        for q,w in((90.2,.45),(105.4,.12),(143.8,.0)):
            if w and q-w<t<q: f*=1-(t-q+w)/w
        if 20.4<t<25: f*=1-.35*min(1,(t-20.4)/.8)
        if 175.7<t<176.0: f*=0
    c*=f
    for a,b,L,e in T:
        if a<=t<b: c=over(c,L,min(1,(t-a)/e,(b-t)/.5))
    for a,b,L in SUB:
        if a<=t<b: c=over(c,L,min(1,(t-a)/.12+.2))
    enc.stdin.write(np.clip(c,0,255).astype(np.uint8).tobytes())
enc.stdin.close(); enc.wait(); print(OUT,NF/24,"s",os.path.getsize(OUT)>>20,"MB")
