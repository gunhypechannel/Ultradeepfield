"""bat.py TAG SIZE name,name ... : screenshots + slot table of test battles"""
import asyncio,sys,json,time; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SZ,N=sys.argv[1],sys.argv[2],sys.argv[3].split(",")
F={"pyr3":"pyrGuards(3)|hive","pyr6":"pyrGuards(6)|hive","pyr9":"pyrGuards(9)|hive","cnt":"{cnint:40000,cncor:20000,cndre:3000,cnark:400,cnexe:9000}|cnt","crc":"{cscut:60000,cspit:40000,cguard:12000,cwar:3000,cdest:200}|crc","cnt2":"{cnint:40000,cneter:1}|cnt","hive":"{drone:400000,spitter:200000,brute:60000,leviathan:900}|hive"}
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,__import__("os").environ.get("PAGE","C:/tmp/n1/test2.html")); await g.add_style_tag(content='#toast,#toasts,.toast,.note,.notes,#note,#notes{display:none!important}'); await ev('toast=()=>{};note=()=>{}'); print(SZ,await ev("JSON.stringify([pyrGuards(3),pyrGuards(6),pyrGuards(9),typeof CNT_U!=='undefined'?Object.keys(CNT_U).slice(0,14):0,typeof CRC_U!=='undefined'?Object.keys(CRC_U).slice(0,14):0])"))
        for n in N:
            if n.startswith("t_"):
                K="pn_"+n[2:]; js="""(()=>{const K='%s';let F=null;for(const D of PN_DEF)for(const f of D.forms)if(f.m===K)F=f;const D0=Object.assign({[K]:1},F.esc),st=stacksOf(D0,{wbSh:1},'wboss');const {res}=wbFightRise(()=>stacksOf(STRESS_FLEET,techOf(null),G.me),()=>stacksOf(D0,{wbSh:1},'wboss'),K,1);const T=K;"""%K
                tl="dName:K,mon:K,pirate:true,lvl:25,"
            else:
                sp=F[n] if n in F else n[2:].replace(";",",").replace("=",":")+"|hive"; f,o=sp.split("|"); js="(()=>{const D0=%s;const res=simulate(stacksOf(%s,techOf(null),G.me),stacksOf(D0,{hive:20},'%s'));"%(f,"{fighter:2000,heavyFighter:1500,corvette:900,battleship:400,destroyer:200,bomber:150}" if n.startswith("pyr") else "STRESS_FLEET",o); tl="dName:'Guardians',lvl:9,site:'planet',"
            js+="""const rep=mkRep({at:now(),kind:'attack',test:1,title:'%s',aUids:[G.me],aName:'Test Fleet',%sptype:'desert',fortL:0,alien:true,start:res.start,rounds:res.rounds,winner:res.winner,sim:res.sim,lossA:lossesOf(res.start.a,res.aLeft),lossD:lossesOf(res.start.d,res.dLeft)});document.querySelectorAll('#celeb,#adv').forEach(e=>e.remove());playBattle(rep);return res.rounds.length})()"""%("Guardians of Test (Lv.9)" if n.startswith("pyr") else "Test "+n,tl)
            try:
                await ev(js); await g.wait_for_timeout(15000 if n.startswith("t_") else 12000); await g.screenshot(path=f"C:/tmp/n1/{TAG}_{SZ}_{n[:8].replace(':','')}.jpg",type="jpeg",quality=86)
                print(n,await ev("""(()=>{const b=battle,P=b&&b.l25;if(!P)return 'no plan';const R=document.querySelector('#bcv').getBoundingClientRect(),k=R.width/P.W,seen=new Set(),o=[];for(const i in P.u){const e=P.u[i];if(seen.has(e))continue;seen.add(e);const q=b.Q[i],G=b.geo&&b.geo[i];o.push([q.side,q.k,Math.round(e.x*k),Math.round(e.y*k),'L'+Math.round((G&&G.L||0)*k*(e.dk||1)),+e.s.toFixed(2)].join(' '))}return JSON.stringify([P.vert,P.low,o])})()"""))
            except Exception as e: print(n,"ERR",str(e)[:300])
        print(g.errs[:5]); await b.close()
asyncio.run(main())
