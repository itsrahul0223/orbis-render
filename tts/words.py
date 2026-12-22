import json
from faster_whisper import WhisperModel
m=WhisperModel("small",compute_type="int8")
seg,_=m.transcribe("tts/out/voice.wav",word_timestamps=True)
ws=[{"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)} for s in seg for w in s.words]
start=next(x["s"] for x in ws if x["w"].startswith("333") or x["w"].lower().startswith("three"))-0.05
import subprocess
import wave
r=wave.open("tts/out/voice.wav");r.setpos(int(start*r.getframerate()));d=r.readframes(r.getnframes())
o=wave.open("tts/out/voice_trim.wav","wb");o.setparams(r.getparams());o.writeframes(d);o.close()
ws=[{"w":x["w"],"s":round(x["s"]-start,2),"e":round(x["e"]-start,2)} for x in ws if x["s"]>=start]
json.dump(ws,open("tts/out/words.json","w"));print(" ".join(x["w"] for x in ws))
