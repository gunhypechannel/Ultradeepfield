"""make.py : one voice per weapon. Layers: crack (attack), body, tail (space). Writes wav/NAME.wav (48k stereo) for the films."""
import numpy as np, os, scipy.io.wavfile as W
from scipy.signal import butter,sosfilt,fftconvolve,resample
SR=48000; D='C:/tmp/n1/br/wsnd/wav/'; os.makedirs(D,exist_ok=True); SX='C:/tmp/n1/sfx/'
def T(d): return np.arange(int(d*SR))/SR
def bp(x,a,b): return sosfilt(butter(2,[a,b],'bandpass',fs=SR,output='sos'),x,axis=0)
def lp(x,f): return sosfilt(butter(2,f,'lowpass',fs=SR,output='sos'),x,axis=0)
def hp(x,f): return sosfilt(butter(2,f,'highpass',fs=SR,output='sos'),x,axis=0)
def nz(rg,d): return rg.standard_normal(int(d*SR))
def sweep(f0,f1,tau,d,har=(1,),det=0):
    t=T(d);f=f1+(f0-f1)*np.exp(-t/tau);p=2*np.pi*np.cumsum(f)/SR;return sum(a*np.sin(p*(k+1)*(1+det*k)) for k,a in enumerate(har))
def env(d,a,dec,hold=0):
    t=T(d);return np.minimum(1,t/a)*np.exp(-np.maximum(0,t-hold)/dec)
def rec(k,s=0,d=2,rate=1.,rev=False):
    r,x=W.read(SX+k+'.wav');x=x.astype(float);x=x[:,:2] if x.ndim>1 else np.stack([x,x],1);x=x/abs(x).max();x=x[int(s*SR):int((s+d*rate)*SR)]
    if rev:x=x[::-1]
    return resample(x,int(len(x)/rate)) if rate!=1 else x
def mix(d,*L):
    o=np.zeros((int(d*SR),2))
    for x,at,g,pan in L:
        x=np.stack([x,x],1) if x.ndim==1 else x;i=int(at*SR);n=min(len(x),len(o)-i)
        if n>0:o[i:i+n]+=x[:n]*g*np.array([min(1,1-pan),min(1,1+pan)])
    return o
def space(x,rg,sec=1.6,wet=.25,dark=3200):
    n=int(sec*SR);t=np.arange(n)/SR;ir=np.stack([lp(rg.standard_normal(n),dark)*np.exp(-t*5/sec) for _ in(0,1)],1);ir[:int(.012*SR)]=0
    w=np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1);return x+w/max(1e-9,abs(w).max())*abs(x).max()*wet
def warm(x,g=1.6): return np.tanh(x/abs(x).max()*g)/np.tanh(g)
def out(k,x,pk=.89):
    n=int(.06*SR);x=x-x.mean(0);x[-n:]*=np.linspace(1,0,n)[:,None];x=x/abs(x).max()*pk;W.write(D+k+'.wav',SR,(x*32767).astype(np.int16));print(k,round(len(x)/SR,2),end=' ')
def crack(rg,d=.03,f=(1500,9000)): return bp(nz(rg,d),*f)*env(d,.0004,d/4)
# ---- single shots
def laser(s,f=2300,lo=260):
    g=np.random.default_rng(s);d=.32;b=sweep(f*(.93+.14*g.random()),lo,.035,d,(1,.35,.15),.003)*env(d,.0012,.06);z=sweep(f*.5,lo*.5,.045,d,(1,.4))*env(d,.002,.09)
    return mix(.9,(b,0,.7,-.1),(z,.0,.8,.1),(crack(g),0,.5,0),(sweep(150,55,.03,.2)*env(.2,.001,.05),0,.8,0))
def plasma(s):
    g=np.random.default_rng(s);d=.9;r=bp(nz(g,d),90,900)*env(d,.006,.16);b=sweep(330*(.9+.2*g.random()),48,.10,d,(1,.5,.25))*env(d,.004,.22);fz=bp(nz(g,d),1800,5200)*env(d,.02,.12)*(.6+.4*np.sin(2*np.pi*38*T(d)))
    return mix(1.8,(warm(b),0,1,0),(r/abs(r).max(),.0,.7,-.15),(fz/abs(fz).max(),.02,.25,.2),(rec('impact_hard',0,.5,1.5),0,.35,0))
def ion(s,d=.75):
    g=np.random.default_rng(s);t=T(d);am=np.repeat(g.random(int(d*90)+1)**2.2,SR//90+1)[:len(t)];am=lp(am,400);h=bp(nz(g,d),1400,8500)*am;bz=np.sign(np.sin(2*np.pi*np.cumsum(118+30*np.repeat(g.random(int(d*40)+1),SR//40+1)[:len(t)])/SR));e=env(d,.002,.2,.28)
    return mix(1.6,(h/abs(h).max()*e,0,.9,-.2),(lp(bz,2600)*am*e,0,.45,.2),(sweep(900,140,.06,d)*env(d,.001,.10),0,.5,0),(crack(g,.05,(2500,12000)),0,.8,0))
def beam(s,d=2.2):
    g=np.random.default_rng(s);t=T(d);e=np.minimum(1,t/.05)*np.minimum(1,np.maximum(0,(d-t)/.5));f=62*(1+.006*np.sin(2*np.pi*3.1*t));p=np.cumsum(f)/SR
    saw=sum(((p*m*(1+dt))%1*2-1)*a for m,dt,a in((1,0,1),(1,.006,1),(2,.003,.6),(3.01,0,.35),(6.02,.002,.18)));fl=np.stack([lp(saw,1500)*(1+.25*np.sin(2*np.pi*23*t)),lp(saw,1700)*(1+.25*np.sin(2*np.pi*23*t+1))],1)
    hs=bp(nz(g,d),3500,9000)*(.7+.3*np.sin(2*np.pi*31*t));x=mix(d+1.,(fl/abs(fl).max()*e[:,None],.05,.8,0),(hs/abs(hs).max()*e,.05,.16,0),(crack(g,.06),.04,.9,0),(sweep(260,38,.12,1)*env(1,.002,.3),.04,1,0),(rec('beam_heavy',.1,d),.02,.5,0));return x
def missile(s):
    g=np.random.default_rng(s);d=1.5;t=T(d);n=nz(g,d);lo=bp(n,180,900)*env(d,.03,.42);hi=bp(n,1200,5200)*np.minimum(1,t/.18)*np.exp(-np.maximum(0,t-.18)/.35);wh=rec('whoosh_fast',.1,1.1,1.15)
    return mix(1.9,(sweep(210,70,.02,.15,(1,.5))*env(.15,.001,.035),0,1,0),(crack(g,.04,(700,5000)),0,.6,0),(lo/abs(lo).max(),.03,.75,-.15),(hi/abs(hi).max(),.05,.45,.2),(wh,.06,.4,0))
def torp(s):
    g=np.random.default_rng(s);d=1.7;n=nz(g,d);r=bp(n,60,420)*env(d,.05,.6);sp=sweep(70,190,.9,d,(1,.4,.3))*env(d,.15,.5)
    return mix(2.3,(sweep(120,34,.09,.6,(1,.4))*env(.6,.002,.18),0,1.2,0),(rec('impact_deep',0,1.4,1.3),0,.45,0),(r/abs(r).max(),.05,.8,0),(sp/abs(sp).max(),.10,.25,.1))
def rail(s):
    g=np.random.default_rng(s);d=1.1;zp=sweep(7000,500,.02,.2,(1,.3))*env(.2,.0003,.035);mt=sum(np.sin(2*np.pi*f*T(d))*np.exp(-T(d)/q)*a for f,q,a in((412,.22,.5),(1031,.16,.35),(1687,.10,.25),(2960,.06,.2)))
    return mix(2.1,(crack(g,.02,(900,14000)),0,1.3,0),(zp,0,.7,0),(sweep(190,30,.05,.9,(1,.5))*env(.9,.001,.24),0,1.4,0),(mt,.004,.25,.15),(rec('impact_hard',0,1.2,1.2),0,.45,0))
def flakpop(s):
    g=np.random.default_rng(s);d=.5;b=bp(nz(g,d),220,2600)*env(d,.0008,.055);return mix(.8,(b/abs(b).max(),0,.9,0),(sweep(170,60,.02,.2)*env(.2,.001,.05),0,.8,0),(crack(g,.02),0,.5,0))
def spit(s):
    g=np.random.default_rng(s);d=.6;t=T(d);w=sum(np.sin(2*np.pi*np.cumsum(f*(1+.8*np.exp(-t/.05))*(1+.25*np.sin(2*np.pi*v*t+s)))/SR)*a for f,v,a in((190,17,1),(310,23,.6),(520,31,.3)));h=bp(nz(g,d),700,3800)*env(d,.015,.10)
    return mix(1.1,(w*env(d,.008,.12),0,.7,-.1),(h/abs(h).max(),.0,.6,.15),(sweep(260,70,.05,.3)*env(.3,.002,.07),0,.7,0))
def needle(s):
    g=np.random.default_rng(s);d=.35;b=sweep(5200,900,.03,d,(1,.5))*env(d,.0006,.05);r=np.sin(2*np.pi*611*T(d))*np.sign(np.sin(2*np.pi*97*T(d)))*env(d,.002,.07);return mix(.8,(b,0,.6,0),(lp(r,5000),0,.5,0),(crack(g,.02,(3000,14000)),0,.6,0),(sweep(140,60,.03,.2)*env(.2,.001,.05),0,.7,0))
def boom(s,big=0):
    g=np.random.default_rng(s);d=3.6+big*1.8;n=np.stack([nz(g,d),nz(g,d)],1);t=T(d);b=sum(lp(n,f)*(np.exp(-t/q)*a/v)[:,None] for f,q,a,v in((180,1.1,1.1,.09),(700,.42,.9,.17),(3500,.13,.8,.38)));dz=bp(nz(g,d),900,6000)*(g.random(len(t))<.0016*np.exp(-t/1.2));dz=fftconvolve(dz,np.exp(-T(.012)/.003))[:len(t)]
    L=[(b/abs(b).max(),0,1,0),(sweep(95,24,.22,2.2)*env(2.2,.003,.55+.3*big),0,1.2,0),(dz/abs(dz).max(),.1,.22,.2),(rec('explosion_big',0,min(d,5),1.+.12*(s%3)),0,.7,0),(crack(g,.05,(400,8000)),0,.5,0)]
    if big:L+=[(rec('explosion_chain',.2,4),.45,.45,-.3),(rec('metal_groan',.4,4),.9,.35,.3),(rec('sub_drop',0,4),.02,.6,0)]
    return mix(d,*L)
def put(seq,d): return mix(d,*seq)
if __name__=='__main__':
    R=np.random.default_rng(7);sp=lambda x,**k:space(x,R,**k)
    for i in(0,1):
        out(f'wp_laser{i}',sp(laser(11+i)));out(f'wp_plasma{i}',sp(plasma(21+i)));out(f'wp_ion{i}',sp(ion(31+i)));out(f'wp_missile{i}',sp(missile(41+i)));out(f'wp_rail{i}',sp(rail(51+i),sec=2.2,wet=.35));out(f'wp_spit{i}',sp(spit(61+i)));out(f'wp_needle{i}',sp(needle(71+i)));out(f'wp_boom{i}',sp(boom(81+i),sec=2.6,dark=1500))
    out('wp_beam',sp(beam(1),sec=2.0));out('wp_torp',sp(torp(3),sec=2.2,dark=1500));out('wp_boombig',sp(boom(5,1),sec=3.4,wet=.3,dark=1400))
    # phrases for films
    out('wp_salvo',sp(put([(plasma(100+i),i*.085,.8,(-.5+i/8)) for i in range(9)],3.2)))
    out('wp_burst',sp(put([(laser(120+i),[0,.1,.2,.3][i],.9,(-.15 if i%2 else .15)) for i in range(4)],1.5)))
    out('wp_rapid',sp(put([(laser(140+i,2700,380),i*.085+R.random()*.01,.7,.2*np.sin(i)) for i in range(14)],2.2)))
    out('wp_rack',sp(put([(missile(160+i),i*.085+R.random()*.03,.6,-.6+1.2*R.random()) for i in range(12)],3.4)))
    out('wp_flak',sp(put([(flakpop(180+i),i*.07+R.random()*.012,.8,.15*(-1)**i) for i in range(10)]+[(lp(boom(200+i)[:SR],2600),1.0+i*.17,.5,-.5+i*.35) for i in range(4)],3.0)))
    out('wp_arc',sp(put([(ion(220+i),[0,.35,.62,1.0,1.3][i],.8,-.4+.2*i) for i in range(5)],2.8)))
    c=T(1.6);ch=sweep(90,1400,-.9,1.6,(1,.4)) if 0 else np.sin(2*np.pi*np.cumsum(90*np.exp(c*1.7))/SR)*(c/1.6)**2
    out('wp_charge',sp(mix(2.0,(ch,0,.5,0),(bp(nz(R,1.6),800,6000)*(c/1.6)**3*.3,0,.5,0),(rec('riser_short',.4,1.6),0,.5,0))))
    # a far, mixed battle: every kind of fire, spread wide, darkened by distance
    d=9.;L=[];F=[laser,laser,plasma,ion,missile,flakpop,needle,rail]
    for i in range(64):
        at=R.random()*(d-1.6);f=F[R.integers(len(F))];pn=R.random()*1.6-.8;n=R.integers(1,5) if f in(laser,flakpop,needle) else 1
        for j in range(n):L.append((lp(f(300+i*7+j),[1800,3200,5200][i%3]),at+j*.09,[.25,.35,.5][i%3],pn))
    for i in range(7):L.append((lp(boom(700+i),1100),i*1.2+R.random()*.5,.6,R.random()*1.4-.7))
    x=sp(mix(d,*L),sec=2.6,wet=.45,dark=2200);e=np.minimum(1,T(d)/.5)*np.minimum(1,(d-T(d))/1.2);out('wp_bed',warm(x,1.5)*e[:,None])
