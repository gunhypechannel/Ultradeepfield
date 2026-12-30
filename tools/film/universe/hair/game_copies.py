"""enc.py : the repaired films packed for the game's film site, each no bigger than the file it replaces (the site is at 989 of 1000 MB)"""
import subprocess,os,json
FF=os.environ["FF"]; H="C:/tmp/n1/cu/st/hx_"; R="C:/home/claude/udf-media"; O="C:/tmp/n1/cq/swap/"
Z={l.split("\t")[1]:int(l.split()[3]) for l in subprocess.run(["git","ls-tree","-r","-l","origin/main","films"],cwd=R,capture_output=True,text=True).stdout.splitlines()}
J=[("sf_s1r","S1"),("sf_s2t","S2"),("sf_b6","B6"),("sf_b7","B7")]+[(f"ch{i}",f"C{i}") for i in range(11)]
L=[(a+s,b,v) for a,b in J for s,v in(("","t"),("_w","w")) if f"films/{a+s}.mp4" in Z]; print(len(L),"files")
P=dict(creationflags=subprocess.BELOW_NORMAL_PRIORITY_CLASS,check=True)
D=lambda f:float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
for a,b,v in L:
    s=f"{H}{b}/{v}.mp4"; o=O+a+".mp4"; m=Z[f"films/{a}.mp4"]
    assert os.path.exists(f"C:/tmp/n1/cq/lite/hs/cu_st_hx_{b}_{v}/undo.json"),(b,v)
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(s): continue
    d=D(s); k=int(m*8*.985/d/1000-96)
    X=["-vf","hqdn3d=4:3:7:7,scale="+("720:1280" if v=="t" else "1280:720")+":flags=lanczos","-c:v","libx264","-preset","slower","-aq-mode","3","-g","120","-threads","6","-b:v",f"{k}k","-maxrate",f"{k*3}k","-bufsize",f"{k*5}k","-pix_fmt","yuv420p","-passlogfile",O+"p"]
    subprocess.run([FF,"-v","fatal","-y","-i",s,"-map","0:v:0",*X,"-pass","1","-an","-f","null","-"],**P)
    subprocess.run([FF,"-v","fatal","-y","-i",s,"-map","0:v:0","-map","0:a:0",*X,"-pass","2","-c:a","aac","-b:a","96k","-ar","48000","-movflags","+faststart",O+"x.mp4"],**P)
    z=os.path.getsize(O+"x.mp4"); d2=D(O+"x.mp4"); good=z<=m and abs(d-d2)<.3; print("OK" if good else "BAD",a,b,v,f"{z/1e6:.1f} of {m/1e6:.1f} MB, {k}k, {d2:.1f}s",flush=True)
    if good: os.replace(O+"x.mp4",o)
print("END")
