# One review still per scene (frame ~ 70% into the scene, after its cues have landed) -> stills.txt "Orb05 <frame> sNNN_<id>"
import json
P = json.load(open('src/orb05/plan.json')); rows = []
for i, s in enumerate(P['scenes']):
    last = max(list(s['cues'].values()) + [0]); f = s['from_'] + min(s['dur'] - 2, max(int(s['dur'] * 0.7), last + 45))
    rows.append(f"Orb05 {f} s{i:03d}_{s['id']}")
open('stills.txt', 'w').write('\n'.join(rows) + '\n'); print(len(rows), 'stills')
