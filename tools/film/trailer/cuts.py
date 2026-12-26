"""cut.py : builds the announcement trailer (picture) from cut list; writes edl.json for the sound"""
import subprocess,glob,json,os,sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FF=glob.glob("C:/Users/Feare/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin/ffmpeg.exe")[0]
R="C:/tmp/n1/"; O=R+"seg/"; os.makedirs(O,exist_ok=True); BAR=8.75/4; FPS=25
# id, source, start in source (s), length: seconds, or bars as a string, text, gameplay label, style
V=sys.argv.pop(1); TA=V[0]=="t"; VW,VH=(1080,1920) if TA else (1920,1080)
K1=("blk1","black",0,.36,"",0,"")
EE={"60":[("hole","f:hole",.6,3.6,"LOOK DEEPER",0,"soft"),("ring","c:ring3",1.8,3.4,"",0,""),("open","f:open",1.4,2.6,"",0,"out"),("blk1","black",0,.4,"",0,""),
 ("flag","c:a",.3,"1","COMMAND YOUR FLEET",0,""),("base","g:base",.2,"1","",1,""),("fleet","f:fleet",.6,"1","",0,""),("fac","c:b",.3,"1","CHOOSE YOUR FACTION",0,""),("battle","c:battle_s",.04,"3","GO TO WAR",0,""),
 ("kraken","f:kraken",.2,"1","THE KRAKEN",0,"name"),("leviathan","f:leviathan",0,"1","THE LEVIATHAN",0,"name"),("matriarch","f:matriarch",.8,"1","BROOD MATRIARCH",0,"name"),("tyrant","f:tyrant",.3,"1","IRON TYRANT",0,"name"),
 ("ovl","c:c2",0,"2","PYRAMID OVERLORD",0,"name"),("govl","g:batovl",.4,"1","",1,""),("dev","c:d2",0,"2","ORBITAL DEVOURER",0,"name"),("wyrm","f:wyrm",0,"1","EVENT HORIZON WYRM",0,"name"),("bosses","c:bossh2",.8,"1.5","FIGHT TOGETHER",0,""),("win","c:winh",.6,"1.5","",0,"out"),
 ("blk2","black",0,1.0,"",0,""),("title","c:ring",0,5.25,"ULTRA|DEEP FIELD",0,"title")],
"30":[("ring","c:ring3",2.8,2.4,"",0,""),("open","f:open",2.4,1.5,"",0,"out"),("blk1","black",0,.3,"",0,""),
 ("flag","c:a",.3,"1","COMMAND YOUR FLEET",0,""),("fac","c:b",.3,"1","CHOOSE YOUR FACTION",0,""),("battle","c:battle",.75,"2","GO TO WAR",0,""),("kraken","f:kraken",.2,"1","THE KRAKEN",0,"name"),("leviathan","f:leviathan",0,".5","",0,""),("tyrant","f:tyrant",.6,".5","",0,""),
 ("govl","g:batovl",.4,"1","",1,""),("dev","c:d2",.6,"1","ORBITAL DEVOURER",0,"name"),("bosses","c:bossh2",.8,"1","FIGHT TOGETHER",0,""),("win","c:winh",.6,"1","",0,"out"),("blk2","black",0,.5,"",0,""),("title","c:ring",.6,3.44,"ULTRA|DEEP FIELD",0,"title")],
"15":[K1,("flag","c:a",.6,".5","",0,""),("battle","c:battle",2.55,"1","GO TO WAR",0,""),("kraken","f:kraken",.2,"1","THE KRAKEN",0,"name"),("ovl","c:c2",.8,".5","",0,""),("dev","c:d2",1.2,".5","",0,""),("wyrm","f:wyrm",1,".5","",0,""),("bosses","c:bossh2",.8,"1","FIGHT TOGETHER",0,"out"),("blk2","black",0,.3,"",0,""),("title","c:ring",.6,3.4,"ULTRA|DEEP FIELD",0,"title")],
"t30":[("open","f:t_open",1.0,3.9,"",0,"out"),("blk1","black",0,.3,"",0,""),("flag","x:a",.3,"1","COMMAND YOUR FLEET",0,""),("fac","c:solar",.4,".5","CHOOSE YOUR FACTION",0,"hold"),("fac2","c:verdant",.4,".5","CHOOSE YOUR FACTION",0,"hold"),("battle","x:battle",.75,"2","GO TO WAR",0,""),
 ("kraken","f:t_kraken",.2,"1","THE KRAKEN",0,"name"),("leviathan","f:t_leviathan",0,".5","",0,""),("tyrant","f:t_tyrant",1.0,".5","",0,""),("govl","p:Lbatovl",4.28,"1","",1,""),("dev","p:Lbatdev",5.12,"1","",1,""),("bosses","c:bossv2",.8,"1","FIGHT TOGETHER",0,""),("win","x:winh",.6,"1","",0,"out"),("blk2","black",0,.5,"",0,""),("title","c:ring",.6,3.44,"ULTRA|DEEP FIELD",0,"title")]}
E=EE[V]; O=R+"seg"+V+"/"; os.makedirs(O,exist_ok=True)
t=0;ED=[];fr=lambda x:round(x*FPS)
for e in E:
    d=float(e[3])*(BAR if isinstance(e[3],str) else 1); a=fr(t); t+=d; ED.append(dict(id=e[0],a=a/FPS,n=fr(t)-a))
json.dump(ED,open(R+"edl"+V+".json","w"))
def F(z):
    f=ImageFont.truetype(R+"dl/clips/ox.ttf",z); f.set_variation_by_axes([700]); return f
def spaced(d,xy,txt,f,tr,fill):
    w=sum(d.textlength(c,font=f)+tr for c in txt)-tr; x=xy[0]-w/2
    for c in txt: d.text((x,xy[1]),c,font=f,fill=fill,anchor="lm"); x+=d.textlength(c,font=f)+tr
def text(i,txt,g,st):
    im=Image.new("RGBA",(VW,VH),(0,0,0,0)); d=ImageDraw.Draw(im)
    if st=="title":
        a,b=txt.split("|"); L=[((540,928),a,F(74),13),((540,1004),b,F(50),6)] if TA else [((960,500),a,F(92),16),((960,596),b,F(62),8)]
    elif st=="name": L=[((540,1440),txt,F(56),12)] if TA else [((960,930),txt,F(60),20)]
    else: L=([((540,1420),txt,F(54),8)] if TA else [((960,900),txt,F(66),16)]) if txt else []
    if L:
        s=Image.new("RGBA",im.size,(0,0,0,0)); q=ImageDraw.Draw(s)
        for l in L: spaced(q,*l,(0,0,0,235))
        im.alpha_composite(s.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(s.filter(ImageFilter.GaussianBlur(4)))
        for l in L: spaced(d,*l,(240,245,255,255))
        if st=="name": w=min(620,sum(d.textlength(c,font=F(60))+20 for c in txt)); CX,LY=(540,1486) if TA else (960,975); d.line((CX-w/2,LY,CX+w/2,LY),fill=(240,245,255,150),width=2)
    im.save(O+i+".png")
    if g:
        im=Image.new("RGBA",(VW,VH),(0,0,0,0)); d=ImageDraw.Draw(im); Y=66 if i=="base" else 0; GX=-820 if TA else 0; d.rounded_rectangle((1652+GX,196+Y,1860+GX,236+Y),6,fill=(0,0,0,150)); d.text((1756+GX,216+Y),"GAMEPLAY",font=F(24),fill=(225,235,250,235),anchor="mm"); im.save(O+i+"_g.png")
def seg(k):
    i,src,s0,_,txt,g,st=E[k]; n=ED[k]["n"]; D=n/FPS; text(i,txt,g,st); K=src[:2]; nm=src[2:]
    if src=="black": inp=["-f","lavfi","-i",f"color=black:s={VW}x{VH}:r=25"]
    elif K in("f:","g:","p:"): inp=["-framerate","25","-start_number",str(fr(s0)),"-i",R+{"f:":"gpf/","g:":"gpw/","p:":"gpv/"}[K]+nm+"/%04d.jpg"]
    else: inp=["-ss",str(s0),"-i",R+"dl/clips/"+nm+".mp4"]
    v="fps=25,"+(("scale=1500:1500:flags=lanczos,crop=1080:1500,eq=brightness=-0.05,pad=1080:1920:0:210:black" if TA else "scale=1920:1920:flags=lanczos,crop=1920:1080,eq=brightness=-0.05") if st=="title" else ({"battle":"crop=608:1080:x='min(1200,180+t*250)':y=0,","flag":"crop=608:1080:656:0,","win":"crop=608:1080:x='60+t*90':y=0,"}[i] if K=="x:" else "")+f"scale={VW}:{VH}:flags=lanczos"+(":in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709" if K in("f:","g:","p:") else ""))+",format=yuv420p,setsar=1"
    if K=="f:": v+=",eq=contrast=1.06:saturation=.94,vignette=PI/5"
    if K in("c:","x:") and st!="title": v+=",eq=contrast=1.04"
    if i=="hole": v+=",fade=in:st=0:d=2.2"
    if i=="omega": v+=",fade=in:st=0:d=2.6"
    if i=="title": v+=f",fade=in:st=0:d=0.3,fade=out:st={D-1.1}:d=1.1"
    if i=="win": v+=f",fade=out:st={D-.5}:d=0.5"
    v+=",noise=alls=3:allf=t"
    fc=f"[0:v]{v}[v]"; last="v"; j=1
    if txt:
        inp+=["-loop","1","-framerate","25","-t",str(D),"-i",O+i+".png"]
        a,b=((1.6,.8) if st=="soft" else (4.2,.9) if st=="late" else (1.5,.8) if st=="title" else (.12,.22) if st=="name" else (.35,.4)); a,b=(0,.04) if st=="hold" and i=="fac2" else (.2,.3) if st=="hold" else (a,b); z=.05 if st=="hold" and i=="fac" else .35 if st in("name","") else .6
        fc+=f";[{j}:v]format=rgba,fade=in:st={a}:d={b}:alpha=1"+("" if st in("title","late") else f",fade=out:st={D-z-.12}:d={z}:alpha=1")+f"[t];[{last}][t]overlay=shortest=0"+(":x=0:y=0" )+"[w]"; last="w"; j+=1
    if g: inp+=["-loop","1","-framerate","25","-t",str(D),"-i",O+i+"_g.png"]; fc+=f";[{last}][{j}:v]overlay[x]"; last="x"
    r=subprocess.run([FF,"-v","error","-y",*inp,"-filter_complex",fc,"-map",f"[{last}]","-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-frames:v",str(n),"-c:v","libx264","-preset","faster","-crf","15","-threads","4","-pix_fmt","yuv420p","-video_track_timescale","12800",O+i+".mp4"],capture_output=True,text=True)
    return i,n,r.stderr[:300]
only=sys.argv[1:]
with ThreadPoolExecutor(3) as p:
    for r in p.map(seg,[k for k in range(len(E)) if not only or E[k][0] in only]):
        if r[2]: print(r)
open(O+"l.txt","w").write("".join(f"file '{e[0]}.mp4'\n" for e in E))
r=subprocess.run([FF,"-v","error","-y","-f","concat","-safe","0","-i",O+"l.txt","-c","copy",R+"pic"+V+".mp4"],capture_output=True,text=True); print(r.stderr[:300]); print("total",round(t,2),[ (e["id"],round(e["a"],2)) for e in ED])
