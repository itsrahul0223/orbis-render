# QC — lumina-50-propranolol  ·  FAIL
Stage: post · video: out/PropranololLong.mp4 · run 2026-12-07 08:32

| Gate | Status |
|---|---|
| G6 Render technical | FAIL |
| G7 Visual QC | PASS |
| G8 Packaging | FAIL |

## G6 Render technical — FAIL
- **PASS** video file exists (out/PropranololLong.mp4)
- **INFO** 1920x1080 @ 30.00 fps, 503.60 s
- **PASS** resolution allowed for profile [(1920, 1080), (2560, 1440)]
- **PASS** frame rate matches episode.json
- **PASS** duration within (480, 900) s
- **PASS** duration = composition (15122 f) ±0.5 s
- **PASS** has an audio track
- **PASS** integrated loudness −14 ±1 LUFS (got -14.8)
- **PASS** true peak ≤ −1 dBTP (got -1.5)
- **PASS** LRA ≤ 11 LU (got 2.8)
- **FAIL** no unplanned silence > 1 s — at 186.6–187.7s, 197.8–198.8s
- **PASS** no black / near-black run ≥ 0.5 s
- **WARN** mix NOT yet checked by ear (phone speaker) — meters only

## G7 Visual QC — PASS
- **PASS** no near-empty frame run > 1.5 s
- **PASS** no frozen (no-motion) run > 8 s — camera always alive
- **PASS** no near-static run > 4 s (ambient motion layer present)
- **INFO** sampled 1007 frames @ 2 fps; median detail 11.21, median motion 3.42
- **PASS** contact sheet written (qc_contact.jpg)

## G8 Packaging — FAIL
- **FAIL** thumbnail file present ()
- **FAIL** Gemini title_score ≥ 8.0 (got None)
- **FAIL** Gemini thumbnail_score ≥ 8.0 (got None)
- **FAIL** description file present ()

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
