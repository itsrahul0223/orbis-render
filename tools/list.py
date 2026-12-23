import hashlib,urllib.parse,subprocess,sys
from concurrent.futures import ThreadPoolExecutor as T
L='''manjhaA.jpg|Manjha Makers.jpg
manjhaB.jpg|(26.05.2020) Apreensão de carreteis de linha de pipa com cerol (49939048747).jpg
manjhaC.jpg|(26.05.2020) Apreensão de carreteis de linha de pipa com cerol (49938740866).jpg'''
def g(l):
    import os
    o,n=l.split('|')
    if os.path.exists(o) and os.path.getsize(o)>50000: return o+' have'; n=n.replace(' ','_'); h=hashlib.md5(n.encode()).hexdigest()
    u=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/'+urllib.parse.quote(n)
    r=subprocess.run(['curl','-sSL','-m','600','--retry','3','--retry-delay','6','-A','video-asset-fetch/1.0','-o',o,'-w','%{http_code} %{size_download}',u],capture_output=True,text=True); return o+' '+r.stdout
with T(4) as p:
    for r in p.map(g,L.split('\n')): print(r,flush=True)
