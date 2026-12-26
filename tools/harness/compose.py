# Compose Play Store screenshots: blurred backdrop of the capture, kicker + Cinzel title, the capture framed with an accent glow.
# usage: python3 compose.py jobs.json outdir
import asyncio, json, sys, os, base64, glob
from playwright.async_api import async_playwright
FONT = {k: base64.b64encode(open(glob.glob(f'/tmp/fonts/*/package/files/{k}')[0], 'rb').read()).decode() for k in ['cinzel-latin-700-normal.woff2', 'oxanium-latin-700-normal.woff2']}
def uri(p): return 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
def page(j):
    W, H = j['w'], j['h']; land = W > H
    crop = j.get('crop')  # [top,bottom] fraction to trim
    ttl = 0.052 * min(W, H * 0.62) if not land else 0.05 * H
    ttl = j.get('ts', 1) * (H * (0.042 if not land else 0.058))
    kick = ttl * 0.36
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Cz;src:url(data:font/woff2;base64,{FONT['cinzel-latin-700-normal.woff2']}) format('woff2');font-weight:700}}
@font-face{{font-family:Ox;src:url(data:font/woff2;base64,{FONT['oxanium-latin-700-normal.woff2']}) format('woff2');font-weight:700}}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#050812}}
.bg{{position:absolute;inset:-60px;background:url({uri(j['img'])}) center/cover;filter:blur(38px) brightness(.42) saturate(1.25)}}
.vig{{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(5,8,18,.15),rgba(5,8,18,.85) 80%)}}
.top{{position:absolute;left:0;right:0;top:{H*(0.035 if not land else 0.045)}px;text-align:center;color:#fff}}
.k{{font:700 {kick}px Ox;letter-spacing:.22em;color:{j['c']};text-shadow:0 0 18px {j['c']}}}
.t{{font:700 {ttl}px/1.12 Cz;margin:{kick*0.5}px auto 0;max-width:{W*0.9}px;text-shadow:0 4px 18px rgba(0,0,0,.8)}}
.fr{{position:absolute;left:50%;transform:translateX(-50%);bottom:{H*(0.03 if not land else 0.045)}px;border-radius:{W*0.028}px;overflow:hidden;
  border:{max(4,W*0.004)}px solid {j['c']};box-shadow:0 0 {W*0.03}px {j['c']}88,0 0 {W*0.08}px {j['c']}44,0 20px 60px rgba(0,0,0,.7);background:#000}}
.fr img{{display:block;width:100%;height:100%;object-fit:cover;object-position:50% {j.get('oy',50)}%}}
</style></head><body><div class="bg"></div><div class="vig"></div>
<div class="top"><div class="k">{j['k'].upper()}</div><div class="t">{j['t']}</div></div>
<div class="fr" id="fr"><img src="{uri(j['img'])}"></div>
<script>
document.fonts.ready.then(()=>{{
const W={W},H={H},iw={j['iw']},ih={j['ih']},crop={json.dumps(crop or [0,0])};
const T0=document.querySelector('.top').getBoundingClientRect().bottom+H*{0.03 if not land else 0.035}, bot=H*{0.03 if not land else 0.045};
const availH=H-T0-bot, availW=W*{0.86 if not land else 0.9}; const ah=ih*(1-crop[0]-crop[1]); const r=iw/ah;
let h=availH, w=h*r; if(w>availW){{w=availW;h=w/r}}
const f=document.getElementById('fr'); f.style.width=w+'px'; f.style.height=h+'px'; f.style.bottom='auto'; f.style.top=(T0+(availH-h)/2)+'px';
const im=f.querySelector('img'); im.style.height=(h/(1-crop[0]-crop[1]))+'px'; im.style.objectFit='fill'; im.style.marginTop=(-crop[0]*h/(1-crop[0]-crop[1]))+'px';
}});
</script></body></html>'''
async def main():
    jobs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for j in jobs:
            from PIL import Image
            im = Image.open(j['img']); j['iw'], j['ih'] = im.size
            pg = await b.new_page(viewport={'width': j['w'], 'height': j['h']}, device_scale_factor=1)
            await pg.set_content(page(j)); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"{out}/{j['name']}.png"); await pg.close(); print(j['name'], flush=True)
        await b.close()
asyncio.run(main())
