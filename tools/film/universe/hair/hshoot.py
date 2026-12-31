# hshoot.py DIR new|old OUT WxH shot=all|0,1,2 ... : film portrait shots of a film set without touching that set's own files
import sys,os,re,runpy,shutil,subprocess
B="C:/tmp/n1/"; d,mode,out,wh=sys.argv[1:5]; SEL=dict(a.split("=") for a in sys.argv[5:]); h14=all(k[:3] in("t14","r14","hcz") for k in SEL); sb=d+("/h14" if h14 else ""); X=B+"cq/lite/fx/"+sb.replace("/","_")+"/"
if not os.path.exists(X+"ok"):
    os.makedirs(X+"im",exist_ok=True)
    for f in("shots.js","stage.html"):
        p=f"{B}{sb}/{f}"; p=p if os.path.exists(p) else f"{B}{d}/{f}"; shutil.copyfile(p+".before_hair" if os.path.exists(p+".before_hair") else p,X+f); shutil.copyfile(X+f,X+"old_"+f)
    subprocess.run([sys.executable,B+"cq/lite/facefix.py",X.rstrip("/")],check=True,stdout=subprocess.DEVNULL); open(X+"ok","w").write("1")
s=open(f"{B}{d}/shoot.py",encoding="utf-8").read()
s=s.replace('p=p.split("?")[0]','p=p.split("?")[0]\n        if p in XM: return XM[p]',1).replace("L=[int((n-1)*(j+.5)/DRY) for j in range(DRY)] if DRY else range(n)","L=range(n) if SEL[k]=='all' else sorted({max(0,min(n-1,int(x))) for x in SEL[k].split(',')})",1)
s=s.replace('PAUSE=D+"PAUSE"','PAUSE=D+"NOPAUSE"',1)   # that file belongs to the other session's own queue
o="old_" if mode=="old" else ""; XM={"/":X+o+"stage.html","/shots.js":X+o+"shots.js",**{f"/im/{n}{e}":B+"cq/lite/im2/"+n+e for n in("hale","varn1") for e in("_a.jpg","_w.png")}}
os.environ["WH"]=wh; os.chdir(B+d); sys.argv=["shoot.py",out,*SEL]; exec(compile(s,"shoot.py","exec"),{"__name__":"__main__","XM":XM,"SEL":SEL,"__file__":"shoot.py"})
