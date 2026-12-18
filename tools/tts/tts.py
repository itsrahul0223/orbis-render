import os,sys,json,base64,wave,time,urllib.request,urllib.error
STYLE={'en':"Speak as a calm, authoritative Indian-English documentary newsreader. Analytical, commanding, measured pace, consistent accent throughout: ",
       'hi':"एक गंभीर, आत्मविश्वासी, विश्लेषणात्मक हिंदी डॉक्यूमेंट्री एंकर की तरह, धीमी और स्थिर रफ़्तार से बोलिए: "}
VOICE='Charon'
def chunks(t,n=1500):
    out=[];cur=''
    for p in [x for x in t.replace('\n\n','\n').split('\n') if x.strip()]:
        if len(cur)+len(p)>n and cur: out.append(cur);cur=''
        cur+=p+'\n'
    if cur: out.append(cur)
    return out
def call(txt,lang):
    body=json.dumps({"contents":[{"parts":[{"text":STYLE[lang]+txt}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":VOICE}}}}}).encode()
    for name in ['GEMINI_API_KEY','GEMINI_API_KEY_2','GEMINI_API_KEY_3']:
        k=os.environ.get(name)
        if not k: continue
        for model in ['gemini-2.5-flash-preview-tts','gemini-2.5-pro-preview-tts']:
            try:
                r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',data=body,headers={'Content-Type':'application/json','x-goog-api-key':k})
                o=json.load(urllib.request.urlopen(r,timeout=300))
                d=o['candidates'][0]['content']['parts'][0].get('inlineData',{}).get('data') or o['candidates'][0]['content']['parts'][0]['inline_data']['data']
                print('OK',name,model,len(txt)); return base64.b64decode(d)
            except urllib.error.HTTPError as e: print(name,model,'HTTP',e.code)
            except Exception as e: print(name,model,'ERR',type(e).__name__)
    raise SystemExit('all keys failed')
for lang in sys.argv[1:]:
    pcm=b''
    for i,c in enumerate(chunks(open(f'tts/{lang}.txt',encoding='utf-8').read(),2400 if lang=='en' else 1700)):
        pcm+=call(c,lang)+b'\0'*int(24000*2*0.35); time.sleep(8)
    w=wave.open(f'tts/{lang}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
    print('WROTE',lang,len(pcm)/48000,'s')
