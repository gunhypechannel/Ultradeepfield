import numpy as np,cv2
def draw(u,out,C=None):
    I=[]
    for i,j,k in((0,1,2),(2,1,0),(0,2,1)):
        m=np.zeros((900,900,3),np.uint8); X=((u[:,i]+1)*450).astype(int); Y=((1-u[:,j])*450).astype(int); c=cv2.applyColorMap(((u[:,k]+.95)/1.9*255).clip(0,255).astype(np.uint8)[:,None],cv2.COLORMAP_TURBO)[:,0]
        for o in np.argsort(u[:,k]): cv2.circle(m,(int(X[o]),int(Y[o])),1,c[o].tolist(),-1)
        for q in range(-9,10): 
            g=(q/10+1)*450; cv2.line(m,(int(g),0),(int(g),900),(60,60,60),1); cv2.line(m,(0,int(900-g)),(900,int(900-g)),(60,60,60),1)
            if q%2==0: cv2.putText(m,str(q/10),(int(g)-12,892),0,.4,(255,)*3,1); cv2.putText(m,str(q/10),(2,int(900-g)+4),0,.4,(255,)*3,1)
        cv2.putText(m,"xyz"[i]+" right, "+"xyz"[j]+" up, colour "+"xyz"[k]+" (red=high)",(10,20),0,.6,(255,)*3,1)
        if C is not None:
            for a,c in enumerate(C): cv2.circle(m,(int((c[i]+1)*450),int((1-c[j])*450)),5,(255,255,255),2); cv2.putText(m,str(a),(int((c[i]+1)*450)+6,int((1-c[j])*450)),0,.5,(255,255,255),2)
        I.append(m)
    cv2.imwrite(out,np.hstack(I))
if __name__=="__main__": draw(np.load("rig0.npz")["u"],"../sh/rig.png")
