# csreel.sh OUTDIR NAME boss... : wide and tall review reels
S="$1"; N="$2"; shift 2; for o in h v; do : > csout/reel_$o.txt; for b in "$@"; do echo "file '$b-$o.mp4'" >> csout/reel_$o.txt; done; done
"$FF" -v error -y -f concat -safe 0 -i csout/reel_h.txt -vf scale=1280:720,hqdn3d=2:2:4:4 -c:v libx264 -preset faster -crf 22 -maxrate 4M -bufsize 8M -c:a aac -b:a 160k -movflags +faststart "$S/$N-wide.mp4" &
"$FF" -v error -y -f concat -safe 0 -i csout/reel_v.txt -vf scale=720:1280,hqdn3d=2:2:4:4 -c:v libx264 -preset faster -crf 22 -maxrate 4M -bufsize 8M -c:a aac -b:a 160k -movflags +faststart "$S/$N-tall.mp4" & wait
