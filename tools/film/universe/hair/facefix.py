# facefix.py DIR...: Hale and Varn are filmed from the uncut painting with smooth depth, so no hair can come loose
import sys,os,shutil,cv2,glob
O="C:/tmp/n1/cq/lite/im2/"; I="C:/tmp/n1/cu/st/im/"
for n in("hale","varn1"):
    if not os.path.exists(O+n+"_a.jpg"): cv2.imwrite(O+n+"_a.jpg",cv2.imread(I+n+"_f.png",-1)[...,:3],[1,96])
rd=lambda p:open(p,encoding="utf-8",newline="").read()
def wr(p,s):
    if not os.path.exists(p+".before_hair"): shutil.copyfile(p,p+".before_hair")
    open(p,"w",encoding="utf-8",newline="").write(s)
OLD="const [f,b,d]=await Promise.all([tex(`/im/${k}_f.png`),tex(`/im/${k}_b.jpg`),tex(`/im/${k}_d.jpg`)]);const p=plate({a:b,b,f,d,"
NEW="const [f,d]=await Promise.all([tex(`/im/${k}_a.jpg`),tex(`/im/${k}_w.png`)]);const p=plate({a:f,b:f,f,d,whole:1,"
A="  if(layer>.5){"
B="""  if(layer>1.5){vec2 q=p;for(int i=0;i<8;i++)q=p+pan*rel*mix(.25,1.,texture2D(d,q).r);vec3 D=texture2D(d,q).rgb;c=L(texture2D(f,q).rgb);float w=D.g*smoothstep(.97,.72,D.r);if(com>.5){vec2 s=vec2(q.x*ia,q.y);c+=w*(cs(s,vec2(1.45,.62),.055,.1,1.)+cs(s,vec2(1.55,.8),.04,.55,.45)+cs(s,vec2(1.5,.45),.047,.8,.6)+cs(s,vec2(1.6,.7),.034,.32,.25));}vec3 B=c;c+=B*w*cold*cc*3.;float side=smoothstep(.55,.0,p.x);float sf=.82+.18*sin(t*2.1)*sin(t*3.7+1.);c*=1.+(fl*(sf-1.))*side*1.6;c+=D.b*B*cc*cold*smoothstep(.35,.95,p.x)*2.4*(.7+.3*sin(t*2.6));}
  else if(layer>.5){"""
for d in sys.argv[1:]:
    for n in("hale","varn1"):
        for e in("_a.jpg","_w.png"): shutil.copyfile(O+n+e,f"{d}/im/{n}{e}")
    for p in[f"{d}/shots.js",f"{d}/shots_s12.js",f"{d}/h14/shots.js"]:
        if os.path.exists(p):
            s=rd(p)
            if NEW in s: print("done already",p); continue
            assert s.count(OLD)==1,p; wr(p,s.replace(OLD,NEW)); print("shot code",p)
    for p in[f"{d}/stage.html",f"{d}/stage9.html",f"{d}/h14/stage.html"]:
        if os.path.exists(p):
            s=rd(p)
            if "layer>1.5" in s: print("done already",p); continue
            assert s.count(A)==1 and s.count("layer:{value:o.b?1:0}")==1,p; wr(p,s.replace(A,B).replace("layer:{value:o.b?1:0}","layer:{value:o.whole?2:o.b?1:0}")); print("stage",p)
# the camera never looks past the edge of the painting
E1="fin.uniforms.grain.value=.045;fin.uniforms.bloom.value=.7;Object.assign(fin.uniforms.stc.value,o.stc||V(1,.7,.35));if(o.gr)o.gr(fin.uniforms);"
E2=E1+"{const lo=Math.max(0,1.065-Math.min(o.z[0],o.z[1])),oa=W/H,ia=16/9,rx=oa>ia?1:oa/ia,ry=oa>ia?ia/oa:1,k=(c,z)=>[Math.min(1-rx/2/z-.024,Math.max(rx/2/z+.024,c[0])),Math.min(1-ry/2/z-.012,Math.max(ry/2/z+.012,c[1]))];o={...o,z:[o.z[0]+lo,o.z[1]+lo]};o.c0=k(o.c0,o.z[0]);o.c1=k(o.c1,o.z[1])}"
for d in sys.argv[1:]:
    for p in[f"{d}/shots.js",f"{d}/shots_s12.js",f"{d}/h14/shots.js"]:
        if os.path.exists(p):
            s=rd(p)
            if E2 in s: continue
            i=s.index("const face="); j=s.index(E1,i); wr(p,s[:j]+E2+s[j+len(E1):]); print("edges",p)
