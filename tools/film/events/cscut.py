"""cscut.py boss... : cuts each event cutscene wide and tall with music and effects -> csout/<boss>-h.mp4, -v.mp4"""
import subprocess,glob,os,sys,json
import numpy as np, scipy.io.wavfile as w, scipy.signal as sg
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]; R="C:/tmp/n1/"; NN=bool(os.environ.get("NONAME")); O=R+("csgame/" if NN else "csout/"); os.makedirs(O+"seg",exist_ok=True); FPS=25; sr=48000
C=R+"dl/clips/"; CUBE="C:/home/claude/ultradeepfield/docs/art/cube-film.mp4"
NAME=dict(warden="VOID WARDEN",overlord="PYRAMID OVERLORD",devourer="ORBITAL DEVOURER",omega="BATTLE FOR THE CUBE",kraken="THE KRAKEN",leviathan="THE LEVIATHAN",matriarch="BROOD MATRIARCH",tyrant="IRON TYRANT",wyrm="EVENT HORIZON WYRM",colossus="SHARD COLOSSUS")
# clip shots: file, start, seconds in the cut, slow-down, crop w:h:x:y, 'fit' = whole picture on a soft extension of itself
CL={("overlord","h"):[(C+"c2.mp4",0,3.2,1.35,None),(C+"bossh2.mp4",.1,2.4,1.25,"960:540:0:250"),(C+"c2.mp4",2.35,4.4,1.55,None)],
 ("overlord","v"):[(C+"c2.mp4",0,3.2,1.35,"608:1080:656:0"),(C+"c2.mp4",1.9,2.4,1.25,"456:810:732:90"),(C+"c2.mp4",2.35,4.4,1.55,"fit:1500:1080:210:0")],
 ("devourer","h"):[(C+"bossh2.mp4",.05,3.0,1.35,"896:504:1014:206"),(C+"d2.mp4",.0,1.9,1.35,"1056:594:864:120"),(C+"d2.mp4",.9,4.3,1,None)],
 ("devourer","v"):[(C+"bossv2.mp4",.05,3.0,1.35,"608:1080:236:840"),(C+"d2.mp4",0,1.9,1.35,"560:996:1220:40"),(C+"d2.mp4",.9,4.3,1,"fit:960:1080:960:0")]}
CL[("omega","v")]=["a","b",(CUBE,.1,4.6,1.0,None)]
SEC=dict(a=3.4,b=2.8,c=5)
def shots(b,o): return CL.get((b,o),["a","b","c"])
def F(z): f=ImageFont.truetype(C+"ox.ttf",z); f.set_variation_by_axes([700]); return f
def name(b,o):
    V=o=="v"; VW,VH=(1080,1920) if V else (1920,1080); im=Image.new("RGBA",(VW,VH)); d=ImageDraw.Draw(im); s=Image.new("RGBA",(VW,VH)); q=ImageDraw.Draw(s); t=NAME[b]; z,tr=(60,12) if V else (66,20); f=F(z); W=lambda:sum(d.textlength(c,font=f)+tr for c in t)-tr
    while W()>VW*.84: z-=2; tr=max(6,tr-.5); f=F(z)
    y=int(VH*(.77 if V else .84)); 
    for D,c in((q,(0,0,0,240)),(d,(240,245,255,255))):
        x=VW/2-W()/2
        for ch in t: D.text((x,y),ch,font=f,fill=c,anchor="lm"); x+=d.textlength(ch,font=f)+tr
    l=min(W(),620); d.line((VW/2-l/2,y+50,VW/2+l/2,y+50),fill=(240,245,255,150),width=2); out=Image.new("RGBA",(VW,VH)); out.alpha_composite(s.filter(ImageFilter.GaussianBlur(16))); out.alpha_composite(s.filter(ImageFilter.GaussianBlur(5))); out.alpha_composite(im); p=f"{O}seg/{b}_{o}.png"; out.save(p); return p
def seg(a):
    b,o,i,s=a
    if NN and i<2: import shutil; shutil.copy(f"{R}csout/seg/{b}_{o}{i}.mp4",f"{O}seg/{b}_{o}{i}.mp4"); return round((SEC[s] if isinstance(s,str) else s[2])*FPS)
    VW,VH=(1080,1920) if o=="v" else (1920,1080); eng=isinstance(s,str); D=SEC[s] if eng else s[2]; n=round(D*FPS)
    if eng: inp=["-framerate","25","-i",f"{R}csf/{'t_' if o=='v' else ''}{b}_{s}/%04d.jpg"]; v=f"[0:v]scale={VW}:{VH}:flags=lanczos:in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setsar=1,eq=contrast=1.06:saturation=.95{":gamma=1.35:brightness=.02" if b=="tyrant" else ""},vignette=PI/5"
    else:
        f,st,_,sl,cr=s; inp=["-ss",str(st),"-i",f]; v="[0:v]"+(f"setpts={sl}*PTS,minterpolate=fps=25:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none," if sl!=1 else "fps=25,")
        if cr and cr[:3]=="fit":
            _,cw,ch,cx,cy=cr.split(":"); h=int(VW*int(ch)/int(cw)//2*2); y=(VH-h)//2-120; k=140
            v+=f"crop={cw}:{ch}:{cx}:{cy},split[p][q];[q]scale=270:-2,crop=270:'min(ih,480)',scale={VW}:{VH},gblur=60,eq=brightness=-.05:saturation=.8[bg];[p]scale={VW}:{h}:flags=lanczos,format=yuva420p,geq=lum='lum(X,Y)':cb='cb(X,Y)':cr='cr(X,Y)':a='255*min(1,min(Y,H-1-Y)/{k})'[fg];[bg][fg]overlay=0:{y}"
        else: v+=(f"crop={cr}," if cr else "")+f"scale={VW}:{VH}:flags=lanczos"
        v+=",format=yuv420p,setsar=1,eq=contrast=1.04,vignette=PI/6"
    if i==0: v+=",fade=in:st=0:d=0.8"
    if i==2: v+=f",fade=out:st={D-.8}:d=0.8"
    v+=",noise=alls=3:allf=t[v]"; m="v"
    if i==2 and not NN: inp+=["-loop","1","-framerate","25","-t",str(D),"-i",name(b,o)]; v+=f";[1:v]format=rgba,fade=in:st=0.55:d=0.5:alpha=1,fade=out:st={D-.9}:d=0.6:alpha=1[t];[v][t]overlay=0:0[w]"; m="w"
    p=f"{O}seg/{b}_{o}{i}.mp4"
    if os.environ.get("KEEP") and i<2 and os.path.exists(p): return n
    r=subprocess.run([FF,"-v","error","-y",*inp,"-filter_complex",v,"-map",f"[{m}]","-frames:v",str(n),"-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-preset","faster","-crf","16","-threads","4","-pix_fmt","yuv420p","-video_track_timescale","12800",p],capture_output=True,text=True); 
    if r.stderr: print(b,o,i,r.stderr[:300])
    return n
S={}
def snd(n):
    if n not in S: S[n]=w.read(R+"sfx/"+n+".wav")[1].T.astype(np.float32)/32768
    return S[n]
raw=subprocess.run([FF,"-v","error","-i",R+"score/score1.mp3","-ac","2","-ar",str(sr),"-f","f32le","-"],capture_output=True).stdout; MU=np.frombuffer(raw,np.float32).reshape(-1,2).T
def on(t0,t1):
    a=int(t0*sr); q=np.abs(MU[:,a:int(t1*sr)]).max(0); e=np.maximum.reduceat(q,np.arange(0,len(q),240)); return t0+max(range(8,len(e)-4),key=lambda k:np.log((e[k:k+4].mean()+3e-3)/(e[k-8:k].mean()+3e-3)))*240/sr
D0=on(26.1,26.75)
CALL=dict(warden=("beam_heavy",-13,"shield_hit",-12),overlord=("beam_heavy",-13,"explosion_big",-13),devourer=("kraken_call",-12,"explosion_big",-10),omega=("cube_shift",-7,"cube_shift",-9),kraken=("kraken_call",-9,"kraken_call",-7),leviathan=("leviathan_roar",-12,"leviathan_roar",-5),matriarch=("hive_chitter",-10,"hive_chitter",-7),tyrant=("metal_groan",-9,"metal_groan",-6),wyrm=("wyrm_moan",-10,"wyrm_moan",-5),colossus=("crystal_shimmer",-9,"crystal_shimmer",-7))
def mix(b,o,L):
    A,B,Z=0,L[0]/25,(L[0]+L[1])/25; T=sum(L)/25; N=int(T*sr); fx=np.zeros((2,N),np.float32); mu=np.zeros((2,N),np.float32)
    def cue(n,t,db,cut=None,f=.4):
        x=snd(n)*10**(db/20)
        if t<0: x=x[:,int(-t*sr):]; t=0
        if cut: x=x[:,:int((cut-t)*sr)].copy(); k=min(int(f*sr),x.shape[1]); x[:,-k:]*=np.linspace(1,0,k)
        a=int(t*sr); k=min(x.shape[1],N-a); fx[:,a:a+k]+=x[:,:k]
    c=CALL[b]; cue("drone_deepspace",0,-11,Z+.3,.6); cue("sub_drop",.5,-15); cue("heartbeat",.9,-12,B+.3); cue("impact_hard",B,-13); cue(c[0],B+.1,c[1],Z+.1,.3); cue("riser_short",Z-2.15,-10,Z+.03,.04)
    cue("impact_deep",Z,-4); cue("braam_low",Z,-6); cue("title_hit",Z+.5,-11); cue(c[2],Z+(.9 if b!="devourer" else 1.55),c[3],T,.8)
    s=int((D0-Z)*sr); x=MU[:,s:s+N].copy(); g=np.interp(np.arange(N)/sr,[0,1.2,Z-.05,Z,T-1.6,T],[0,.5,.6,.85,.85,0]); mu[:]=x*g; fx*=np.interp(np.arange(N)/sr,[0,T-.9,T],[1,1,0])*1.3
    env=np.abs(sg.decimate(np.abs(fx).max(0),48,ftype="fir")); q=0; e=np.zeros_like(env)
    for i,v in enumerate(env): q=max(v,q*.9965); e[i]=q
    mu*=np.interp(np.arange(N),np.arange(len(e))*48,1-np.clip((e-.18)*.9,0,.5)); M=(fx+mu)*1.25; k=192; p=np.maximum.reduceat(np.abs(M).max(0),np.arange(0,N,k)); p=np.maximum(p,np.maximum(np.roll(p,1),np.roll(p,-1))); G=np.minimum(1,.8/np.maximum(p,1e-6)); q=1;r=[]
    for v in G: q=min(v,q+(1-q)*.03); r.append(q)
    r=np.minimum(r,np.roll(r,-1)); M=np.clip(M*np.interp(np.arange(N),(np.arange(len(r))+.5)*k,r),-.85,.85); f=f"{O}seg/{b}_{o}.wav"; w.write(f,sr,(M.T*32767).astype(np.int16)); return f
def make(b,o):
    L=[seg((b,o,i,s)) for i,s in enumerate(shots(b,o))]; a=mix(b,o,L); l=f"{O}seg/{b}_{o}.txt"; open(l,"w").write("".join(f"file '{b}_{o}{i}.mp4'\n" for i in range(3)))
    r=subprocess.run([FF,"-v","error","-y","-f","concat","-safe","0","-i",l,"-i",a,"-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart",f"{O}{b}-{o}.mp4"],capture_output=True,text=True); return b,o,round(sum(L)/25,2),r.stderr[:200]
if __name__=="__main__":
    J=[(b,o) for b in sys.argv[1:] for o in "hv"]
    with ThreadPoolExecutor(4) as p:
        for r in p.map(lambda j:make(*j),J): print(*r,flush=True)
