"""v883: the Great Stars, closer to the owner's paintings ("Some inspiration for some stars", 15 images): turbulent filament surfaces
with white-hot active regions and dark lanes, a wispy flame fringe round every limb, fiery fibrous prominences, glare spikes only where
a star really has them, and per-star rework (the Twins with a bridge of fire and a glowing orbit, Caldera with field lines and a
fibrous beam, the Veil in real cloud, the Shroud in billowing orange shells, the Loom with ring arcs and spires, the Warden's dust
ring). The owner's paintings become the stars' pages and Archive cards where one fits."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 882;", "const GAME_V = 883;")
# 3-octave noise for the cheaper layers
rep("float gf(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*gn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}`;",
    "float gf(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*gn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}\nfloat gf3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*gn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s*1.15;}`;")
# the surface: warped turbulence, bright filament veins, white-hot active regions, dark lanes, a burning limb
rep('''"void main(){vec3 p=normalize(vP)*uF+uSd;float t=uT*.06;float g=gf(p+vec3(t,-t*.7,t*.4));float c=gf(p*3.3-vec3(t*1.6,t,0.));float v=g*.6+c*.4;float sp=smoothstep(.7,.76,gf(p*.6+vec3(17.,3.,t*.15)))*uSp;vec3 col=mix(uC0,uC1,smoothstep(.22,.7,v));col=mix(col,uC2,smoothstep(.6,.88,v));col*=1.-sp*.75;float mu=clamp(dot(normalize(vN),normalize(vV)),0.,1.);col*=.5+.75*pow(mu,.45);col+=uC1*pow(1.-mu,2.5)*1.1;gl_FragColor=vec4(col*uI,1.);}"''',
    '''(o.lo ? "#define LO\\n" : "") + "void main(){vec3 p=normalize(vP)*uF+uSd;float t=uT*.05;\\n#ifdef LO\\nvec3 q=p+vec3(gf3(p+vec3(t,0.,0.)))*1.4;\\n#else\\nvec3 q=p+vec3(gf(p+vec3(t,0.,0.)),gf(p+vec3(0.,t*1.3,5.2)),gf(p+vec3(3.1,0.,t*.8)))*1.6;\\n#endif\\nfloat g=gf(q);float rd=1.-abs(2.*gf3(q*2.4+vec3(0.,t*.6,0.))-1.);float fil=pow(rd,7.);float cel=gf3(p*7.+vec3(t*2.));float hot=smoothstep(.6,.82,gf3(p*.9+vec3(11.,t*.3,4.)));float sp=smoothstep(.7,.76,gf3(p*.6+vec3(17.,3.,t*.15)))*uSp;vec3 col=mix(uC0*.55,uC1,smoothstep(.28,.74,g));col=mix(col,uC0*.3,(1.-smoothstep(.22,.5,g))*.55);col+=uC2*fil*.55+uC1*fil*.35+uC2*hot*hot*.75+uC1*cel*.1;col*=1.-sp*.8;float mu=clamp(dot(normalize(vN),normalize(vV)),0.,1.);col*=.6+.5*pow(mu,.35);col+=mix(uC1,uC2,.35)*pow(1.-mu,3.)*1.5;gl_FragColor=vec4(col*uI*.82,1.);}"''')
# prominences: fibrous, flickering flame rather than smooth tubes
rep('''fragmentShader: "uniform float uT,uA,uD;uniform vec3 uC;varying vec2 vU;varying vec3 vN,vV;void main(){float s=vU.x;float fl=fract(s*4.-uT*.35*uD);float b=.3+.7*pow(fl,2.5);float e=sin(s*3.14159);float mu=abs(dot(normalize(vN),normalize(vV)));float a=b*pow(e,.6)*(.35+.65*mu)*uA;gl_FragColor=vec4(mix(uC*1.5,vec3(1.,.95,.85),b*.3)*a*1.8,a);}" }); }''',
    '''fragmentShader: "uniform float uT,uA,uD;uniform vec3 uC;varying vec2 vU;varying vec3 vN,vV;" + GS_GLSL + "void main(){float s=vU.x;float n=gf3(vec3(s*16.-uT*.45*uD,vU.y*5.,uT*.15));float fl=pow(n,1.7);float e=pow(sin(s*3.14159),.45);float mu=abs(dot(normalize(vN),normalize(vV)));float a=(.1+1.1*fl)*e*smoothstep(0.,.7,mu)*uA;gl_FragColor=vec4(mix(uC*1.3,vec3(1.,.96,.88),fl*.3)*a*1.3,a);}" }); }
/* v883 the flame fringe: wisps of burning gas standing off the limb, like the owner's paintings */
function gsFringeMat(U, c, sd, k) { return new TH.ShaderMaterial({ uniforms: { uT: U, uC1: { value: gsV3(c[1]) }, uC2: { value: gsV3(c[2]) }, uSd: { value: sd || 0 }, uK: { value: k || 1 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false,
  vertexShader: "varying vec3 vP,vN,vV;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",
  fragmentShader: "uniform float uT,uSd,uK;uniform vec3 uC1,uC2;varying vec3 vP,vN,vV;" + GS_GLSL + "void main(){vec3 d=normalize(vP);float t=uT*.04;float mu=clamp(dot(normalize(vN),normalize(vV)),0.,1.);float ring=smoothstep(0.,.5,mu)*(1.-smoothstep(.5,.9,mu));float w=1.-abs(2.*gf3(d*9.*uK+vec3(uSd,t*2.,-t))-1.);float fil=pow(w,5.);float b=gf3(d*3.+vec3(t,uSd,0.));float a=ring*(.08+fil*.9)*(.5+.8*b);gl_FragColor=vec4(mix(uC1,uC2,fil*.45)*a*1.25,a);}" }); }''')
# every body gets two fringes; glare spikes only where a star has them
rep("const core = new TH.Mesh(new TH.SphereGeometry(R, lo ? 36 : 56, lo ? 24 : 40), gsCoreMat(U, c, o)); g.add(core);",
    "const core = new TH.Mesh(new TH.SphereGeometry(R, lo ? 36 : 56, lo ? 24 : 40), gsCoreMat(U, c, Object.assign({ lo }, o))); g.add(core);\n  const fringe = [[1.16, 1], [1.38, .7]].slice(0, lo ? 1 : 2).map(([k, f]) => { const m = new TH.Mesh(new TH.SphereGeometry(R * k, lo ? 32 : 48, lo ? 20 : 32), gsFringeMat(U, c, (o.sd || 0) * 3.7 + k, f)); g.add(m); return m; }); /* v883 */")
rep("const B = { g, det, core, cor, rays, R, c, loops: [], flow: null, cme: [], fl: [], s: o.sc || 1 };", "const B = { g, det, core, cor, rays, R, c, loops: [], flow: null, cme: [], fl: [], s: o.sc || 1, rk: o.rk || .18, fringe };")
rep("B.rays.material.opacity = .95 * cl;", "B.rays.material.opacity = B.rk * cl;")
# prominences: thicker, each with two thinner strands wound beside it
rep("const cv = new TH.CatmullRomCurve3(pts), mt = gsLoopMat(U, j % 3 === 2 ? c[2] : c[1], j % 2 ? 1 : -1), tube = new TH.Mesh(new TH.TubeGeometry(cv, 40, R * (.045 + rnd() * .035), 7, false), mt);\n    det.add(tube);",
    "const cv = new TH.CatmullRomCurve3(pts), mt = gsLoopMat(U, j % 3 === 2 ? c[2] : c[1], j % 2 ? 1 : -1), tube = new TH.Mesh(new TH.TubeGeometry(cv, 40, R * (.06 + rnd() * .05), 7, false), mt);\n    for (let k2 = 0; k2 < (lo ? 0 : 2); k2++) { const off = tw.clone().normalize().multiplyScalar(R * (k2 ? .09 : -.08)), p2 = pts.map((v, q) => v.clone().add(off.clone().multiplyScalar(Math.sin(q / 8 * Math.PI) * (1 + k2 * .5)))); tube.add(new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(p2), 40, R * .025, 5, false), mt)); }\n    det.add(tube);")
# the Shroud burns orange (the owner's painting)
rep('c: ["#0c6a7a", "#7ff0ff", "#ffffff"], gn: "The Ghost Pod"', 'c: ["#6a1806", "#ff8a3a", "#fff0d8"], gn: "The Ghost Pod"')
s = s.replace("A dying star throwing off its outer layers in glowing shells, one after another.", "A dying star throwing off its outer layers in billowing shells of fire, one after another.")
rep('''float n=gf(normalize(vP)*3.);float a=(rim*.9+.08)*(.5+n)*uA;gl_FragColor=vec4(uC*a,a);}" });
    for (let q = 0; q < 3; q++) { const m = new TH.Mesh(new TH.SphereGeometry(1, 40, 28), sm(q === 1 ? "#ff5a4a" : "#40e0f0")); m.scale.set(1, .8, 1); grp.add(m); sh.push(m); }
    X.tick = t => sh.forEach((m, q) => { const u = ((t * .00002) + q / 3) % 1, r = R * (2 + u * 12); m.scale.set(r, r * .82, r); m.material.uniforms.uA.value = Math.sin(u * Math.PI) * .9; m.rotation.y = q + u; }); }''',
    '''float n=gf(normalize(vP)*2.6+vec3(uA*3.));float cl=pow(n,1.8)*2.2;float a=(rim*.75+.1)*cl*uA;gl_FragColor=vec4(mix(uC,vec3(1.,.93,.85),pow(n,3.)*1.4)*a,a);}" });
    const SC5 = ["#ffb070", "#ff6a40", "#ffe0c0", "#d8505a", "#ff9a50"]; for (let q = 0; q < (lo ? 3 : 5); q++) { const m = new TH.Mesh(new TH.SphereGeometry(1, 48, 32), sm(SC5[q])); m.scale.set(1, .85, 1); grp.add(m); sh.push(m); }
    X.tick = t => sh.forEach((m, q) => { const u = ((t * .000014) + q / sh.length) % 1, r = R * (1.6 + u * 9); m.scale.set(r, r * .86, r); m.material.uniforms.uA.value = Math.sin(u * Math.PI) * 1.4; m.rotation.y = q * 1.7 + u * .6; }); }''')
# the Twins: one turning pair joined by a bridge of fire, a glowing orbit round both
rep('''else if (D.t === "binary") { const A = body(R, D.c, { loops: 4 }), B = body(R * .8, D.c2, { loops: 3 }); A.R2 = 1;''',
    '''else if (D.t === "binary") { const A = body(R, D.c, { loops: 4, rk: .45 }), B = body(R * .8, D.c2, { loops: 3, rk: .45 }); A.R2 = 1; const orb = new TH.Group(); grp.add(orb); orb.add(A.g); orb.add(B.g); { const d = R * 5.2; A.g.position.set(d * .44, 0, 0); B.g.position.set(-d * .56, 0, 0);
      for (let k = 0; k < (lo ? 2 : 5); k++) { const P = []; for (let q = 0; q <= 12; q++) { const u = q / 12; P.push(new TH.Vector3(d * .44 - R + (-(d - R * 1.8)) * u, Math.sin(u * Math.PI) * R * (k - 2) * .18 + Math.sin(u * 9 + k) * R * .05, Math.sin(u * Math.PI) * R * (k % 2 ? .35 : -.3))); } orb.add(new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(P), 36, R * (k === 2 ? .09 : .04), 5, false), gsLoopMat(U, k % 2 ? D.c2[1] : D.c[2], k % 2 ? 1 : -1))); }
      const el = new TH.Mesh(new TH.TorusGeometry(d * 1.05, R * .03, 6, 160), new TH.MeshBasicMaterial({ color: 0xffd8b0, transparent: true, opacity: .55, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); el.rotation.x = Math.PI / 2; el.scale.set(1, .62, 1); grp.add(el); X.orb = orb; }''')
rep('''X.tick = (t, dt) => { const a = t * .00008, d = R * 5.2; A.g.position.set(Math.cos(a) * d * .44, 0, Math.sin(a) * d * .44); B.g.position.set(-Math.cos(a) * d * .56, 0, -Math.sin(a) * d * .56); const P = st.geometry.attributes.position;''',
    '''X.tick = (t, dt) => { orb.rotation.y = -t * .00006; const P = st.geometry.attributes.position; orb.updateMatrixWorld(true);''')
rep("for (let q = 0; q < sQ.length; q++) { sQ[q] = (sQ[q] + dt * .00009) % 1; const u = sQ[q], s0 = B.g.position, s1 = A.g.position,", "for (let q = 0; q < sQ.length; q++) { sQ[q] = (sQ[q] + dt * .00009) % 1; const u = sQ[q], s0 = B.g.getWorldPosition(GS_V0).sub(grp.position), s1 = A.g.getWorldPosition(GS_V1).sub(grp.position),")
rep("/* the twelve, each with what makes it itself */", "/* the twelve, each with what makes it itself */\nlet GS_V0 = null, GS_V1 = null;")
rep("function buildGStar(W, i) { const D = GS_DEF[i],", "function buildGStar(W, i) { if (!GS_V0) { GS_V0 = new TH.Vector3(); GS_V1 = new TH.Vector3(); } const D = GS_DEF[i],")
# Caldera: field lines and a fibrous, streaming beam (the owner's painting)
rep('''fragmentShader: "uniform vec3 uC;varying vec2 vU;void main(){float w=pow(sin(vU.x*6.28318*.5)*1.,1.);float a=pow(1.-vU.y,2.4)*.5*(.35+.65*abs(sin(vU.x*3.14159)));gl_FragColor=vec4(mix(uC,vec3(1.),(1.-vU.y)*.5)*a,a);}" });''',
    '''fragmentShader: "uniform vec3 uC;uniform float uT;varying vec2 vU;" + GS_GLSL + "void main(){float st=gf3(vec3(vU.x*14.,vU.y*10.-uT*1.5,0.));float a=pow(1.-vU.y,1.7)*.62*(.25+1.1*pow(st,1.5))*(.4+.6*abs(sin(vU.x*3.14159)));gl_FragColor=vec4(mix(uC,vec3(1.),(1.-vU.y)*.6)*a,a);}" }); bm.uniforms.uT = U;
    { const fg = new TH.Group(); pv.add(fg); for (let q = 0; q < (lo ? 6 : 12); q++) { const Lf = R * (4 + (q % 4) * 2.2), P = []; for (let s2 = 0; s2 <= 48; s2++) { const th = .15 + s2 / 48 * (Math.PI - .3), r = Lf * Math.sin(th) * Math.sin(th); P.push(new TH.Vector3(r * Math.sin(th), r * Math.cos(th), 0)); }
      const tb = new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(P), 48, R * .05, 4, false), gsLoopMat(U, q % 3 ? D.c[1] : "#c8a0ff", q % 2 ? 1 : -1)); tb.rotation.y = q / (lo ? 6 : 12) * TAU; fg.add(tb); } X.fg = fg; }''')
rep("const neb = addRing(R * 6, R * 16, D.c[1], .22, .3); X.tick = t => { sp.rotation.y = t * .004; neb.rotation.z = t * .00003; }; }",
    '''const neb = addRing(R * 6, R * 16, "#7a6aff", .16, .3); const db = pts(lo ? 150 : 400, (q, cl) => { cl.set(q % 4 ? "#6a7aa8" : "#ff9a6a").multiplyScalar(.6); const a = Math.random() * TAU, rr = R * (5 + Math.random() * 14); const v = new TH.Vector3(Math.cos(a) * rr, (Math.random() - .5) * R * 1.2, Math.sin(a) * rr * .7).applyAxisAngle(new TH.Vector3(0, 0, 1), .5); return [v.x, v.y, v.z]; }, R * .3); grp.add(db);
    X.tick = t => { sp.rotation.y = t * .004; neb.rotation.z = t * .00003; db.rotation.y = t * .00002; if (X.fg) X.fg.rotation.y = t * .004; }; }''')
# the Veil: real cloud (layered cloud sprites in pink, violet, teal and ember red), the stars inside it
rep('''for (let q = 0; q < 6; q++) { const s = gsSpr(W, grp, q % 2 ? "255,122,208" : "64,224,208", 0xffffff, .16); const a = q / 6 * TAU; s.position.set(Math.cos(a) * R * 7, (q % 3 - 1) * R * 1.5, Math.sin(a) * R * 6); s.scale.setScalar(R * 14); } }''',
    '''const CC = ["#b04aff", "#ff5ad0", "#30d8d0", "#7a3aff", "#ff4a4a", "#40a0ff"]; for (let q = 0; q < (lo ? 14 : 30); q++) { const tx = gsCloudTex(q % 4), s = new TH.Sprite(W.additive(tx, new TH.Color(CC[q % CC.length]), .42)); s.material.rotation = q * 1.3; const a = q / (lo ? 14 : 30) * TAU * 2.2, rr = R * (4.5 + (q % 5) * 1.8); s.position.set(Math.cos(a) * rr, ((q * 7) % 5 - 2) * R * .8, Math.sin(a) * rr * .85); s.scale.setScalar(R * (7 + (q % 4) * 2.5)); grp.add(s); (X.cl = X.cl || []).push(s); }
    nb.material.size = R * .45; }''')
# the Loom: two ring arcs studded with spires round the half-built shell
rep("const sp = pts(lo ? 24 : 60, (q, cl) => { cl.set(\"#ffe8b0\"); return [0, 0, 0]; }, R * .18); fr.add(sp);",
    '''{ const sm = new TH.MeshStandardMaterial({ color: 0xc8c0b0, metalness: .85, roughness: .35, emissive: 0x4a3010, emissiveIntensity: .45 }); for (let k = 0; k < 2; k++) { const rr = R * (2.7 + k * .55), arc = new TH.Mesh(new TH.TorusGeometry(rr, R * .07, 6, 120, TAU * (.72 + k * .12)), sm); arc.rotation.set(k ? .5 : -.25, k * 1.4, k ? .2 : 0); fr.add(arc);
      for (let n = 0; n < 9; n++) { const a = n / 9 * TAU * (.72 + k * .12), c = new TH.Mesh(new TH.ConeGeometry(R * .09, R * (.5 + (n % 3) * .25), 6), sm); c.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0); c.rotation.z = a - Math.PI / 2; arc.add(c); } } }
    const sp = pts(lo ? 24 : 60, (q, cl) => { cl.set("#ffe8b0"); return [0, 0, 0]; }, R * .18); fr.add(sp);''')
# the Pale Warden: a faint ring of dust
rep('''const lat = new TH.LineSegments(new TH.EdgesGeometry(new TH.IcosahedronGeometry(R * 1.7, 1)),''', '''grp.add(pts(lo ? 200 : 600, (q, cl) => { cl.set("#9ab0e0").multiplyScalar(.45); const a = Math.random() * TAU, rr = R * (5 + Math.random() * 3); return [Math.cos(a) * rr, (Math.random() - .5) * R * .2, Math.sin(a) * rr]; }, R * .12));
    const lat = new TH.LineSegments(new TH.EdgesGeometry(new TH.IcosahedronGeometry(R * 1.7, 1)),''')
rep('else if (D.t === "dwarf") { body(R, D.c, { loops: 3, f: 4.5, i: 1.35 });', 'else if (D.t === "dwarf") { body(R, D.c, { loops: 3, f: 4.5, i: 1.35, rk: .9 });')
rep('else if (D.t === "red") { body(R, D.c, { loops: 6, f: 2.2, spot: 1, i: 1.1 });', 'else if (D.t === "red") { body(R, D.c, { loops: 9, f: 2.2, spot: 1, i: 1.1 });')
rep('else if (D.t === "pulsar") { body(R, D.c, { loops: 3, f: 5, i: 1.6 });', 'else if (D.t === "pulsar") { body(R, D.c, { loops: 3, f: 5, i: 1.6, rk: .7 });')
rep('const gsSpr = (W, grp, rgb, col, op, core) =>', R("p883_gs.js").rstrip("\n") + "\nconst gsSpr = (W, grp, rgb, col, op, core) =>")
# pages and Archive cards wear the owner's paintings where one fits
rep("const gsArtSrc = i => `art/gs/s${i}.webp`;", "const GS_PAINT = { 1: \"ember\", 2: \"twins\", 3: \"caldera\", 4: \"veil\", 5: \"halcyon\", 6: \"warden\", 7: \"nadir\", 8: \"shroud\", 9: \"loom\" }, GS_WIDE = { 1: \"ember_w\", 2: \"twins_w\", 3: \"caldera_w\", 6: \"warden_w\" };\nconst gsArtSrc = (i, wide) => GS_PAINT[i] ? `art/gs/p_${wide && GS_WIDE[i] || GS_PAINT[i]}.webp` : `art/gs/s${i}.webp`;")
rep('<div class="gsh" style="--gc:${D.c[1]};--gh:${hc || D.c[1]}"><img src="${gsArtSrc(i)}"', '<div class="gsh" style="--gc:${D.c[1]};--gh:${hc || D.c[1]}"><img src="${gsArtSrc(i, 1)}"')
rep("img: `art/gs/s${i}.webp`, th:", "img: gsArtSrc(i), th:")
open(p, "w", encoding="utf-8").write(s); print("ok")
