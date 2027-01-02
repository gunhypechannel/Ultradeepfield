"""day2.py : 2 January an old empire plays on the pretend server; 4 January it opens the new version: restarts once, plays the opening, stays restarted; a new empire is left alone"""
import asyncio,datetime,time,re,sys,threading,http.server,os
from playwright.async_api import async_playwright
O='C:/tmp/n1/ob/';D="C:/tmp/udfmain/docs"
def build(src,cfg):
    t=open(src,encoding='utf-8').read();a='<script src="supabase-config.js"></script>';assert a in t
    t=t.replace(a,'<script src="seed.js"></script><script src="fakesb.js"></script>'+a+("<script>UDF_SUPABASE.launch=UDF_SUPABASE.reset='2027-01-04'</script>" if cfg else ""),1)
    m=list(re.finditer(r'<script(?![^>]*src)[^>]*>(.*?)</script>',t,re.S));s=max(m,key=lambda x:len(x.group(1)));b=s.group(1);i=b.rstrip().rfind('})();')
    return t[:s.start(1)]+b[:i]+"window.__dbg={ev:s=>eval(s)};\n"+b[i:]+t[s.end(1):]
OLD=build(D+"/index.html",0);NEW=build(sys.argv[1] if len(sys.argv)>1 else "C:/tmp/n1/np/n53.html",1);cur=[OLD]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.split("?")[0] in("/","/index.html"): b=cur[0].encode(); s.send_response(200); s.send_header("content-type","text/html; charset=utf-8"); s.end_headers(); s.wfile.write(b); return
        super().do_GET()
    def translate_path(s,p):
        p=p.split("?")[0].lstrip("/"); return O+p if os.path.isfile(O+p) else D+"/"+p
ok=lambda n,c,x="":print("PASS" if c else "FAIL",n,x,flush=True)
async def main():
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f"http://127.0.0.1:{srv.server_address[1]}/"
    async with async_playwright() as p:
        b=await p.chromium.launch(channel="msedge",args=["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={"width":412,"height":915},is_mobile=True,has_touch=True,service_workers="block"); E=[]
        T=open("C:/tmp/poses/three.min.js",encoding="utf-8").read(); await c.route("https://cdnjs.cloudflare.com/**",lambda r:r.fulfill(status=200,content_type="application/javascript",body=T))
        async def pg(day):
            off=int(datetime.datetime(2027,1,day,2,tzinfo=datetime.timezone.utc).timestamp()*1000)-int(time.time()*1000); g=await c.new_page(); g.on("pageerror",lambda e:E.append(str(e)[:200]))
            await g.add_init_script("(()=>{const D=Date,o=%d;window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+o)}static now(){return D.now()+o}}})()"%off); await g.goto(U,wait_until="domcontentloaded"); return g
        ev=lambda g,s:g.evaluate("s=>{try{return __dbg.ev(s)}catch(e){return 'ERR '+e}}",s)
        g=await pg(2); await g.wait_for_timeout(5000)
        await g.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),q=s=>document.querySelector('#udfAuth '+s);for(let i=0;i<20&&!q('form,input');i++)await w(300);const n=[...document.querySelectorAll('#udfAuth button')].find(b=>/create account/i.test(b.innerText));n&&n.click();await w(500);const set=(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))};for(const e of document.querySelectorAll('#udfAuth input')){if(e.type==='checkbox'){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}else if(e.name==='e'||e.type==='email')set(e,'t@example.com');else if(e.name==='p'||e.type==='password')set(e,'test-only-123');else set(e,'Tester')};await w(200);q('button[type=submit]').click()}"""); await g.wait_for_timeout(9000); print("auth box:",await g.evaluate("(document.querySelector('#udfAuth')||{}).innerText||'gone'")); print("2 Jan:",await ev(g,"JSON.stringify([new Date(now()).toISOString(),G.mode,!!S.lrAt])"))
        await ev(g,"S.shards=7777;S.b.metalMine=12;S.homeName='Oldhome';S.faction='terran';S.intro=1;S.facAsked=1;S.cinSeen=1;S.proDone=1;dirty();flush();1"); await g.wait_for_timeout(4000); await g.close()
        cur[0]=NEW; g=await pg(4); await g.wait_for_timeout(8000); print("4 Jan loaded:",await ev(g,"JSON.stringify([new Date(now()).toISOString(),G.mode,S.shards,S.lrAt,frDue()])")); 
        for i in range(14):
            await g.wait_for_timeout(2500); print(i,await ev(g,"JSON.stringify([S.shards,frDue(),!!document.querySelector('#opn'),!!G.askFac0,sheet&&sheet.type,S.faction,S.cinSeen,S.proDone,document.visibilityState,document.getElementById('boot')?1:0])"),flush=True)
            if await ev(g,"!!document.querySelector('#opn')"): break
        r=await ev(g,"JSON.stringify([S.shards,S.b.metalMine,S.homeName,!!S.lrAt,frDue(),!!document.querySelector('#opn'),seaPlan?Math.floor((now()-SRV0)/864e5):0])"); print("after:",r); ok("old empire restarted",r.startswith("[") and "7777" not in r and ",12," not in r); ok("opening plays",'true,false,true' in r)
        await g.screenshot(path="C:/tmp/n1/np/day2_%d.jpg"%os.getpid()+"",type="jpeg",quality=70); await ev(g,"S.shards=55;dirty();flush();1"); await g.wait_for_timeout(3000); await g.close()
        g=await pg(4); await g.wait_for_timeout(18000); ok("not a second time",await ev(g,"S.shards")==55,await ev(g,"S.shards")); ok("no errors",not E,E[:3]); await b.close()
asyncio.run(main())
