# QC — st-01-south-atlantic-anomaly  ·  PASS
Stage: post · video: /tmp/st01v/st01_en.mp4 · run 2026-11-29 18:17

| Gate | Status |
|---|---|
| G6 Render technical | WARN |
| G7 Visual QC | PASS |
| G8 Packaging | PASS |

## G6 Render technical — WARN
- **PASS** video file exists (/tmp/st01v/st01_en.mp4)
- **INFO** 1920x1080 @ 30.00 fps, 640.00 s
- **PASS** resolution allowed for profile [(1920, 1080), (2560, 1440)]
- **PASS** frame rate matches episode.json
- **PASS** duration within (480, 900) s
- **PASS** duration = composition (19200 f) ±0.5 s
- **PASS** has an audio track
- **PASS** integrated loudness −14 ±1 LUFS (got -14.0)
- **PASS** true peak ≤ −1 dBTP (got -1.4)
- **PASS** LRA ≤ 11 LU (got 2.9)
- **PASS** no unplanned silence > 1 s
- **PASS** no black / near-black run ≥ 0.5 s
- **WARN** mix NOT yet checked by ear (phone speaker) — meters only

## G7 Visual QC — PASS
- **PASS** no near-empty frame run > 1.5 s
- **PASS** no frozen (no-motion) run > 8 s — camera always alive
- **PASS** no near-static run > 4 s (ambient motion layer present)
- **INFO** sampled 1280 frames @ 2 fps; median detail 9.47, median motion 0.61
- **PASS** contact sheet written (qc_contact.jpg)

## G8 Packaging — PASS
- **PASS** thumbnail file present (thumb_a.jpg)
- **PASS** thumbnail is 1280×720 (got 1280,720)
- **PASS** thumbnail < 2 MB
- **PASS** Gemini title_score ≥ 8.0 (got 9.0)
- **PASS** Gemini thumbnail_score ≥ 8.0 (got 8.5)
- **PASS** description file present (description.txt)
- **PASS** chapters start at 0:00
- **PASS** ≥ 3 chapters (got 7)
- **PASS** chapters ≥ 10 s apart and ascending
- **PASS** all chapters inside the video length
- **PASS** footer present: “Educational content. Sources in the description.”
- **PASS** AI disclosure line present

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
