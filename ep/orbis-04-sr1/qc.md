# QC — orbis-04-sr1  ·  FAIL
Stage: post · video: /home/claude/out/orbis04_sr1.mp4 · run 2026-11-29 21:33

| Gate | Status |
|---|---|
| G6 Render technical | WARN |
| G7 Visual QC | PASS |
| G8 Packaging | FAIL |

## G6 Render technical — WARN
- **PASS** video file exists (/home/claude/out/orbis04_sr1.mp4)
- **INFO** 1920x1080 @ 30.00 fps, 768.60 s
- **PASS** resolution allowed for profile [(1920, 1080), (2560, 1440)]
- **PASS** frame rate matches episode.json
- **PASS** duration within (480, 900) s
- **PASS** duration = composition (23058 f) ±0.5 s
- **PASS** has an audio track
- **PASS** integrated loudness −14 ±1 LUFS (got -14.0)
- **PASS** true peak ≤ −1 dBTP (got -1.2)
- **PASS** LRA ≤ 11 LU (got 2.7)
- **PASS** no unplanned silence > 1 s
- **PASS** no black / near-black run ≥ 0.5 s
- **WARN** mix NOT yet checked by ear (phone speaker) — meters only

## G7 Visual QC — PASS
- **PASS** no near-empty frame run > 1.5 s
- **PASS** no frozen (no-motion) run > 8 s — camera always alive
- **PASS** no near-static run > 4 s (ambient motion layer present)
- **INFO** sampled 1537 frames @ 2 fps; median detail 11.73, median motion 1.71
- **PASS** contact sheet written (qc_contact.jpg)

## G8 Packaging — FAIL
- **FAIL** thumbnail file present ()
- **FAIL** Gemini title_score ≥ 8.0 (got None)
- **FAIL** Gemini thumbnail_score ≥ 8.0 (got None)
- **FAIL** description file present ()

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
