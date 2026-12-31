"""pack.py : phone-sized copies (720x1280, under 29 MB) of every phone film that is final; loops until the hair repairs end. Reads the big films only."""
import os,json,subprocess,time,shutil,sys,glob
B="C:/tmp/n1/"; SRC="C:/Users/Feare/Desktop/UDF YouTube uploads/YouTube upload order (all films)/Phone versions/"; OUT="C:/Users/Feare/Desktop/UDF phone films/"; W=B+"cq/pp/"; FF=os.environ["FF"]; ST=W+"state.json"
HOLD={59,60,61,62,63,64,65,66,67,69,70,71,72,73,74,76,77,78,79,80,82,89,92,93}   # Bearers films being remade
st=json.load(open(ST)) if os.path.exists(ST) else {}
def pending():
    """sizes of phone films whose hair repair has not been placed yet"""
    T=json.load(open(B+"cq/lite/todo.json")); return {os.path.getsize(B+o+"/t.mp4"):o for o in T if os.path.exists(B+o+"/t.mp4") and not os.path.exists(B+f"cq/lite/hs/{o.replace('/','_')}_t/undo.json")}
def dur(f): return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
def one(n):
    f=SRC+n; s=os.stat(f); k=[s.st_size,int(s.st_mtime)]; o=OUT+n.replace(" (phone)","")
    if st.get(n)==k and os.path.exists(o): return 0
    if time.time()-s.st_mtime<60: return 0      # just written: next round
    d=dur(f); a=128; v=min(4000,int(28.0e6*8/d/1000-a)); t=W+"t.mp4"; X=["-map","0:v:0","-vf","scale=720:1280:flags=lanczos","-c:v","libx264","-preset","medium","-threads","6","-b:v",f"{v}k","-maxrate",f"{v*2}k","-bufsize",f"{v*3}k","-pix_fmt","yuv420p","-passlogfile",W+"p"]
    P=dict(creationflags=subprocess.BELOW_NORMAL_PRIORITY_CLASS,check=True)
    subprocess.run([FF,"-v","fatal","-y","-i",f,*X,"-pass","1","-an","-f","null","-"],**P)
    subprocess.run([FF,"-v","fatal","-y","-i",f,*X,"-map","0:a:0","-pass","2","-c:a","aac","-b:a",f"{a}k","-movflags","+faststart",t],**P)
    z=os.path.getsize(t); d2=dur(t); assert z<30e6 and abs(d-d2)<.3,(n,z,d,d2)
    s2=os.stat(f)
    if [s2.st_size,int(s2.st_mtime)]!=k: return 0     # replaced meanwhile: do it again
    shutil.move(t,o); st[n]=k; json.dump(st,open(ST,"w")); print("OK",n,f"{z/1e6:.1f} MB {v}k",flush=True); return 1
while 1:
    p=pending(); L=sorted(x for x in os.listdir(SRC) if x.endswith(".mp4")); did=0; wait=[]
    for n in L:
        if int(n[:3]) in HOLD: continue
        if os.path.getsize(SRC+n) in pending(): wait.append(n[:3]); continue
        if shutil.disk_usage("C:/").free<8e9: print("LOW DISK, waiting",flush=True); time.sleep(300); continue
        try: did+=one(n)
        except (AssertionError,subprocess.CalledProcessError,PermissionError) as e: print("BAD",n,e,flush=True)
    print("round",len(st),"packed | waiting for hair:",",".join(wait),flush=True)
    if not wait and not did: break
    if not did: time.sleep(120)
print("END",len(st))
