# re-mix a captured film's audio so the voice sits clearly above the music (music ducks under every line), then re-cut
import json, subprocess, sys, os
D=sys.argv[1]; L=json.load(open(D+'/log.json')); T=L['frames']/30
ins=['-f','s16le','-ar','44100','-ac','2','-i',D+'/synth.raw']; flt=[]; k=1
for t,key,d in [x for x in L['vlog'] if x[0]==x[0] and x[0] is not None and x[0]>=0]:
    ins+=['-i',f'/home/claude/ultradeepfield/docs/voice/{key}.mp3']; ms=int(t*1000)
    flt.append(f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{k}]'); k+=1
mix=''.join(f'[v{i}]' for i in range(1,k))
flt.append(f'{mix}amix=inputs={k-1}:normalize=0:duration=longest,apad,atrim=0:{T:.3f},volume=2.0,asplit=2[vo][key]')
flt.append(f'[0:a]atrim=0:{T:.3f},volume=0.75[m]')
flt.append('[m][key]sidechaincompress=threshold=0.02:ratio=8:attack=40:release=500:makeup=1[md]')
flt.append('[md][vo]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]')
subprocess.run(['ffmpeg','-nostdin','-y','-v','error']+ins+['-filter_complex',';'.join(flt),'-map','[a]','-c:a','aac','-b:a','160k',D+'/a2.m4a'],check=True)
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',D+'/v.mp4','-i',D+'/a2.m4a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart',D+'/raw2.mp4'],check=True)
print('ok',D,k-1)
