/* ---------- v1349 THE CUBE QUEEN, SCULPTED: both forms as solid sculptures (sources kept outside this repo), light enough for a phone ----------
   Files art/queen/cq_c (shared), cq_1, cq_2 in two sizes; movement weights are baked into the points, stone is one repeating texture laid from three
   sides, her face is baked. Drawn in HDR with a small shadow map and a soft glow, onto a clear canvas the battle lays over its own picture. */
const CQS = { d: {}, v: 1 };
const cqsLow = () => MOBILE || (typeof G !== "undefined" && (G.tier || 1) > 1);
function cqsBin(f) { const k = f; if (CQS.d[k]) return CQS.d[k]; const go = n => fetch("art/queen/" + f).then(r => { if (!r.ok) throw Error("HTTP " + r.status); return r.arrayBuffer(); }).catch(e => { if (n > 0) return new Promise(y => setTimeout(y, 900)).then(() => go(n - 1)); throw e; });
  return CQS.d[k] = go(2).then(b => { const d = new DataView(b); if (d.getUint32(0, true) !== 0x314C5143) throw Error("not CQL1"); const hl = d.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, hl))), o = 8 + hl, TY = { u2: Uint16Array, i1: Int8Array, u1: Uint8Array, f4: Float32Array }, NM = { position: "aP", normal: "aN", W1: "aW", W2: "aF", uv: "aU", X: "aX", on: "aO" };
    return H.map(m => { const g = new TH.BufferGeometry(); for (const [k2, w, t, nr, at] of m.a) g.setAttribute(NM[k2], new TH.BufferAttribute(new TY[t](b, o + at, m.v * w), w, !!nr)); g.setIndex(new TH.BufferAttribute(m.b ? new Uint32Array(b, o + m.io, m.i) : new Uint16Array(b, o + m.io, m.i), 1)); g.boundingSphere = new TH.Sphere(new TH.Vector3(0, 5, 0), 8); return { n: m.n, g }; }); }).catch(e => { CQS.d[k] = null; throw e; }); }
function cqsTex(f, rep) { const k = "t" + f; if (CQS.d[k]) return CQS.d[k]; return CQS.d[k] = new Promise((y, n) => { const go = q => new TH.TextureLoader().load("art/queen/" + f, t => { t.wrapS = t.wrapT = rep ? TH.RepeatWrapping : TH.ClampToEdgeWrapping; t.minFilter = TH.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; y(t); }, undefined, () => q > 0 ? setTimeout(() => go(q - 1), 900) : (CQS.d[k] = null, n(Error(f)))); go(2); }); }
/* everything one form needs; asked for when her fight or film is near */
function cqsLoad(fm) { const s = cqsLow() ? "_lo.bin" : "_hi.bin"; return Promise.all([cqsBin("cq_c" + s), cqsBin("cq_" + fm + s), cqsTex("stone.webp", 1), cqsTex("emb.webp"), cqsTex("face_al.webp"), cqsTex("face_rm.webp"), cqsTex("face_nr.webp")]).then(a => ({ parts: a[0].concat(a[1]), T: a.slice(2) })); }
const CQS_VS = `precision highp float;
attribute vec4 aP,aN;attribute vec4 aW,aF;attribute vec2 aU;attribute vec3 aX;attribute vec4 aO;
uniform mat4 lm;uniform mat3 hM,hS,tS,aUm[2],aEm[2],aWm[2],aCm[2],fM[30];uniform vec3 fP[15];uniform float br,bk,mo,bw_,tm,wd,op;
varying vec3 p,n,pr,nr,ho;varying vec4 sp;varying vec3 x;varying vec2 uvv;varying float ao,mt;
const vec3 SHO=vec3(1.03,7.42,-.10),ELB=vec3(1.45,6.42,-.22),WRI=vec3(2.22,5.58,.02),NEC=vec3(0.,8.02,-.10);
vec3 ra(vec3 v,vec3 k,float a){return v*cos(a)+cross(k,v)*sin(a)+k*dot(k,v)*(1.-cos(a));}
float h1(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float ip(float x_,float a,float b,float u,float v){return mix(u,v,clamp((x_-a)/(b-a),0.,1.));}
vec3 faceM(vec3 P){vec3 q=(P-vec3(0.,8.516,-.10))/.142;float a=abs(q.x);
 float tp=a<.6?ip(a,.5,.6,.36,.50):a<.78?ip(a,.6,.78,.50,.655):a<1.0?ip(a,.78,1.,.655,.735):a<1.25?ip(a,1.,1.25,.735,.765):ip(a,1.25,1.62,.765,.70);
 float bt=a<.85?ip(a,.5,.85,.33,.455):a<1.12?ip(a,.85,1.12,.455,.50):a<1.4?ip(a,1.12,1.4,.50,.585):ip(a,1.4,1.62,.585,.70);
 float in_=smoothstep(.44,.56,a)*smoothstep(1.70,1.56,a)*step(1.2,q.z);
 if(in_>0.&&bk>0.){float md=mix(tp,bt,.5),w=q.y>md?smoothstep(.42,.0,q.y-tp):0.;float dn=(tp-bt)*1.02*bk*w*in_;vec2 d=vec2(a-1.10,q.y-dn-.64);float R=.632,z=1.665+sqrt(max(R*R-dot(d,d),.02));if(dn>0.)q.z=mix(q.z,max(q.z,z),smoothstep(.0,.35,w)*bk);q.y-=dn;}
 q.y-=.10*bw_*exp(-pow((a-.55)/.45,2.)-pow((q.y-1.05)/.30,2.))*step(1.,q.z);
 float mid=a<.12?ip(a,0.,.12,-1.475,-1.47):a<.35?ip(a,.12,.35,-1.47,-1.455):a<.6?ip(a,.35,.6,-1.455,-1.475):ip(a,.6,.87,-1.475,-1.555);
 float wj=mix(smoothstep(-1.0,-2.0,q.y),step(q.y,mid),smoothstep(.86,.70,a))*smoothstep(-.6,.9,q.z)*smoothstep(-3.6,-2.9,q.y);
 float up=smoothstep(-.75,-1.35,q.y)*step(mid,q.y)*smoothstep(.95,.2,a)*step(1.,q.z);
 vec3 h=vec3(q.x,-.3,-.4);float A_=.115*mo;vec3 e=q-h;vec3 r=h+vec3(e.x,e.y*cos(A_)-e.z*sin(A_),e.y*sin(A_)+e.z*cos(A_));q=mix(q,r,wj);q.y+=.035*mo*up;q.x*=1.-.05*mo*smoothstep(.5,.0,abs(q.y+1.5))*step(1.,q.z);
 return q*.142+vec3(0.,8.516,-.10);}
void J(inout vec3 q,inout vec3 m,vec3 c,mat3 M,float w){q=mix(q,c+M*(q-c),w);m=mix(m,M*m,w);}
vec3 slv(vec3 P){float sg=P.x<0.?-1.:1.;int s=P.x<0.?0:1;vec3 a=vec3(1.42,6.40,-.24),q=a,m=vec3(0.);J(q,m,ELB,aEm[s],.42);J(q,m,SHO,aUm[s],1.);vec3 d=q-a;float h=smoothstep(6.6,3.,P.y);q=vec3(d.x*sg,d.yz);q.x+=h*(.050*sin(tm*.95+P.y*1.3+sg)+.10*wd);q.z+=h*.060*sin(tm*.8+P.y*1.1+P.x*2.);return q;}
vec3 rob(vec3 P){float h=pow(smoothstep(6.2,.0,P.y),1.6);float r=length(P.xz)+.001;float t_=atan(P.x,P.z);float wv=sin(tm*.9+P.y*1.05+t_*2.)*.55+sin(tm*.62+P.y*.6-t_*3.)*.45;vec3 q=vec3(0.);q.xz+=P.xz/r*h*.075*wv;q.x+=h*(.045*sin(tm*.7+P.y*.7)+.09*wd);q.z+=h*.045*sin(tm*.55+P.y*.8+1.);return q;}
vec3 crn(vec3 c,float id){vec3 q=c-vec3(0.,8.7,-.3);q=mix(vec3(0.,.25,.05),q*vec3(1.+.10*op,1.+.06*op,1.),1.);q=hS*q+vec3(0.,8.7,-.3);q.y+=.040*sin(tm*.7+id*1.7);q.x+=.016*sin(tm*.5+id*2.3);q.z+=.03*sin(tm*.45+id*3.1);return q;}
void main(){vec3 P=aP.xyz*vec3(8.8,10.8,6.)+vec3(-4.4,-.4,-3.4),N=aN.xyz,q=P,m=N;float cd=floor(aP.w*65535.+.5);mt=mod(cd,16.);float pt=floor(cd/16.);ao=aN.w;pr=P;nr=N;uvv=aU;x=aX;ho=vec3(0.);
 float sg=P.x<0.?-1.:1.;int s=P.x<0.?0:1;
#if KIND==0
 if(pt<.5||(pt>2.5&&pt<3.5)||pt>7.5){q.x*=sg;m.x*=sg;
  if(pt>7.5){q=SHO+aCm[s]*(q-SHO)+vec3(.02,.03,0.)*op;m=aCm[s]*m;}
  else{if(aF.x+aF.y+aF.z>.002){int f=int(floor(aF.w*5.1+.5)),b=s*15+f*3;J(q,m,fP[f*3+2],fM[b+2],aF.z);J(q,m,fP[f*3+1],fM[b+1],aF.y);J(q,m,fP[f*3],fM[b],aF.x);}
   J(q,m,WRI,aWm[s],aW.z);J(q,m,ELB,aEm[s],aW.y);J(q,m,SHO,aUm[s],aW.x);}
  q.x*=sg;m.x*=sg;}
 if(pt<.5)J(q,m,NEC,hM,aW.w);
 else if(pt<1.5)J(q,m,NEC,hM,1.);
 else if(pt<2.5){float ax=abs(q.x),id=ax<.26?0.:sign(q.x)*(ax<.565?1.:2.);J(q,m,vec3(0.,9.4,-.1),tS,1.);q.y+=.035*sin(tm*.85+id*1.7);q.x+=.010*sin(tm*.6+id*2.3);}
 uvv=vec2(aW.w,0.);
#elif KIND==1
 q+=aX.x>1.5?slv(P):rob(P);
#elif KIND==2
 if(pt<8.){float id=aU.x;q=P-aX;vec3 a=vec3(.10*sin(tm*.31+id*2.),.35*sin(tm*.23+id*1.3),.06*sin(tm*.27+id));q=ra(q,vec3(0.,1.,0.),a.y);q=ra(q,vec3(1.,0.,0.),a.x);q=ra(q,vec3(0.,0.,1.),a.z);m=ra(m,vec3(0.,1.,0.),a.y);q+=crn(aX,id);}
 else{float k=floor(aU.y/64.),id=fract(aU.y)*40.;vec3 c=aX;float fl=step(1.5,k);float a=fl*(tm*(.12+.10*fract(id*.37)))+(1.-fl)*.05*sin(tm*.6+id);vec3 ax=normalize(vec3(sin(id),cos(id*1.7),sin(id*2.3)+.3));q=ra(P-c,ax,a);m=ra(N,ax,a);
  if(k>3.5)c=crn(c,id);else{c+=(k==1.||k==3.)?slv(c):rob(c);c+=fl*vec3(.05*sin(tm*.5+id),.09*sin(tm*.42+id*1.9),.05*sin(tm*.37+id*2.7));}q+=c;}
#elif KIND==3
 q=faceM(q);{float w=smoothstep(7.98,8.26,q.y);J(q,m,NEC,hM,w);}
#elif KIND==4
 J(q,m,NEC,hM,1.);
#elif KIND==5
 {vec3 o=aO.xyz;float lo_=smoothstep(8.45,7.7,q.y);q.x+=lo_*(.018*sin(tm*1.15+q.y*3.+sign(q.x)*.6)+.030*wd);q.z+=lo_*.020*sin(tm*.9+q.y*2.6+q.x*2.);float w=1.-.22*lo_;vec3 z=vec3(0.);J(q,m,NEC,hM,w);ho=mix(o,hM*o,w);}
#endif
 {float b=smoothstep(6.0,7.4,P.y);q.y+=.022*br*b;if(pt<.5||(pt>3.5&&pt<4.5)){float ch=exp(-pow((P.y-7.1)/.45,2.))*(1.-smoothstep(.75,1.0,abs(P.x)));q.z+=P.z*.030*br*ch;q.x+=P.x*.014*br*ch;}}
 vec4 w=modelMatrix*vec4(q,1.);p=q;n=m;sp=lm*vec4(q,1.);
#ifdef DEPTH
 gl_Position=sp;
#else
 gl_Position=projectionMatrix*viewMatrix*w;
#endif
}`;
const CQS_FR = `float h1(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float fray(vec3 x_){float v=fract(x_.x)/.45;if(v<.55)return -1.;vec2 b=floor(x_.yz/.105),b2=floor(x_.yz/.32);float r=h1(vec3(b,3.)),r2=h1(vec3(b2,8.));return v-(1.02-.42*r*r2-.16*r);}
`;
const CQS_FS = `precision highp float;
varying vec3 p,n,pr,nr,ho;varying vec4 sp;varying vec3 x;varying vec2 uvv;varying float ao,mt;
uniform vec3 L,Lc,rim,eye,eG,col;uniform float glw,un,blue,shOn,TM,ex,mo,fade;uniform sampler2D sm,tS_,tE,fA,fR,fN;
${CQS_FR}
float upk(vec4 v){return dot(v,vec4(1.,1./255.,1./65025.,1./16581375.));}
float shd(vec3 N){if(shOn<.5)return 1.;vec3 q=sp.xyz/sp.w*.5+.5;float b=.0016+.0040*(1.-max(dot(N,L),0.)),s=0.;float a=h1(vec3(gl_FragCoord.xy,1.))*6.28;for(int i=0;i<SMP;i++){float f=float(i),r=sqrt((f+.5)/float(SMP))*.0030,w=f*2.4+a;s+=step(q.z-b,upk(texture2D(sm,q.xy+vec2(cos(w),sin(w))*r)));}return s/float(SMP);}
vec3 env(vec3 d,float r){float k=r*.55+.05;vec3 c=mix(vec3(.030,.027,.026),vec3(.056,.054,.054),smoothstep(-.6,.9,d.y));
c+=vec3(1.9,1.8,1.7)*smoothstep(.80-k,1.-k*.4,dot(d,vec3(-.7259,.4356,.5324)))*(1.-.5*r);c+=vec3(.60,.62,.70)*smoothstep(.78-k,1.-k*.3,dot(d,vec3(.8428,.3470,-.4165)))*1.3;c+=vec3(.55,.56,.62)*smoothstep(.82-k,1.-k*.3,dot(d,vec3(-.7493,.4683,-.4683)));c+=vec3(.75,.7,.66)*smoothstep(.86-k,1.-k*.3,dot(d,vec3(.4969,.6776,.5421)))*.7;c+=vec3(.060,.046,.034)*smoothstep(.1,-.9,d.y);return c;}
vec3 bump(vec3 N,float h,float k){vec3 a=dFdx(p),b=dFdy(p);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*N-g);}
vec3 aces(vec3 c){return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
void out_(vec3 c){if(TM>.5){c=aces(c*ex);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.25);}gl_FragColor=vec4(c*fade,fade);}
void main(){
#if KIND==1
 if(fray(x)>0.)discard;
#endif
 vec3 N=normalize(n),v=normalize(eye-p);
#if KIND==1||KIND==5
 if(!gl_FrontFacing)N=-N;
#endif
 if(dot(N,v)<-.2)N=-N;
 vec3 gE=vec3(4.6,1.95,.42),al=vec3(.03),E=vec3(0.),q=pr;q.x=abs(q.x)+.13*sin(pr.y*3.)*step(pr.x,0.);float cav=0.,A=ao,ro=.4,me=0.,sh=0.,fw=length(fwidth(p));
 vec3 bw=pow(abs(nr),vec3(6.));bw/=bw.x+bw.y+bw.z;
 #define TRI(f,o) (texture2D(tS_,q.zy*(f)+o)*bw.x+texture2D(tS_,q.xz*(f)+o+.37)*bw.y+texture2D(tS_,q.xy*(f)+o+.71)*bw.z).rgb
#if KIND==0||KIND==2||KIND==3
 vec3 T=TRI(.5,.0);vec3 T2=TRI(.13,.21);float n1=T.b,n2=T2.b,e=T.r*T.r*.10,e2=T.g*T.g*.030;
#endif
#if KIND==0||KIND==2
 if(mt>4.5&&mt<5.5){al=vec3(.010,.011,.014);ro=.06;sh=4.;float f=T.b;E+=vec3(.10,.115,.15)*f*f*.6+vec3(.16,.18,.24)*pow(1.-abs(dot(N,v)),2.);}
 else if((mt>1.5&&mt<2.5)||(mt>6.5&&mt<7.5)){float g1=n1;al=mix(vec3(.36,.205,.075),vec3(.86,.585,.27),smoothstep(.25,.75,g1*.6+n2*.4));float dirt=smoothstep(.60,.35,A)+smoothstep(.62,.85,T2.b)*.15;al*=mix(1.,.22,clamp(dirt,0.,1.));ro=.25+.20*g1+.2*dirt;me=1.;N=bump(N,g1*.6,.012*smoothstep(.016,.004,fw));E+=gE*al*un*glw*.05*smoothstep(.60,.22,A);
  if(mt>6.5){float tp=uvv.x,rg=smoothstep(.45,.75,n1);E+=vec3(4.4,2.7,.95)*un*glw*(.55*smoothstep(.45,1.,tp)+.05)*(.55+.45*rg);al*=mix(.55,1.,tp);}}
 else{float sw=.0017+fw*.42;float seam=smoothstep(sw+.0012,sw*.30,e)*min(1.,.0021/sw+.10)*(mt>.5&&mt<1.5?smoothstep(.42,.62,n2):1.)*.8,dep=smoothstep(.014,.0,e);float lit=smoothstep(.35,.65,texture2D(tS_,q.yx*.09+.5).b);if(mt>7.5&&mt<8.5){lit*=mix(.15,1.,un);seam*=.35+.5*un;}float ga=smoothstep(.30,.68,texture2D(tS_,q.yz*.11+q.x*.05).b);lit=mix(lit,max(lit,ga),un);seam*=1.+.7*un*ga;
  al=mix(vec3(.0085,.0075,.007),vec3(.026,.0225,.0200),n1);if(mt<.5)al*=1.15;ro=.30+.32*n1;me=mt<.5?.0:.25;sh=1.;ro=mix(ro,.85,dep);cav=dep;float bf=smoothstep(.0045,.0012,fw);float c2=smoothstep(.012,.001,e2);N=bump(N,-dep*.30*bf+n1*.34-c2*.18*bf,.016);cav=max(cav,c2*.7);al*=(1.-.55*dep)*(1.-.45*c2);al*=1.-.30*un;sh*=1.-.45*un;
  ro=mix(ro,.62,seam);vec3 gold=vec3(.40,.24,.085);al=mix(al,gold*.7,seam*(1.-lit)*.75);me=mix(me,1.,seam*(1.-lit)*.75);E+=gE*seam*lit*(.18+.5*n1)*.55*glw;E+=gE*.007*lit*exp(-e*60.)*glw;
  {float gp=smoothstep(.34,.10,A)*un*(mt>9.5?.12:1.);float pw=fw*2.2;float vn=smoothstep(.0050+pw,.0006,e)*1.5*(.0062/(.0050+pw))+smoothstep(.0045+pw*1.2,.0005,e2)*.8*(.0050/(.0045+pw*1.2))*smoothstep(.3,.7,n2);E+=gE*gp*vn*.42*glw;}
#if KIND==2
  if(mt>9.5){float ed=uvv.x,sd=uvv.y,fc=floor(mod(sd,64.)/8.),id=fract(sd)*40.;float ge_=smoothstep(.0030+fw*.8,.0008,ed)*smoothstep(.22,.40,n1);al=mix(al,vec3(.62,.40,.16),ge_);me=mix(me,1.,ge_);ro=mix(ro,.34,ge_);float h=h1(vec3(fc+1.,floor(id*3.),5.));float lf=smoothstep(.945,.96,h)*un;float vv=smoothstep(.0045+fw*2.2,.0008,e)*1.5*(.0060/(.0045+fw*2.2))+smoothstep(.0050+fw*2.5,.0006,e2)*1.1*(.0056/(.0050+fw*2.5));E+=gE*lf*vv*(.10+.20*n1)*glw*(1.-ge_);E+=gE*.05*ge_*un*smoothstep(.5,.8,h1(vec3(id,2.,fc)));}
#endif
 }
#elif KIND==1
 float em=texture2D(tE,uvv).r;vec2 wc=x.yz*260.;float wv=.5+.5*sin(wc.x+3.14*floor(wc.y/3.1416))*sin(wc.y),fa=smoothstep(.010,.003,fw);float g1=texture2D(tS_,x.yz*.45).b;al=mix(vec3(.0075,.0068,.0063),vec3(.0270,.0240,.0215),g1*.7+.3*wv*fa);ro=.86;float hh=wv*.10*fa+g1*.22;float gd=em*step(.5,x.x);float worn=smoothstep(.22,.45,texture2D(tS_,x.yz*1.3+.3).b);gd*=.35+.65*worn;al=mix(al,vec3(.70,.41,.13)*.85,gd);me=gd*.85;ro=mix(ro,.42,gd);hh+=gd*.35;N=bump(N,hh,.010);E+=gE*(.035+.075*un)*gd*glw*smoothstep(.35,.75,texture2D(tS_,x.yz*.12).b);sh=.25;
#elif KIND==3
 vec2 fu=vec2(uvv.x,uvv.y/1.2);vec3 a9=texture2D(fA,fu).rgb,r9=texture2D(fR,fu).rgb,n9=texture2D(fN,fu).rgb*2.-1.;float fb=smoothstep(-.05,.18,nr.z);
 al=mix(mix(vec3(.016,.0145,.0137),vec3(.040,.0355,.0325),n1),a9*a9*.25,fb);ro=mix(.4,r9.r,fb);A*=mix(1.,min(r9.b/max(ao,.05),1.),fb);sh=fb>.5?1.-smoothstep(.75,.95,r9.r):1.;
 {vec3 nn=normalize(nr);vec3 dl=(normalize(n9)-nn)*fb;N=normalize(N+dl);}
 E+=mix(gE,vec3(.5,1.7,4.6),blue)*r9.g*r9.g*4./4.6*fb*glw*(1.+.6*un)*(1.+blue*.8);
 {vec3 f9=(pr-vec3(0.,8.516,-.10))/.142;float ax=abs(f9.x),md=ax<.35?-1.465:ax<.6?mix(-1.455,-1.475,(ax-.35)/.25):mix(-1.475,-1.555,(ax-.6)/.27);float st9=length(dFdy(p))/max(length(dFdy(pr)),1e-7);float ins=max(smoothstep(.045,.02,abs(f9.y-md)),smoothstep(.13,.09,abs(f9.y-md))*smoothstep(1.5,2.4,st9))*step(ax,.87)*smoothstep(.02,.15,mo)*step(1.,f9.z);al*=1.-.97*ins;A*=1.-ins;sh*=1.-ins;E*=1.-ins;}
#elif KIND==4
 {vec2 ey=uvv-eG.xy;float r=length(ey),a=atan(ey.y,ey.x),ir=smoothstep(.45,.41,r),f_=texture2D(tS_,vec2(a*.16,r*.5)).b,ray=.55+.45*sin(a*38.+f_*9.);vec3 ic=mix(vec3(4.2,2.2,.42),vec3(1.9,.58,.05),smoothstep(.08,.42,r))*(.45+.9*f_*ray);ic*=smoothstep(.46,.33,r);float pu=smoothstep(.085,.11,r);al=mix(vec3(.010,.007,.005),vec3(.0),ir);ro=.12;sh=2.;E=mix(vec3(.30,.105,.016)*smoothstep(1.05,.40,r),ic*pu,ir)*glw;E=mix(E,E.zyx*vec3(.35,.8,1.5),blue);}
#elif KIND==5
 {vec3 Tn=normalize(n),o_=normalize(ho);if(dot(o_,v)<0.&&!gl_FrontFacing)o_=o_;float s=shd(o_),id=uvv.y,ac=fract(uvv.x)*2.,al_=floor(uvv.x)/250.;float st=texture2D(tS_,vec2(ac*.055+id*3.7,al_*.35+id*5.)).b,st2=.5+.5*sin(ac*16.+id*40.+st*5.);
 vec3 hc=mix(vec3(.150,.112,.086),vec3(.42,.345,.285),clamp(id*.55+.2*st+.25*st2,0.,1.));o_=normalize(o_+cross(Tn,o_)*(st2-.5)*.5);float tl=dot(Tn,L),tv=dot(Tn,v),sl=sqrt(max(0.,1.-tl*tl)),sv=sqrt(max(0.,1.-tv*tv)),df=mix(sl,1.,.2)*smoothstep(-.5,.7,dot(o_,L)),k=max(0.,sl*sv-tl*tv);float s1=pow(k,90.)*.5,s2=pow(max(0.,sin(acos(clamp(k,-1.,1.)*.999)+1.6908)),26.)*.35;
 vec3 c=hc*df*Lc*.42*s+vec3(1.,.92,.84)*(s1*.55+s2*hc*1.6)*Lc*.42*s*(.4+.6*st2)*smoothstep(-.2,.5,dot(o_,L));vec3 rl=vec3(.7807,.3904,-.4880),rl2=vec3(-.7470,.4202,-.5136);c+=hc*rim*(pow(max(0.,1.-abs(dot(Tn,rl))),2.)*smoothstep(-.1,.8,dot(o_,rl))+pow(max(0.,1.-abs(dot(Tn,rl2))),2.)*smoothstep(-.1,.8,dot(o_,rl2)))*.8;c+=hc*vec3(.075,.08,.095)*(.6+.4*o_.y);c*=mix(.30,1.,ao)*(.72+.28*st2);out_(c*col);return;}
#endif
 float s=shd(N),kv=1.-.85*cav;A*=kv;vec3 F0=mix(vec3(.045+.02*sh),al,me);float nv=max(dot(N,v),.03);vec3 Rf=reflect(-v,N);
 float k2=ro*ro;vec3 h=normalize(L+v);float nh=max(dot(N,h),0.),nl=max(dot(N,L),0.),a2=k2*k2,D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),vis=.25/(mix(nl,1.,k2*.5)*mix(nv,1.,k2*.5)+1e-3);vec3 F=F0+(1.-F0)*pow(1.-max(dot(h,v),0.),5.);
 vec3 c=(al*(1.-me)/3.1416*2.6+min(D*vis,me>.5?9.:1.5)*kv*F)*nl*Lc*s;
 vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);float so=clamp(pow(nv+A,2.)-1.+A,0.,1.);
#if KIND==1
 float kc=1.;
#else
 float kc=0.;
#endif
 c+=env(Rf,ro)*Fe*so*mix(1.,mix(.12,1.,me),kc);vec3 am=env(N,1.)*.55+vec3(.040,.037,.035);c+=al*(1.-me)*am*A*A*2.*mix(1.,.7,kc);
 float rf=pow(1.-nv,3.);c+=rim*(max(dot(N,vec3(.7807,.3904,-.4880)),0.)+max(dot(N,vec3(-.7470,.4202,-.5136)),0.)*.8)*rf*mix(.16,.022,kc)*A*mix(vec3(1.),al*2.,me);
 out_((c+E)*col);}`;
const CQS_K = { skin: 0, cloth: 1, rig: 2, face: 3, eyes: 4, hair: 5 };
const CQS_FG = [[[2.655, 5.215, .03], [2.80, 5.03, .10], [2.89, 4.86, .09]], [[2.565, 5.14, .035], [2.645, 4.93, .12], [2.69, 4.74, .11]], [[2.465, 5.11, .03], [2.485, 4.91, .11], [2.495, 4.74, .10]], [[2.375, 5.14, .015], [2.345, 4.99, .075], [2.325, 4.87, .065]], [[2.40, 5.48, .07], [2.62, 5.44, .16], [2.80, 5.40, .17]]];
/* one figure: the meshes of a form with their materials. tm: 1 = finished colours at once (the galaxy map), 0 = HDR for the glow pass */
function cqsFigure(D, fm, tm) { const V = (x, y, z) => new TH.Vector3(x, y, z), M3 = () => new TH.Matrix3(), g = new TH.Group(), lo = cqsLow();
  const U = { L: { value: V(-.5, .55, .75).normalize() }, Lc: { value: V(2.3, 2.2, 2.1) }, rim: { value: V(.62, .60, .62) }, eye: { value: V(0, 5, 24) }, eG: { value: V(0, 0, 0) }, col: { value: V(1, 1, 1) }, glw: { value: 1 }, un: { value: fm === 2 ? 1 : 0 }, blue: { value: 0 }, shOn: { value: 0 }, TM: { value: tm ? 1 : 0 }, ex: { value: 1 }, fade: { value: 1 }, sm: { value: null }, tS_: { value: D.T[0] }, tE: { value: D.T[1] }, fA: { value: D.T[2] }, fR: { value: D.T[3] }, fN: { value: D.T[4] }, lm: { value: new TH.Matrix4() },
    hM: { value: M3() }, hS: { value: M3() }, tS: { value: M3() }, aUm: { value: [M3(), M3()] }, aEm: { value: [M3(), M3()] }, aWm: { value: [M3(), M3()] }, aCm: { value: [M3(), M3()] }, fM: { value: Array.from({ length: 30 }, M3) }, fP: { value: CQS_FG.flat().map(a => V(...a)) }, br: { value: 0 }, bk: { value: 0 }, mo: { value: 0 }, bw_: { value: 0 }, tm: { value: 0 }, wd: { value: 0 }, op: { value: 0 } };
  const mk = (k, dep) => new TH.ShaderMaterial({ uniforms: U, side: TH.DoubleSide, extensions: { derivatives: true }, vertexShader: (dep ? "#define DEPTH\n" : "") + `#define KIND ${k}\n` + CQS_VS, fragmentShader: dep ? `precision highp float;varying vec4 sp;varying vec3 x;\n${CQS_FR}void main(){${k === 1 ? "if(fray(x)>0.)discard;" : ""}float d=clamp(sp.z/sp.w*.5+.5,0.,.999999);vec4 e=fract(d*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}` : `#define KIND ${k}\n#define SMP ${lo ? 5 : 9}\n` + CQS_FS });
  for (const q of D.parts) { const k = CQS_K[q.n], m = new TH.Mesh(q.g, mk(k, 0)); m.frustumCulled = false; m.userData = { a: m.material, d: mk(k, 1), k }; g.add(m); }
  g.userData = { U, cqs: 1, keepGeo: 1 }; return g; }
const cqsE4 = new Float32Array(9);
function cqsEu(m, a, k) { k = k == null ? 1 : k; const x = a[0] * k, y = a[1] * k, z = a[2] * k, A = Math.cos(x), B = Math.sin(x), C = Math.cos(y), D = Math.sin(y), E = Math.cos(z), F = Math.sin(z); /* Z then X then Y, as sculpted */ m.set(E * C - F * B * D, -F * A, E * D + F * B * C, F * C + E * B * D, E * A, F * D - E * B * C, -A * D, B, A * C); }
function cqsAx(m, k, a) { const c = Math.cos(a), s = Math.sin(a), t = 1 - c, [x, y, z] = k; m.set(t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c); }
const CQS_AX = CQS_FG.map((f, i) => { const v = (a, b) => a.map((q, j) => q - b[j]), nz = a => { const l = Math.hypot(...a); return a.map(q => q / l); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; return nz(x(nz(v(f[2], f[0])), i === 4 ? nz([-.45, -.55, .70]) : [0, 0, 1])); });
function cqsSet(g, o) { const U = g.userData.U; for (const k of ["br", "bk", "mo", "bw_", "tm", "wd", "op", "un", "blue", "fade", "glw"]) if (o[k] != null) U[k].value = o[k]; if (o.eG) U.eG.value.set(o.eG[0], o.eG[1], 0); const h = o.hR || [0, 0, 0]; cqsEu(U.hM.value, h); cqsEu(U.hS.value, h, .30); cqsEu(U.tS.value, h, .35);
  for (let s = 0; s < 2; s++) { const S2 = q => Array.isArray(q[0]) ? q[s] : q; cqsEu(U.aUm.value[s], S2(o.aU)); cqsEu(U.aCm.value[s], S2(o.aU), .22); cqsEu(U.aEm.value[s], S2(o.aE)); cqsEu(U.aWm.value[s], S2(o.aW)); const cu = o.cu[s]; for (let f = 0; f < 5; f++) { const k = f === 4 ? cu * .55 : cu; [.8, 1, .75].forEach((a, j) => cqsAx(U.fM.value[s * 15 + f * 3 + j], CQS_AX[f], k * a)); } } }
/* her stage: HDR picture, shadow map, glow, clear background */
function cqsStage(cv) { const r = glNew({ canvas: cv || document.createElement("canvas"), alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance" }), S = { r, w: 0, h: 0, k: null, fig: {} }; r.setPixelRatio(1); r.autoClear = false; r.outputEncoding = TH.LinearEncoding; r.toneMapping = TH.NoToneMapping; r.setClearColor(0, 0);
  const G2 = r.capabilities.isWebGL2, x = r.getContext(); S.hdr = G2 && !!(x.getExtension("EXT_color_buffer_float") || x.getExtension("EXT_color_buffer_half_float")); S.sc = new TH.Scene(); S.cam = new TH.PerspectiveCamera(26, 1, .5, 120); S.lc = new TH.OrthographicCamera(-6.4, 6.4, 6.4, -6.4, .1, 34);
  const sz = cqsLow() ? 1024 : 2048; S.sm = new TH.WebGLRenderTarget(sz, sz, { minFilter: TH.NearestFilter, magFilter: TH.NearestFilter }); S.qc = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1); S.qs = new TH.Scene(); S.qm = new TH.Mesh(new TH.PlaneBufferGeometry(2, 2)); S.qm.frustumCulled = false; S.qs.add(S.qm);
  const pm = (fs, un) => new TH.ShaderMaterial({ vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "varying vec2 u;" + fs, uniforms: un, depthTest: false, depthWrite: false, blending: TH.NoBlending });
  S.dn = pm("uniform sampler2D a;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5);vec3 s=min(texture2D(a,u+o*px*2.).rgb,vec3(24.));if(th>0.){float l=max(s.r,max(s.g,s.b));s*=max(0.,l-th)/max(l,1e-3);}c+=s;}gl_FragColor=vec4(c*.25,1.);}", { a: { value: null }, px: { value: new TH.Vector2() }, th: { value: 0 } });
  S.bl = pm("uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.3162;c+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}", { a: { value: null }, d: { value: new TH.Vector2() } });
  S.fi = pm("uniform sampler2D a,b0,b1,b2,b3;uniform float ex,bloom,fade;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}vec3 gr(vec3 m){m=pow(aces(m*ex),vec3(1./2.2));float l=dot(m,vec3(.3,.59,.11));m=mix(vec3(l),m,1.04);return clamp(mix(m,m*m*(3.-2.*m),.25),0.,1.);}void main(){vec4 m=texture2D(a,u);vec3 b=(texture2D(b0,u).rgb*.30+texture2D(b1,u).rgb*.28+texture2D(b2,u).rgb*.24+texture2D(b3,u).rgb*.18)*bloom;float k=clamp(m.a,0.,1.);vec3 g=gr(b);float ga=max(g.r,max(g.g,g.b));ga=ga*ga;g*=ga;vec3 c=k>.003?gr(m.rgb/k+b):vec3(0.);gl_FragColor=vec4(c*k+g*(1.-k),k+ga*(1.-k))*fade;}", { a: { value: null }, b0: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, ex: { value: 1 }, bloom: { value: .8 }, fade: { value: 1 } });
  return S; }
function cqsSize(S, w, h) { if (S.w === w && S.h === h) return; S.w = w; S.h = h; S.r.setSize(w, h, false); if (!S.hdr) return; if (S.main) { S.main.dispose(); S.mip.forEach(p => p.forEach(t => t.dispose())); } const rt = (a, b, ms) => { const o = { type: TH.HalfFloatType, format: TH.RGBAFormat, minFilter: TH.LinearFilter, magFilter: TH.LinearFilter, depthBuffer: !!ms }, t = ms ? new TH.WebGLMultisampleRenderTarget(a, b, o) : new TH.WebGLRenderTarget(a, b, o); if (ms) t.samples = 4; return t; }; S.main = rt(w, h, 1); S.mip = [2, 3, 4, 5].map(i => [rt(Math.max(2, w >> i), Math.max(2, h >> i)), rt(Math.max(2, w >> i), Math.max(2, h >> i))]); }
function cqsDraw(S, g, w, h, V, fresh) { cqsSize(S, w, h); const r = S.r, U = g.userData.U, c = S.cam; if (g.parent !== S.sc) S.sc.add(g); S.sc.children.forEach(o => { if (o.userData.cqs) o.visible = o === g; }); c.fov = V.f; c.aspect = w / h; c.up.set(0, 1, 0); c.position.set(...V.e); c.lookAt(V.c[0], V.c[1], V.c[2]); if (V.sh) c.setViewOffset(w, h, -V.sh[0] * w, -V.sh[1] * h, w, h); else c.clearViewOffset(); c.updateProjectionMatrix(); U.eye.value.copy(c.position);
  const L = U.L.value, l = S.lc; l.position.set(0, 5.2, 0).addScaledVector(L, 16); l.lookAt(0, 5.2, 0); l.updateMatrixWorld(); U.lm.value.multiplyMatrices(l.projectionMatrix, l.matrixWorldInverse);
  if (fresh !== false) { U.sm.value = null; g.children.forEach(m => { m.material = m.userData.d; }); r.setRenderTarget(S.sm); r.setClearColor(0xffffff, 1); r.clear(); r.render(S.sc, l); } g.children.forEach(m => { m.material = m.userData.a; }); U.sm.value = S.sm.texture; U.shOn.value = 1; U.TM.value = S.hdr ? 0 : 1; r.setClearColor(0, 0);
  if (!S.hdr) { r.setRenderTarget(null); r.clear(); r.render(S.sc, c); return r.domElement; }
  r.setRenderTarget(S.main); r.clear(); r.render(S.sc, c); const pass = (m, t) => { S.qm.material = m; r.setRenderTarget(t); r.render(S.qs, S.qc); }; let a = S.main.texture, pw = w, ph = h;
  S.mip.forEach((p, i) => { const D = S.dn.uniforms, B = S.bl.uniforms; D.a.value = a; D.px.value.set((i ? 1 : 2) / pw, (i ? 1 : 2) / ph); D.th.value = i ? 0 : 1.05; pass(S.dn, p[0]); pw = p[0].width; ph = p[0].height; B.a.value = p[0].texture; B.d.value.set(1 / pw, 0); pass(S.bl, p[1]); B.a.value = p[1].texture; B.d.value.set(0, 1 / ph); pass(S.bl, p[0]); a = p[0].texture; S.fi.uniforms["b" + i].value = a; }); S.fi.uniforms.a.value = S.main.texture; pass(S.fi, null); return r.domElement; }
