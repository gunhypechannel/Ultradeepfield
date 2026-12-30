# splice.py FILMDIR w|t : swap the portrait shots inside a finished film; everything else stays bit for bit
import sys,os,json,subprocess,glob,re,hashlib,numpy as np
from PIL import Image
B="C:/tmp/n1/"; o_,v=sys.argv[1:3]; d,K,fs=json.load(open(B+"cq/lite/todo.json"))[o_]; FF=os.environ["FF"]; tall=v=="t"; WK=B+f"cq/lite/hs/{o_.replace('/','_')}_{v}/"; os.makedirs(WK,exist_ok=True); OLD=B+o_+f"/{v}.mp4"; faces=[f[1] for f in fs]
os.chdir(B+d); sys.path.insert(0,B+d); s=open("cut.py",encoding="utf-8").read(); sys.argv=["cut.py",K,WK+"x.mp4"]+(["tall"] if tall else [])
i=s.index("enc=subprocess.Popen("); j=s.index("\n",i); s=s[:i]+s[j+1:]
s=s.replace("for n in range(A0,A1):","def comp(n):",1); i=s.index("    enc.stdin.write("); s=s[:i]+"    return c\n"
i=re.search(r"^im=lambda k,i:.*$",s,re.M); s=s[:i.start()]+"LN={}"+s[i.end():]
i=s.index('AF="loudnorm'); j=s.index("A0,A1=",i); s=s[:i]+s[j:]
G={"__name__":"cut"}; exec(compile(s,"cut.py","exec"),G); W,H=G["W"],G["H"]; PH=H if tall else 804; MODE=["new"]; Z=np.zeros((PH,W,3),np.float32)
def im(k,i):
    if k not in faces: return Z
    p=f"{WK}{MODE[0]}/{k}/"; n=len_[k]; return np.asarray(Image.open(p+f"{max(0,min(i,n-1)):04d}.jpg").convert("RGB")).astype(np.float32)
G["im"]=im; SEG,XF=G["SEG"],G["XF"]; xf={round(k*24):n for k,n in XF.items()}
def sh(*a): r=subprocess.run(a,capture_output=True,text=True); assert r.returncode==0,(a[:3],r.stderr[-500:]); return r.stdout+r.stderr
sel=[];R=[]
G["XF"]=XF
for q,(a,b,k) in enumerate(SEG):
    if k in faces: R.append((a,b+(XF.get(b,0) if q+1<len(SEG) else 0),k))
wh="1080x1920" if tall else "1920x804"; HS=[sys.executable,B+"cq/lite/hshoot.py",d]
if not os.path.exists(WK+"shot"):
    import time; LK=B+"cq/lite/hs/camera.lock"
    while 1:
        if glob.glob(B+'cq/lite/hs/vip.*'): time.sleep(1); continue
        try: os.close(os.open(LK,os.O_CREAT|os.O_EXCL)); break
        except FileExistsError: time.sleep(1)
    import atexit; atexit.register(lambda:os.path.exists(LK) and LKH[0] and os.remove(LK)); LKH=[1]
    m=sh(*HS,"new",WK+"new",wh,*[f"{k}=all" for k in dict.fromkeys(faces)]); assert "FAIL" not in m,m[-400:]
    m=sh(*HS,"old",WK+"old",wh,*[f"{k}="+",".join(map(str,[*range(XF.get(a,0)),(b-a)//2,b-a-1])) for a,b,k in SEG if k in faces]); assert "FAIL" not in m,m[-400:]; open(WK+"shot","w").write("1"); os.remove(LK); LKH[0]=0
len_={k:len(glob.glob(f"{WK}new/{k}/*.jpg")) for k in faces}
P0=subprocess.run([FF,"-v","error","-i",OLD,"-map","0:v","-c","copy","-bsf:v","h264_mp4toannexb","-f","h264","-"],capture_output=True).stdout
# groups of pictures: where a clean cut is possible
def gops(b):
    n=0;K_=[];a=np.frombuffer(b,np.uint8); z=np.flatnonzero((a[:-4]==0)&(a[1:-3]==0)&(a[2:-2]==1)); par=set()
    for q,x in enumerate(z):
        t=a[x+3]&31
        if t in(7,8): e=z[q+1] if q+1<len(z) else len(a); par.add(bytes(a[x+3:e]).rstrip(b"\0"))
        if t in(1,5) and a[x+4]&128:
            if t==5: K_.append(n)
            n+=1
    return K_,n,par
KF,NF,PAR=gops(P0); del P0
M=[]
for a,b,_ in sorted(R):
    ka=max(x for x in KF if x<=a); kb=min([x for x in KF if x>=b]+[NF])
    if M and ka<=M[-1][1]: M[-1][1]=max(kb,M[-1][1])
    else: M.append([ka,kb])
cuts=[x for m in M for x in m if 0<x<NF]
sh(FF,"-y","-v","error","-i",OLD,"-map","0:v","-c","copy","-f","segment","-segment_format","nut","-segment_frames",",".join(map(str,cuts)),"-reset_timestamps","1",WK+"o%02d.nut")
bnd=[0,*cuts,NF]; L=[];chk=[]
for q,(x,y) in enumerate(zip(bnd,bnd[1:])):
    f=WK+f"o{q:02d}.nut"
    if [x,y] in M:
        raw=subprocess.Popen([FF,"-v","error","-i",f,"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE); g=WK+f"n{q:02d}.nut"
        enc=subprocess.Popen([FF,"-y","-v","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r","24","-i","-","-c:v","libx264","-preset","medium","-crf","17","-maxrate","22M","-bufsize","30M","-profile:v","high","-pix_fmt","yuv420p","-g","250",g],stdin=subprocess.PIPE)
        for n in range(x,y):
            c=np.frombuffer(raw.stdout.read(W*H*3),np.uint8).reshape(H,W,3); r=[z for z in R if z[0]<=n<z[1]]
            if r:
                a,b,k=[z for z in SEG if z[0]<=n<z[1]][0]; fade=a in XF and n-a<XF[a]
                if n==a+(b-a)//2 and k in faces and not fade: MODE[0]="old"; e=float(np.abs(np.clip(G["comp"](n),0,255)-c).mean()); MODE[0]="new"; chk.append((k,round(e,2)))
                new=G["comp"](n)
                if fade: MODE[0]="old"; new=c+new-G["comp"](n); MODE[0]="new"
                c=np.clip(new+.5,0,255).astype(np.uint8)
            enc.stdin.write(c.tobytes())
        enc.stdin.close(); assert enc.wait()==0; f=g
    L.append(f"file '{f}'\nduration {(y-x)/24:.6f}\n")
open(WK+"l.txt","w").write("".join(L)); NEW=WK+f"{v}.mp4"
sh(FF,"-y","-v","error","-f","concat","-safe","0","-i",WK+"l.txt","-i",OLD,"-map","0:v","-map","1:a","-c","copy","-map_metadata","1","-video_track_timescale","12288","-movflags","+faststart",NEW)
md=lambda p,st:[l.split(",")[-1].strip() for l in sh(FF,"-v","error","-threads","6","-i",p,"-map","0:"+st,*( ["-vf","scale=320:-2"] if 0 else []),*(["-c","copy"] if st=="a" else []),"-f","framemd5","-").splitlines() if l and l[0]!="#"]
A_,B_=md(OLD,"v"),md(NEW,"v"); ins=lambda n:any(x<=n<y for x,y in M); same=sum(p==q for n,(p,q) in enumerate(zip(A_,B_)) if not ins(n)); out=sum(not ins(n) for n in range(len(A_)))
ok=len(A_)==len(B_)==NF and same==out and md(OLD,"a")==md(NEW,"a") and all(e<5 for _,e in chk)
print("OK " if ok else "BAD",o_,v,"frames",NF,len(B_),"untouched identical",f"{same}/{out}","timing check",chk,flush=True); open(WK+("ok" if ok else "bad"),"w").write("1")

# four pictures of every new shot, wide or tall, for looking at
SHT=Image.new("RGB",(1200,(209 if not tall else 480)*len(R)))
for r,(a,b,k) in enumerate(R):
    for q in range(4 if not tall else 6):
        n=int(a+(b-a)*(q+.3)/(4 if not tall else 6)); z=Image.open(__import__("io").BytesIO(subprocess.run([FF,"-v","error","-ss",str(n/24),"-i",NEW,"-frames:v","1","-f","image2pipe","-c:v","mjpeg","-q:v","2","-"],capture_output=True).stdout))
        SHT.paste(z.crop((0,138,1920,942)).resize((300,126)) if not tall else z.resize((200,356)),(q*(300 if not tall else 200),r*(209 if not tall else 480)))
SHT.save(WK+"sheet.jpg",quality=90)
if not ok: sys.exit(1)
# put it in place: the source film and every matching copy on the owner's Desktop (written into the same file, so linked copies follow)
import shutil
h=lambda p:hashlib.md5(open(p,"rb").read()).hexdigest(); DK="C:/Users/Feare/Desktop/UDF YouTube uploads/"; sz=os.path.getsize(OLD); ho=h(OLD); hn=h(NEW); seen=set(); done=[]
for q in glob.glob(DK+"*.mp4")+glob.glob(DK+"*/*.mp4")+glob.glob(DK+"*/*/*.mp4"):
    st=os.stat(q)
    if st.st_size!=sz or st.st_ino in seen: continue
    if h(q)==ho: seen.add(st.st_ino); shutil.copyfile(NEW,q); assert h(q)==hn; done.append(os.path.relpath(q,DK))
shutil.copyfile(NEW,OLD); assert h(OLD)==hn; print("   placed:",done or "NO DESKTOP COPY FOUND",flush=True); json.dump(dict(cuts=bnd,mid=M,was=ho,now=hn,placed=done),open(WK+"undo.json","w"))
for q,(x,y) in enumerate(zip(bnd,bnd[1:])):
    if [x,y] not in M: os.remove(WK+f"o{q:02d}.nut")
    elif os.path.exists(WK+f"n{q:02d}.nut"): os.remove(WK+f"n{q:02d}.nut")
os.remove(NEW); shutil.rmtree(WK+"new"); shutil.rmtree(WK+"old")
