import hashlib,urllib.parse,subprocess,sys
from concurrent.futures import ThreadPoolExecutor as T
L='''viv.jpg|Swami Vivekananda 1893 Scanned Image.jpg
snan.webm|Hindu Devotees Taking Holy Dip In Ganga - Makar Sankranti Observance - Baje Kadamtala Ghat - Kolkata 2018-01-14 6738.webm
snan2.webm|Hindu Devotees Taking Holy Dip In Ganga - Makar Sankranti Observance - Baje Kadamtala Ghat - Kolkata 2018-01-14 6802.webm
praysun.webm|Hindu Devotees Pray To Sun - Makar Sankranti Observance - Baje Kadamtala Ghat - Kolkata 2018-01-14 6875.webm
praysun2.webm|Hindu Devotees Pray To Sun - Makar Sankranti Observance - Baje Kadamtala Ghat - Kolkata 2018-01-14 6894.webm
lohri.jpg|A bonfire celebrating Lohri Makar Sankranti eve Hindu and Sikh festivals.jpg
pongal.jpg|Starting the making the food at pongal festival.JPG
pongal2.jpg|A Hindu girl in traditional dress for the Tamil Pongal festival.jpg
bihu.jpg|Magh Bihu Celebration with Meji in Sivasagar,Assam.jpg
kiteA.jpg|Kite festival-Ahmedabad 01.jpg
kiteB.jpg|Kite festival-Ahmedabad 02.jpg
kiteC.jpg|Kite festival-Ahmedabad 03.jpg
kiteD.jpg|Kite Festival Uttarayan in Gujarat.jpg
manjha.jpg|Manjha Makers.jpg
cerol.jpg|(26.05.2020) Apreensão de carreteis de linha de pipa com cerol (49938740256).jpg
top.webm|Top with cord.webm
jantar.jpg|Vrihat samrat yantra, JantarMantar, Jaipur, Rajasthan.jpg
trailsA.webm|03-Perseids 2021 Star Trails-nX.webm
trailsB.webm|Monument Valley Star Trails (Video).webm
sunset.webm|Sunset timelapse in Funchal - 2014.webm
wheat.webm|ASMR field of wheat - nature.webm
harvest.jpg|A view of landscape pre with harvest wheat crop in Punjab.jpg
konark.jpg|KONARK SUN1.jpg'''
def g(l):
    import os
    o,n=l.split('|')
    if os.path.exists(o) and os.path.getsize(o)>50000: return o+' have'; n=n.replace(' ','_'); h=hashlib.md5(n.encode()).hexdigest()
    u=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/'+urllib.parse.quote(n)
    r=subprocess.run(['curl','-sSL','-m','600','--retry','3','--retry-delay','6','-A','video-asset-fetch/1.0','-o',o,'-w','%{http_code} %{size_download}',u],capture_output=True,text=True); return o+' '+r.stdout
with T(4) as p:
    for r in p.map(g,L.split('\n')): print(r,flush=True)
