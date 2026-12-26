"""mix.py : music + sound effects on the cut; stems and master, 48 kHz"""
import sys; V=sys.argv[1]
import numpy as np, json, subprocess, glob, scipy.io.wavfile as w, scipy.signal as sg
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]; R="C:/tmp/n1/"; sr=48000
ED=json.load(open(R+"edl"+V+".json")); A={e["id"]:e["a"] for e in ED}; TOT=ED[-1]["a"]+ED[-1]["n"]/25; N=int(TOT*sr)
S={}
def snd(n):
    if n not in S: S[n]=w.read(R+"sfx/"+n+".wav")[1].T.astype(np.float32)/32768
    return S[n]
fx=np.zeros((2,N),np.float32); mu=np.zeros((2,N),np.float32); cues=[]
def cue(n,t,db,cut=None,fade=.25):
    x=snd(n)*10**(db/20); a=int(t*sr)
    if a<0: x=x[:,-a:]; a=0
    if cut is not None: k=int((cut-t)*sr); x=x[:,:k].copy(); f=int(fade*sr); x[:,-f:]*=np.linspace(1,0,f)
    k=min(x.shape[1],N-a); fx[:,a:a+k]+=x[:,:k]; cues.append((round(t,2),n,db))
H=A["flag"]; T=A["title"]; n={e["id"]:e["n"]/25 for e in ED}
if "hole" in A: cue("drone_deepspace",0,-13,H+.6,1); cue("sub_drop",1.0,-13)
if "ring" in A: cue("whoosh_big",A["ring"]-.35,-17); cue("ring_lock",A["ring"]+.7,-15); cue("ring_lock",A["open"]-.9,-14)
if "open" in A: cue("impact_deep",A["open"],-10); cue("gate_open",A["open"]-.4,-11,A["blk1"]+.1,.1); cue("riser_short",A["blk1"]-2.15,-10,A["blk1"]+.05,.04)
cue("impact_deep",H,-5); cue("braam_low",H,-8); cue("ship_flyby",H-.2,-11)
for k in("base","fleet","fac","fac2"):
    if k in A: cue("whoosh_fast",A[k]-.4,-15)
if "fleet" in A: cue("ship_flyby",A["fleet"]-.9,-10)
B=A["battle"]; b1,b2={"60":(2.08,3.69),"30":(.88,2.1),"t30":(.88,2.1),"15":(None,.3)}[V]; cue("impact_hard",B,-11); cue("beam_heavy",B+.2,-17)
if b1: cue("explosion_big",B+b1,-14)
cue("explosion_chain",B+b2,-10); cue("impact_hard",B+b2,-12)
for k,s,v in(("kraken","kraken_call",-7),("leviathan","leviathan_roar",-7),("matriarch","hive_chitter",-10),("tyrant","metal_groan",-8)):
    if k in A: cue("impact_hard",A[k],-9); cue(s,A[k]+.08,v,A[k]+n[k]+.5,.4)
cue("braam_low",A["kraken"],-10)
O0=A.get("ovl",A.get("govl")); cue("riser_short",O0-2.2,-13); cue("impact_deep",O0,-5); cue("braam_low",O0,-7)
if "govl" in A: cue("beam_heavy",A["govl"]+.1,-14); cue("explosion_big",A["govl"]+1.1,-11)
cue("impact_deep",A["dev"],-6); cue("kraken_call",A["dev"]+.2,-12,A["dev"]+n["dev"]+.4,.4)
if "wyrm" in A: cue("impact_deep",A["wyrm"],-6); cue("wyrm_moan",A["wyrm"]+.1,-6,A["wyrm"]+n["wyrm"]+.5,.4)
cue("impact_hard",A["bosses"],-8); cue("explosion_chain",A["bosses"]+.9,-10)
if "win" in A: cue("explosion_big",A["win"]-.05,-9); cue("ship_flyby",A["win"]+.2,-10)
cue("title_hit",T+.02,-3); cue("ring_lock",T+.02,-10); cue("impact_deep",T+1.6,-9)
raw=subprocess.run([FF,"-v","error","-i",R+"score/score1.mp3","-ac","2","-ar",str(sr),"-f","f32le","-"],capture_output=True).stdout; m0=np.frombuffer(raw,np.float32).reshape(-1,2).T
RT=(8.75/4)/(4*60/110); m=np.stack([np.interp(np.arange(int(m0.shape[1]*RT))/RT,np.arange(m0.shape[1]),c) for c in m0]).astype(np.float32)
def onset(t0,t1):
    a=int(t0*sr); q=np.abs(m[:,a:int(t1*sr)]).max(0); h=240; e=np.maximum.reduceat(q,np.arange(0,len(q),h)); r=np.array([np.log((e[k:k+4].mean()+3e-3)/(e[max(0,k-8):k].mean()+3e-3)) if k>=8 else -9 for k in range(len(e)-4)]); return t0+int(r.argmax())*h/sr
D0=onset(26.2*RT,26.75*RT); D1=onset(91.0*RT,92.4*RT); print("downbeat",round(D0,3),"last chord",round(D1,3))
def put(s0,L,t,db,fi=0,fo=0,p=1):
    x=m[:,int(s0*sr):int((s0+L)*sr)]*10**(db/20)
    if fi: k=int(fi*sr); x[:,:k]*=np.linspace(0,1,k)
    if fo: k=int(fo*sr); x[:,-k:]*=np.linspace(1,0,k)**p
    a=int(t*sr); k=min(x.shape[1],N-a); mu[:,a:a+k]+=x[:,:k]
BAR=8.75/4; B0=D0+.085; IN=A["blk1"]+.1
if IN>1: put(max(0,15.9-IN),min(IN,15.9),0,-5,.25,.3)
P={"60":[(0,11),(19,9)],"30":[(0,4),(22,6)],"t30":[(0,4),(22,6)],"15":[(0,2),(25,3)]}[V]; at=H
for q,(b,k) in enumerate(P): last=q==len(P)-1; put(B0+b*BAR-.03,k*BAR+.03+(min(1.15,T-A["blk2"]+.4) if last else .03),at-.03,-1.5,.02 if q==0 else .05,1.1 if last else .06,2 if last else 1); at+=k*BAR
print("music ends",round(at,3),"blk2",A["blk2"])
put(D1-.03,N/sr-A["title"]+.03,A["title"]-.03,10,.01,1.5)
fx*=10**(3/20) # effects 3 dB louder (owner, version 4)
env=np.abs(sg.decimate(np.abs(fx).max(0),48,ftype="fir")); rel=np.exp(-1/(.28*1000)); e=np.zeros_like(env); q=0
for i,v in enumerate(env): q=max(v,q*rel); e[i]=q
gain=1-np.clip((e-.18)*.9,0,.5); G=np.interp(np.arange(N),np.arange(len(gain))*48,gain); mu*=G
def lim(x,c=.86):
    p=np.abs(x).max(0); k=int(.004*sr); p=np.maximum.reduceat(p,np.arange(0,N,k)); p=np.maximum(p,np.maximum(np.roll(p,1),np.roll(p,-1))); g=np.minimum(1,c/np.maximum(p,1e-6)); q=1;o=[]
    for v in g: q=min(v,q+(1-q)*.03); o.append(q)
    o=np.array(o); o=np.minimum(o,np.roll(o,-1)); return x*np.interp(np.arange(N),(np.arange(len(o))+.5)*k,o)
M=lim((fx+mu)*1.35); fo=int(.5*sr); M[:,-fo:]*=np.linspace(1,0,fo); M=np.clip(M,-.89,.89)
sv=lambda n,x:w.write(R+n,sr,(np.clip(x,-1,1).T*32767).astype(np.int16)); sv("stem_fx"+V+".wav",fx/max(1,np.abs(fx).max()/.95)); sv("stem_music"+V+".wav",mu/max(1,np.abs(mu).max()/.95)); sv("master"+V+".wav",M)
json.dump(sorted(cues),open(R+"cues"+V+".json","w")); print("peak",round(20*np.log10(np.abs(M).max()),2),"len",round(TOT,2)); q=sr*3; print([int(20*np.log10(np.sqrt((M[:,i:i+q]**2).mean())+1e-6)) for i in range(0,N-q,q)])
