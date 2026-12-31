"""motion.py : every repaired portrait shot, frame by frame. Reports freezes, jumps and brightness steps, and saves enlarged hair strips."""
import json,os,sys,subprocess,glob,numpy as np
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image
FF=os.environ["FF"]; H="C:/tmp/n1/cq/lite/hs/"; pre=sys.argv[1]
def one(u):
    k=os.path.basename(os.path.dirname(u)); v=k[-1]; j=json.load(open(u)); d=k[:-2]
    src="C:/tmp/n1/"+(d.replace("cu_st_","cu/st/").replace("br_st_out_","br/st/out/").replace("inv_st_","inv/st/"))+f"/{v}.mp4"
    if not os.path.exists(src): return f"NOFILE {k} {src}"
    w,h=(320,180) if v=="w" else (180,320); L=[]
    for a,b in j["mid"]:
        r=subprocess.run([FF,"-v","error","-ss",f"{a/24-.001:.4f}","-i",src,"-frames:v",str(b-a),"-vf",f"scale={w}:{h}","-pix_fmt","gray","-f","rawvideo","-"],capture_output=True).stdout
        x=np.frombuffer(r,np.uint8).reshape(-1,h,w).astype(float); y=x[:,int(h*.13):int(h*.6)]
        q=np.abs(np.diff(y,axis=0)).mean((1,2)); m=y.mean((1,2)); md=np.median(q)
        L.append(f"{len(x)}/{b-a} still {int((q<.01).sum())} jumps {[int(i)+a for i in np.flatnonzero(q>max(6*md,4))]} light {np.abs(np.diff(m)).max():.1f}")
    return k+" "+" | ".join(L)
U=sorted(glob.glob(H+pre+"*/undo.json"))
with T(5) as p:
    for r in p.map(one,U): print(r,flush=True)
