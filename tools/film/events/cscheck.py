import sys,subprocess,glob
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]; B=sys.argv[1:]; H=230
def fr(a):
    b,o,t=a; w=H*16//9//2*2 if o=="h" else H*9//16//2*2; r=subprocess.run([FF,"-v","error","-ss",str(t),"-i",f"C:/tmp/n1/csout/{b}-{o}.mp4","-frames:v","1","-vf",f"scale={w}:{H}","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout; return Image.frombytes("RGB",(w,H),r)
P=[(b,o,t) for b in B for o,ts in(("h",(2,4.6,7.4,9)),("v",(1.6,2.8,4.6,6.6,7.6,9))) for t in ts]
with ThreadPoolExecutor(6) as p: I=list(p.map(fr,P))
W=sum(i.width for i in I[:10]); s=Image.new("RGB",(W,H*len(B)))
for r in range(len(B)):
    x=0
    for i in I[r*10:r*10+10]: s.paste(i,(x,r*H)); x+=i.width
s.save("C:/tmp/n1/st/csc.jpg",quality=88)
for b in B:
    for o in "hv":
        r=subprocess.run([FF,"-hide_banner","-nostats","-i",f"C:/tmp/n1/csout/{b}-{o}.mp4","-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr; L=[" ".join(l.split()) for l in r.splitlines()]; print(b,o,[l for l in L if l.startswith("Duration")][0][:21],[l for l in L if l.startswith("I:")][-1],[l for l in L if l.startswith("Peak:")][-1],"errors",r.lower().count("error"))
