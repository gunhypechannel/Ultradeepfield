# smooth depth for the uncut paintings: 1 = the person (all loose hair included), falling away gently into the room
import cv2,numpy as np
C="C:/home/claude/ultradeepfield/production/_chars/"; I="C:/tmp/n1/cu/st/im/"; O="C:/tmp/n1/cq/lite/im2/"
import os; os.makedirs(O,exist_ok=True); S=[]
for n in("hale","varn1"):
    m=cv2.imread(C+n+".png"); h,w=m.shape[:2]; a=cv2.resize(cv2.imread(I+n+"_f.png",-1)[...,3],(w,h),interpolation=cv2.INTER_AREA); win=cv2.imread(I+n+"_d.jpg")[...,1]
    k=(a>100).astype(np.uint8); pad=260; k2=cv2.copyMakeBorder(k,pad,pad,pad,pad,cv2.BORDER_REPLICATE)
    d=cv2.distanceTransform(1-k2,cv2.DIST_L2,5); R0,R1=34.,300.   # everything within R0 pixels of the head moves with it
    t=np.clip((d-R0)/(R1-R0),0,1); f=1-t*t*t*(t*(t*6-15)+10); f=cv2.GaussianBlur(f.astype(np.float32),(0,0),14); f=np.where(d<R0*.6,np.maximum(f,.985),f); f=cv2.GaussianBlur(f.astype(np.float32),(0,0),9)[pad:-pad,pad:-pad]
    # soft person mask only for light on the far window, never for cutting
    z=np.zeros((h,w,3),np.uint8); z[...,2]=(f*255).round(); z[...,1]=win; z[...,0]=cv2.GaussianBlur(a,(0,0),3)
    cv2.imwrite(O+n+"_w.png",z); g=np.hypot(cv2.Sobel(f,cv2.CV_32F,1,0,ksize=3)/8,cv2.Sobel(f,cv2.CV_32F,0,1,ksize=3)/8); print(n,"steepest depth change per pixel %.4f"%g.max()); S.append(np.hstack([m,cv2.cvtColor((f*255).astype(np.uint8),cv2.COLOR_GRAY2BGR)]))
cv2.imwrite(O+"_s.jpg",cv2.resize(np.vstack(S),(1600,900)))
