import os, json, base64, random, urllib.request, glob
key = os.environ["GEMINI_API_KEY"]; H = {"x-goog-api-key": key, "Content-Type": "application/json"}
ms = [m["name"] for m in json.load(urllib.request.urlopen(urllib.request.Request(
    "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", headers=H)))["models"]
    if "generateContent" in m.get("supportedGenerationMethods", [])]
ok = [n for n in ms if n.startswith("models/gemini-") and not any(x in n for x in ["tts","image","live","embed","lite","audio","robotics","computer"])]
fl = sorted(n for n in ok if "flash" in n and "preview" not in n and "exp" not in n); model = (fl or sorted(ok))[-1]
print("judge model:", model)
files = sorted(glob.glob("tts/out/*.mp3")); random.seed(29); random.shuffle(files)
labels = "ABCDEFG"; key_map = {labels[i]: os.path.basename(f) for i, f in enumerate(files)}
parts = [{"text": "You are judging narrator voices for 'Money Machine', a premium faceless US YouTube documentary channel about how big companies make money (style: calm, sharp, slightly skeptical, like a high-end business documentary). Same script, 7 anonymous takes. Score each 1-10 on: naturalness (sounds human, no robotic artifacts), documentary_authority, pacing_and_emphasis (numbers land), us_accent, retention (would a US viewer keep watching 11 minutes). Give total out of 50, a one-line note, then rank. Return JSON only: {\"scores\":{\"A\":{...,\"total\":n,\"note\":\"\"}},\"ranking\":[...],\"winner_reason\":\"\"}"}]
for i, f in enumerate(files):
    parts += [{"text": f"Take {labels[i]}:"}, {"inlineData": {"mimeType": "audio/mpeg", "data": base64.b64encode(open(f,"rb").read()).decode()}}]
body = {"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}}
r = json.load(urllib.request.urlopen(urllib.request.Request(
    f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent", data=json.dumps(body).encode(), headers=H), timeout=600))
res = json.loads(r["candidates"][0]["content"]["parts"][0]["text"])
res["key"] = key_map; res["judge"] = model
json.dump(res, open("tts/out/scores.json", "w"), indent=1); print(json.dumps(res, indent=1))
