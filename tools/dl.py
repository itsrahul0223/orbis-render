import hashlib,urllib.parse,subprocess,os,time,re
L=re.search(r"L='''(.*?)'''",open('tools/list.py').read(),re.S).group(1).split('\n')
L.sort(key=lambda l:l.split('|')[0].endswith('webm'))
for k in range(4):
    for l in L:
        o,n=l.split('|')
        if os.path.exists(o) and os.path.getsize(o)>50000: continue
        n=n.replace(' ','_'); h=hashlib.md5(n.encode()).hexdigest()
        q=urllib.parse.quote(n); u=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}'
        r=subprocess.run(['curl','-sSL','-f','-m','400','-A','video-asset-fetch/1.0','-o',o+'.part','-w','%{http_code} %{size_download}',u],capture_output=True,text=True)
        if r.returncode==0: os.replace(o+'.part',o)
        print(o,r.stdout,flush=True); time.sleep(3 if r.returncode==0 else 15)
