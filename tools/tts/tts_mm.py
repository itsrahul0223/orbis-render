import os,sys,json,base64,wave,time,urllib.request,urllib.error
STYLE="Read aloud as an Indian male documentary narrator: deep, authoritative, serious and calm, natural Indian accent, Hindi mixed with English words. Read exactly the text and add nothing: "
VOICE='Charon'
def chunks(t,n=1000):
    out=[];cur=''
    for p in [x for x in t.replace('\n\n','\n').split('\n') if x.strip()]:
        if len(cur)+len(p)>n and cur: out.append(cur);cur=''
        cur+=p+'\n'
    if cur: out.append(cur)
    return out
def call(txt):
    body=json.dumps({"contents":[{"parts":[{"text":STYLE+txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":VOICE}}}}}).encode()
    for attempt in range(4):
        for name in ['GEMINI_API_KEY','GEMINI_API_KEY_2','GEMINI_API_KEY_3']:
            k=os.environ.get(name)
            if not k: continue
            for model in ['gemini-2.5-flash-preview-tts','gemini-2.5-pro-preview-tts']:
                try:
                    r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',data=body,headers={'Content-Type':'application/json','x-goog-api-key':k})
                    o=json.load(urllib.request.urlopen(r,timeout=300))
                    try:
                        p=o['candidates'][0]['content']['parts'][0]
                        d=p.get('inlineData',{}).get('data') or p['inline_data']['data']
                    except Exception:
                        print(name,model,'NOAUDIO',json.dumps(o)[:300]); continue
                    print('OK',name,model,len(txt)); return base64.b64decode(d)
                except urllib.error.HTTPError as e: print(name,model,'HTTP',e.code,e.read()[:200])
                except Exception as e: print(name,model,'ERR',type(e).__name__)
        print('retry in 40s'); time.sleep(40)
    return None
os.makedirs('tts/chunks',exist_ok=True)
cs=chunks(open('tts/en.txt',encoding='utf-8').read())
pcm=b'';ok=True
for i,c in enumerate(cs):
    f=f'tts/chunks/mm_{i}.pcm'
    if os.path.exists(f): d=open(f,'rb').read()
    else:
        d=call(c)
        if d is None: ok=False;break
        open(f,'wb').write(d); time.sleep(25)
    pcm+=d+b'\0'*int(24000*2*0.35)
if ok:
    w=wave.open('tts/en.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
    print('WROTE',len(pcm)/48000,'s')
else: print('PARTIAL')
