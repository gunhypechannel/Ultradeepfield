"""shoot.py OUT [d N] shot ... : renders film-stage shots. d N = N test frames only. env WH=1920x804"""
import asyncio,sys,base64,os,time,http.server,threading,functools
from playwright.async_api import async_playwright
OUT=sys.argv[1]; A=sys.argv[2:]; DRY=0
if A[0]=="d": DRY=int(A[1]); A=A[2:]
W,H=os.environ.get("WH","1920x804").split("x"); D="C:/tmp/n1/cu/st/"; R="C:/home/claude/ultradeepfield/docs/"
M={"/":D+"stage.html","/shots.js":D+"shots.js","/c1.js":D+"c1.js","/three.js":"C:/tmp/poses/three.min.js","/gltf.js":R+"lib/GLTFLoader-r128.js"}
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def handle(s):
        try: super().handle()
        except OSError: pass
    def translate_path(s,p):
        p=p.split("?")[0]
        if p in M: return M[p]
        for a,b in(("/models/",R+"models/"),("/art/",R+"art/"),("/im/",D+"im/")):
            if p.startswith(a): return b+p[len(a):]
        return D+"none"
    def guess_type(s,p): return "text/html" if p.endswith(".html") else "application/javascript" if p.endswith(".js") else "image/webp" if p.endswith("webp") else super().guess_type(p)
async def m():
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge",args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); g=await b.new_page(viewport={"width":640,"height":400}); er=[]
        g.on("pageerror",lambda e:er.append(str(e)[:900])); g.on("console",lambda x:er.append(x.text[:1500]) if x.type in("error","warning") else None)
        await g.goto(f"http://127.0.0.1:{srv.server_address[1]}/?w={W}&h={H}")
        if os.path.exists(D+"edit.json"):
            import json; X=json.load(open(D+"edit.json")); await g.evaluate("x=>{window.NN=x.NN;window.VOX=x.VOX}",X)
        for k in A:
            t=time.time(); n=await g.evaluate("k=>setup(k)",k); o=f"{OUT}/{k}"; os.makedirs(o,exist_ok=True); L=[int((n-1)*(j+.5)/DRY) for j in range(DRY)] if DRY else range(n)
            for i in L:
                if not DRY and os.path.exists(f"{o}/{i:04d}.jpg"): continue
                open(f"{o}/{i:04d}.jpg" if not DRY else f"{o}/{L.index(i)}.jpg","wb").write(base64.b64decode(await g.evaluate("i=>grab(i)",i)))
            print(k,n,f"{time.time()-t:.0f}s",flush=True)
            if er: print("ERR",er[:3],flush=True); er.clear()
        await b.close(); srv.shutdown()
asyncio.run(m())
