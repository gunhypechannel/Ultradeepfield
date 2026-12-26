"""mediamodels.py SIZE [DIR]: v1338, models from the REAL media site. The built page (DIR/test2.html, DIR/sw.js) is shown at the real game address by
interception; everything else is the live site, so MEDIA is on and udf-media really serves the models. No sign-in, nothing is sent."""
import asyncio,sys,os
from playwright.async_api import async_playwright
SZ=sys.argv[1]; D=sys.argv[2] if len(sys.argv)>2 else "C:/tmp/n1/v1338"; U="https://gunhypechannel.github.io/Ultradeepfield/"
SIZES={"phone":(412,915,2,True),"fold":(884,1030,2.1,True),"pc":(1280,720,1,False),"shortpc":(1700,560,1,False)}; BAD=[]
def ok(n,c,x=""): print("PASS" if c else "FAIL",n,x,flush=True); c or BAD.append(n)
async def main():
    async with async_playwright() as p:
        W,H,dpr,M=SIZES[SZ]; b=await p.chromium.launch(channel="msedge",args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=dpr,is_mobile=M,has_touch=M,service_workers="block")
        page=open(D+"/test2.html",encoding="utf-8").read(); g=await c.new_page(); errs=[]; got=[]; g.on("pageerror",lambda e:errs.append(str(e)[:200])); g.on("response",lambda r:got.append((r.status,r.url)) if ".glb" in r.url else None)
        await c.route(lambda u:u.split("?")[0] in (U,U+"index.html"),lambda r:r.fulfill(status=200,content_type="text/html; charset=utf-8",body=page))
        await c.route("**/*.supabase.co/**",lambda r:r.abort())
        await g.goto(U,wait_until="domcontentloaded"); await g.wait_for_timeout(7000); q=lambda j:g.evaluate("q=>__E(q)",j)
        ok("address",await q("GLB_BASE()")=="/udf-media/models/",await q("GAME_V")); print("three.js",await q("!!TH&&!!TH.GLTFLoader"))
        load="""async ks=>{const bad=[],E=__E,n=[...ks];const one=k=>new Promise(r=>{let t=setTimeout(()=>{bad.push(k+' timeout');r()},40000);E('glbLoad')(k,g=>{clearTimeout(t);let m=0;g.scene.traverse(o=>{if(o.isMesh){m++;o.geometry.dispose()}});if(!m)bad.push(k+' empty');r()},e=>{clearTimeout(t);bad.push(k+' failed');r()})});await Promise.all([0,1,2,3].map(async()=>{while(n.length)await one(n.shift())}));return bad}"""
        names=sorted(f for f in os.listdir("C:/tmp/udfmain/docs/models"+("/m" if M else "")) if f.endswith(".glb")); pre="m/" if M else ""
        half=names[::2] if SZ in("phone","pc") else names[1::2]
        r=await g.evaluate(load,[pre+f+"?h=t"+SZ for f in half]); ok(f"{len(half)} of {len(names)} models load and have shapes",not r,str(r[:5]))
        ok("all came from the media site",len(got)>=len(half) and all(s==200 and "/udf-media/models/" in u for s,u in got),str([x for x in got if x[0]!=200 or "/udf-media/" not in x[1]][:3]))
        got.clear(); await c.route("**/udf-media/models/**",lambda r:r.fulfill(status=404)); r=await g.evaluate(load,[pre+"ark.glb?h=fb"]); ok("media site down: the game's own copy is used",not r and got[-1][0]==200 and "/Ultradeepfield/models/" in got[-1][1],str(got))
        await c.route("**/Ultradeepfield/models/**",lambda r:r.fulfill(status=404)); r=await g.evaluate(load,[pre+"ark.glb?h=fb2"]); ok("both down: fails cleanly, no freeze",r==[pre+"ark.glb?h=fb2 failed"],str(r)); ok("no page errors",not errs,str(errs[:3]))
        print(SZ,"FAILED:" if BAD else "all passed",BAD); await b.close()
asyncio.run(main())
