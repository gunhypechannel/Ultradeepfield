# every filmed shot that uses face(): which code file, which film, are its frames still on disk
import re,glob,os,json
B="C:/tmp/n1/"; use={}
for d in("cu/st","br/st","cu/inv","cu/iv","inv/st"):
    for f in glob.glob(B+d+"/*.js"):
        if re.search(r"before|bak|gamemodels|_a\.js|_9|_fx|_s12|gboss|keep",os.path.basename(f)): continue
        s=open(f,encoding="utf-8",errors="ignore").read()
        for m in re.finditer(r"fc\('(\w+)','(hale|varn1)',(\d+)",s): use.setdefault(d,{})[m[1]]=(m[2],int(m[3]),os.path.basename(f))
        for m in re.finditer(r"SH\.(\w+)=\(F,S\)=>\{?[^\n]{0,60}?face\(F,S,'(\w+)',(\d+)",s): use.setdefault(d,{})[m[1]]=(m[2],int(m[3]),os.path.basename(f))
for d,u in use.items(): print(d,len(u),{k:(v[0][:2],v[1],v[2]) for k,v in u.items()})
json.dump(use,open(B+"cq/lite/faces.json","w"))
