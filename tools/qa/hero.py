import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
TAG,SETS=sys.argv[1],sys.argv[2].split(",")
WEAR="""(()=>{const f=fsOf(),k='%s';f.eq={};f.inv=(f.inv||[]).filter(x=>!/^zz/.test(x.id));FS_SLOTS.forEach(([s],i)=>{const it={id:'zz'+i,s,t:8,set:k,f:FS_FAC[S.faction]?S.faction:'terran',lv:10};f.inv.push(it);f.eq[s]=it.id});f.lv=Math.max(f.lv||0,60);try{fsBump()}catch(e){}bsCheck=()=>{};document.querySelectorAll('#bsdone,#rtaw,#celeb,#adv').forEach(e=>e.remove());openSheet({type:'flagship'});setInterval(()=>document.querySelectorAll('#adv,#rtaw,.advh,#advi').forEach(e=>e.remove()),300);return JSON.stringify([fsBuilt(),fsEquipped(f).length,SFX_SIG&&SFX_SIG[k]])})()"""
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,"phone"); await ev('rtAwShow=()=>{};advHolo=()=>{};bsCeremony=()=>{};toast=()=>{}'); print(await ev("JSON.stringify([Object.keys(SFX_SIG).filter(k=>JSON.stringify(SFX_SIG[k]).includes('starhive')||JSON.stringify(SFX_SIG[k]).includes('drones')),Object.keys(BSET).length,JSON.stringify(fsOf()).slice(0,300)])"))
        for k in SETS:
            try: print(k,await ev(WEAR%k)); await g.wait_for_timeout(6000); await g.screenshot(path=f"C:/tmp/n1/{TAG}_{k}.jpg",type="jpeg",quality=88)
            except Exception as e: print(k,"ERR",str(e)[:400])
        print(g.errs[:5]); await b.close()
asyncio.run(main())
