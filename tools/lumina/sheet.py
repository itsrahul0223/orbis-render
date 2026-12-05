#!/usr/bin/env python3
"""Contact sheets (480 px wide thumbs) from per-beat stills. usage: sheet.py STILLS_DIR OUT_PREFIX [cols] [per_page]"""
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4; per = int(sys.argv[4]) if len(sys.argv) > 4 else 16
fs = sorted(glob.glob(os.path.join(d, 'beat-*.jpg')))
for pg in range(0, len(fs), per):
    ims = []
    for f in fs[pg:pg + per]:
        im = Image.open(f); w = 480; h = int(im.height * w / im.width); im = im.resize((w, h))
        ImageDraw.Draw(im).text((10, 10), os.path.basename(f)[5:8], fill=(255, 255, 255)); ims.append(im)
    th = ims[0].height; rows = (len(ims) + cols - 1) // cols
    sh = Image.new('RGB', (cols * 480, rows * th))
    for i, im in enumerate(ims): sh.paste(im, ((i % cols) * 480, (i // cols) * th))
    sh.save(f'{out}-{pg // per + 1:02d}.jpg', quality=82)
print(len(fs), 'stills')
