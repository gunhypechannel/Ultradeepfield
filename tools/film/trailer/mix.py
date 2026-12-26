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
cue("ring_lock",A["ring"]+.1,-14); cue("cube_shift",A["ring"]+.2,-21,A["open"]+.3); cue("ring_lock",A["ring"]+2.3,-15); cue("impact_deep",A["open"],-10); cue("gate_open",A["open"]-.4,-11,A["blk1"]+.12,.12); cue("riser_long",A["blk1"]-5,-10,A["blk1"]+.05,.04)
cue("impact_deep",H,-5); cue("braam_low",H,-8); cue("ship_flyby",H-.2,-11)
for k in("base","gal","fac","fleet2"): cue("whoosh_fast",A[k]-.4,-15)
cue("whoosh_big",A["fleet"]-1.0,-12); cue("ship_flyby",A["fleet"]-.9,-9); cue("sub_drop",A["fleet"],-12); cue("ship_flyby",A["fac"]+.3,-14); cue("ship_flyby",A["fleet2"]-1.4,-13)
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
raw=subprocess.run([FF,"-v","error","-i","C:/home/claude/ultradeepfield/docs/music_cube.mp3","-ac","2","-ar",str(sr),"-f","f32le","-"],capture_output=True).stdout; m=np.frombuffer(raw,np.float32).reshape(-1,2).T
a=int((H-1.0)*sr); L=int((A["blk2"]+.25-H+1.0)*sr); x=m[:,:L].copy(); f=int(.45*sr); x[:,-f:]*=np.linspace(1,0,f)**1.5; g=int(.9*sr); x[:,:g]*=np.linspace(0,1,g)**3; mu[:,a:a+L]+=x*10**(1/20)
# closing chord of the same theme under the title, taken from the end of the piece
tl=int(6*sr); y=m[:,int(122.0*sr):int(122.0*sr)+tl].copy()*10**(-3/20); y[:,:int(.4*sr)]*=np.linspace(0,1,int(.4*sr)); k=int(A["title"]*sr); y=y[:,:N-k]; r=int(2*sr); y[:,-r:]*=np.linspace(1,0,r); mu[:,k:k+y.shape[1]]+=y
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
