"""swpics.py OLD_SW NEW_SW: v1340 pictures saved by the old service worker survive an update, a dropped download is tried again, and offline pictures show"""
import asyncio,sys,http.server,threading,socketserver
from playwright.async_api import async_playwright
SW=[open(sys.argv[1],"rb").read(),open(sys.argv[2],"rb").read().replace(b'"udf-v1045"',b'"udf-v1046"')]; cur=[0]; hits={}; fail={}
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        p=self.path.split("?")[0]; hits[p]=hits.get(p,0)+1
        if fail.get(p,0)>0 or fail.get("*"): fail[p]=fail.get(p,0)-1; self.send_response(503); self.end_headers(); return
        b,t=(SW[cur[0]],"text/javascript") if p=="/sw.js" else (b"<html>x","text/html") if p in("/","/index.html") else (b"P"*500,"image/webp") if p.endswith(("webp","png","jpg")) else (b"{}","text/javascript")
        self.send_response(200); self.send_header("content-type",t); self.send_header("content-length",str(len(b))); self.send_header("cache-control","no-store"); self.end_headers(); self.wfile.write(b)
class S(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True
async def main():
    s=S(("127.0.0.1",0),H); threading.Thread(target=s.serve_forever,daemon=True).start(); U=f"http://127.0.0.1:{s.server_address[1]}/"; ok=[]
    def chk(n,v,x=""): ok.append(bool(v)); print("ok " if v else "FAIL",n,x)
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge"); c=await b.new_context(); g=await c.new_page(); await g.goto(U)
        await g.evaluate("async()=>{await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready}"); await g.wait_for_timeout(600); await g.reload()
        f="async u=>{try{const r=await fetch(u);return r.status}catch(e){return 0}}"; await g.evaluate(f,"art/a.webp"); await g.wait_for_timeout(400)
        cur[0]=1; await g.evaluate("async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()}"); await g.wait_for_timeout(2000)
        ks=await g.evaluate("()=>caches.keys()"); chk("old store gone, pictures store kept","udf-pics" in ks and "udf-v1046" in ks and "udf-v1045" not in ks,ks)
        fail["*"]=1; chk("a saved picture shows with the server down",await g.evaluate(f,"art/a.webp")==200); await g.wait_for_timeout(2500); fail.clear()
        fail["/art/b.webp"]=2; chk("two failures, then the picture",await g.evaluate(f,"art/b.webp")==200,hits.get("/art/b.webp"))
        chk("the retry address shares one copy",await g.evaluate(f,"art/b.webp?rt=2")==200 and await g.evaluate("async()=>(await (await caches.open('udf-pics')).keys()).filter(q=>/b.webp/.test(q.url)).length")==1)
        h=hits["/art/b.webp"]; [await g.evaluate(f,"art/b.webp") for _ in range(5)]; await g.wait_for_timeout(500); chk("checked against the server once, not at every use",hits["/art/b.webp"]-h<=1,hits["/art/b.webp"]-h); await b.close()
    print(sum(ok),"/",len(ok))
asyncio.run(main())
