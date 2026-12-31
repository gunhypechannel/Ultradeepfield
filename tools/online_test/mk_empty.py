import re
O='C:/tmp/n1/ob/';t=open('C:/tmp/n1/np/new.html',encoding='utf-8').read();a='<script src="supabase-config.js"></script>'
t=t.replace(a,'<script src="seed.js"></script><script src="fakesb.js"></script>'+a,1)
m=list(re.finditer(r'<script(?![^>]*src)[^>]*>(.*?)</script>',t,re.S));s=max(m,key=lambda x:len(x.group(1)));b=s.group(1);i=b.rstrip().rfind('})();')
h='window.__dbg={get S(){return S},get G(){return G},get battle(){return battle},closeBattle,closeAll:()=>{try{closeSheet()}catch(e){}},ev:s=>eval(s)};\n'
open(O+'index.html','w',encoding='utf-8').write(t[:s.start(1)]+b[:i]+h+b[i:]+t[s.end(1):])
