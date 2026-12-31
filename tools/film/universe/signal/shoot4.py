# shoot4.py OUT WxH shot=all|0,1.. : film 004's new shots on the film stage, without touching that set's files
import sys,os
B="C:/tmp/n1/"; d=B+"cu/st"; out,wh=sys.argv[1:3]; SEL=dict(a.split("=") for a in sys.argv[3:]); X=B+f"f004/d5_{os.getpid()}.js"
open(X,"w",encoding="utf-8").write(open(d+"/d5.js",encoding="utf-8").read()+"\n"+open(B+"f004/s4.js",encoding="utf-8").read())
s=open(d+"/shoot.py",encoding="utf-8").read()
a='p=p.split("?")[0]'; assert a in s; s=s.replace(a,a+'\n        if p in XM: return XM[p]',1)
a="L=[int((n-1)*(j+.5)/DRY) for j in range(DRY)] if DRY else range(n)"; assert a in s; s=s.replace(a,"L=range(n) if SEL[k]=='all' else [int(float(x)*24) for x in SEL[k].split(',')]",1)
s=s.replace('PAUSE=D+"PAUSE"','PAUSE=D+"NOPAUSE"',1); XM={"/d5.js":X}
os.environ["WH"]=wh; os.chdir(d); sys.argv=["shoot.py",out,*SEL]
try: exec(compile(s,"shoot.py","exec"),{"__name__":"__main__","XM":XM,"SEL":SEL,"__file__":"shoot.py"})
finally: os.remove(X)
