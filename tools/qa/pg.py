"""shared: open the test page on the real GPU, signed into the harness state"""
import functools,http.server,threading,os
R="C:/home/claude/ultradeepfield"; SIZES={"phone":(412,915,2,True),"fold":(884,1030,2.1,True),"pc":(1280,720,1,False),"shortpc":(1700,560,1,False)}
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
async def opn(p,size,html="C:/tmp/n1/test2.html"):
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory="C:/tmp/udfmain/docs" if os.path.exists("C:/tmp/udfmain/docs") else R+"/docs")); threading.Thread(target=srv.serve_forever,daemon=True).start()
    W,H,D,M=SIZES[size]; b=await p.chromium.launch(channel=os.environ.get("CH"),args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=D,is_mobile=M,has_touch=M)
    async def page(r): await r.fulfill(status=200,content_type="text/html; charset=utf-8",body=open(html,encoding="utf-8").read())
    await c.route("**/test2.html",page); T=open("C:/tmp/poses/three.min.js",encoding="utf-8").read()
    await c.route("https://cdnjs.cloudflare.com/**",lambda r:r.fulfill(status=200,content_type="application/javascript",body=T))
    for u in("https://www.gstatic.com/**","https://cdn.jsdelivr.net/**","https://fonts.g*/**"): await c.route(u,lambda r:r.abort())
    g=await c.new_page(); g.errs=[]; g.on("pageerror",lambda e:g.errs.append(str(e)[:300])); g.on("console",lambda m:g.errs.append(m.text[:300]) if m.type=="warning" and ("escort" in m.text) else None)
    await g.goto(f"http://127.0.0.1:{srv.server_address[1]}/test2.html",wait_until="domcontentloaded"); await g.wait_for_timeout(7000)
    await g.evaluate("()=>document.querySelector('#opn [data-op=go]')?.click()"); await g.wait_for_timeout(2000); await g.evaluate("()=>document.querySelector('#opn .opskip')?.click()"); await g.wait_for_timeout(2500)
    ev=lambda js:g.evaluate("q=>{const r=__E(q);return r&&r.then?1:r}",js); await ev(open(R+"/tools/harness/state.js",encoding="utf-8").read()); await ev("celebrate=()=>{}")
    return b,g,ev
