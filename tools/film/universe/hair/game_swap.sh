# push.sh check|go : swaps the repaired films on the game's film site in one commit, through a separate index so the local checkout is untouched
set -e; . /c/home/claude/env.sh; S=/c/tmp/n1/cq/swap; cd /c/home/claude/udf-media; git fetch -q origin; export GIT_INDEX_FILE=$S/idx; rm -f $GIT_INDEX_FILE; B=$(git rev-parse origin/main); git read-tree $B
[ "$(ls $S/{ch,sf_}*.mp4 | wc -l)" = 24 ] || { echo "not 24 files"; exit 1; }
for f in $S/ch*.mp4 $S/sf_*.mp4; do n=films/$(basename $f); git cat-file -e $B:$n; h=$(git hash-object -w $f); git update-index --cacheinfo 100644,$h,$n; done
git show $B:films/youtube.json | python3 -c "
import json,sys; j=json.load(sys.stdin); [j.pop(k,None) for k in('s2t','b7')]; sys.stdout.write(json.dumps(j,separators=(',',':'))+'\n')" > $S/youtube.json; cat $S/youtube.json
h=$(git hash-object -w --no-filters $S/youtube.json); git update-index --cacheinfo 100644,$h,films/youtube.json
t=$(git write-tree); c=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree $t -p $B -m "Story films: portraits filmed again so the hair stays whole; Chapters 6 to 10 and Chapter Zero brought up to the current cuts

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"); echo $c > $S/commit.txt; echo $B > $S/before.txt
git diff --name-status $B $c; git ls-tree -r -l $c | awk '{s+=$4} END{print s/1e6," MB total"}'
[ "$1" = go ] && git push origin $c:refs/heads/main; true
