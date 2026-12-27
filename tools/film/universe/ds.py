import sys,glob; from PIL import Image,ImageDraw
out,src,cols,cw=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); T=[]
for k in sys.argv[5:]:
    for f in sorted(glob.glob(f"{src}/{k}/*.jpg")): m=Image.open(f); m=m.resize((cw,int(cw*m.size[1]/m.size[0]))); ImageDraw.Draw(m).text((5,3),k,fill=(255,255,0)); T.append(m)
h=T[0].size[1]; S=Image.new("RGB",(cols*cw,h*-(-len(T)//cols)))
for i,m in enumerate(T): S.paste(m,(i%cols*cw,i//cols*h))
S.save(out,quality=88)
