import sys, glob, os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
from cmd_seg import mask
D=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'docs', 'avatars')
os.makedirs(D+'/full/t', exist_ok=True)
def fig(im):
    m = np.asarray(mask(im)).astype(np.float32)/255
    lab,n = ndimage.label(m>.5)
    if n>1:
        sz = ndimage.sum(np.ones_like(lab), lab, range(1,n+1)); keep = np.zeros_like(m,bool)
        for i,s in enumerate(sz):
            if s > sz.max()*.02: keep |= lab==i+1   # keep floating artifacts too (the Oracle's), drop specks
        m = m*ndimage.binary_dilation(keep, iterations=4)
    return m
def cut(src, name, portrait=True):
    im = Image.open(src).convert('RGB'); m = fig(im); H,W = m.shape
    ys,xs = np.where(m>.5); y0,y1,x0,x1 = max(0,ys.min()-12),min(H,ys.max()+8),max(0,xs.min()-12),min(W,xs.max()+12)
    rgba = np.dstack([np.asarray(im),(m*255).astype(np.uint8)])[y0:y1,x0:x1]
    I = Image.fromarray(rgba,'RGBA'); s=1400/I.height; I=I.resize((round(I.width*s),1400),Image.LANCZOS)
    I.save(f'{D}/full/{name}.webp',quality=86,method=6)
    t = I.resize((round(I.width*260/1400),260),Image.LANCZOS); t.save(f'{D}/full/t/{name}.webp',quality=82,method=6)
    if portrait:
        # head square: centred on the head column at the top of the figure
        mm = m[y0:y1,x0:x1]; hh = y1-y0; top = int(np.argmax((mm>.5).any(1)))
        band = mm[top:top+int(hh*.07)]>.5; cx = int(np.mean(np.where(band)[1])) if band.any() else mm.shape[1]//2
        side = int(hh*.26); sx = cx - side//2; sy = max(0, top - int(side*.08))
        crop = Image.fromarray(np.asarray(im)[y0:y1,x0:x1]).crop((sx,sy,sx+side,sy+side)).resize((512,512),Image.LANCZOS)
        crop.save(f'{D}/{name}.webp',quality=86,method=6)
    return I
if __name__=='__main__':
    for f in sorted(glob.glob((sys.argv[1] if len(sys.argv) > 1 else 'udf-cmd') + '/*.png')):
        n = 'o_'+os.path.basename(f)[:-4]; I = cut(f,n); print(n, I.size)
    for n in ['admiral','pilot','marine','spy','warlord','mystic','cyborg','android']:
        for k in [n, n+'_p2']:
            I = Image.open(f'{D}/full/{k}.webp'); I.resize((round(I.width*260/1400),260),Image.LANCZOS).save(f'{D}/full/t/{k}.webp',quality=82,method=6)
