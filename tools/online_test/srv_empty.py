import http.server,os,sys
D="C:/tmp/udfmain/docs";O="C:/tmp/n1/ob"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def translate_path(s,p):
        p=p.split("?")[0].lstrip("/") or "index.html"; q=O+"/"+p
        return q if os.path.isfile(q) else D+"/"+p
http.server.ThreadingHTTPServer(("127.0.0.1",int(sys.argv[1])),Q).serve_forever()
