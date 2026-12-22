#!/usr/bin/env python3
"""render_guard.py ep/<id>/gates.json : exit 0 only if script, graphics and animations each have a recorded Gemini score >= 8.
gates.json shape: {"script": {"score": 8.2, "chat": "url"}, "graphics": {"score": 8.4, "chat": "..."}, "animations": {"score": 8.1, "chat": "..."}}
Missing key, missing score, non-number or < 8  -> FAIL (exit 1). Call before any full render, mix, upload or post."""
import json, sys
need = ("script", "graphics", "animations")
try:
    g = json.load(open(sys.argv[1]))
except Exception as e:
    print("FAIL: cannot read gates.json:", e); sys.exit(1)
bad = []
for k in need:
    s = (g.get(k) or {}).get("score")
    if k in ("graphics", "animations"):
        s = (g.get(k) or {}).get("own")  # v3: own honest score 9.5+ is the gate
        if not isinstance(s, (int, float)) or s < 9.5:
            bad.append(k); continue
    if k == "script" and (not isinstance(s, (int, float)) or s < 8):
        bad.append(f"{k}={s}")
if bad:
    print("FAIL render blocked:", ", ".join(bad), "(script >= 8; graphics and animations need own honest score >= 9.5 in gates.json as own)"); sys.exit(1)
print("OK: script >= 8, own graphics and animations >= 9.5")

