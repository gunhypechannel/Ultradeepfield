"""score.py S1|S2 : original score, sound design and voice mix (all synthesised here + the existing UDF sound library + recorded voices)"""
import numpy as np,subprocess,os,sys,json
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
from edit import S1,S2,C1,vo
K=sys.argv[1]; F=dict(S1=S1,S2=S2,C1=C1)[K]; SR=48000; N=int(F["end"]*SR); FF=os.environ["FF"]; SX="C:/tmp/n1/sfx/"; rg=np.random.default_rng(4)
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],"band",fs=SR,output="sos"),x,axis=0); lp=lambda x,f,o=2:sosfilt(butter(o,f,"low",fs=SR,output="sos"),x,axis=0); hp=lambda x,f,o=2:sosfilt(butter(o,f,"high",fs=SR,output="sos"),x,axis=0)
def load(f): return np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def add(b,x,t,g=1,pan=0):
    i=int(t*SR); 
    if x.ndim==1: x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n>0: b[i:i+n]+=x[:n]*g
def ir(sec,dark,pre=.02):
    n=int(sec*SR); e=np.exp(-np.arange(n)/SR*6.9/sec)[:,None]; r=rg.standard_normal((n,2))*e; r=lp(r,dark); r=hp(r,140); r[:int(pre*SR)]=0; return r/np.sqrt((r**2).sum(0))
HALL=ir(4.2,5200); CAVE=ir(6.5,2600,.05); ROOM=ir(1.1,6500,.008)
rev=lambda x,h:np.stack([fftconvolve(x[:,c],h[:,c])[:len(x)] for c in(0,1)],1)
hz=lambda m:440*2**((m-69)/12)
env=lambda n,a,r:np.minimum(1,np.minimum(np.arange(n)/max(1,a*SR),(n-np.arange(n))/max(1,r*SR)))**1.4
def strings(notes,d,a=1.5,r=2,br=1800,vib=.004):
    n=int(d*SR); t=np.arange(n)/SR; o=np.zeros((n,2))
    for m in notes:
        for j in range(6):
            f=hz(m)*(1+(j-2.5)*.0022); ph=2*np.pi*(f*t+f*vib/5.1*np.sin(2*np.pi*(4.7+.23*j)*t+j)/6.28*1.); w=np.zeros(n)
            for h in range(1,int(min(14,7000/f))+1): w+=np.sin(ph*h+j*h)/h**1.25
            p=(j-2.5)/3; o[:,0]+=w*(1-p*.6); o[:,1]+=w*(1+p*.6)
    e=env(n,a,r)[:,None]; o=lp(o,br)*e; return o/len(notes)/14
def choir(notes,d,a=2,r=3):
    n=int(d*SR); t=np.arange(n)/SR; o=np.zeros((n,2))
    for m in notes:
        for j in range(5):
            f=hz(m)*(1+(j-2)*.003); ph=2*np.pi*f*t+.03*np.cumsum(np.interp(t,np.linspace(0,d,int(d*6)+2),rg.standard_normal(int(d*6)+2)))/SR*60; w=np.zeros(n)
            for h in range(1,int(min(24,5200/f))+1):
                q=f*h; am=sum(g*np.exp(-((q-c)/b)**2) for c,b,g in((620,130,1),(1050,150,.6),(2700,260,.22),(3300,300,.12)))+.03; w+=am*np.sin(ph*h+j*1.7*h)
            p=(j-2)/2.2; o[:,0]+=w*(1-p*.6); o[:,1]+=w*(1+p*.6)
    return o*env(n,a,r)[:,None]/len(notes)/5
def bell(m,d=5,g=1):
    n=int(d*SR); t=np.arange(n)/SR; f=hz(m); w=sum(a*np.sin(2*np.pi*f*q*t)*np.exp(-t*k) for q,a,k in((1,1,.9),(2.0,.5,1.5),(2.76,.28,2.4),(5.4,.12,4.5),(.5,.35,.7))); return w*np.minimum(1,t/.004)*g*.3
def drum(f=52,d=1.6,k=1):
    n=int(d*SR); t=np.arange(n)/SR; w=np.sin(2*np.pi*(f*t+f*1.6*(1-np.exp(-t*24))/24))*np.exp(-t*4.2); w+=.5*lp(rg.standard_normal(n),900)*np.exp(-t*26); return np.tanh(w*1.7*k)*.75
def tick(f=2600): n=int(.12*SR); t=np.arange(n)/SR; return bp(rg.standard_normal(n),f*.7,f*1.3)*np.exp(-t*60)*1.4
def heart(): n=int(1.0*SR); w=np.zeros(n); a=drum(46,.45); b=drum(41,.45)*.7; w[:len(a)]+=a; i=int(.24*SR); w[i:i+len(b)]+=b; return lp(w,160)
def sig(m=62,g=1): # the Signal: a sonar-like call, three notes (the same three the lattice hums)
    o=np.zeros(int(5*SR))
    for i,(q,d) in enumerate(((0,0),(7,.42),(3,.86))):
        n=int(3.4*SR); t=np.arange(n)/SR; f=hz(m+12+q); w=(np.sin(2*np.pi*f*t+1.6*np.exp(-t*3)*np.sin(2*np.pi*f*1.498*t))+.4*np.sin(2*np.pi*f*2*t))*np.exp(-t*1.5)*np.minimum(1,t/.02); j=int(d*SR); o[j:j+n]+=w[:len(o)-j]
    return o*.22*g
def noise(d,lo,hi,a,r): n=int(d*SR); return bp(rg.standard_normal((n,2)),lo,hi)*env(n,a,r)[:,None]
sfx={}; S=lambda k:sfx.setdefault(k,load(SX+k+".wav"))
mu=np.zeros((N,2)); wet=np.zeros((N,2)); chb=np.zeros((N,2)); fx=np.zeros((N,2)); fw=np.zeros((N,2)); vx=np.zeros((N,2)); vw=np.zeros((N,2))
RAW=f"aud/{K}_raw.npz"; os.makedirs("aud",exist_ok=True); NEW=not os.path.exists(RAW) or "new" in sys.argv
if K=="S1" and NEW:   # D minor, slow, warm brass-dark; the omens
    dr=lambda t,d,ns,g=.5,**k:(add(mu,strings(ns,d,**k),t,g),add(wet,strings(ns,d,**k),t,g*.5))
    dr(0,17,[26,38,45],.55,a=5,r=3,br=700); dr(8.5,8.5,[50,53,57],.30,a=4,r=2.5,br=1200); add(chb,choir([62,65],8,3,3),8.5,.5)
    dr(15.6,10,[34,46,53],.55,a=.4,r=3,br=900); dr(19.5,6.5,[58,62,65],.32,a=2,r=2,br=1700)
    dr(24.2,7.5,[31,43,50],.5,a=1,r=2,br=800); dr(25,7,[55,58,62],.28,a=2,r=2,br=1500); dr(30.4,11,[29,41,48],.55,a=.6,r=2.5,br=1000); dr(31,10,[57,60,65],.32,a=2,r=2,br=2000); add(chb,choir([65,69,72],8,2.5,2.5),33,.55)
    dr(40.6,12,[26,38],.6,a=.3,r=2,br=520); 
    for i in range(24): add(fx,tick(2200 if i%4 else 1500),41+i*.4896,.24 if i%4 else .42,pan=.35*(-1)**i); add(fw,tick(2200),41+i*.4896,.14)
    dr(46.4,6.2,[50,51,57],.26,a=3,r=1,br=1500)
    dr(52.3,5.6,[34,46,53],.5,a=.8,r=2,br=900); dr(57.2,6,[29,41,53,57],.6,a=1,r=1.5,br=1700); add(chb,choir([60,65,69],6,1.5,2),57.2,.7)
    dr(62.8,18,[26,38,39],.7,a=.2,r=4,br=700); dr(66,9,[50,51,56],.34,a=3,r=1.5,br=1900)
    for i in range(12): add(mu,drum(50,1.5),63+i*.98,.42+.03*i); add(wet,drum(50,1.5),63+i*.98,.25)
    for i in range(6): add(mu,drum(66,1,.8),68.3+i*.98,.3,pan=-.4)
    dr(80.6,6,[33,45],.45,a=.05,r=2,br=600); add(wet,bell(81),80.9,.5); add(wet,bell(76),83.2,.4)
    dr(86,7.4,[34,46,53],.5,a=1.5,r=2,br=900); [add(wet,bell(m,5),86.3+i*.95,.42,pan=-.6+.2*i) for i,m in enumerate((74,77,81,82,81,77,74))]
    dr(93,7,[38,45,50],.38,a=2,r=2,br=900); add(chb,choir([57,62],7,2,2.5),93,.55); add(wet,bell(74),93.4,.35); add(wet,bell(81),96.6,.3)
    dr(99.3,7,[26,38,45,50],.75,a=.3,r=1.2,br=1500); add(chb,choir([62,65,69,74],6.8,1.5,1.0),99.3,1.0); [add(mu,drum(48,1.8),99.4+i*1.96,.6) for i in range(3)]
    add(wet,sig(62),104.0,1.1); add(mu,heart(),104,.6); add(mu,drum(38,3),106.4,.9); dr(106.4,6,[26,38,45],.55,a=.2,r=3.5,br=800); add(wet,sig(62),107.4,.9); add(mu,heart(),109.4,.5)
    for k,t,g in(("drone_deepspace",0,.55),("metal_groan",3.6,.5),("sub_drop",9.5,.6),("gate_open",9.6,.35),("whoosh_big",15.5,.8),("impact_deep",15.9,.6),("ship_flyby",18.5,.6),("whoosh_fast",30.4,.6),("ship_flyby",35,.75),("whoosh_big",38.4,.45),("cube_shift",40.5,.9),("impact_hard",40.6,.55),("crystal_shimmer",41.6,.4),("ring_lock",46.4,.5),("cube_shift",49,.5),("ship_flyby",57.3,.6),("riser_short",60.6,.45),("explosion_big",62.7,.55),("metal_groan",63.5,.7),("riser_long",62.9,.35),("leviathan_roar",69.6,.30),("sub_drop",68,.9),("metal_groan",70.5,.9),("impact_deep",74.5,.7),("whoosh_big",77,.35),("title_hit",80.55,.5),("crystal_shimmer",86.2,.35),("braam_low",99.3,.75),("riser_short",103.2,.5),("title_hit",106.3,.9),("braam_low",106.35,.55)): add(fx,S(k),t,g); add(fw,S(k),t,g*.35)
    add(fx,noise(18.5,60,520,2,3),62.5,.5); add(fx,noise(9,300,4200,3,3),30,.10); add(fx,noise(9,300,4200,1.5,3),15.6,.14)
elif K=="C1" and NEW:   # Chapter 1: the wall holds its breath, then breaks. D minor, brass and drums for the beast
    dr=lambda t,d,ns,g=.5,**k:(add(mu,strings(ns,d,**k),t,g),add(wet,strings(ns,d,**k),t,g*.5))
    def brass(ns,d,a=.12,r=1.2,top=2600):
        n=int(d*SR); t=np.arange(n)/SR; o=np.zeros((n,2)); sw=np.minimum(1,t/max(a*3,.05))
        for m in ns:
            for j in range(4):
                f=hz(m)*(1+(j-1.5)*.0016); w=np.zeros(n)
                for h in range(1,int(min(22,top*1.6/f))+1): w+=np.sin(2*np.pi*f*h*t+j*h)*h**-.85*np.minimum(1,sw*1.6/(1+h*.06*(1.4-sw)))
                p=(j-1.5)/2; o[:,0]+=w*(1-p*.5); o[:,1]+=w*(1+p*.5)
        return np.tanh(lp(o,top)*env(n,a,r)[:,None]/len(ns)/5)*.8
    br=lambda t,d,ns,g=.5,**k:(add(mu,brass(ns,d,**k),t,g),add(wet,brass(ns,d,**k),t,g*.7))
    hit=lambda t,g=1:(add(mu,drum(40,3),t,g),add(wet,drum(46,2),t,g*.6))
    # the record: one long breath
    dr(0,12.6,[26,38,45],.5,a=5,r=2.5,br=600); add(chb,choir([57,62],11,4,3),1.5,.5); dr(8,5,[50,57],.24,a=2,r=2,br=1100); add(wet,bell(74),8.2,.4); add(wet,bell(81),10.4,.3)
    dr(12.2,9,[26,27],.6,a=2.5,r=2,br=380); add(mu,heart(),13.4,.5); add(mu,heart(),15.9,.6); add(mu,heart(),18.4,.75); dr(16,4.6,[50,51,56],.3,a=4,r=.3,br=1800)
    hit(20.5,1.0); br(20.5,4.6,[26,38,45,50],.55,a=.1,r=3); add(chb,choir([62,65,69],5,.6,3),20.5,.8)
    # the thin line of fire
    dr(25,8.6,[26,38],.45,a=2,r=2,br=500); dr(28,5.6,[57,58],.2,a=3,r=1.5,br=1500); dr(33.2,8,[34,46,53],.42,a=1.5,r=2,br=800); dr(35,6,[58,62],.24,a=2,r=2,br=1300)
    # the shadow
    dr(40.7,8.4,[26,38,39],.65,a=.6,r=2,br=620); br(42.0,3.4,[26,33],.34,a=1.0,r=2,top=900); br(45.2,3.4,[27,34],.38,a=1.0,r=2,top=1000)
    for i in range(6): add(mu,drum(46,1.8),41+i*1.3,.4+.05*i)
    dr(48.8,10,[31,43,50],.42,a=1.5,r=2.5,br=750); dr(51,7.5,[55,58,62],.26,a=2.5,r=2,br=1300)
    # the blow
    hit(59.55,1.3); add(wet,bell(38,9),59.55,1.6); add(wet,bell(50,8),59.6,1.0); dr(59.7,7.2,[26,38,44],.5,a=1.2,r=2,br=700)
    dr(66.7,4,[34,46,53],.45,a=.8,r=1,br=900); br(70.3,4.8,[29,41,48,53],.36,a=.9,r=1.8); dr(70.3,5,[53,57,60],.3,a=1,r=1.5,br=1700)
    dr(75,8,[38,45],.32,a=2,r=2,br=700); add(chb,choir([57,62,65],7,2,2.5),75.4,.42); add(wet,bell(74),76,.3); add(wet,bell(77),79.4,.28)
    dr(82.6,7.4,[26,27,38],.6,a=1,r=.2,br=900); dr(84.5,5.6,[62,63,68],.3,a=5,r=.1,br=2600)
    for i in range(14): add(mu,drum(48,1.4),83+i*.5,.25+.04*i)
    # the Rim burns; the hunt
    hit(90.2,1.2); add(chb,choir([62,65,69,74],6.4,.5,1.2),90.2,1.1); br(90.2,6,[26,38,45],.5,a=.2,r=1)
    B=.4286
    def drive(t0,n,g0,g1,full=1):
        for i in range(n):
            t=t0+i*B; g=g0+(g1-g0)*i/max(1,n-1); add(mu,drum(50 if i%4 else 42,1.3),t,g*(1 if i%2==0 else .55)); add(wet,drum(52,1.2),t,g*.35)
            for q in(0,.25,.5,.75): add(mu,drum(96,.3,.7),t+q*B,g*(.42 if q in(0,.5) else .2),pan=.6*(-1)**i)
    def ost(t0,L,pat,g):
        n=int(L*SR); t=np.arange(n)/SR; pat=np.array(pat); ix=(t/(B/2)).astype(int); loc=t%(B/2); f=hz(pat[ix%len(pat)]); ph=2*np.pi*np.cumsum(f)/SR; o=sum(np.sin(ph*h)/h**.9 for h in range(1,12))*np.exp(-loc*7)*np.minimum(1,loc/.004); add(mu,lp(o,2400),t0,g); add(wet,lp(o,2400),t0,g*.45)
    drive(96.2,21,.45,.8); ost(96.2,9.0,[38,38,50,38,39,38,45,44],.26); br(98.0,3.4,[38,45],.32,a=.6,r=1); br(101.6,3.4,[39,46],.4,a=.6,r=.5); dr(100,5.2,[62,63,69],.3,a=4.5,r=.08,br=3000)
    # breath, then the wall goes
    hit(106.4,1.9); hit(106.75,1.2); br(106.4,5,[26,38,39,45],.85,a=.05,r=2.5); add(chb,choir([62,63,69,74],9.4,.3,2),106.6,1.2); hit(110.6,1.7); br(110.6,6,[24,36,43,48,51],.95,a=.06,r=2,top=3200)
    drive(112.4,9,.7,.9)
    hit(117.2,1.5); br(117.2,5.6,[26,38,45,50,53],.7,a=.1,r=1.2); add(chb,choir([65,69,74],5.4,.4,1),117.2,1.0); drive(117.2,12,.5,.6)
    dr(122.6,8,[26,33,38],.55,a=.6,r=.4,br=700); add(mu,heart(),123.2,.7); add(mu,heart(),125.7,.75); add(mu,heart(),128.2,.85); dr(126,4.4,[57,62,65],.3,a=3.8,r=.1,br=2600)
    # every fleet we have
    drive(130.4,31,.85,1.15); ost(130.4,13.2,[38,50,45,50,41,50,45,53],.36)
    for t,c in((130.4,[38,45,50,53]),(133.83,[34,46,50,53]),(137.26,[41,48,53,57]),(140.69,[36,48,52,55])): hit(t,1.2); br(t,3.3,c,.85,a=.07,r=.5,top=3400); add(chb,choir([q+12 for q in c[1:]],3.6,.2,.6),t,1.0)
    hit(143.9,1.6); br(143.9,2.6,[26,38,45],.6,a=.05,r=2)
    # it goes back into the dark; the lamp is still lit
    dr(144.2,9.6,[38,45,50],.42,a=2.5,r=3,br=800); add(chb,choir([57,62,66],8.6,3,3),144.8,.6)
    dr(152.8,8.6,[43,50,55],.4,a=1.5,r=2.5,br=1100); dr(154,7,[59,62,67],.3,a=2,r=2.5,br=1900); add(wet,bell(74),153.4,.4); add(wet,bell(79),156.6,.35); add(chb,choir([62,67,71],6.5,2,2.5),154,.6)
    dr(160.7,9.4,[26,38],.55,a=2,r=2,br=480); dr(163,6.6,[56,57],.22,a=3,r=2,br=1400); add(wet,sig(62),168.6,.6)
    dr(169.4,7,[26,39],.6,a=.4,r=.3,br=600)
    t=169.6; k=.49; i=0
    while t<176: add(fx,tick(2200 if i%4 else 1500),t,.34 if i%4 else .55,pan=.35*(-1)**i); add(fw,tick(2200),t,.2); t+=k; k=max(.11,k*.955); i+=1
    hit(176.1,1.6); br(176.1,5.4,[26,38,45,50],.8,a=.05,r=4); add(chb,choir([62,69],6,.4,4),176.2,.8)
    for k,t,g in(("drone_deepspace",0,.6),("metal_groan",5.0,.35),("whoosh_big",7.7,.4),("sub_drop",12.3,.7),("wyrm_moan",14.6,.25),("metal_groan",17.4,.45),("riser_short",18.9,.5),("title_hit",20.45,.9),("whoosh_big",20.8,.5),
      ("explosion_big",25.2,.25),("metal_groan",27.5,.6),("metal_groan",31.0,.45),("sub_drop",40.6,.7),("leviathan_roar",43.8,.22),("whoosh_big",42.2,.55),("metal_groan",46.4,.5),("sub_drop",58.9,.6),("impact_deep",59.5,1.3),("explosion_big",59.55,.9),("impact_hard",59.55,.9),("explosion_chain",60.1,.4),("metal_groan",61,.8),("ship_flyby",70.4,.7),("beam_heavy",70.6,.12),
      ("metal_groan",82.7,.8),("metal_groan",85.6,.9),("riser_long",84.4,.7),("explosion_big",90.15,.9),("gate_open",90.3,.5),("explosion_chain",91,.45),("whoosh_big",96.0,.9),("leviathan_roar",96.4,.35),("whoosh_big",99.6,.6),("whoosh_big",102.8,.7),("riser_short",103.6,.8),
      ("impact_deep",106.35,1.5),("explosion_big",106.38,1.4),("impact_hard",106.4,1.2),("explosion_chain",106.9,.9),("metal_groan",107.6,.8),("leviathan_roar",110.4,1.5),("sub_drop",110.4,1.2),("braam_low",110.5,.9),("explosion_chain",112.4,.5),
      ("whoosh_big",116.4,.8),("beam_heavy",117.1,.7),("explosion_big",117.2,.9),("explosion_chain",119,.6),("metal_groan",122.9,.6),("leviathan_roar",128.6,.5),
      ("beam_heavy",130.5,.45),("explosion_chain",130.9,.7),("ship_flyby",130.6,.6),("leviathan_roar",133.7,.9),("whoosh_big",133.9,1.0),("explosion_big",135.0,.9),("explosion_big",136.1,.7),("beam_heavy",137.5,.9),("explosion_chain",138.0,.8),("impact_hard",137.2,.6),("explosion_big",140.7,1.1),("leviathan_roar",140.9,1.2),("explosion_chain",141.6,.8),("impact_deep",143.8,1.1),
      ("wyrm_moan",145.0,.5),("metal_groan",149.6,.45),("sub_drop",151,.5),("sub_drop",160.8,.7),("wyrm_moan",166.6,.2),("cube_shift",169.4,1.0),("ring_lock",170.0,.4),("cube_shift",173.2,.8),("riser_short",174.0,.8),("title_hit",176.05,1.1),("braam_low",176.1,.8)): add(fx,S(k),t,g); add(fw,S(k),t,g*.35)
    add(fx,noise(9,300,2400,3,3),25,.12); add(fx,noise(24,60,520,3,1),66.6,.35); add(fx,noise(15,60,900,1,1),90.2,.6); add(fx,noise(12,70,1500,.1,3),106.4,.6); add(fx,noise(5.6,120,3600,.5,1),117.1,.75); add(fx,noise(21,60,600,1,4),122.6,.35)
elif NEW:   # the same key, colder: teal; a heartbeat every 2.5 s that never stops
    dr=lambda t,d,ns,g=.5,**k:(add(mu,strings(ns,d,**k),t,g),add(wet,strings(ns,d,**k),t,g*.5))
    dr(0,7,[26,38],.45,a=2.5,r=2,br=420)
    for i in range(36):
        t=6.6+2.5*i
        if t<89.4 and not 43.6<=t<50.2: add(mu,heart(),t,.55 if t<50 else .75); add(wet,sig(62,.8),t+.05,(.32 if t<20 else .5) if t<50 else .62,pan=-.5 if t<13 else 0)
    dr(6.4,8,[26,38,45],.5,a=2,r=2,br=700); dr(13.3,8,[34,46,53],.5,a=.8,r=2,br=900); dr(15,6,[58,62],.26,a=2,r=2,br=1600)
    dr(20.4,10,[31,43,50],.45,a=1.5,r=2.5,br=750); dr(23,7.5,[55,58,62],.26,a=2.5,r=2,br=1300); add(chb,choir([62,67],7,3,2.5),23.4,.4)
    dr(30,8,[29,41,48],.48,a=1,r=2,br=850); dr(31,7,[53,57,60],.26,a=2,r=2,br=1500)
    dr(37.5,6.4,[34,46,50],.42,a=1,r=1.5,br=750); add(chb,choir([70,74],6,2,1.5),38,.32)
    dr(43.7,7,[50,57],.20,a=2.5,r=2,br=700); [add(wet,bell(m,6),t,.4,pan=p) for m,t,p in((74,44.1,-.4),(81,46.4,.4),(77,48.8,-.1),(74,50.0,.2))]; add(chb,choir([69],5,2,2),45.6,.4)
    dr(50.3,7.4,[26,38,45],.6,a=.5,r=1.5,br=1000); dr(51,6.6,[57,62,65],.36,a=1.5,r=1.5,br=2100); add(chb,choir([62,65,69],6.6,2,1.5),50.8,.7)
    dr(57.1,10.6,[27,39,46],.55,a=.5,r=1,br=700); dr(60,7.6,[51,52,58],.30,a=4,r=.6,br=1700); add(fx,noise(6,900,3400,1,1),61.5,.10)
    B=.4167
    for i in range(23):
        t=67.4+i*B; add(mu,drum(50 if i%4 else 44,1.3),t,.5+.02*i,pan=0); add(wet,drum(50,1.3),t,.22)
        for q in(0,.5): add(mu,drum(92,.4,.8),t+q*B,.22+.008*i,pan=.5*(-1)**i)
    n=int(9.6*SR); t=np.arange(n)/SR; pat=np.array([38,50,45,53,38,50,46,57]); ix=(t/(B/2)).astype(int); loc=(t%(B/2)); f=hz(pat[ix%8]); ph=2*np.pi*np.cumsum(f)/SR; ost=sum(np.sin(ph*h)/h for h in range(1,10))*np.exp(-loc*9)*np.minimum(1,loc/.004); add(mu,lp(ost,2600)*np.linspace(.35,1,n),67.4,.30); add(wet,lp(ost,2600)*np.linspace(.2,1,n),67.4,.14)
    dr(67.3,9.6,[26,38,50],.65,a=.1,r=.15,br=1500); dr(69,7.8,[62,65,68,69],.42,a=5,r=.1,br=3200); add(chb,choir([62,69,74],9.3,5,.2),67.6,1.0)
    dr(76.9,13,[26,38,39],.5,a=.2,r=2,br=520); dr(81,8.7,[50,57,63],.34,a=5,r=.12,br=1900); add(chb,choir([62,63,69],8.4,5,.15),81.2,.9)
    add(mu,heart(),90.0,.9); add(mu,drum(36,3.4),91.0,1.0); dr(91.0,6.4,[26,38,45,50],.7,a=.1,r=4,br=1100); add(chb,choir([62,69],6,.6,4),91,.7); add(wet,sig(62),92.6,1.0)
    for k,t,g in(("drone_deepspace",0,.6),("sub_drop",0.6,.6),("riser_short",5.2,.3),("impact_deep",6.6,.6),("whoosh_big",6.4,.4),("whoosh_big",13.1,.55),("beam_heavy",13.6,.22),("ring_lock",20.6,.3),("metal_groan",25.4,.25),("crystal_shimmer",30.1,.35),("beam_heavy",37.6,.3),("whoosh_fast",37.4,.5),("ship_flyby",50.4,.65),("beam_heavy",50.8,.3),("impact_deep",50.4,.7),("metal_groan",53,.4),("metal_groan",62.2,.65),("impact_deep",61.95,.6),("braam_low",67.35,.8),("impact_hard",70.6,.7),("whoosh_fast",71.5,.6),("ship_flyby",71.6,.7),("impact_hard",73.0,.7),("shield_hit",74.0,.6),("beam_heavy",75.0,.45),("riser_long",70.4,.55),("impact_hard",75.8,.7),("title_hit",76.8,.85),("braam_low",76.8,.8),("gate_open",77,.3),("riser_long",82.4,.5),("wyrm_moan",84,.22),("title_hit",91.0,1.0),("braam_high",91.0,.45)): add(fx,S(k),t,g); add(fw,S(k),t,g*.35)
if NEW:
    np.savez(RAW,m=mu*.95+rev(wet,HALL)*1.05,c=rev(chb,HALL),x=fx*.62+rev(fw,HALL)*.5)
Z=np.load(RAW); mR,cR,xR=Z["m"],Z["c"],Z["x"]
# voices
duck=np.ones(N)
for l,t,w in F["V"]:
    x=load(f"../vo/{l}.mp3"); x=hp(x,75); r=np.sqrt((x**2)[np.abs(x).max(1)>.02].mean()); x*=.115/r; L=len(x); i=int(t*SR)
    c=np.abs(x).max(1); e=lp(c,12); g=np.where(e>.09,(np.maximum(e,1e-4)/.09)**-.35,1.); x*=g[:,None]
    if w=="hale": y=bp(x,320,3300); y=np.tanh(y*3.2)*.42; h=bp(rg.standard_normal((L,2)),700,3000)*.006; x=.80*y+.34*x+h; add(vw,x,t,.10)
    elif w=="varn": y=bp(x,230,4600); x=.6*np.tanh(y*2)*.6+.62*x; add(vw,x,t,.16)
    elif w=="log": x=lp(x,6500)*1.02; add(vw,x,t,.62); d=np.zeros_like(x); k=int(.21*SR); d[k:]=x[:-k]; add(vw,d,t,.3)
    else: x=x+.22*bp(x,2600,6200); add(vw,x,t,.13)
    add(vx,x,t,1.0); a,b=max(0,i-int(.25*SR)),min(N,i+L+int(.35*SR)); duck[a:b]=np.minimum(duck[a:b],.50)
from scipy.ndimage import uniform_filter1d
CH=.62; V=vx+rev(vw,HALL)*.55; bed0=mR*.8+cR*CH*.8+xR*.55; hb=hp(bed0,250); gd=np.ones(N)
for l,t,w in F["V"]:
    a,b=int(t*SR),int((t+vo[l]["t"])*SR); hv=hp(V[a:b],250); rv=np.sqrt((hv**2).mean()); rb=np.sqrt((hb[a:b]**2).mean()); g=min(.62,rv/rb*10**(-10.5/20)); a2,b2=max(0,a-int(.35*SR)),min(N,b+int(.45*SR)); gd[a2:b2]=np.minimum(gd[a2:b2],g)
gd=uniform_filter1d(gd,int(.5*SR))[:,None]; lowk=lp(np.concatenate([mR]),110); 
M=hp(((mR+cR*CH)-lowk)*gd+lowk*(gd*.6+.4),28); X=xR*(gd*.85+.15)
mix=M*.8+X*.62+V*1.12
# gentle bus compression and a clean ceiling
e=np.sqrt(uniform_filter1d((mix**2).mean(1),int(.08*SR))+1e-9); TH=.19 if K=='C1' else .2; g=np.where(e>TH,(e/TH)**-.5 if K=='C1' else (e/TH)**-.35,1.); mix*=uniform_filter1d(g,int(.05*SR))[:,None]*1.1; mix=np.tanh(mix*.9)/np.tanh(.9)*.93; fo=int(.6*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
os.makedirs("aud",exist_ok=True); wavfile.write(f"aud/{K}.wav",SR,(np.clip(mix,-1,1)*32767).astype(np.int16)); wavfile.write(f"aud/{K}_voice.wav",SR,(np.clip(V,-1,1)*32767).astype(np.int16)); wavfile.write(f"aud/{K}_music.wav",SR,(np.clip(M,-1,1)*32767).astype(np.int16)); wavfile.write(f"aud/{K}_fx.wav",SR,(np.clip(X,-1,1)*32767).astype(np.int16))
bed=(M*.8+X*.62)
for l,t,w in F["V"]:
    a,b=int(t*SR),int((t+vo[l]["t"])*SR); rv=20*np.log10(np.sqrt((V[a:b]**2).mean())+1e-9); rb=20*np.log10(np.sqrt((hp(bed[a:b],200)**2).mean())+1e-9); print(f"{l:6}{t:6.1f} voice {rv:6.1f}  music+fx over 200Hz {rb:6.1f}  gap {rv-rb:5.1f} dB")
