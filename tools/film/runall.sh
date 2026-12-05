#!/bin/bash
cd /tmp/op && bash queue.sh > /tmp/op/queue.out 2>&1; bash queue2.sh > /tmp/op/queue2.out 2>&1
