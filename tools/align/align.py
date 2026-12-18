import json,sys
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
for lang in ['en','hi']:
    segs,_=m.transcribe(f'tts/voice_{lang}.mp3',language=lang,word_timestamps=True,vad_filter=False)
    out=[]
    for s in segs:
        out.append({'s':round(s.start,2),'e':round(s.end,2),'t':s.text.strip(),'w':[[round(w.start,2),round(w.end,2),w.word.strip()] for w in (s.words or [])]})
    json.dump(out,open(f'tts/words_{lang}.json','w'),ensure_ascii=False)
    print(lang,len(out),'segments')
