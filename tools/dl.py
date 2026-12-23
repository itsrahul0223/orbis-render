import hashlib,urllib.parse,subprocess,os,time,re
L=[l.split('|') for l in re.search(r"L='''(.*?)'''",open('tools/list.py').read(),re.S).group(1).split('\n')]
skip={'konark.jpg','harvest.jpg','snan2.webm','praysun2.webm','kiteC.jpg','manjha.jpg','pongal2.jpg'}
L=[l for l in L if l[0] not in skip]; L.sort(key=lambda l:l[0].endswith('.jpg') and l[0]!='jantar.jpg')
for k in range(3):
    for o,n in L:
        if os.path.exists(o): continue
        n=n.replace(' ','_'); h=hashlib.md5(n.encode()).hexdigest(); q=urllib.parse.quote(n); B='https://upload.wikimedia.org/wikipedia/commons/'
        U=[f'{B}transcoded/{h[0]}/{h[:2]}/{q}/{q}.1080p.vp9.webm',f'{B}{h[0]}/{h[:2]}/{q}'] if o.endswith('webm') else ([f'{B}thumb/{h[0]}/{h[:2]}/{q}/1920px-{q}',f'{B}{h[0]}/{h[:2]}/{q}'])
        for u in U:
            r=subprocess.run(['curl','-sSL','-f','-m','200','-A','video-asset-fetch/1.0','-o',o+'.part','-w','%{http_code} %{size_download} %header{retry-after}',u],capture_output=True,text=True)
            print(o,r.stdout,flush=True)
            if r.returncode==0: os.replace(o+'.part',o); break
            if r.stdout.startswith('429'): time.sleep(45); break
        time.sleep(9)
