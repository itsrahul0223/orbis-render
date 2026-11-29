import os, json, urllib.request, urllib.error, re
H = {"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"}
prompt = open("gen/prompt.md").read()
for model in ["models/gemini-3.8-flash", "models/gemini-3.5-flash", "models/gemini-flash-latest"]:
    body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.7, "maxOutputTokens": 16000}}
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent",
            data=json.dumps(body).encode(), headers=H), timeout=600)); break
    except urllib.error.HTTPError as e:
        print("FAIL", model, e.code, e.read()[:300])
txt = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"] if not p.get("thought"))
open("gen/ep02_draft.md", "w").write(txt)
narr = [l for l in txt.splitlines() if l.strip() and not l.startswith("[") and not l.startswith("WORD COUNT") and not l.startswith("#")]
print("model", model, "words", len(" ".join(narr).split()))
