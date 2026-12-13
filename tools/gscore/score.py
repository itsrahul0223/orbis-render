import os,sys,json,base64,glob,urllib.request,urllib.error
d=sys.argv[1]
prompt=open(os.path.join(d,'prompt.txt')).read()
parts=[{"text":prompt}]
for f in sorted(glob.glob(os.path.join(d,'*.png'))):
    parts.append({"inline_data":{"mime_type":"image/png","data":base64.b64encode(open(f,'rb').read()).decode()}})
for f in sorted(glob.glob(os.path.join(d,'*.mp4'))):
    parts.append({"inline_data":{"mime_type":"video/mp4","data":base64.b64encode(open(f,'rb').read()).decode()}})
body=json.dumps({"contents":[{"parts":parts}]}).encode()
for name in ['GEMINI_API_KEY','GEMINI_API_KEY_2','GEMINI_API_KEY_3']:
    k=os.environ.get(name)
    if not k: continue
    try:
        ml=json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',headers={'x-goog-api-key':k}),timeout=60))['models']
        ms=[m['name'].split('/')[-1] for m in ml if 'generateContent' in m.get('supportedGenerationMethods',[]) and m['name'].split('/')[-1].startswith('gemini') and not any(x in m['name'] for x in ['image','tts','live','embedding','lite','audio','thinking-exp','robotics','computer'])]
    except Exception as e:
        print(name,'LISTERR',type(e).__name__); ms=[]
    ms=[m for m in ms if 'transcribe' not in m and 'customtools' not in m]
    ms.sort(key=lambda n:(0 if '3.5-flash' in n else 1 if '3-flash' in n else 2 if '2.5-flash' in n else 3, n))
    print(name,'models',ms[:8])
    for model in ms[:6]:
        try:
            r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',data=body,headers={'Content-Type':'application/json','x-goog-api-key':k})
            o=json.load(urllib.request.urlopen(r,timeout=180))
            t=o['candidates'][0]['content']['parts'][0]['text']
            print('USED',name,model); print(t); open(os.path.join(d,'result.txt'),'w').write(t); sys.exit(0)
        except urllib.error.HTTPError as e:
            print(name,model,'HTTP',e.code)
        except Exception as e:
            print(name,model,'ERR',type(e).__name__)
sys.exit(1)
