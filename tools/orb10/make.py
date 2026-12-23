import json,subprocess,os
R='/mnt/project-files/channels/orbis/ep10/clips'
DUR=435.7; END=443
ranges={'1014374':[(1,11.5),(22,46)],'409193':[(2,30),(56,66)],'569154':[(5,17)],'712447':[(8.5,27.5),(28.5,47.5),(57,67.5),(72.5,87.5),(92.5,104)],
 '770378':[(2,27)],'948610':[(8,76)],'956882':[(0.5,70)],'c1':[(0,5.5)],
 '1001941':[(26,58),(66,118)],'998422':[(1,11),(50,69)],'1016996':[(1,6),(105,114)],'1000224':[(25,34),(76,81),(108,117)],
 '1004130':[(6,48),(88,118)],'1004129':[(50,92)],'665900':[(0,19)],'665898':[(13,22)]}
ranges.update({'1001941':[(26,46),(80,100)],'1016996':[(105,114)],'998422':[(1,11),(55,69)],
 '1024711':[(2,8),(14,30),(36,54)],'386076':[(3,12),(45,54),(80,89),(120,129),(150,165)],'416959':[(30,36),(240,246),(400,406),(540,546)],'962846':[(3,120)]})
files={k:(f'{R}/c1.mp4' if k=='c1' else f'{R}/real/{k}.mp4') for k in ranges}
sections=[(0,54,['c1','386076','img11','770378','img05','1024711','1004129','416959','1004130','1000224']),
 (54,89,[]),
 (89,131,['img06','img04','998422','img03','770378','665900','665898','1004130','409193','386076']),
 (131,150,['img07','416959','img02','1004130']),
 (150,169.5,['img01','1024711','948610','956882','409193']),
 (169.5,190.5,['1000224','962846','770378','1004129']),
 (190.5,250,['1014374','712447','img09','962846','569154','img08','956882','948610','665900','1024711','712447','962846']),
 (250,305,['386076','img00','1004130','416959','1001941','1024711']),
 (305,345,['1004129','712447','416959','962846','386076','1004130']),
 (345,385,['1024711','948610','665900','956882','386076','416959','1016996']),
 (385,END,['416959','1024711','948610','956882','962846','386076','1014374','409193','665898','1001941'])]
allkeys=list(ranges)
def take(k,n):
    for i,(a,b) in enumerate(ranges[k]):
        if b-a>=2.5:
            d=min(n,b-a)
            if b-a-d<2.0: d=b-a if b-a<=n+2 else d
            ranges[k][i]=(a+d,b); return a,d
    return None
used=set();shots=[];rr=0
for (A,B,pool) in sections:
    if not pool: continue   # 54-89 is the full-screen AIP diagram
    t=A;j=0;fail=0
    while t<B-0.05:
        rem=B-t
        if fail>len(pool): pool=allkeys+[f'img{i:02d}' for i in (1,2,5,11)];fail=0;j=0
        if fail>3*len(pool): raise SystemExit('footage ran out at %.1f'%t)
        k=pool[j%len(pool)];j+=1
        if k.startswith('img'):
            if k in used: fail+=1; continue
            used.add(k);d=min(5.5,rem)
            if rem-d<2: d=rem
            shots.append({'a':round(t,3),'e':round(t+d,3),'img':k})
        else:
            want=4.6 if rem>6.6 else rem
            r=take(k,want)
            if not r: fail+=1; continue
            s,d=r;d=min(d,rem)
            shots.append({'a':round(t,3),'e':round(t+d,3),'file':k,'from':round(s,2)})
        t+=d;fail=0
for i,s in enumerate(shots):
    if 'file' in s:
        s['v']=f's{i:03d}.mp4';n=round(s['e']*30)-round(s['a']*30)+12
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s['from']),'-i',files[s['file']],'-frames:v',str(n),'-an','-vf','fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,tpad=stop_mode=clone:stop_duration=1','-c:v','libx264','-crf','23','-preset','veryfast','public/ep10/v/'+s['v']],check=True)
json.dump(shots,open('src/ep10/shots.json','w'))
print(len(shots),'shots; stills used',len(used),'end',shots[-1]['e'],'gaps',sum(1 for a,b in zip(shots,shots[1:]) if abs(a['e']-b['a'])>0.01))
