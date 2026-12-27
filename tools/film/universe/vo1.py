import json,subprocess,os
d=json.load(open("canon.json",encoding="utf-8")); FF=os.environ["FF"]; G="C:/home/claude/udf-media"; m=d["marc"]["0"]; st=d["story"]["0"]; f=d["finsay"]["lev"]; c=d["arch"]["c_1"]
P=dict(w_log=st["alog"][1],w0=m["0"],w1=m["1"],w2=m["2"],w3=m["3"],w4=m["4"],w5=m["5"],w6=m["6"],w7=m["7"],w8=m["8"],w_v=st["chr"][0][1],w_h=st["chr"][1][1],w_burn=f["burn"],w_hunt=f["hunt"],w_brea=f["breach"],w_tide=f["tide"],w_fight=f["fight"],w_held=f["held"],w_crack=f["cracked"],w_sting=f["sting"],w_adv=c["adv"],w_def=c["def"][1],w_cl=st["close"][0],w_cl1=st["close"][1])
o=json.load(open("vo/vo.json",encoding="utf-8"))
for k,v in P.items():
    b=subprocess.run(["git","-C",G,"show",f"HEAD:voice/{v['k']}.mp3"],capture_output=True).stdout
    if not b: print(k,"MISSING",v["l"]); continue
    open(f"vo/{k}.mp3","wb").write(b); t=float(subprocess.run([FF.replace("ffmpeg.exe","ffprobe.exe"),"-v","error","-show_entries","format=duration","-of","csv=p=0",f"vo/{k}.mp3"],capture_output=True,text=True).stdout); o[k]=dict(l=v["l"],t=t); print(f"{k:8}{t:6.2f} {v['l'][:70]}")
json.dump(o,open("vo/vo.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
