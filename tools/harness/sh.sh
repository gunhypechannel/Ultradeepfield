#!/bin/bash
# sh.sh outname waitms  (js on stdin)
D=$(dirname $0); $D/e.sh; echo; curl -s "http://127.0.0.1:9100/wait?ms=$2" >/dev/null; curl -s "http://127.0.0.1:9100/shot?f=$D/${CAPD:-cap}/$1.png"; echo
