import sys, numpy as np
from PIL import Image, ImageFilter
from cmd_seg import mask
from scipy import ndimage
def cut(src, centers, names, out, prefix=''):
    im = Image.open(src).convert('RGB'); W,H = im.size
    m = np.asarray(Image.open(src.replace('l','m'))).astype(np.float32)/255
    col = (m[60:H-60] > .5).sum(0)
    bounds = [0] + [a + int(np.argmin(col[a:b])) for a,b in zip(centers, centers[1:])] + [W]
    res = []
    for i,n in enumerate(names):
        x0,x1 = bounds[i], bounds[i+1]; pad = 24
        cx0, cx1 = max(0,x0-pad), min(W,x1+pad)
        crop = im.crop((cx0,0,cx1,H))
        mm = np.asarray(mask(crop)).astype(np.float32)/255   # sharper mask on the crop itself
        # forbid the neighbours: outside this figure's slice
        xs = np.arange(cx0,cx1); keep = ((xs>=x0)&(xs<x1)).astype(np.float32)
        mm = mm*keep[None,:]
        lab,nl = ndimage.label(mm>.5); 
        if nl>1:
            sizes = ndimage.sum(np.ones_like(lab), lab, range(1,nl+1)); big = 1+int(np.argmax(sizes))
            grow = ndimage.binary_dilation(lab==big, iterations=6); mm = mm*grow
        ys,xs2 = np.where(mm>.5); y0,y1,a0,a1 = ys.min(),ys.max(),xs2.min(),xs2.max()
        y0=max(0,y0-10); y1=min(H,y1+6); a0=max(0,a0-10); a1=min(cx1-cx0,a1+10)
        rgba = np.dstack([np.asarray(crop), (np.clip(mm,0,1)*255).astype(np.uint8)])[y0:y1,a0:a1]
        I = Image.fromarray(rgba,'RGBA'); s = 1400/I.height
        I = I.resize((round(I.width*s),1400), Image.LANCZOS)
        rgb = I.convert('RGB').filter(ImageFilter.UnsharpMask(2,60,2)); I = Image.merge('RGBA',(*rgb.split(),I.split()[3]))
        I.save(f'{out}/{prefix}{n}.png'); res.append(I); print(n, I.size)
    return res
