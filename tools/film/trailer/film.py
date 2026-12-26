"""film.py [dry] shot shot ... : engine shots on a stepped clock, 25 fps, 1920x1080"""
from studio import *
import json
DRY=sys.argv[1]=="dry"; W=sys.argv[2:] if DRY else sys.argv[1:]
SEC=dict(hole=6.4,spires=5.4,ring=5.6,open=5.6,fleet=5,fleet2=4,kraken=3.8,leviathan=3.8,warden=3.4,matriarch=3.2,colossus=3.2,tyrant=3.2,wyrm=4.8,omega=8.4)
# start camera, end camera: position, look, fov, roll
CAM=dict(hole=([150,16,210],[0,0,0],34,.05,[36,5,58],[0,0,0],34,-.02),
 kraken=([46,1575,92],[0,1604,0],40,-.03,[14,1588,74],[0,1606,0],38,.03), leviathan=([78,1598,124],[-6,1602,0],40,.05,[14,1614,92],[-22,1611,0],35,-.02),
 warden=([-60,1640,110],[0,1600,0],36,-.05,[-12,1608,80],[0,1600,0],34,.04), matriarch=([20,1604,62],[4,1596,0],34,0,[-6,1600,50],[2,1594,0],34,.03),
 colossus=([-22,1606,62],[0,1602,0],34,.03,[8,1600,48],[0,1602,0],34,-.03), tyrant=([52,1576,104],[-15,1600,0],38,.06,[14,1586,88],[-17,1601,0],38,0),
 wyrm=([10,1604,96],[6,1602,0],34,.02,[-3,1599,72],[-3,1600,0],34,-.02), omega=([190,1650,250],[0,1600,0],30,.06,[44,1608,122],[0,1600,0],34,0),
 fleet=([6.6,1.1,72.5],[1.0,1.7,64.5],40,.05,[1.2,2.5,75.5],[-.6,1.3,60],40,-.02), fleet2=([-7.5,.3,69.5],[2,2.0,64],44,-.05,[-1.6,.9,73.5],[2.4,1.7,62],42,.03))
FL="""(()=>{const O=G.chr,g=new TH.Group();O.g.add(g);g.scale.setScalar(.055);g.position.set(0,1.5,66);O.amb.intensity=.32;O.sun.position.set(900,500,1500);O.sun.target.position.set(0,0,0);let s0=7;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;const S=[];
const add=(k,s,x,y,z)=>{const q=glbShip(k);if(!q)return;rmEnv(q,O.env);const w=rmFit(q,s);const e=new TH.Sprite(new TH.SpriteMaterial({map:glowTex("150,200,255",1),color:0x9fc4ff,transparent:true,opacity:.75,blending:TH.AdditiveBlending,depthWrite:false}));e.scale.setScalar(s*.16);e.position.set(-s*.5,0,0);const o=new TH.Group();o.add(w);o.add(e);o.position.set(x,y,z);g.add(o);S.push({o,x,y,z,v:3+R()*3,p:R()*6})};
add('dreadnought',120,0,0,0);add('supercarrier',110,-60,-38,-120);add('dreadnought',100,-150,34,-190);for(let j=0;j<9;j++)add('battleship',56+R()*12,-250+j*52,24-(j%3)*44,-70-R()*260);for(let j=0;j<14;j++)add('destroyer',32,-260+j*36,-40+R()*90,40-R()*380);for(let j=0;j<26;j++)add('fighter',9,-150+j*12,-34+R()*60,96-R()*70);
O.L.fl={w:g,tick:(t)=>{for(const q of S){q.o.position.x=q.x+t*q.v*(q.v>5?2:1);q.o.position.y=q.y+Math.sin(t*.5+q.p)*.8;q.o.rotation.x=Math.sin(t*.4+q.p)*.012}}};return 1})()"""
async def m():
    async with async_playwright() as p:
        b,g,ev,cd=await start(p); await ev("(BOSS3D.init(TH),BOSS3D.paint=1,BOSS3D.lod=0,['dreadnought','battleship','destroyer','supercarrier','fighter'].forEach(k=>glbGet(k)),1)")
        for k in W:
            if k in('omega',): await ev("(()=>{const O=G.chr,q=BOSS3D.omega(),w=new TH.Group();w.add(q.grp);w.scale.setScalar(7);w.position.set(0,1600,0);O.g.add(w);w.visible=false;O.L.omega={w,b:q,tick:(t,d)=>{q.tick&&q.tick(t,d);w.rotation.y=.5+t*.02}}})()")
            elif k in CAM and k not in('hole','fleet','fleet2'): await ev(f"(()=>{{const O=G.chr,h=rmHero(O,BOSS3D.{k}(),100,[0,1600,0]);h.w.visible=false;O.L.{k}=h}})()")
        await g.wait_for_timeout(3500)
        if 'fleet' in W or 'fleet2' in W: await ev(FL); await ev("(G.chr.L.fl.w.visible=false,1)"); await g.wait_for_timeout(1200)
        for k in W: # show each once so its textures reach the graphics card
            if k in CAM: await ev(f"for(const q in G.chr.L)G.chr.L[q].w.visible=q==='{'fl' if k[:5]=='fleet' else k}'"); await g.wait_for_timeout(350)
        await ev('((r)=>{r.setPixelRatio(2);r.setSize(1280,720,false);r.setPixelRatio=()=>{};r.setSize=()=>{};return 1})(G3.renderer)'); await ev("(window.__TK=(O,t,d,W)=>{(W.bhJets||[]).forEach(j=>{j.visible=false;j.scale.setScalar(1e-5)})},1)"); await g.evaluate(CLK); film=False
        for k in W:
            t0=time.time(); N=int(SEC[k]*25); out=f"C:/tmp/n1/gpf/{k}"; os.makedirs(out,exist_ok=True)
            if k in CAM:
                await ev(f"for(const q in G.chr.L)G.chr.L[q].w.visible=q==='{'fl' if k[:5]=='fleet' else k}'"); c=CAM[k]
                await ev(f"((O)=>{{O.st={0 if k[:5]=='fleet' else 3};const A={json.dumps(c)};window.__N=0;window.__MIX=u=>{{const e=u*u*(3-2*u)*.55+u*.45,L=(a,b)=>a+(b-a)*e;window.__CAM={{p:A[0].map((v,i)=>L(v,A[4][i])),l:A[1].map((v,i)=>L(v,A[5][i])),fov:L(A[2],A[6]),roll:L(A[3],A[7])}}}};window.__MIX(0)}})(G.chr)")
                if k in('kraken','leviathan','warden','tyrant','colossus','matriarch'): await ev(f"(h=>{{try{{const q=h.b;q.act&&q.act(Array.isArray(q.moves)?q.moves[0]:Object.keys(q.moves||{{}})[0])}}catch(e){{}}}})(G.chr.L.{k})")
            else:
                if not film: film=True; await ev("(chrStop(true),1)"); [await g.evaluate("()=>__step(40)") for _ in range(4)]; await ev("(chrPlay(fmFilm('pm')),G.chr.au&&(G.chr.au.base=0),1)"); [await g.evaluate("()=>__step(40)") for _ in range(12)]; I=json.loads(await ev("JSON.stringify(G.chr.F.shots.map(s=>s.id))"))
                await ev(f"(()=>{{const O=G.chr,s=O.F.shots[{I.index(k)}];s.lines=()=>[];s.bl=0;s.min={int(SEC[k]*1000)+1500};O.sh={I.index(k)-1};chrNext();"+{"spires":"const N=[0,1600,0];s.cam=(u,e,O)=>{const f=O.sets.nh.userData.spires.focus,c=[f.x*300,1600+f.y*300,f.z*300];return{p:[c[0]*1.28+90-u*40,1600+(c[1]-1600)*.62+50+u*16,c[2]*1.28+150],l:[c[0]*.96,1600+(c[1]-1600)*.93,c[2]*.96],fov:36,roll:.05-u*.05}}","ring":"s.cam=(u,e,O)=>({p:[560-u*330,1720+u*230,1150-u*60],l:[0,2090+u*120,0],fov:44,roll:.07-u*.07})","open":"s.cam=(u,e,O)=>({p:[-190+u*170,2250+u*70,1080-u*560],l:[0,2320,0],fov:46,roll:-.06+u*.06})"}[k]+"})()")
            F=range(0,N,max(1,N//2-1)) if DRY else range(N); last=0
            for n in F:
                for q in range((min(n-last,14) if DRY else 1)):
                    if k in CAM: await ev(f"(window.__MIX({n/N}),1)")
                    await g.evaluate(f"()=>__step({40*(max(1,(n-last)/14)) if DRY and k not in CAM else 40})")
                last=n
                if n==0:
                    for _ in range(3): await g.evaluate('()=>__step(1)')
                await shot(cd,f"{out}/{'d' if DRY else ''}{n:04d}.jpg",.5 if DRY else 1.5,90)
            print(k,await ev('G3.renderer.domElement.width'),N,round(time.time()-t0,1),"s",flush=True)
        print(g.errs[:4]); await b.close()
asyncio.run(m())
