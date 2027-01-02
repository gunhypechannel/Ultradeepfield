import numpy as np, scipy.io.wavfile as W
from weapons import *
r,x=W.read(D+'wp_bed.wav'); x=x.astype(float)
for L in (3,4,5,6,7,8):
    y=x[int(.2*SR):int((.2+L)*SR)].copy(); n=int(.25*SR); y[:n]*=np.linspace(0,1,n)[:,None]; n=int(.7*SR); y[-n:]*=(np.linspace(1,0,n)**1.5)[:,None]; out(f'wp_bed{L}',y)
# game files (mono)
R=np.random.default_rng(3); sp=lambda x,**k:space(x,R,**k)
out('g_wp_laser',sp(put([(laser(501+i),i*.075,1-.15*i,0) for i in range(3)],.95),sec=.8,wet=.15))
out('g_wp_needle',sp(put([(needle(511+i),i*.06,1-.2*i,0) for i in range(3)],.85),sec=.8,wet=.15))
out('g_wp_plasma',plasma(521)[:int(1.2*SR)]); out('g_wp_ion',ion(531)[:int(1.1*SR)]); out('g_wp_beam',beam(541,1.15)[:int(1.9*SR)]); out('g_wp_torp',torp(551)[:int(1.7*SR)])
out('g_wp_rail',rail(561)[:int(1.5*SR)]); out('g_wp_flak',put([(flakpop(571+i),i*.065,1-.08*i,0) for i in range(5)],.9)); out('g_wp_spit',spit(581)[:int(.9*SR)])
