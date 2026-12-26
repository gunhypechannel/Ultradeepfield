import sys,glob
from PIL import Image
p=sys.argv[1]; B=sys.argv[2:]; T=p=="t_"; w,h=(118,210) if T else (208,117); s=Image.new("RGB",(9*w,h*len(B)))
for r,b in enumerate(B):
    c=0
    for x in "abc":
        for f in sorted(glob.glob(f"C:/tmp/n1/csf/{p}{b}_{x}/d*.jpg"))[:3]: s.paste(Image.open(f).resize((w-2,h-2)),(c*w,r*h)); c+=1
        c=c if c%3==0 else c+3-c%3
s.save("C:/tmp/n1/st/cs"+p+".jpg",quality=90)
