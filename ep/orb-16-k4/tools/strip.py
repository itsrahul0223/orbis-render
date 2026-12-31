import sys,subprocess,os
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor as T
o=sys.argv[1]; jobs=[]
for a in sys.argv[2:]:
    p=a if '/' in a else f'/tmp/w/px15/{a}.mp4'; d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0); jobs.append((a,p,d))
def f(j,k): 
    a,p,d=j; q=f'/tmp/w/15/st_{os.path.basename(a)}_{k}.jpg'; t=d*(k+.3)/8; subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t:.2f}','-i',p,'-frames:v','1','-vf','scale=240:135',q]); return q,t
S=Image.new('RGB',(1920,len(jobs)*150)); D=ImageDraw.Draw(S)
for r,j in enumerate(jobs):
    with T(3) as e:
        for k,(q,t) in enumerate(e.map(lambda k:f(j,k),range(8))):
            if os.path.exists(q): S.paste(Image.open(q),(k*240,r*150))
            D.text((k*240+3,r*150+136),f'{os.path.basename(j[0])} {t:.1f}s',fill='white')
S.save(o)
