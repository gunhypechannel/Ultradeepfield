import subprocess,sys,json,os
B="C:/tmp/n1/"; use=json.load(open(B+"cq/lite/faces.json")); R=[]
code="import json,sys;sys.argv=['x','S1','x'];import edit as e;D=dict(S1=e.S1,S2=e.S2,C1=e.C1,C2=e.C2,C3=e.C3,C4=e.C4,C5=e.C5,**e.BR,**e.NEWF);print('@@'+json.dumps({k:[v['P'],v['end']] for k,v in D.items()}))"
seen={}
for d in("cu/st","br/st","cu/inv","cu/iv","inv/st"):
    r=subprocess.run([sys.executable,"-c",code],cwd=B+d,capture_output=True,text=True,encoding="utf8"); o=[l for l in r.stdout.splitlines() if l.startswith("@@")]
    if not o: print(d,"ERR",r.stderr[-300:]); continue
    D=json.loads(o[0][2:]); U=use.get(d,use["cu/inv"])
    for k,(P,e) in D.items():
        f=[(a,s[0],round(P[i+1][1]-s[1],2)) for i,s in enumerate(P) if s[0] in U for a in[s[1]]]
        outs=[p for p in(f"{d}/hx_{k}",f"{d}/out_{k}",f"{d}/out/{k}") if os.path.exists(B+p+"/w.mp4")]
        if outs: seen.setdefault(outs[0],(d,k,f)); 
for o,(d,k,f) in seen.items(): print(o,"NONE" if not f else f)
json.dump({o:v for o,v in seen.items() if v[2]},open(B+"cq/lite/todo.json","w")); n=sum(len(v[2]) for v in seen.values()); print(len(seen),"films,",sum(bool(v[2]) for v in seen.values()),"with faces,",n,"shots")
