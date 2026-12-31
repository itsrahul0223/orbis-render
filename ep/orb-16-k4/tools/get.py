import sys,re,urllib.request,concurrent.futures as c,os,subprocess
def f(i):
    p=f'/tmp/w/px15/{i}.mp4'
    if not os.path.exists(p):
        if os.path.exists(f'/tmp/w/px/{i}.mp4'): os.link(f'/tmp/w/px/{i}.mp4',p)
        else:
            u=open(f'fr/{i}.url').read()
            # a 4K source is scaled down while it is fetched
            subprocess.run(['ffmpeg','-v','error','-y','-t','32','-i',u,'-an','-vf','scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30','-c:v','libx264','-preset','veryfast','-crf','18',p])
    d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip(); return i,d
for r in c.ThreadPoolExecutor(3).map(f,sys.argv[1:]): print(*r,flush=True)
