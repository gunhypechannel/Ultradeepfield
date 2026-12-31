import json,subprocess,sys,os,time,shutil
from concurrent.futures import ThreadPoolExecutor as P
B="C:/tmp/n1/cq/lite/"; T=json.load(open(B+"todo.json")); own=sys.argv[1]; J=[(o,v) for o in T if o.startswith(own) for v in "tw"]
def go(j):
    o,v=j; w=B+f"hs/{o.replace('/','_')}_{v}/"
    if os.path.exists(w+"undo.json"): return
    if shutil.disk_usage("C:/").free<6e9: print("LOW DISK, skipped",o,v,flush=True); return
    t=time.time(); r=subprocess.run([sys.executable,B+"splice.py",o,v],capture_output=True,text=True,encoding="utf8"); print((r.stdout.strip() or "")+("" if r.returncode==0 else f"\nFAILED {o} {v}: {r.stderr[-400:]}"),f"{time.time()-t:.0f}s",flush=True)
with P(2) as p: list(p.map(go,J))
print("END")
