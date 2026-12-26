"""swmodels.py SW_FILE: the offline worker keeps models from the media site, and reuses one already saved under the old address (local server)."""
import asyncio,sys,threading,http.server
from playwright.async_api import async_playwright
SW=open(sys.argv[1],encoding="utf-8").read(); LOG=[]
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        LOG.append(s.path); js=s.path.endswith("sw.js"); b=SW.encode() if js else b"<title>x</title>" if ".glb" not in s.path else b"MODEL"+s.path.encode(); s.send_response(200); s.send_header("Content-Type","text/javascript" if js else "text/html" if ".glb" not in s.path else "model/gltf-binary"); s.send_header("Content-Length",str(len(b))); s.end_headers(); s.wfile.write(b)
    def log_message(s,*a): pass
async def main():
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),H); threading.Thread(target=srv.serve_forever,daemon=True).start(); bad=0
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(); O=f"http://127.0.0.1:{srv.server_address[1]}"; await g.goto(O+"/Ultradeepfield/"); await g.evaluate("async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready}"); await g.wait_for_timeout(800); await g.reload(); await g.wait_for_timeout(800)
        f=lambda u:g.evaluate("async u=>(await (await fetch(u)).text())",u); n=lambda u:sum(1 for x in LOG if x==u)
        def ok(t,c):
            nonlocal bad; print("PASS" if c else "FAIL",t); bad+=not c
        await f("/Ultradeepfield/models/m/ark.glb?h=1"); r=await f("/udf-media/models/m/ark.glb?h=1"); ok("a model saved under the old address is not downloaded again",r.startswith("MODEL") and n("/udf-media/models/m/ark.glb?h=1")==0)
        for _ in range(2): await f("/udf-media/models/m/zed.glb?h=1"); await g.wait_for_timeout(200)
        ok("a new model is downloaded once and kept",n("/udf-media/models/m/zed.glb?h=1")==1); r=await f("/udf-media/models/m/ark.glb?h=2"); await g.wait_for_timeout(300); ok("a changed model is downloaded",n("/udf-media/models/m/ark.glb?h=2")==1 and "h=2" in r)
        await f("/udf-media/voice/a.json"); ok("other media files go through",n("/udf-media/voice/a.json")>=1); await b.close()
    print("all passed" if not bad else "FAILED")
asyncio.run(main())
