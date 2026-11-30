import sys, numpy as np, onnxruntime as ort
from PIL import Image
sess = ort.InferenceSession('/root/.u2net/isnet-general-use.onnx', providers=['CPUExecutionProvider'])
def mask(im):
    w,h = im.size; x = np.asarray(im.convert('RGB').resize((1024,1024), Image.LANCZOS), np.float32)/255
    x = (x - .5)/1.0; x = x.transpose(2,0,1)[None]
    o = sess.run(None, {sess.get_inputs()[0].name: x})[0][0,0]
    o = (o - o.min())/(o.max()-o.min()+1e-8)
    return Image.fromarray((o*255).astype(np.uint8)).resize((w,h), Image.LANCZOS)
if __name__ == '__main__':
    im = Image.open(sys.argv[1]); m = mask(im); m.save(sys.argv[2])
