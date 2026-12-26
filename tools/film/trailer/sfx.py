"""UDF sound library, made from scratch (no samples). 48 kHz stereo wav"""
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w, os
sr=48000; R=np.random.default_rng(11); D="C:/tmp/n1/sfx/"; os.makedirs(D,exist_ok=True)
T=lambda s:np.arange(int(s*sr))/sr
nz=lambda s:R.standard_normal(int(s*sr))
def bp(x,a,b): return sg.sosfilt(sg.butter(2,[a,b],'band',fs=sr,output='sos'),x)
def lp(x,f): return sg.sosfilt(sg.butter(2,f,'low',fs=sr,output='sos'),x)
def hp(x,f): return sg.sosfilt(sg.butter(2,f,'high',fs=sr,output='sos'),x)
def ph(f): return 2*np.pi*np.cumsum(f)/sr
def sweep(x,f0,f1,q=.6,n=48):  # moving band: crossfaded blocks
    L=len(x);out=np.zeros(L);h=L//n;win=np.hanning(2*h)
    for i in range(n+1):
        a=max(0,(i-1)*h);b=min(L,(i+1)*h)
        if b-a<200: continue
        f=f0*(f1/f0)**(i/n); y=bp(x[a:b],max(20,f*(1-q*.5)),min(sr*.45,f*(1+q))); W=win[a-(i-1)*h:a-(i-1)*h+(b-a)]; out[a:b]+=y*W[:b-a]
    return out
IR={}
def rev(x,sec=3.5,mix=.35,dark=4500):
    k=(sec,dark)
    if k not in IR:
        t=T(sec);IR[k]=[lp(R.standard_normal(len(t)),dark)*np.exp(-t*6.5/sec)*np.minimum(1,t/.02) for _ in 'LR']
        IR[k]=[i/np.sqrt((i**2).sum()) for i in IR[k]]
    x=np.atleast_2d(x); x=np.vstack([x,x]) if len(x)==1 else x; n=x.shape[1]+len(IR[k][0]); d=np.zeros((2,n)); 
    for c in(0,1): d[c]=sg.fftconvolve(x[c],IR[k][c])[:n] if x.shape[1]+len(IR[k][0])-1>=n else np.pad(sg.fftconvolve(x[c],IR[k][c]),(0,1)); d[c]*=mix; d[c,:x.shape[1]]+=x[c]*(1-mix*.5)
    return d
def out(n,x,pk=.89):
    x=np.atleast_2d(x); x=np.vstack([x,x]) if len(x)==1 else x; x=hp(x,22); x=x/np.abs(x).max()*pk; f=int(.01*sr); x[:,-f:]*=np.linspace(1,0,f); w.write(D+n+".wav",sr,(x.T*32767).astype(np.int16)); print(n,round(x.shape[1]/sr,1))
sat=lambda x,g:np.tanh(x*g)/np.tanh(g)
def boom(s=4,f0=95,f1=28,g=2.2):
    t=T(s); f=f1+(f0-f1)*np.exp(-t*9); return sat(np.sin(ph(f))*np.exp(-t*1.5),g)+.5*lp(nz(s),900)*np.exp(-t*7)+.35*hp(nz(s),1800)*np.exp(-t*30)
out("impact_deep",rev(boom(),4.5,.5,3000))
out("impact_hard",rev(boom(2.6,170,40,3.5)+.5*bp(nz(2.6),200,2600)*np.exp(-T(2.6)*11),2.6,.35))
t=T(5); out("sub_drop",sat(np.sin(ph(24+66*np.exp(-t*.9)))*np.minimum(1,t/.05)*np.exp(-t*.55),1.6))
def riser(s,top=5200):
    t=T(s);u=t/s; L=sweep(nz(s),180,top,.7)*u**2.2; Q=sweep(nz(s),180,top,.7)*u**2.2; f=46.25*2**(u*1.5); to=sum(np.sin(ph(f*k)+k)/k for k in(1,2.01,3.02,4.98))*u**1.8*.5; e=np.minimum(1,(s-t)/.03); return np.vstack([(L*2.2+to)*e,(Q*2.2+to)*e])
out("riser_long",riser(5)); out("riser_short",riser(2.2,7500))
def whoosh(s,a,b,pk):
    t=T(s);e=np.exp(-((t-s*pk)/(s*.16))**2); x=sweep(nz(s),a,b,.9)*e; p=np.clip((t/s-.5)*2,-1,1)*.8; return rev(np.vstack([x*np.sqrt((1-p)/2),x*np.sqrt((1+p)/2)]),1.4,.25)
out("whoosh_big",whoosh(1.8,250,2600,.55)); out("whoosh_fast",whoosh(.8,500,5200,.5))
def braam(s=4.2,f=46.25):
    t=T(s); x=0
    for k,d in((1,0),(1,.004),(1,-.005),(2,.003),(2,-.004),(1.5,.002),(3,.0025)): x=x+sg.sawtooth(2*np.pi*f*k*(1+d)*t+k*7*d)/(k**.6)
    e=np.minimum(1,t/.035)*np.exp(-t*.75); c=lp(x,420)*.8+lp(x,2200)*np.exp(-t*2.2)*.7; return rev(sat(c*e*.5,2.4),3.8,.4,3800)
out("braam_low",braam()); out("braam_high",braam(3.6,69.3))
t=T(24); d=sum(np.sin(2*np.pi*46.25*k*t*(1+.0008*np.sin(.13*k*t))+k)*(.6+.4*np.sin(.21*t*k**.5+k))/k**1.1 for k in(1,1.5,2,3,4.02,6.01)); d=d+1.6*lp(nz(24),140)+.12*bp(nz(24),1800,4200)*(.5+.5*np.sin(.35*t)); out("drone_deepspace",rev(d*np.minimum(1,t/3)*np.minimum(1,(24-t)/3),4,.4),.7)
def fly(s=4.5):
    t=T(s);u=(t-s*.5)/s; g=1/(1+(u*7)**2); dop=1-.13*np.tanh(u*6); e=sum(sg.sawtooth(ph(f*dop)+f)*.3 for f in(41,61.5,82.6,123)); x=(lp(e,520)+1.8*lp(nz(s),420)+.35*bp(nz(s),900,3000))*g; p=np.tanh(u*4)*.85; return rev(np.vstack([x*np.sqrt((1-p)/2),x*np.sqrt((1+p)/2)]),2.4,.3)
out("ship_flyby",fly())
def creature(s,f0,f1,fm,forms,rough,seed):
    t=T(s);u=t/s; r=np.random.default_rng(seed); wob=sg.sosfilt(sg.butter(2,7,'low',fs=sr,output='sos'),r.standard_normal(len(t)));wob/=np.abs(wob).max(); f=(f0+(f1-f0)*np.sin(np.pi*u)**1.3)*(1+.16*wob); g=sg.sawtooth(ph(f))+.7*sg.sawtooth(ph(f*.5)); g*=1+rough*np.sin(ph(np.full(len(t),fm)*(1+.3*wob))); g=g+.6*r.standard_normal(len(t)); y=sum(bp(g,a*.8,a*1.25)*v for a,v in forms); e=np.minimum(1,t/(s*.12))*np.minimum(1,(s-t)/(s*.4)); return rev(sat(y*e*1.4,2.6),3.8,.45,5000)
out("kraken_call",creature(3.6,52,96,23,((190,1.),(430,.8),(980,.35)),.7,1)); out("leviathan_roar",creature(3.2,80,150,37,((320,1.),(760,.9),(1700,.6),(3100,.3)),.9,2)); out("wyrm_moan",creature(5,38,60,11,((140,1.),(300,.7),(620,.4)),.5,3))
s=3;t=T(s);x=np.zeros(len(t))
for i in range(150):
    a=int(R.random()*(s-.3)*sr);n=int(R.uniform(.008,.03)*sr);x[a:a+n]+=bp(R.standard_normal(n+400),1400+R.random()*900,4200+R.random()*3000)[400:]*np.hanning(n)*R.random()
out("hive_chitter",rev(x+.5*lp(nz(s),260)*.3,1.8,.35))
s=3.4;x=np.zeros((2,int(s*sr)))
for i in range(46):
    a=int(R.random()**1.4*(s-1.2)*sr);t=T(1.1);f=float(R.choice([1108.7,1318.5,1480,1661,2217,2637,2960,3951]))*(1+R.normal()*.003);y=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*R.uniform(4,9))*R.random();p=R.random();x[0,a:a+len(y)]+=y*p;x[1,a:a+len(y)]+=y*(1-p)
out("crystal_shimmer",rev(x,3,.5,9000))
s=3.2;t=T(s);f=70+40*lp(nz(s),3)/.02*.02;y=sg.sawtooth(ph(np.clip(62+500*np.abs(lp(nz(s),4))*3,40,240)));out("metal_groan",rev(sat(sum(bp(y,a,a*1.12)*4 for a in(210,340,565,910,1480))*np.sin(np.pi*t/s)**.7,2),3,.4))
s=2.2;t=T(s);y=sum(sg.sawtooth(ph((110*k)*(1+.01*np.sin(2*np.pi*31*t)))) for k in(1,1.007,2.01,4.03))*.4+.8*bp(nz(s),1500,7000);out("beam_heavy",rev(sat(y*np.minimum(1,t/.02)*np.minimum(1,(s-t)/.35),2),1.8,.25))
t=T(1.8);out("shield_hit",rev(sum(np.sin(2*np.pi*f*t*(1-.02*t))*np.exp(-t*d) for f,d in((310,4),(523,5),(887,7),(1420,9),(2300,13)))+.7*hp(nz(1.8),2500)*np.exp(-t*22),2.2,.4))
def expl(s=3.4):
    t=T(s);e=np.exp(-t*2.1);cr=(R.random(len(t))<.0009)*R.standard_normal(len(t))*14;return sat(sweep(nz(s),1400,70,.95)*2.4*e+boom(s,120,32,2)*.9+lp(cr,3500)*np.exp(-t*1.4),1.8)
out("explosion_big",rev(expl(),3.6,.35)); a=np.zeros(int(4.6*sr))
for i,o in enumerate((0,.42,.71,1.3)): y=expl(3.2)*(.9-.14*i);k=int(o*sr);a[k:k+len(y)]+=y[:len(a)-k]
out("explosion_chain",rev(a,3.4,.35))
s=5;t=T(s);y=bp(nz(s),70,420)*(.5+.5*sg.square(2*np.pi*3.1*t,.6))*1.2;c=np.zeros(len(t))
for o in np.arange(.2,4.4,.62):k=int(o*sr);z=boom(1.0,210,55,3)*.6+.5*sum(np.sin(2*np.pi*f*T(1.0))*np.exp(-T(1.0)*9) for f in(173,392,611));n=min(len(z),len(c)-k);c[k:k+n]+=z[:n]
out("cube_shift",rev(lp(y,800)+c+.5*np.sin(ph(30+6*np.sin(.9*t))),4,.42,3500))
s=6;t=T(s);u=t/s;y=sum(np.sin(2*np.pi*f*t*(1+.002*np.sin(3*t+f))) for f in(92.5,138.6,185,277.2,370,554.4))*u**1.6+1.3*sweep(nz(s),200,1900,.8)*u**2;out("gate_open",rev(y*np.minimum(1,(s-t)/.8),4.5,.5,7000))
t=T(1.6);out("ring_lock",rev(boom(1.6,180,60,3)*.8+sum(np.sin(2*np.pi*f*t)*np.exp(-t*5) for f in(233,349.5,587,932)),3,.45))
b=boom(3,100,34,2);t=T(5);y=np.zeros(len(t));y[:len(b)]+=b*1.2;y+=sum(np.sin(2*np.pi*f*t)*np.exp(-t*.9)*a for f,a in((92.5,.5),(138.6,.35),(185,.3),(277.2,.2),(740,.12),(1108.7,.08)));out("title_hit",rev(y,5,.5,8000))
t=T(1.4);h=np.zeros(len(t))
for o,v in((0,1),(.26,.7)):k=int(o*sr);z=np.sin(ph(38+45*np.exp(-T(.5)*30)))*np.exp(-T(.5)*9)*v;h[k:k+len(z)]+=z
out("heartbeat",rev(h,1.5,.25,900))
