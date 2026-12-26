(() => {
 const B={metalMine:26,crystalMine:24,gasSynth:22,solar:26,metalStore:12,crystalStore:11,gasTank:10,robotics:14,shipyard:16,lab:15,radar:10,repairYard:8,missileSilo:7,fortress:9,fusion:12,nanite:6,terraformer:5,allyDepot:6,lunarBase:5,phalanx:6,flagDock:8,sanct:5,jumpGate:4};
 Object.assign(S.b,B);
 const R={energyT:14,laserT:12,ionT:10,hyperT:9,plasmaT:8,drive:14,impulse:12,hyper:9,espionage:12,computer:14,astro:9,irn:6,graviton:1,weapons:14,shields:13,armor:14,logistics:8,command:7,terraform:5,repairT:6};
 Object.assign(S.r,R);
 Object.assign(S.ships,{fighter:1840,hauler:260,heavyFighter:920,heavyCargo:140,recycler:60,lancer:410,corvette:380,battleship:260,bastion:120,bomber:90,destroyer:110,dreadnought:24,spyProbe:60,guardian:30,escortCarrier:12,supercarrier:4});
 S.res.m=4.82e6; S.res.c=3.1e6; S.res.g=1.46e6; S.shards=Math.max(S.shards||0,2400);
 S.tutNm=1; S.intro=1; if(G.names) G.names[G.me]='Vega Altair';
 S.tut.i=TUT.length; S.tut.open=0; S.vp.xp=2500*23+1450; S.vp.cf=Array.from({length:24},(_,i)=>i); S.fs.built=1; S.fs.lv=34; S.fs.xp=0;
 try{render()}catch(e){return 'render '+e}
 return [TUT.length, G.me, S.tut];
})()
