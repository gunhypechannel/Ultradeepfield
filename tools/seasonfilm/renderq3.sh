cd /tmp/sf
[ -f out/ch4/dist.done ] || { ffmpeg -nostdin -v error -y -i out/ch4/video.mp4 -i out/ch4/mix.m4a -map 0:v -map 1:a -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "/mnt/user-data/outputs/films/Chapter 4 - The Cult.mp4.tmp.mp4" && mv "/mnt/user-data/outputs/films/Chapter 4 - The Cult.mp4.tmp.mp4" "/mnt/user-data/outputs/films/Chapter 4 - The Cult.mp4" && touch out/ch4/dist.done; echo ch4dist >> renderq.log; }
for c in 1 4 6 7 8 9 10 2 3 5; do
  gk=$(python3 -c "import sys;sys.path.insert(0,'/tmp/sf');from specs import SPECS;S=SPECS[$c-1];print(S.get('live_dir',S['gk']+'_live'))")
  [ -f out/ch$c/final.done ] && continue
  until [ -f c/${gk}/done ] || grep -q ALLDONE2 capq.log; do sleep 20; done
  python3 chapter.py $c film > ch${c}_render.log 2>&1; echo "ch$c $(tail -1 ch${c}_render.log)" >> renderq.log
done
echo ALLDONE >> renderq.log
