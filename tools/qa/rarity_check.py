import asyncio,sys; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]
P={"out":"lk2:cmd:out","comp":"lk2:cmd:cp","ban":"lk2::banner","arm":"{type:'armory',lk:1,iaFam:'thruster'}","gear":"{type:'flagship',tab:'gear'}"}
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ); await g.add_style_tag(content='.toast,#toast,#toasts,#adv,.advh{display:none!important}'); await ev("rtAwShow=()=>{};bsCeremony=()=>{};bsCheck=()=>{}")
        await ev("openSheet({type:'flagship'})"); await g.wait_for_timeout(1200); await ev("(()=>{const f=fsOf();f.inv=[];FS_SLOTS.forEach(([s],i)=>{for(let t=1;t<=8;t+=(i%3)+1){f.inv.push({id:'zz'+i+t,s,t,set:Object.keys(BSET)[i*3+t],f:'terran',lv:t})}})})()")
        for n,o in [x for x in P.items() if x[0] in ('out','comp','ban')]:
            try:
                await ev(f"openSheet({o})") if o[0]=="{" else await ev("(()=>{lk2Open({});const st=lk2St();st.tab='style';const w='%s';for(const v in LK2_SL)for(const sl of LK2_SL[v]){const i=sl[2].findIndex(p=>p.k===({out:'o'}[w]||w));if(i>=0){st.view=v;st.slot=sl[0];st.part=i;st.lo=-1;lk2R();return}}})()"%o.split(":")[2]); await g.wait_for_timeout(1500)
                await ev("(()=>{const e=document.querySelector('.ratools');if(e)e.scrollIntoView({block:'center'})})()"); await g.wait_for_timeout(600)
                print(n,await ev("JSON.stringify([document.querySelector('.ratools')?document.querySelector('.ratools').innerText.replace(/\\s+/g,' ').slice(0,200):'NONE',document.querySelectorAll('.rat,.cmrar').length])"))
                await g.screenshot(path=f"C:/tmp/n1/r_{SZ}_{n}.jpg",type="jpeg",quality=88)
                if n in("out","gear"):
                    print(await ev("(()=>{const q=[...document.querySelectorAll('.rachips button')];q[q.length-1].click();const v=[...document.querySelectorAll(RA_SEL+',.lk2t')].filter(e=>e.offsetParent);return JSON.stringify([v.length,G.raF||lk2St().ra,[...document.querySelectorAll(RA_SEL)].slice(0,6).map(e=>e.dataset.lkr),document.querySelectorAll('.ratools').length])})()")); await g.wait_for_timeout(500)
                    await g.screenshot(path=f"C:/tmp/n1/r_{SZ}_{n}2.jpg",type="jpeg",quality=88); await ev("G.raS=''")
            except Exception as e: print(n,"ERR",str(e)[:300])
        print(g.errs[:5]); await b.close()
asyncio.run(main())
