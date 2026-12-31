import json,sys
e=json.load(open(f'/home/user/orbis-render/src/fsu{sys.argv[1]}/ep.json'));T=set()
for s in e['segs']:
    for i,c in enumerate(s['cuts']):
        n=s['cuts'][i+1]['t'] if i+1<len(s['cuts']) else s['b'];T.add(round(c['t']+(n-c['t'])*.62,2))
T|={0.0,round(e['out']['a']+.6,2),round(e['end']-.8,2)};print(','.join(map(str,sorted(T))))
