"""film.py [dry] shot shot ... : engine shots on a stepped clock, 25 fps, 1920x1080"""
from studio import *
import json
DRY=sys.argv[1]=="dry"; W=sys.argv[2:] if DRY else sys.argv[1:]
SEC=dict(hole=6.4,spires=5.4,ring=5.6,open=5.6,fleet=5,fleet2=4,kraken=3.8,leviathan=3.8,warden=3.4,matriarch=3.2,colossus=3.2,tyrant=3.2,wyrm=4.8,omega=8.4)
# start camera, end camera: position, look, fov, roll
CAM=dict(hole=([150,16,210],[0,0,0],34,.05,[36,5,58],[0,0,0],34,-.02),
 kraken=([5,1594,94],[0,1599,0],40,-.03,[-2,1601,66],[0,1604,0],38,.02), leviathan=([78,1598,124],[-6,1602,0],40,.05,[14,1614,92],[-22,1611,0],35,-.02),
 warden=([-60,1640,110],[0,1600,0],36,-.05,[-12,1608,80],[0,1600,0],34,.04), matriarch=([20,1604,62],[4,1596,0],34,0,[-6,1600,50],[2,1594,0],34,.03),
 colossus=([-22,1606,62],[0,1602,0],34,.03,[8,1600,48],[0,1602,0],34,-.03), tyrant=([-6,1575,64],[-24,1585,0],38,.07,[-12,1592,96],[-19,1599,0],38,-.01),
 wyrm=([10,1604,96],[6,1602,0],34,.02,[-3,1599,72],[-3,1600,0],34,-.02), omega=([190,1650,250],[0,1600,0],30,.06,[44,1608,122],[0,1600,0],34,0),
 fleet=([6.6,1.1,72.5],[1.0,1.7,64.5],40,.05,[1.2,2.5,75.5],[-.6,1.3,60],40,-.02), fleet2=([-7.5,.3,69.5],[2,2.0,64],44,-.05,[-1.6,.9,73.5],[2.4,1.7,62],42,.03))
if TALL: CAM.update(kraken=([5,1592,94],[0,1595,0],66,-.03,[-2,1600,66],[0,1602,0],64,.02),leviathan=([-14,1598,128],[-40,1601,0],60,.05,[-30,1610,100],[-46,1605,0],56,-.02),tyrant=([-10,1577,64],[-27,1586,0],52,.06,[-16,1592,96],[-23,1597,0],54,-.01))
FL="""(()=>{const O=G.chr,g=new TH.Group();O.g.add(g);g.scale.setScalar(.055);g.position.set(0,1.5,66);O.amb.intensity=.32;O.sun.position.set(900,500,1500);O.sun.target.position.set(0,0,0);let s0=7;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;const S=[];
const add=(k,s,x,y,z)=>{const q=glbShip(k);if(!q)return;rmEnv(q,O.env);const w=rmFit(q,s);const e=new TH.Sprite(new TH.SpriteMaterial({map:glowTex("150,200,255",1),color:0x9fc4ff,transparent:true,opacity:.75,blending:TH.AdditiveBlending,depthWrite:false}));e.scale.setScalar(s*.16);e.position.set(-s*.5,0,0);const o=new TH.Group();o.add(w);o.add(e);o.position.set(x,y,z);g.add(o);S.push({o,x,y,z,v:3+R()*3,p:R()*6})};
add('dreadnought',120,0,0,0);add('supercarrier',110,-60,-38,-120);add('dreadnought',100,-150,34,-190);for(let j=0;j<9;j++)add('battleship',56+R()*12,-250+j*52,24-(j%3)*44,-70-R()*260);for(let j=0;j<14;j++)add('destroyer',32,-260+j*36,-40+R()*90,40-R()*380);for(let j=0;j<26;j++)add('fighter',9,-150+j*12,-34+R()*60,96-R()*70);
O.L.fl={w:g,tick:(t)=>{for(const q of S){q.o.position.x=q.x+t*q.v*(q.v>5?2:1);q.o.position.y=q.y+Math.sin(t*.5+q.p)*.8;q.o.rotation.x=Math.sin(t*.4+q.p)*.012}}};return 1})()"""
WARP="""((k)=>{const h=G.chr.L[k];let m=null;h.w.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.attributes.position.count>8000&&o.material.map)m=o});if(!m)return 'no mesh';
const P=m.geometry.attributes.position,U=m.geometry.attributes.uv,n=P.count,B=P.array.slice();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<n;i++){x0=Math.min(x0,B[i*3]);x1=Math.max(x1,B[i*3]);y0=Math.min(y0,B[i*3+1]);y1=Math.max(y1,B[i*3+1])}const W=x1-x0,H=y1-y0,Z=k==='kraken'?.16:.55;
const S=(v,a,b)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)},X=u=>x0+u*W,Y=v=>y1-v*H;let q=[0,0];const rot=(px,py,a)=>{const c=Math.cos(a),s=Math.sin(a),dx=q[0]-px,dy=q[1]-py;q[0]=px+dx*c-dy*s;q[1]=py+dx*s+dy*c};
const warp=t=>{for(let i=0;i<n;i++){const bx=B[i*3],by=B[i*3+1],u=(bx-x0)/W,v=(y1-by)/H;q[0]=bx;q[1]=by;
if(k==='kraken'){const dx=(u-.53)*W,dy=(.34-v)*H,r=Math.hypot(dx,dy)/H,a=Math.atan2(dy,dx),w=S(r,.28,1.05)*S(v,.0,.12);const f=t*1.5-r*4.2+Math.sin(a*2)*2.4,A=w*H*.034;q[0]+=-Math.sin(a)*Math.sin(f)*A+Math.cos(a)*Math.cos(f*.8)*A*.5;q[1]+=Math.cos(a)*Math.sin(f)*A+Math.sin(a)*Math.cos(f*.8)*A*.5}
else{const hang=S(v,.37,.5)*(1-S(v,.7,.82)),cl=S(v,.49,.57)*(1-S(v,.74,.8)),g=.5-.5*Math.cos(t*2.6);
rot(X(.16),Y(.5),cl*S(.2-u,0,.06)*(-.16+.26*g));rot(X(.3),Y(.53),cl*S(u-.27,0,.05)*(1-S(u,.46,.5))*(.16-.26*g));
rot(X(.42),Y(.36),S(u,.37,.43)*(1-S(u,.62,.7))*S(v,.39,.44)*(1-S(v,.56,.62))*.17*Math.sin(t*2.1));
if(u<.5)rot(X(.33),Y(.36),hang*.05*Math.sin(t*1.7));rot(X(.33),Y(.36),(1-S(v,.4,.62))*.02*Math.sin(t*1.3))}
P.array[i*3]=q[0];P.array[i*3+1]=q[1];P.array[i*3+2]=B[i*3+2]*Z}P.needsUpdate=true};
let em=null;if(k==='tyrant'){const N=90,g=new TH.BufferGeometry(),a=new Float32Array(N*3),c=new Float32Array(N*3),R=[];for(let i=0;i<N;i++){const s=i%2?[.24,.66,.05]:[.09,.735,.07];R.push([s[0]+(Math.random()-.5)*s[2]*2,s[1],Math.random(),.35+Math.random()*.5,Math.random()*6])}g.setAttribute('position',new TH.BufferAttribute(a,3));g.setAttribute('color',new TH.BufferAttribute(c,3));em=new TH.Points(g,new TH.PointsMaterial({size:.55,vertexColors:true,transparent:true,blending:TH.AdditiveBlending,depthWrite:false,map:glowTex('255,190,110',1)}));em.frustumCulled=false;m.parent.add(em);
em.step=t=>{R.forEach((e,i)=>{const f=(t*e[3]+e[2])%1;a[i*3]=X(e[0]+Math.sin(f*5+e[4])*.02+f*.03);a[i*3+1]=Y(e[1]-f*.3);a[i*3+2]=H*.06;const b=Math.sin(f*3.14)*.9;c[i*3]=b;c[i*3+1]=b*.5;c[i*3+2]=b*.18});g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}
const t0=h.tick;h.tick=(t,d)=>{t0&&t0(t,d);warp(t);em&&em.step(t)};warp(0);return 'ok '+n+' '+W.toFixed(0)+'x'+H.toFixed(0)})("%s")"""
async def m():
    async with async_playwright() as p:
        b,g,ev,cd=await start(p); await ev("(BOSS3D.init(TH),BOSS3D.paint=1,BOSS3D.lod=0,['dreadnought','battleship','destroyer','supercarrier','fighter'].forEach(k=>glbGet(k)),1)")
        for k in W:
            if k in('omega',): await ev("(()=>{const O=G.chr,q=BOSS3D.omega(),w=new TH.Group();w.add(q.grp);w.scale.setScalar(7);w.position.set(0,1600,0);O.g.add(w);w.visible=false;O.L.omega={w,b:q,tick:(t,d)=>{q.tick&&q.tick(t,d);w.rotation.y=.5+t*.02}}})()")
            elif k in CAM and k not in('hole','fleet','fleet2'): await ev(f"(()=>{{const O=G.chr,h=rmHero(O,BOSS3D.{k}(),100,[0,1600,0]);h.w.visible=false;O.L.{k}=h}})()")
        await g.wait_for_timeout(3500)
        for k in W:
            if k in('kraken','tyrant'): print(k,await ev(WARP.replace('("%s")',f'("{k}")')),flush=True)
        if 'fleet' in W or 'fleet2' in W: await ev(FL); await ev("(G.chr.L.fl.w.visible=false,1)"); await g.wait_for_timeout(1200)
        for k in W: # show each once so its textures reach the graphics card
            if k in CAM: await ev(f"for(const q in G.chr.L)G.chr.L[q].w.visible=q==='{'fl' if k[:5]=='fleet' else k}'"); await g.wait_for_timeout(350)
        await ev('((r)=>{r.setPixelRatio(2);r.setSize('+f'{VW},{VH}'+',false);r.setPixelRatio=()=>{};r.setSize=()=>{};return 1})(G3.renderer)'); await ev("(window.__TK=(O,t,d,W)=>{(W.bhJets||[]).forEach(j=>{j.visible=false;j.scale.setScalar(1e-5)})},1)"); await g.evaluate(CLK); film=False
        for k in W:
            t0=time.time(); N=int(SEC[k]*25); out=f"C:/tmp/n1/gpf/{'t_' if TALL else ''}{k}"; os.makedirs(out,exist_ok=True)
            if k in CAM:
                await ev(f"for(const q in G.chr.L)G.chr.L[q].w.visible=q==='{'fl' if k[:5]=='fleet' else k}'"); c=CAM[k]
                await ev(f"((O)=>{{O.st={0 if k[:5]=='fleet' else 3};const A={json.dumps(c)};window.__N=0;window.__MIX=u=>{{const e=u*u*(3-2*u)*.55+u*.45,L=(a,b)=>a+(b-a)*e;window.__CAM={{p:A[0].map((v,i)=>L(v,A[4][i])),l:A[1].map((v,i)=>L(v,A[5][i])),fov:L(A[2],A[6]),roll:L(A[3],A[7])}}}};window.__MIX(0)}})(G.chr)")
                if k in('kraken','leviathan','warden','tyrant','colossus','matriarch'): await ev(f"(h=>{{try{{const q=h.b;q.act&&q.act(Array.isArray(q.moves)?q.moves[0]:Object.keys(q.moves||{{}})[0])}}catch(e){{}}}})(G.chr.L.{k})")
            else:
                if not film: film=True; await ev("(chrStop(true),1)"); [await g.evaluate("()=>__step(40)") for _ in range(4)]; await ev("(chrPlay(fmFilm('pm')),G.chr.au&&(G.chr.au.base=0),1)"); [await g.evaluate("()=>__step(40)") for _ in range(12)]; I=json.loads(await ev("JSON.stringify(G.chr.F.shots.map(s=>s.id))"))
                await ev(f"(()=>{{const O=G.chr,s=O.F.shots[{I.index(k)}];s.lines=()=>[];s.bl=0;s.min={int(SEC[k]*1000)+1500};O.sh={I.index(k)-1};chrNext();"+{"spires":"const N=[0,1600,0];s.cam=(u,e,O)=>{const f=O.sets.nh.userData.spires.focus,c=[f.x*300,1600+f.y*300,f.z*300];return{p:[c[0]*1.28+90-u*40,1600+(c[1]-1600)*.62+50+u*16,c[2]*1.28+150],l:[c[0]*.96,1600+(c[1]-1600)*.93,c[2]*.96],fov:36,roll:.05-u*.05}}","ring":"s.cam=(u,e,O)=>({p:[560-u*330,1720+u*230,1150-u*60],l:[0,2090+u*120,0],fov:44,roll:.07-u*.07})","open":"s.cam=(u,e,O)=>({p:[-190+u*170,2250+u*70,1080-u*560],l:[0,2320,0],fov:@@,roll:-.06+u*.06})"}[k].replace("@@","78-u*4" if TALL else "46")+"})()")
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
