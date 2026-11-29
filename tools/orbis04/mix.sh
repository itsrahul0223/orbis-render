#!/bin/bash
# Usage: tools/orbis04/mix.sh <out.m4a>  : voice mastered to -14 LUFS + opening/closing sting
set -e
cd "$(dirname "$0")/../.."
python3 -c "import json;p=json.load(open('src/orbis04/plan.json'));f=p['fps'];json.dump({'total':p['total']/f,'endAt':p['endFrom']/f,'sfx':sorted([s['from_']/f for s in p['scenes'] if s['comp']=='Chapter' and s['from_']>0]+[32.45,86.75])},open('/tmp/st.json','w'))"
python3 tools/orbis04/make_sting.py /tmp/st.json /tmp/sting.wav
T=$(python3 -c "import json;print(json.load(open('/tmp/st.json'))['total'])")
FC="[0]highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=160,apad,aresample=48000,aformat=channel_layouts=stereo[v];[1]volume=-12dB,aresample=48000[s];[v][s]amix=inputs=2:duration=longest:normalize=0,atrim=0:$T[m]"
M=$(ffmpeg -hide_banner -i ep/orbis-04-sr1/voice.mp3 -i /tmp/sting.wav -filter_complex "$FC;[m]loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json[o]" -map "[o]" -f null - 2>&1 | python3 -c "import sys,json,re;d=json.loads(re.findall(r'\{[^{}]*\}',sys.stdin.read())[-1]);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -v error -y -i ep/orbis-04-sr1/voice.mp3 -i /tmp/sting.wav -filter_complex "$FC;[m]loudnorm=I=-14:TP=-1.5:LRA=11:$M,aresample=48000[o]" -map "[o]" -c:a aac -b:a 192k "$1"
ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -A14 "Summary" | grep -E "I:|Peak:"
