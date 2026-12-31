# Talking pets template (from ep32)
- lines (role|text) go to TTS on branch tts-fsu04 (tts/multi/eNN_k.json, max 2 voices per file); asm.py cuts, pitches and lays them out.
- ep.py lists scenes and clip cuts; talk.py builds src/fsuNN and refuses a replayed clip part; ts2.py lists still times; both.sh runs all.
- Remotion template: src/fsutalk/Talk.tsx (Talk, TalkThumb).
- Order: hook with a clear face at frame 0, then 4 to 1 ranking, best clip last.
- Clips: record in a visible YouTube tab, commits under 25 MB, check for stalls.
