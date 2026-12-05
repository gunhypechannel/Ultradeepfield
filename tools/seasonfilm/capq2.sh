cd /tmp/sf
while pgrep -f "bash /tmp/sf/capq.sh" >/dev/null; do sleep 20; done
cap(){ n=$1; js=$2; fr=$3; [ -f c/$n/done ] && return; rm -rf c/$n; OUT=/tmp/sf/c/$n FRAMES=$fr PORT=8794 START="$js" python3 lib/capscene.py > c_$n.log 2>&1 && touch c/$n/done; echo "$n $(tail -1 c_$n.log)" >> capq.log; }
cap dv_live "(()=>{ dvSimStart(); return 1; })()" 4200
cap conv_live "(()=>{ convSimStart(); return 1; })()" 4200
cap krk_live "(()=>{ mimLabOmega(); return 1; })()" 4200
cap lev_live2 "(()=>{ finSimStart('lev'); return 1; })()" 4200
cap brd_live2 "(()=>{ finSimStart('brd'); return 1; })()" 4200
cap wym_live2 "(()=>{ finSimStart('wym'); return 1; })()" 4200
cap aex_live2 "(()=>{ finSimStart('aex'); return 1; })()" 4200
cap vae_live2 "(()=>{ finSimStart('vae'); return 1; })()" 4200
cap khz_live2 "(()=>{ finSimStart('khz'); return 1; })()" 4200
cap med_live2 "(()=>{ finSimStart('med'); return 1; })()" 4200
echo ALLDONE2 >> capq.log
