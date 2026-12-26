"""cut.py : builds the announcement trailer (picture) from cut list; writes edl.json for the sound"""
import subprocess,glob,json,os,sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]
R="C:/tmp/n1/"; O=R+"seg/"; os.makedirs(O,exist_ok=True); BAR=8.75/4; FPS=25
# id, source, start in source (s), length: seconds, or bars as a string, text, gameplay label, style
E=[("hole","f:hole",0,6.4,"LOOK DEEPER",0,"soft"),("ring","c:ring3",.6,4.6,"ANCIENT WORLDS WAKE",0,""),("open","f:open",0,5.4,"",0,"out"),("blk1","black",0,.6,"",0,""),
("flag","c:a",.3,"2","COMMAND YOUR FLEET",0,""),("base","g:base",.2,"1","BUILD YOUR EMPIRE",1,""),("gal","g:gal",0,"1.5","EXPLORE THE GALAXY",1,""),("fleet","f:fleet",.6,"1","",0,""),("fac","c:b",.3,"1.5","CHOOSE YOUR FACTION",0,""),("battle","c:battle",.75,"2","GO TO WAR",0,""),
("kraken","f:kraken",0,"1.5","THE KRAKEN",0,"name"),("leviathan","f:leviathan",0,"1.5","THE LEVIATHAN",0,"name"),("warden","f:warden",.8,"1","VOID WARDEN",0,"name"),("matriarch","f:matriarch",.8,"1","BROOD MATRIARCH",0,"name"),("colossus","f:colossus",.6,"1","SHARD COLOSSUS",0,"name"),("tyrant","f:tyrant",.6,"1","IRON TYRANT",0,"name"),
("ovl","c:c2",0,"2","PYRAMID OVERLORD",0,"name"),("govl","g:batovl",.4,"1","",1,""),("dev","c:d2",0,"2","ORBITAL DEVOURER",0,"name"),("gdev","g:batdev",.4,"1","",1,""),("wyrm","f:wyrm",0,"2","EVENT HORIZON WYRM",0,"name"),("bosses","c:bossh2",.8,"2","FIGHT TOGETHER",0,""),("win","c:winh",.6,"2","WIN TOGETHER",0,"out"),
("blk2","black",0,1.0,"",0,""),("omega","f:omega",0,8.4,"THE OMEGA CUBE IS AWAKE",0,"late"),("blk3","black",0,.36,"",0,""),("title","c:ring",0,6.0,"ULTRA|DEEP FIELD",0,"title")]
t=0;ED=[];fr=lambda x:round(x*FPS)
for e in E:
    d=float(e[3])*(BAR if isinstance(e[3],str) else 1); a=fr(t); t+=d; ED.append(dict(id=e[0],a=a/FPS,n=fr(t)-a))
json.dump(ED,open(R+"edl.json","w"))
def F(z):
    f=ImageFont.truetype(R+"dl/clips/ox.ttf",z); f.set_variation_by_axes([700]); return f
def spaced(d,xy,txt,f,tr,fill):
    w=sum(d.textlength(c,font=f)+tr for c in txt)-tr; x=xy[0]-w/2
    for c in txt: d.text((x,xy[1]),c,font=f,fill=fill,anchor="lm"); x+=d.textlength(c,font=f)+tr
def text(i,txt,g,st):
    im=Image.new("RGBA",(1920,1080),(0,0,0,0)); d=ImageDraw.Draw(im)
    if st=="title":
        a,b=txt.split("|"); L=[((960,500),a,F(92),16),((960,596),b,F(62),8)]
    elif st=="name": L=[((960,930),txt,F(60),20)]
    else: L=[((960,900),txt,F(66),16)] if txt else []
    if L:
        s=Image.new("RGBA",im.size,(0,0,0,0)); q=ImageDraw.Draw(s)
        for l in L: spaced(q,*l,(0,0,0,235))
        im.alpha_composite(s.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(s.filter(ImageFilter.GaussianBlur(4)))
        for l in L: spaced(d,*l,(240,245,255,255))
        if st=="name": w=min(620,sum(d.textlength(c,font=F(60))+20 for c in txt)); d.line((960-w/2,975,960+w/2,975),fill=(240,245,255,150),width=2)
    im.save(O+i+".png")
    if g:
        im=Image.new("RGBA",(1920,1080),(0,0,0,0)); d=ImageDraw.Draw(im); Y=66 if i=="base" else 0; d.rounded_rectangle((1652,196+Y,1860,236+Y),6,fill=(0,0,0,150)); d.text((1756,216+Y),"GAMEPLAY",font=F(24),fill=(225,235,250,235),anchor="mm"); im.save(O+i+"_g.png")
def seg(k):
    i,src,s0,_,txt,g,st=E[k]; n=ED[k]["n"]; D=n/FPS; text(i,txt,g,st); K=src[:2]; nm=src[2:]
    if src=="black": inp=["-f","lavfi","-i",f"color=black:s=1920x1080:r=25"]
    elif K=="f:" or K=="g:": inp=["-framerate","25","-start_number",str(fr(s0)),"-i",R+("gpf/" if K=="f:" else "gpw/")+nm+"/%04d.jpg"]
    else: inp=["-ss",str(s0),"-i",R+"dl/clips/"+nm+".mp4"]
    v="fps=25,"+("scale=1920:1920:flags=lanczos,crop=1920:1080,eq=brightness=-0.05" if st=="title" else "scale=1920:1080:flags=lanczos"+(":in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709" if K in("f:","g:") else ""))+",format=yuv420p,setsar=1"
    if K=="f:": v+=",eq=contrast=1.06:saturation=.94,vignette=PI/5"
    if K=="c:" and st!="title": v+=",eq=contrast=1.04"
    if i=="hole": v+=",fade=in:st=0:d=2.2"
    if i=="omega": v+=",fade=in:st=0:d=2.6"
    if i=="title": v+=f",fade=in:st=0:d=0.3,fade=out:st={D-1.1}:d=1.1"
    if i=="win": v+=f",fade=out:st={D-.5}:d=0.5"
    v+=",noise=alls=3:allf=t"
    fc=f"[0:v]{v}[v]"; last="v"; j=1
    if txt:
        inp+=["-loop","1","-framerate","25","-t",str(D),"-i",O+i+".png"]
        a,b=((1.6,.8) if st=="soft" else (4.2,.9) if st=="late" else (1.5,.8) if st=="title" else (.12,.22) if st=="name" else (.35,.4)); z=.35 if st in("name","") else .6
        fc+=f";[{j}:v]format=rgba,fade=in:st={a}:d={b}:alpha=1"+("" if st in("title","late") else f",fade=out:st={D-z-.12}:d={z}:alpha=1")+f"[t];[{last}][t]overlay=shortest=0"+(":x=0:y=0" )+"[w]"; last="w"; j+=1
    if g: inp+=["-loop","1","-framerate","25","-t",str(D),"-i",O+i+"_g.png"]; fc+=f";[{last}][{j}:v]overlay[x]"; last="x"
    r=subprocess.run([FF,"-v","error","-y",*inp,"-filter_complex",fc,"-map",f"[{last}]","-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-frames:v",str(n),"-c:v","libx264","-preset","faster","-crf","15","-threads","4","-pix_fmt","yuv420p","-video_track_timescale","12800",O+i+".mp4"],capture_output=True,text=True)
    return i,n,r.stderr[:300]
only=sys.argv[1:]
with ThreadPoolExecutor(4) as p:
    for r in p.map(seg,[k for k in range(len(E)) if not only or E[k][0] in only]):
        if r[2]: print(r)
open(O+"l.txt","w").write("".join(f"file '{e[0]}.mp4'\n" for e in E))
r=subprocess.run([FF,"-v","error","-y","-f","concat","-safe","0","-i",O+"l.txt","-c","copy",R+"pic.mp4"],capture_output=True,text=True); print(r.stderr[:300]); print("total",round(t,2),[ (e["id"],round(e["a"],2)) for e in ED])
