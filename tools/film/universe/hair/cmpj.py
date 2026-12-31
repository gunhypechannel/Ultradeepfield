import json,os,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor as T
FF=os.environ["FF"]; H="C:/tmp/n1/cq/lite/hs/"
def rd(src,a,n,w,h):
    x=[FF,"-v","error"]+(["-ss",f"{a/24-.001:.4f}"] if a is not None else [])+["-i",src,"-frames:v",str(n),"-vf",f"scale={w}:{h}","-pix_fmt","gray","-f","rawvideo","-"]
    y=np.frombuffer(subprocess.run(x,capture_output=True).stdout,np.uint8).reshape(-1,h,w).astype(float)[:,int(h*.13):int(h*.6)]
    q=np.abs(np.diff(y,axis=0)).mean((1,2)); return q
def one(k):
    v=k[-1]; w,h=(320,180) if v=="w" else (180,320); j=json.load(open(H+k+"/undo.json")); out=[]
    for n,(a,b) in enumerate(j["mid"]):
        i=j["cuts"].index(a); o=H+k+f"/o{i:02d}.nut"
        if not os.path.exists(o): out.append("no original"); continue
        A=rd(o,None,b-a,w,h); B=rd("C:/tmp/n1/cu/st/"+k[6:-2]+f"/{v}.mp4",a,b-a,w,h); f=lambda q:np.flatnonzero(q>max(6*np.median(q),4)); fa,fb=f(A),f(B)
        new=[int(x)+a for x in fb if not len(fa) or np.abs(fa-x).min()>1]; out.append(f"{len(A)}/{len(B)} old {len(fa)} new {len(fb)} only-new {new}"+(f" old size {[round(A[x-a],1) for x in new][:8]} new size {[round(B[x-a],1) for x in new][:8]}" if new else ""))
    return k+" "+" | ".join(out)
K=["cu_st_"+x for x in "hx_B2_t hx_B2_w hx_B7_w hx_C2_w hx_C4_t hx_C4_w hx_C5_t hx_C5_w hx_C6_w hx_C8_t hx_R11_w hx_R12_t hx_R12_w hx_R13_w hx_R14_t hx_R14_w hx_R4_t hx_R4_w hx_S1_w hx_T14_w hx_T3_t hx_T3_w".split()]
with T(5) as p:
    for r in p.map(one,K): print(r,flush=True)
