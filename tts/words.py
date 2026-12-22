import json
from faster_whisper import WhisperModel
m=WhisperModel("small",compute_type="int8")
seg,_=m.transcribe("tts/out/voice.wav",word_timestamps=True)
ws=[{"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)} for s in seg for w in s.words]
json.dump(ws,open("tts/out/words.json","w"));print(" ".join(x["w"] for x in ws))
