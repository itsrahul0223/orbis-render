# Blind Gemini judging of the Science Today voice bake-off, one panel per language.
import urllib.error, os, json, base64, random, urllib.request, glob
key = os.environ["GEMINI_API_KEY"]; H = {"x-goog-api-key": key, "Content-Type": "application/json"}
ms = [m["name"] for m in json.load(urllib.request.urlopen(urllib.request.Request(
    "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", headers=H)))["models"]
    if "generateContent" in m.get("supportedGenerationMethods", [])]
ok = [n for n in ms if n.startswith("models/gemini-") and not any(x in n for x in ["tts","image","live","embed","lite","audio","robotics","computer"])]
pref = ["models/gemini-3.8-flash","models/gemini-3.5-flash","models/gemini-3.1-flash","models/gemini-3-flash","models/gemini-flash-latest","models/gemini-2.5-flash"]
order = [m for m in pref if m in ok] + [m for m in ok if "flash" in m and m not in pref]
BRIEF = {
 "en": "the ENGLISH track. Target: a clear Indian English accent, premium science documentary narrator for an Indian + global audience. Criteria: naturalness, documentary_authority, pacing_and_emphasis, indian_english_accent (clear, educated, easy for global viewers), retention.",
 "hi": "the HINDI track, written in Devanagari Hinglish (Hindi with everyday English words like Space Telescope, magnetic field, radiation, weak spot). Criteria: naturalness, documentary_authority, pacing_and_emphasis, hinglish_pronunciation (Hindi correct AND the English words said the way Indians say them, not mangled), retention.",
}
out = {}
for lang in ("en", "hi"):
    files = sorted(glob.glob(f"tts/out/{lang}_*.mp3")); random.seed(29); random.shuffle(files)
    if not files: continue
    labels = "ABCDEFGH"; km = {labels[i]: os.path.basename(f) for i, f in enumerate(files)}
    parts = [{"text": f"You are judging narrator voices for 'Science Today', a premium faceless science documentary YouTube channel (space, Earth, physics, body). You are judging {BRIEF[lang]} Same script, {len(files)} anonymous takes. Score each 1-10 on the five criteria, total out of 50, one-line note, then rank. Be strict. Return JSON only: {{\"scores\":{{\"A\":{{...,\"total\":n,\"note\":\"\"}}}},\"ranking\":[...],\"winner_reason\":\"\"}}"}]
    for i, f in enumerate(files):
        parts += [{"text": f"Take {labels[i]}:"}, {"inlineData": {"mimeType": "audio/mpeg", "data": base64.b64encode(open(f, "rb").read()).decode()}}]
    body = {"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}}
    r = None
    for model in order:
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(
                f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent", data=json.dumps(body).encode(), headers=H), timeout=600))
            break
        except urllib.error.HTTPError as e:
            print("FAIL", model, e.code, e.read()[:300])
    res = json.loads(r["candidates"][0]["content"]["parts"][0]["text"]); res["key"] = km; res["judge"] = model
    out[lang] = res
json.dump(out, open("tts/out/scores.json", "w"), indent=1, ensure_ascii=False); print(json.dumps(out, indent=1, ensure_ascii=False))
