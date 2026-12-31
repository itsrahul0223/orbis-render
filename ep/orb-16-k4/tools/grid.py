import sys,os
from PIL import Image,ImageDraw
d,o,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); L=[i for i in range(a,b) if os.path.exists(f'{d}/{i:03d}.jpeg')]
S=Image.new('RGB',(4*480,(len(L)+3)//4*270))
for k,i in enumerate(L): S.paste(Image.open(f'{d}/{i:03d}.jpeg').resize((480,270)),(k%4*480,k//4*270)); ImageDraw.Draw(S).text((k%4*480+4,k//4*270+4),str(i),fill='yellow')
S.save(o)
