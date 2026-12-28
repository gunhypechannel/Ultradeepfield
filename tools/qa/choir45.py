import asyncio,sys,json,os,datetime as dt; sys.path.insert(0,"C:/tmp/n1"); from pg import opn
from playwright.async_api import async_playwright
SZ=sys.argv[1]; BAD=[]
def ok(n,c,x=""): print("PASS" if c else "FAIL",SZ,n,x,flush=True); c or BAD.append(n)
async def main():
    async with async_playwright() as p:
        b,g,ev=await opn(p,SZ,"C:/tmp/n1/v45/test2.html"); q=lambda j:g.evaluate("q=>__E(q)",j); w=g.wait_for_timeout
        await ev("if(S.tut)S.tut.off=1;S.loginNag=utcDay();say=()=>{};closeSheet()"); await w(400)
        ok("version",await q("GAME_V")==1345); ok("not previewing",not await q("hcPrevOn()"))
        cs=lambda: q("JSON.stringify({w:hcWeek(now()),on:!!hcOn(now()),crc:crcWeek(now()),cnt:!!cntOn(now()),mim:(()=>{const e=now()-mimT0(now());return e>=0&&e<MIM_LEN})(),arc:(()=>{try{const a=MARC[14].on(arcState(now()),now());return !!a}catch(e){return 'x'+e}})(),cyc:seaCyc(vpSeason(now())),sites:['hcanom','hcpat','hcspire','hcharv','hcsov'].map(m=>{try{return !!hcLive({mon:m,hj:0,i:0,id:m+'0',ha:0},now())}catch(e){return 'e'}})})")
        async def at(iso): await ev(f"TSKEW=Date.parse('{iso}')-Date.now()"); await w(900); return json.loads(await cs())
        D=[("2026-12-28T00:00:00Z",0,"today"),("2027-07-25T00:00:00Z",0,"Carcinid"),("2028-01-10T00:00:00Z",0,"Mimic"),("2028-06-25T00:00:00Z",0,"Continuum"),("2028-11-07T12:00:00Z",0,"season 14 opens"),("2028-12-03T22:00:00Z",0,"day before"),("2028-12-04T04:00:00Z",1,"opens"),("2028-12-12T12:00:00Z",2,"week 2"),("2028-12-19T12:00:00Z",3,"week 3"),("2028-12-26T12:00:00Z",4,"week 4"),("2028-12-31T20:00:00Z",4,"last day"),("2029-01-01T04:00:00Z",0,"closed"),("2029-04-01T00:00:00Z",0,"next Carcinid")]
        for iso,wk,n in D:
            r=await at(iso); on=wk>0; ok(n,r["on"]==on and (not on or (r["w"]==wk and not r["crc"] in (1,2,3,4) and not r["cnt"] and not r["mim"])) and (on or not any(x is True for x in r["sites"])),json.dumps(r))
            if on:
                await ev("ACT.hcOpen({})"); await w(900); t=await q("(document.querySelector('.sheet')||{}).innerText||''"); ok(n+" hub","Hollow Choir" in t and "off for players" not in t,len(t)); await g.screenshot(path=f"C:/tmp/n1/v45/hub_{SZ}_{wk}.jpg",type="jpeg",quality=80); await ev("closeSheet()"); await w(300)
        print("starts",await q("(TSKEW=0,new Date(hcT0(now())).toISOString()+' to '+new Date(hcT0(now())+HC_LEN).toISOString())"))
        t=await q("labSched(now(),[['hc','The Hollow Choir',''],['cnt','The Resurrection War',''],['mim','Mimic',''],['crc','Carcinid','']],(h,x)=>h+' || ').replace(/<[^>]+>/g,'')"); print(t); ok("schedule",'no date ahead' not in t and '2028' in t or 'Dec 4' in t or 'Dec 3' in t)
        ok("no page errors",not g.errs,g.errs[:4]); print("BAD",BAD); await b.close()
asyncio.run(main())
