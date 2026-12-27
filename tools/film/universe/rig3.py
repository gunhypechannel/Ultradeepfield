import numpy as np,json,struct; from scipy.ndimage import gaussian_filter1d as gf
b=open("C:/home/claude/ultradeepfield/docs/models/w_leviathan.glb","rb").read(); n=struct.unpack("<I",b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[28+n:]; print(J["materials"],[(i.get("name"),i["mimeType"]) for i in J["images"]],J["textures"])
Z=np.load("rig0.npz"); r1=np.load("rig1.npz"); R=np.load("rig2.npz")["R"]; ix=Z["ix"]; k=r1["k"]; t=r1["t"]; up=r1["up"]; sd=np.cross(t,up); I=Z["T"]
N=Z["N"]; kk=k[ix]; nl=np.stack([(N*sd[kk]).sum(1),(N*up[kk]).sum(1),(N*t[kk]).sum(1)],1)
S=R[:,2]; X,Y=R[:,0].copy(),R[:,1].copy(); g=np.linspace(0,7,141); bi=np.clip((S/.05).astype(int),0,140)
# recentre and taper
cx=np.zeros(141); cy=np.zeros(141); rr=np.zeros(141)
for i in range(141):
    j=np.where(abs(bi-i)<=1)[0]
    if len(j)<8: cx[i]=cx[i-1]; cy[i]=cy[i-1]; rr[i]=rr[i-1]; continue
    a,b2=np.percentile(X[j],[6,94]); cx[i]=(a+b2)/2; c,d2=np.percentile(Y[j],[6,94]); cy[i]=(c+d2)/2; rr[i]=((b2-a)+(d2-c))/4
f=np.clip((g-.95)/.4,0,1); cx=gf(cx,2)*f; cy=gf(cy,2)*f; rr=gf(rr,2); print("radius",rr[::7].round(3))
an=r1["an"]; q=np.interp(g,[0,1.0,1.45,1.9,2.3,2.7,3.2,7],np.radians([0,0,-14,-34,-44,-40,-30,-30])); a=-np.interp(S,g,q)
X-=np.interp(S,g,cx); Y-=np.interp(S,g,cy); r0=np.interp(1.2,g,rr); tg=r0*(1-np.clip((g-1.2)/5.9,0,1)**1.5)**.9*1.04+.004; sc=np.where(g<1.0,1,np.where(g<1.4,1+(tg/np.maximum(rr,.01)-1)*(g-1)/.4,tg/np.maximum(rr,.01))); sc=np.clip(sc,.3,2.2); m=np.interp(S,g,sc); X*=m; Y*=m
# angle from up toward side: rotate so the crest is on top
x2=X*np.cos(a)+Y*np.sin(a); y2=-X*np.sin(a)+Y*np.cos(a); av=a[ix]; nx=nl[:,0]*np.cos(av)+nl[:,1]*np.sin(av); ny=-nl[:,0]*np.sin(av)+nl[:,1]*np.cos(av)
rad=np.hypot(X,Y); lim=np.interp(S,g,tg)*2.0+.03; bad=(S>1.0)&(rad>lim); s2=np.where(S<1.2,S,1.2+(S-1.2)*1.6)
th=np.interp(S,[.08,.27,.52,.75],[-.175,-.155,-.09,-.06]); jw=np.clip((.80-S)/.22,0,1)*np.clip((th-y2)/.025,0,1)
I=I if False else ix[np.frombuffer(B,"u4",len(I)*3,J["bufferViews"][J["accessors"][J["meshes"][0]["primitives"][0]["indices"]]["bufferView"]].get("byteOffset",0)).reshape(-1,3)]
raw=np.frombuffer(B,"u4",len(I)*3,J["bufferViews"][J["accessors"][J["meshes"][0]["primitives"][0]["indices"]]["bufferView"]].get("byteOffset",0)).reshape(-1,3)
ok=~bad[I].any(1)&(np.ptp(S[I],axis=1)<.16)&(np.maximum(np.ptp(x2[I],axis=1),np.ptp(y2[I],axis=1))<.2); print("triangles kept",ok.mean(),"max s",s2.max(),"min",s2.min())
V=np.stack([x2[ix],y2[ix],s2[ix],jw[ix],nx,ny,nl[:,2]],1).astype("<f4"); open("im/lev.vb","wb").write(V.tobytes()); open("im/lev.ib","wb").write(raw[ok].astype("<u4").tobytes()); print(V.shape,ok.sum(),V[:,4:].std(0))
