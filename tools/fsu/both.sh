for e in $@; do python3 /tmp/gen/asm.py $e | grep -E "MISSING|END"; python3 /tmp/gen/talk.py $e > /tmp/st$e/talk.log 2>&1 || { tail -5 /tmp/st$e/talk.log; continue; }; tail -1 /tmp/st$e/talk.log
rm -f /tmp/st$e/n_*; node /tmp/gen/st.mjs $e /tmp/st$e "$(python3 /tmp/gen/ts2.py $e)" > /tmp/st$e/still.log 2>&1 || tail -n 5 /tmp/st$e/still.log
ffmpeg -v error -y -pattern_type glob -i "/tmp/st$e/n_*.jpg" -vf tile=9x4 -frames:v 1 /tmp/st$e/all.jpg; done
