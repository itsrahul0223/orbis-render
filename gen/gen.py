import os, json, time, urllib.request, urllib.error
H = {"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"}
def ask(prompt, out):
    tries = [(m, {"thinkingConfig": {"thinkingLevel": "low"}}) for m in ["models/gemini-3.8-flash"]*3 + ["models/gemini-3.5-flash"]*2]
    for model, extra in tries:
        body = {"contents": [{"parts": [{"text": prompt}]}], "generationConfig": {"temperature": 0.4, "maxOutputTokens": 32000, **extra}}
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(
                f"https://generativelanguage.googleapis.com/v1beta/{model}:generateContent",
                data=json.dumps(body).encode(), headers=H), timeout=1200))
            c = r["candidates"][0]; print(out, model, "finish", c.get("finishReason"))
            txt = "".join(p.get("text", "") for p in c["content"]["parts"] if not p.get("thought"))
            if c.get("finishReason") == "STOP" and len(txt) > 500:
                open(out, "w").write(txt); return txt
        except Exception as e:
            print("FAIL", model, type(e).__name__, getattr(e, "code", ""))
        time.sleep(30)
    raise SystemExit("all tries failed: " + out)
src = open("gen/ep02_final.md").read().rsplit("WORD COUNT", 1)[0]
edit = ask("You are the script editor for 'Money Machine', a calm, sharp, skeptical US business-documentary channel. "
 "The fact-checked script below is about 2,340 narration words. Your ONLY job: remove repetition and padding. "
 "Delete sentences that restate an idea already made, stacked synonyms, and filler intensifiers ('massive', 'staggering', 'extraordinary', 'brilliant', 'entirely', 'completely', 'every single'). "
 "There is NO target length: keep everything that adds new information or a new beat; do not shorten for its own sake. "
 "Rules: same chapter markers and order; every number stays exactly as written; add NO new fact, number or claim; keep the Costco callback, McDonald's tease and subscribe line; "
 "keep a [VISUAL: ...] line after each paragraph (merge visuals if you merge paragraphs). Output only the script, then 'WORD COUNT: n'.\n\n" + src, "gen/ep02_clean.md")
ask("You are a YouTube retention analyst. For this faceless US business-documentary narration (read at ~130 words per minute by a calm AI narrator, with stock B-roll and animated data graphics), "
 "predict the audience-retention curve. Output markdown: 1) predicted % of viewers remaining at 0:30, 1:00, 2:00, 4:00, 6:00, 8:00, 10:00, 12:00, 14:00, end, as a table; "
 "2) every likely drop-off point: quote the first 8 words of the paragraph, the approximate timestamp, why viewers leave, and a one-sentence fix (fixes must not add new facts or numbers); "
 "3) the 3 strongest re-hook moments; 4) an overall average-percentage-viewed estimate. Mark estimates honestly as estimates.\n\nSCRIPT:\n" + edit, "gen/ep02_retention.md")
n = [l for l in edit.splitlines() if l.strip() and not l.startswith("[") and not l.startswith("WORD")]
print("clean words", len(" ".join(n).split()))
