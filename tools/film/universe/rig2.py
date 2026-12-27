import numpy as np; from proj import draw; from scipy.interpolate import splprep,splev; from scipy.ndimage import gaussian_filter1d as gf
Z=np.load("rig0.npz"); u=Z["u"]; ix=Z["ix"]; T=Z["T"]; NN=np.zeros_like(u); np.add.at(NN,ix,Z["N"]); NN/=np.linalg.norm(NN,axis=1)[:,None]+1e-9
A=np.array([(-.07,.27,.92),(-.07,.33,.7),(-.06,.38,.45),(-.04,.41,.2),(.0,.42,-.05),(.1,.41,-.28),(.25,.33,-.46),(.42,.18,-.57),(.57,.02,-.55),(.67,-.15,-.38),(.70,-.29,-.15),(.67,-.4,.1),(.57,-.5,.33),(.38,-.57,.5),(.15,-.58,.57),(-.08,-.53,.57),(-.25,-.4,.48),(-.34,-.31,.3),(-.31,-.3,.05),(-.22,-.36,-.2),(-.1,-.42,-.42),(-.06,-.36,-.66),(-.18,-.2,-.82),(-.36,-.08,-.72),(-.55,-.06,-.5),(-.67,-.17,-.3),(-.62,-.31,-.15),(-.48,-.38,-.13),(-.36,-.38,-.2)])
B=np.array([(-.42,-.62,.16),(-.45,-.62,.35),(-.55,-.58,.52),(-.68,-.48,.57),(-.75,-.38,.5),(-.72,-.32,.35),(-.6,-.3,.31),(-.5,-.33,.33)])
B=np.array([(-.44,-.62,.16),(-.45,-.62,.33),(-.55,-.57,.5),(-.68,-.47,.56),(-.76,-.36,.5),(-.79,-.25,.42),(-.84,-.14,.46),(-.90,-.17,.57)])
def res(c,n,s=0):
    tck,_=splprep(c.T,s=s); q=np.array(splev(np.linspace(0,1,2000),tck)).T; d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]; t=np.linspace(0,d[-1],n); return np.stack([np.interp(t,d,q[:,i]) for i in range(3)],1),d[-1]
def tan(c): t=np.gradient(c,axis=0); return t/np.linalg.norm(t,axis=1)[:,None]
def near(P,N,c,h=None):
    D=((P[:,None]-c[None])**2).sum(2); o=P[:,None]-c[None]; dn=(o*N[:,None]).sum(2)/np.sqrt(D+1e-9); D=D*(1+5*(dn<-.1)); return D.argmin(1),np.sqrt(D.min(1))
fc=res(A,120)[0]; ft=res(B,30)[0]
for it in range(14):
    c=np.vstack([fc,ft]); k,d=near(u,NN,c); 
    for nm,off,arr in(("b",0,fc),("t",120,ft)):
        t=tan(arr); new=arr.copy()
        for i in range(len(arr)):
            j=np.where((abs(k-off-i)<=2)&(d<.24)&((k>=off)&(k<off+len(arr))))[0]
            if len(j)<12: continue
            Q=u[j]; # circle-ish centre: mean of angular-binned points in the ring plane
            o=Q-arr[i]; o=o-(o@t[i])[:,None]*t[i]; a=np.cross(t[i],[.3,1,.2]); a/=np.linalg.norm(a); b=np.cross(t[i],a); th=np.arctan2(o@b,o@a); r=np.linalg.norm(o,axis=1); bn=((th+np.pi)/6.2832*12).astype(int)%12; M=[o[bn==q][r[bn==q]<=np.percentile(r[bn==q],60)+1e-9].mean(0) for q in range(12) if (bn==q).sum()>1]
            if len(M)>=8: new[i]=arr[i]+.5*np.mean(M,0)
        new=gf(new,2.0,axis=0,mode="nearest"); src=A if nm=="b" else B; w=np.exp(-(np.arange(len(arr))/(5 if nm=="b" else 2.))**2)[:,None]; o0=res(src,len(arr))[0]; w0=np.exp(-(np.arange(len(arr))/22.)**2)[:,None] if nm=="b" else w; new=new*(1-w0)+o0*w0; w=w[::-1]; new=new*(1-w)+o0*w
        if nm=="b": fc=res(new,120)[0]; 
        else: ft=res(new,30)[0]
print("length",res(fc,120)[1],res(ft,30)[1]); c=np.vstack([fc,ft]); k,d=near(u,NN,c); print("dist pct",np.percentile(d,[50,90,97,99,100]).round(3))
for i in range(0,150,10): q=(k>=i)&(k<i+10); print(i,q.sum(),d[q].mean().round(3),np.percentile(d[q],95).round(3))

t=np.vstack([tan(fc),tan(ft)]); L1=res(fc,120)[1]; L2=res(ft,30)[1]; S=np.r_[np.linspace(0,L1,120),L1+.02+np.linspace(0,L2,30)]
# up vector: carried along the spine from the head, then turned to follow the ridge of spikes
up=np.zeros_like(c); up[0]=(0,1,0)
for i in range(150):
    v=up[i-1] if i else up[0]; v=v-(v@t[i])*t[i]; up[i]=v/np.linalg.norm(v)
sd=np.cross(t,up); o=u-c[k]; X=(o*sd[k]).sum(1); Y=(o*up[k]).sum(1); an=np.full(150,np.nan)
for i in range(120):
    j=np.where(abs(k-i)<=2)[0]; r=np.hypot(X[j],Y[j]); q=j[r>np.percentile(r,93)]
    v=np.exp(1j*np.arctan2(X[q],Y[q])).mean(); an[i]=np.angle(v) if abs(v)>.55 else np.nan
print("ridge angle",np.degrees(an[:120:5]).round())
np.savez("rig1.npz",c=c,t=t,up=up,S=S,k=k,an=an)
# fractional position along the spine
s0=S[k]+(o*t[k]).sum(1); s0=np.where(k<120,s0,s0)
R=np.stack([X,Y,s0],1); np.savez("rig2.npz",R=R)
m=np.zeros((620,2600,3),np.uint8); cv=__import__("cv2")
for row,(a,col) in enumerate(((Y,X),(X,Y))):
    im=cv.applyColorMap(((col+.3)/.6*255).clip(0,255).astype(np.uint8)[:,None],20)[:,0]
    for i in np.argsort(col): cv.circle(m,(int(60+s0[i]*440),int(150+300*row-a[i]*300)),1,im[i].tolist(),-1)
cv.imwrite("../sh/rig.png",m)
