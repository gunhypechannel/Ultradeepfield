"""studio: opens the game once, starts a private film set; ST = helpers. usage: from studio import *"""
import asyncio,sys,base64,os,time; sys.path.insert(0,"C:/tmp/n1"); import pg; from pg import opn; TALL=bool(os.environ.get('TALL')); VW,VH=(720,1280) if TALL else (1280,720); pg.SIZES['st']=(VW,VH,1.5,False)
from playwright.async_api import async_playwright
CLK=[x for x in open("C:/tmp/n1/gpw.py",encoding="utf-8").read().split('CLK="""')[1:]][0].split('"""')[0]
JS=open("C:/tmp/n1/studio.js",encoding="utf-8").read()
async def start(p):
    b,g,ev=await opn(p,"st"); await ev("toast=()=>{};rtAwShow=()=>{};advHolo=()=>{};S.faction=S.faction||'terran'"); await ev("closeSheet()"); await ev('ACT.nav({v:"galaxy"})'); await g.wait_for_timeout(5000); await ev("closeSheet()")
    await ev(JS); await g.wait_for_timeout(2500)
    await g.add_style_tag(content="html,body{background:#000!important} body *{visibility:hidden!important} canvas.__keep{visibility:visible!important;opacity:1!important;filter:none!important}"); await ev("(G3.renderer.domElement.classList.add('__keep'),1)")
    cd=await g.context.new_cdp_session(g); return b,g,ev,cd
async def shot(cd,path,scale=1.5,q=92):
    r=await cd.send("Page.captureScreenshot",{"format":"jpeg","quality":q,"clip":{"x":0,"y":0,"width":VW,"height":VH,"scale":scale}}); open(path,"wb").write(base64.b64decode(r["data"]))
