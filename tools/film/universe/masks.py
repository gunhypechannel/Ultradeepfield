# cut the painted people from their backgrounds so camera moves have real depth (originals untouched)
import cv2,numpy as np
C="C:/home/claude/ultradeepfield/production/_chars/"; A="C:/home/claude/ultradeepfield/docs/art/"
up=lambda m,w:cv2.resize(m,(w,round(m.shape[0]*w/m.shape[1])),interpolation=cv2.INTER_LANCZOS4)
def sharp(m): return np.clip(m.astype(np.float32)*1.45-cv2.GaussianBlur(m,(0,0),1.6).astype(np.float32)*.45,0,255).astype(np.uint8)
def person(n,poly,win):
    m=cv2.imread(C+n+".png"); h,w=m.shape[:2]; k=np.full((h,w),cv2.GC_BGD,np.uint8); P=np.array([[x*w,y*h] for x,y in poly],np.int32)
    t=np.zeros((h,w),np.uint8); cv2.fillPoly(t,[P],255); k[cv2.dilate(t,np.ones((17,17)))>0]=cv2.GC_PR_BGD; k[t>0]=cv2.GC_PR_FGD; k[cv2.erode(t,np.ones((21,21)),borderValue=255)>0]=cv2.GC_FGD
    cv2.grabCut(m,k,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK); a=np.where((k==1)|(k==3),255,0).astype(np.uint8)
    q,l,s,_=cv2.connectedComponentsWithStats(a); a=np.where(l==1+s[1:,4].argmax(),255,0).astype(np.uint8); a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((9,9))); f=cv2.GaussianBlur(a,(0,0),1.5)
    bg=cv2.inpaint(cv2.resize(m,(w//2,h//2)),cv2.resize(cv2.dilate(a,np.ones((17,17))),(w//2,h//2)),7,cv2.INPAINT_TELEA); bg=cv2.resize(bg,(w,h)); d=cv2.GaussianBlur(cv2.dilate(a,np.ones((13,13))),(0,0),4)[...,None]/255.; bg=(m*(1-d)+bg*d).astype(np.uint8)
    W=np.zeros((h,w),np.uint8); cv2.fillPoly(W,[np.array([[x*w,y*h] for x,y in win],np.int32)],255); hs=cv2.cvtColor(m,cv2.COLOR_BGR2HSV); 
    U=sharp(up(m,2560)); F=cv2.GaussianBlur(cv2.resize(f,(2560,1440),interpolation=cv2.INTER_CUBIC),(0,0),1.2); cv2.imwrite(f"im/{n}_f.png",np.dstack([U,F])); cv2.imwrite(f"im/{n}_b.jpg",sharp(up(bg,2560)),[1,95]); z=np.zeros((h,w,3),np.uint8); z[...,1]=cv2.GaussianBlur(W,(0,0),7); z[...,2]=f; cv2.imwrite(f"im/{n}_d.jpg",z)
    v=m.copy(); v[...,1]=np.maximum(v[...,1],a//2); v[...,2]=np.maximum(v[...,2],W//3); return v
v1=person("varn1",[(0,1),(.09,.95),(.10,.86),(.2,.68),(.3,.58),(.24,.53),(.215,.42),(.24,.25),(.3,.08),(.38,-.02),(.53,0),(.575,.17),(.56,.3),(.55,.45),(.63,.55),(.64,.67),(.74,.73),(.79,.87),(.79,1)],[(.62,0),(1,0),(1,.52),(.86,.55),(.62,.42)])
v2=person("hale",[(0,1),(0,.69),(.12,.61),(.21,.45),(.265,.46),(.255,.35),(.28,.1),(.36,0),(.45,-.02),(.54,.03),(.57,.15),(.545,.32),(.5,.45),(.47,.63),(.53,.72),(.59,.9),(.6,1)],[(.63,0),(1,0),(1,.58),(.65,.5)])
cv2.imwrite("im/_chk.jpg",np.hstack([cv2.resize(v1,(960,540)),cv2.resize(v2,(960,540))]))
# relief maps for the paintings: bright/sharp and lower = nearer
def depth(src,out,crop=None):
    m=cv2.imread(src); m=m if crop is None else m[crop[1]:crop[3],crop[0]:crop[2]]; g=cv2.cvtColor(m,cv2.COLOR_BGR2GRAY).astype(np.float32); e=cv2.GaussianBlur(np.abs(cv2.Laplacian(g,cv2.CV_32F)),(0,0),14); e/=np.percentile(e,97); l=cv2.GaussianBlur(g,(0,0),12)/255; y=np.linspace(0,1,g.shape[0])[:,None]
    d=np.clip(.45*np.clip(e,0,1)+.2*l+.45*y**1.5,0,1); d=cv2.GaussianBlur(d.astype(np.float32),(0,0),9); cv2.imwrite(f"im/{out}_d.jpg",(d*255).astype(np.uint8)); cv2.imwrite(f"im/{out}.jpg",sharp(up(m,2400)),[1,95]); print(out,m.shape)
depth(A+"season/s14-banner.webp","dish"); depth(A+"lore/architects.webp","pyr"); depth(A+"omw/lev.webp","lev"); depth(A+"celestial.jpg","judge")
for k in("n_0","n_1","n_b","h_open","s_0"):
    m=cv2.imread(A+f"adv/{k}.webp",cv2.IMREAD_UNCHANGED); print(k,m.shape); r=1500/m.shape[0]
    if m.shape[2]==4:
        a=cv2.resize(m[...,3],None,fx=r,fy=r,interpolation=cv2.INTER_CUBIC); a=np.clip((cv2.erode(a,np.ones((5,5))).astype(np.float32)-40)*1.25,0,255); a=cv2.GaussianBlur(a,(0,0),2.2).astype(np.uint8); c=sharp(sharp(cv2.resize(m[...,:3],None,fx=r,fy=r,interpolation=cv2.INTER_LANCZOS4))); cv2.imwrite(f"im/{k}.png",np.dstack([c,a]))
    else: cv2.imwrite(f"im/{k}.png",sharp(cv2.resize(m,None,fx=r,fy=r,interpolation=cv2.INTER_LANCZOS4)))
