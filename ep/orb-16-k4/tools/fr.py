import sys,urllib.request,subprocess,json,os,concurrent.futures as c
from PIL import Image,ImageDraw
ids=sys.argv[2].split(); os.makedirs('fr',exist_ok=True)
class N(urllib.request.HTTPRedirectHandler):
    def redirect_request(s,*a): return None
op=urllib.request.build_opener(N)
def loc(i):
    try: op.open(urllib.request.Request(f'https://www.pexels.com/download/video/{i}/',headers={'User-Agent':'Mozilla/5.0'}),timeout=20)
    except urllib.error.HTTPError as e: return e.headers.get('Location')
def f(i):
    try:
        if not os.path.exists(f'fr/{i}.jpg'):
            u=loc(i); open(f'fr/{i}.url','w').write(u or '')
            subprocess.run(['ffmpeg','-v','error','-y','-ss','2','-i',u,'-frames:v','1','-vf','scale=320:180:force_original_aspect_ratio=decrease,pad=320:180:(ow-iw)/2:(oh-ih)/2',f'fr/{i}.jpg'],timeout=40)
        return i,Image.open(f'fr/{i}.jpg').convert('RGB')
    except Exception as e: return i,None
R=list(c.ThreadPoolExecutor(10).map(f,ids)); n=7; S=Image.new('RGB',(n*320,((len(R)+n-1)//n)*200))
for k,(i,im) in enumerate(R):
    x,y=k%n*320,k//n*200
    if im: S.paste(im,(x,y))
    ImageDraw.Draw(S).text((x+4,y+183),i,fill='white')
S.save(sys.argv[1]); print(sum(1 for r in R if r[1] is None),'missing')
