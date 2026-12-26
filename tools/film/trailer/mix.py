"""mix.py : music + sound effects on the cut; stems and master, 48 kHz"""
import numpy as np, json, subprocess, glob, scipy.io.wavfile as w, scipy.signal as sg
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]; R="C:/tmp/n1/"; sr=48000
ED=json.load(open(R+"edl.json")); A={e["id"]:e["a"] for e in ED}; TOT=ED[-1]["a"]+ED[-1]["n"]/25; N=int(TOT*sr)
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
H=A["flag"]
cue("drone_deepspace",0,-13,H+1.5,1.4); cue("sub_drop",1.4,-13); cue("wyrm_moan",3.2,-24); cue("whoosh_big",A["ring"]-1.0,-15)
cue("whoosh_big",A["ring"]-.35,-17); cue("ring_lock",A["ring"]+1.0,-15); cue("cube_shift",A["ring"]+.2,-21,A["open"]+.3); cue("ring_lock",A["ring"]+2.3,-15); cue("impact_deep",A["open"],-10); cue("gate_open",A["open"]-.4,-11,A["blk1"]+.12,.12); cue("riser_long",A["blk1"]-5,-10,A["blk1"]+.05,.04)
cue("impact_deep",H,-5); cue("braam_low",H,-8); cue("ship_flyby",H-.2,-11)
for k in("base","gal","fac","battle"): cue("whoosh_fast",A[k]-.4,-15)
cue("whoosh_big",A["fleet"]-1.0,-12); cue("ship_flyby",A["fleet"]-.9,-9); cue("sub_drop",A["fleet"],-12); cue("ship_flyby",A["fac"]+.3,-14); B=A["battle"]; cue("impact_hard",B,-11); cue("beam_heavy",B+.25,-17); cue("explosion_big",B+.88,-15); cue("explosion_chain",B+2.1,-10); cue("impact_hard",B+2.1,-12)
cue("riser_short",A["kraken"]-2.2,-10)
for k,s,v in(("kraken","kraken_call",-7),("leviathan","leviathan_roar",-7),("warden","shield_hit",-11),("matriarch","hive_chitter",-10),("colossus","crystal_shimmer",-9),("tyrant","metal_groan",-8)): cue("impact_hard",A[k],-9); cue(s,A[k]+.08,v)
cue("braam_low",A["kraken"],-10); cue("braam_high",A["leviathan"],-13); cue("riser_short",A["ovl"]-2.2,-11)
cue("impact_deep",A["ovl"],-5); cue("braam_low",A["ovl"],-7); cue("beam_heavy",A["ovl"]+2.0,-15)
cue("beam_heavy",A["govl"]+.1,-14); cue("explosion_big",A["govl"]+1.1,-11)
cue("impact_deep",A["dev"],-6); cue("kraken_call",A["dev"]+.2,-12); cue("shield_hit",A["dev"]+2.4,-14); cue("explosion_chain",A["gdev"]+.1,-11)
cue("riser_short",A["wyrm"]-2.2,-12); cue("impact_deep",A["wyrm"],-6); cue("wyrm_moan",A["wyrm"]+.1,-6); cue("braam_low",A["wyrm"],-10)
cue("impact_hard",A["bosses"],-8); cue("leviathan_roar",A["bosses"]+.5,-15); cue("explosion_chain",A["bosses"]+1.6,-10); cue("explosion_big",A["win"]-.05,-9); cue("ship_flyby",A["win"]+.3,-10)
cue("heartbeat",A["omega"]-.75,-9); cue("heartbeat",A["omega"]+1.1,-10); cue("drone_deepspace",A["omega"]-3,-14,A["blk3"]+.05,.05); cue("cube_shift",A["omega"]+1.6,-10,A["blk3"]+.05,.05); cue("braam_low",A["omega"]+4.2,-8,A["blk3"]+.05,.05); cue("riser_long",A["blk3"]-5,-10,A["blk3"]+.05,.04)
cue("title_hit",A["title"]+.02,-3); cue("ring_lock",A["title"]+.02,-10); cue("impact_deep",A["title"]+1.6,-9)
# original score (ElevenLabs Music v2.5, 110 BPM): slowed 0.26 percent to the cut's 109.71 BPM grid, then set in three pieces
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
IN=A["blk1"]+.1; put(0,IN-.6,.6,-6,.3,.35)
B0=D0+.085; PRE=.03; put(B0-PRE,A["blk2"]-H+PRE+1.0,H-PRE,-1.5,.02,1.15,2)
put(D1-.03,N/sr-A["title"]+.03,A["title"]-.03,10,.01,1.5)
env=np.abs(sg.decimate(np.abs(fx).max(0),48,ftype="fir")); rel=np.exp(-1/(.28*1000)); e=np.zeros_like(env); q=0
for i,v in enumerate(env): q=max(v,q*rel); e[i]=q
gain=1-np.clip((e-.18)*.9,0,.42); G=np.interp(np.arange(N),np.arange(len(gain))*48,gain); mu*=G
def lim(x,c=.86):
    p=np.abs(x).max(0); k=int(.004*sr); p=np.maximum.reduceat(p,np.arange(0,N,k)); p=np.maximum(p,np.maximum(np.roll(p,1),np.roll(p,-1))); g=np.minimum(1,c/np.maximum(p,1e-6)); q=1;o=[]
    for v in g: q=min(v,q+(1-q)*.03); o.append(q)
    o=np.array(o); o=np.minimum(o,np.roll(o,-1)); return x*np.interp(np.arange(N),(np.arange(len(o))+.5)*k,o)
M=lim((fx+mu)*1.35); fo=int(.5*sr); M[:,-fo:]*=np.linspace(1,0,fo); M=np.clip(M,-.89,.89)
sv=lambda n,x:w.write(R+n,sr,(np.clip(x,-1,1).T*32767).astype(np.int16)); sv("stem_fx.wav",fx/max(1,np.abs(fx).max()/.95)); sv("stem_music.wav",mu/max(1,np.abs(mu).max()/.95)); sv("master.wav",M)
json.dump(sorted(cues),open(R+"cues.json","w")); print("peak",round(20*np.log10(np.abs(M).max()),2),"len",round(TOT,2)); q=sr*3; print([int(20*np.log10(np.sqrt((M[:,i:i+q]**2).mean())+1e-6)) for i in range(0,N-q,q)])
