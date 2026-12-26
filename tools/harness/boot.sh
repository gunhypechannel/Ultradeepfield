#!/bin/bash
# boot.sh W H DPR MOB
D=$(dirname $0)
curl -s "http://127.0.0.1:9100/reset?w=$1&h=$2&dpr=$3&mob=$4" >/dev/null
echo 'holBase = () => "none"; 1' | $D/e.sh >/dev/null
curl -s -X POST --data-binary "() => { document.querySelector('#opn [data-op=go]').click(); }" http://127.0.0.1:9100/raw >/dev/null
curl -s 'http://127.0.0.1:9100/wait?ms=2500' >/dev/null
curl -s -X POST --data-binary "() => { document.querySelector('#opn .opskip').click(); }" http://127.0.0.1:9100/raw >/dev/null
curl -s 'http://127.0.0.1:9100/wait?ms=5000' >/dev/null
$D/e.sh < $D/state.js; echo
curl -s 'http://127.0.0.1:9100/wait?ms=3000' >/dev/null
$D/e.sh < $D/clean.js; echo
