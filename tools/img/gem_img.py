import os,json,base64,urllib.request,urllib.error
S="Photorealistic cinematic documentary still, 35mm lens, soft directional window light, teal shadows and warm highlights, shallow depth of field, no text, no logos, no brand names, 16:9, clear empty space on the left third. "
REF="A matte black gym membership card with one lime-green diagonal stripe, lying beside a charcoal grey gym bag with a lime-green zip pull and a pair of clean white running shoes, on a wooden hallway bench."
SHOTS={'door':"The same charcoal bag with lime zip and spotless white shoes left by a front door, winter coat on a hook, evening light.",
'desk':"A gym front desk with a turnstile, the same black card with lime stripe on the counter, no people.",
'sofa':"A dim living room, an empty sofa with a TV glow, the same charcoal bag unopened on the floor.",
'dawn':"A long row of empty treadmills in a quiet gym at dawn, the same charcoal bag with lime zip alone on the floor in the foreground.",
'wall':"A hand crossing a date with a pen on a blank wall calendar with no numbers, the same black card on the desk below."}
keys=[(n,os.environ.get(n)) for n in ['GEMINI_API_KEY','GEMINI_API_KEY_2','GEMINI_API_KEY_3'] if os.environ.get(n)]
models=[]
try:
    o=json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',headers={'x-goog-api-key':keys[0][1]}),timeout=60))
    models=[m['name'].split('/')[1] for m in o['models'] if 'image' in m['name'] and 'generateContent' in m.get('supportedGenerationMethods',[])]
except Exception as e: print('list failed',type(e).__name__)
models.sort(key=lambda m:('pro' in m,m))
print('image models',models)
def gen(prompt,ref=None):
    parts=[{"text":S+prompt}]
    if ref: parts.append({"inlineData":{"mimeType":"image/png","data":base64.b64encode(ref).decode()}})
    body=json.dumps({"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["IMAGE"]}}).encode()
    for n,k in keys:
        for m in models:
            try:
                o=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',data=body,headers={'Content-Type':'application/json','x-goog-api-key':k}),timeout=240))
                for p in o['candidates'][0]['content']['parts']:
                    if 'inlineData' in p: print('OK',n,m); return base64.b64decode(p['inlineData']['data'])
                print(n,m,'no image')
            except urllib.error.HTTPError as e: print(n,m,'HTTP',e.code,e.read()[:160])
            except Exception as e: print(n,m,type(e).__name__)
ref=gen(REF)
if ref:
    open('img/ref.png','wb').write(ref)
    for name,p in SHOTS.items():
        d=gen(p,ref)
        if d: open(f'img/{name}.png','wb').write(d)
