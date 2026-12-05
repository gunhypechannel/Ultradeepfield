# x4 Real-ESRGAN (SRVGG compact) via onnxruntime, tiled; cached
import numpy as np, onnxruntime as ort, os, sys, hashlib
from PIL import Image
_S=None
def sess():
    global _S
    if _S is None: _S=ort.InferenceSession('/tmp/esr/srvgg.onnx',providers=['CPUExecutionProvider'])
    return _S
def upscale(img, tile=160, pad=10):
    S=sess(); inn=S.get_inputs()[0].name
    x=np.asarray(img.convert('RGB'),np.float32).transpose(2,0,1)/255.; C,H,W=x.shape; out=np.zeros((3,H*4,W*4),np.float32)
    for y0 in range(0,H,tile):
        for x0 in range(0,W,tile):
            ya,yb=max(0,y0-pad),min(H,y0+tile+pad); xa,xb=max(0,x0-pad),min(W,x0+tile+pad)
            o=S.run(None,{inn:x[None,:,ya:yb,xa:xb]})[0][0]
            ty,tx=y0-ya,x0-xa; h=min(tile,H-y0); w=min(tile,W-x0)
            out[:,y0*4:(y0+h)*4,x0*4:(x0+w)*4]=o[:,ty*4:(ty+h)*4,tx*4:(tx+w)*4]
    return Image.fromarray((np.clip(out,0,1).transpose(1,2,0)*255+.5).astype(np.uint8))
def cached(path, minh=1920):
    """the art at path, upscaled x4 (then halved) when it is smaller than minh, cached in /tmp/sf/up"""
    os.makedirs('/tmp/sf/up',exist_ok=True); k=hashlib.md5(path.encode()).hexdigest()[:10]; c=f'/tmp/sf/up/{k}.png'
    if os.path.exists(c): return Image.open(c).convert('RGB')
    im=Image.open(path).convert('RGB')
    if max(im.size)<minh:
        im=upscale(im)
        if max(im.size)>minh*1.6: im=im.resize((im.size[0]//2,im.size[1]//2),Image.LANCZOS)
    im.save(c); return im
if __name__=='__main__':
    import time;t=time.time();im=cached(sys.argv[1]);print(im.size,round(time.time()-t,1))
