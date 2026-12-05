import sys
from PIL import Image,ImageDraw
n=sys.argv[1]; idx=list(range(0,4200,175))
ims=[Image.open(f'/tmp/sf/c/{n}/%05d.jpg'%i).resize((160,284)) for i in idx]
S=Image.new('RGB',(160*12,300*2));d=ImageDraw.Draw(S)
for k,im in enumerate(ims):x,y=(k%12)*160,(k//12)*300;S.paste(im,(x,y));d.text((x+3,y+286),str(idx[k]),fill=(255,255,0))
S.save(f'/tmp/sf/cs_{n}.jpg',quality=80)
