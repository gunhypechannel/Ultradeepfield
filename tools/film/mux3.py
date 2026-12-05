import json, subprocess, sys
import os
D=os.environ.get('CD','/tmp/op/cap'); L=json.load(open(D+'/log.json')); n=L['frames']; T=n/30
# frames -> video (the gate/Begin screen is not in it: the capture starts at Begin)
subprocess.run(['ffmpeg','-y','-v','error','-framerate','30','-i',D+'/f/%05d.jpg','-vf','scale=780:-2:flags=lanczos,split[m][b];[b]gblur=sigma=20,colorlevels=rimin=0.5:gimin=0.5:bimin=0.5[g];[m][g]blend=all_mode=screen:all_opacity=0.65,vignette=PI/7,noise=alls=5:allf=t,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',D+'/v.mp4'],check=True)
ins=['-f','s16le','-ar','44100','-ac','2','-i',D+'/synth.raw']; flt=[]; k=1
for t,key,d in [x for x in L['vlog'] if x[0]==x[0] and x[0] is not None and x[0]>=0]:
    ins+=['-i',f'/home/claude/ultradeepfield/docs/voice/{key}.mp3']; ms=int(t*1000); flt.append(f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume=1.0[v{k}]'); k+=1
mix=''.join(f'[v{i}]' for i in range(1,k))
flt.append(f'[0:a]atrim=0:{T:.3f},volume=0.9[s]'); flt.append(f'[s]{mix}amix=inputs={k}:normalize=0:duration=first,alimiter=limit=0.95[a]')
subprocess.run(['ffmpeg','-y','-v','error']+ins+['-filter_complex',';'.join(flt),'-map','[a]','-c:a','aac','-b:a','160k',D+'/a.m4a'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'/v.mp4','-i',D+'/a.m4a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart',os.environ.get('OUT','/mnt/user-data/outputs/udf_opening_preview.mp4')],check=True)
print('ok', n, T, len(L['vlog']))
