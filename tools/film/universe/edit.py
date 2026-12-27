
import json,subprocess,os,numpy as np
vo=json.load(open("../vo/vo.json",encoding="utf-8")); FF=os.environ["FF"]
S1=dict(P=[("edge",0),("pyr",9.6),("comet1",15.8),("varn1",24.4),("comets",30.6),("comets2",35.2),("marks",40.6),("hale1",52.4),("salute",57.4),("wallglow",62.8),("wallpass",68.0),("wallgone",74.6),("still",80.6),("ring",86.0),("adv1",93.0),("ringdone",99.4),(None,106.0)],end=112.5,
 V=[("watch",1.6,"log"),("o0",16.2,"adv"),("vo",24.9,"varn"),("o2",34.6,"adv"),("mark",41.1,"adv"),("clock",46.5,"adv"),("ho",52.9,"hale"),("emb",63.3,"adv"),("sha",68.3,"adv"),("gone",74.9,"adv"),("o7",80.9,"adv"),("o6",86.3,"adv"),("left",93.8,"adv"),("o8",99.9,"adv")])
S2=dict(P=[("after",0),("pulse",6.6),("dishes",13.4),("varn2",20.6),("adv2",30.0),("dish2",37.6),("adv3",43.6),("turn",50.4),("hale2",57.2),("scouts",62.0),("pulse2",67.4),("varn3",70.6),("turn2",71.7),("hale3",73.0),("scout2",74.0),("dish3",75.0),("adv4",75.8),("pyr2",76.8),("source",82.6),(None,89.6)],end=97.5,
 V=[("s0",5.4,"adv"),("s1",13.6,"adv"),("vs",21.0,"varn"),("s2",30.3,"adv"),("d4",37.9,"adv"),("d5",44.3,"adv"),("s6",50.7,"adv"),("hs",57.6,"hale"),("s5",67.7,"adv"),("home",77.4,"log")])
C1=dict(P=[("cwall",0),("clamp",8.0),("ceye",12.4),("ctitle",20.4),("ccrack",25.0),("cadv0",33.2),("carc",40.8),("cvarn",48.8),("chit",58.4),("chale",66.8),("cfleet",70.4),("cadv",75.0),("cstrain",82.6),("cburn",90.2),("chunt",96.2),("cbreach",105.4),("ctide",116.6),("cface",122.6),("cb1",130.4),("cb2",134.0),("cb3",137.2),("cb4",140.4),("cfall",143.8),("cvarn2",153.0),("chole",160.8),("ccube",169.4),(None,176.0)],end=182.5,
 V=[("w_log",1.5,"log"),("w0",25.2,"adv"),("w2",33.5,"adv"),("w3",41.2,"adv"),("w_v",49.3,"varn"),("w6",59.0,"adv"),("w_h",67.2,"hale"),("w_adv",75.6,"adv"),("w8",83.2,"adv"),("w_burn",90.7,"adv"),("w_hunt",96.8,"adv"),("w_brea",105.6,"adv"),("w_tide",117.3,"adv"),("w_fight",123.4,"adv"),("w_held",145.4,"adv"),("w_cl",153.5,"adv"),("w_def",161.6,"adv"),("w_sting",170.2,"adv")])
if __name__=="__main__":
    NN={};VOX={}
    for F in (S1,S2,C1):
        P=F["P"]
        for (k,a),(_,b) in zip(P,P[1:]): NN[k]=round(b*24)-round(a*24)
        st={k:a for k,a in P if k}
        for sh,ln in (("adv1","left"),("adv2","s2"),("adv3","d5"),("cadv0","w2"),("cadv","w_adv")):
            if sh in st:
                t0={l:a for l,a,_ in F["V"]}[ln]-st[sh]; w=np.frombuffer(subprocess.run([FF,"-v","error","-i",f"../vo/{ln}.mp3","-ac","1","-ar","24000","-f","f32le","-"],capture_output=True).stdout,np.float32); e=np.array([np.sqrt((w[i:i+1000]**2).mean()) for i in range(0,len(w)-1000,1000)]); e=np.clip((e/np.percentile(e,92)-.18)*1.25,0,1); e=np.convolve(e,[.25,.5,.25],"same"); VOX[ln]=[0]*max(0,round(t0*24)-1)+[round(float(x),2) for x in e]
        v=F["V"]
        for (l,a,_),(m,b,_) in zip(v,v[1:]): assert a+vo[l]["t"]<b+.05,(l,m,a+vo[l]["t"],b)
    json.dump(dict(NN=NN,VOX=VOX),open("edit.json","w")); print(sum(NN.values()),"frames",NN)
