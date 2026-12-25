# QC — mm-02-starbucks  ·  FAIL
Stage: all · video: /home/claude/out/ep02/MoneyMachine_02_Starbucks.mp4 · run 2026-11-29 15:46

| Gate | Status |
|---|---|
| G0 Channel & brief | PASS |
| G1 Facts | PASS |
| G2 Script | FAIL |
| G3 Style frames | FAIL |
| G4 Beat sheet | FAIL |
| G5 Stills review | FAIL |
| G6 Render technical | FAIL |
| G7 Visual QC | FAIL |
| G8 Packaging | FAIL |
| G9 Upload | PASS |

## G0 Channel & brief — PASS
- **PASS** episode.json present
- **PASS** channel 'money-machine' is registered in tools/gates/channels.json
- **PASS** format 'long' is long|short
- **PASS** design tokens file src/brand/money-machine.ts exists
- **PASS** style guide docs/style/money-machine.md exists

## G1 Facts — PASS
- **PASS** facts.json has facts
- **PASS** fact 'svc_liability' has a source URL
- **PASS** fact 'svc_prior' has a source URL
- **PASS** fact 'svc_balance' has a source URL
- **PASS** fact 'loaded' has a source URL
- **PASS** fact 'recognized' has a source URL
- **PASS** fact 'breakage' has a source URL
- **PASS** fact 'members' has a source URL
- **PASS** fact 'revenue' has a source URL
- **PASS** fact 'stores' has a source URL
- **PASS** every number in script.md is in facts.json
- **PASS** every on-screen number in beats.md is in facts.json

## G2 Script — FAIL
- **PASS** word count 1418 within (1200, 1900)
- **FAIL** Gemini retention score ≥ 8.0 recorded (got None)
- **PASS** Gemini chat link recorded
- **PASS** hook ≤ 30 s (got 30)

## G3 Style frames — FAIL
- **FAIL** style frames Gemini score ≥ 8.0 (got None)

## G4 Beat sheet — FAIL
- **FAIL** beats.md exists with rows

## G5 Stills review — FAIL
- **FAIL** stills review score ≥ 8.0 (got None, by ?)
- **FAIL** no open must-fix items (got None)

## G6 Render technical — FAIL
- **PASS** video file exists (/home/claude/out/ep02/MoneyMachine_02_Starbucks.mp4)
- **INFO** 1920x1080 @ 30.00 fps, 565.22 s
- **PASS** resolution allowed for profile [(1920, 1080), (2560, 1440)]
- **PASS** frame rate matches episode.json
- **PASS** duration within (480, 900) s
- **PASS** duration = composition (16957 f) ±0.5 s
- **PASS** has an audio track
- **PASS** integrated loudness −14 ±1 LUFS (got -14.0)
- **PASS** true peak ≤ −1 dBTP (got -0.9)
- **PASS** LRA ≤ 11 LU (got 2.7)
- **PASS** no unplanned silence > 1 s
- **FAIL** no black / near-black run ≥ 0.5 s — at 529.8s
- **WARN** mix NOT yet checked by ear (phone speaker) — meters only

## G7 Visual QC — FAIL
- **FAIL** no near-empty frame run > 1.5 s — at 296.5–298.5s
- **PASS** no frozen (no-motion) run > 8 s — camera always alive
- **WARN** no near-static run > 4 s (ambient motion layer present) — at 164.5–170.0s, 215.5–221.0s, 308.0–313.0s, 362.5–368.5s, 385.5–391.0s, 434.0–438.5s, 444.0–448.0s, 510.5–517.5s
- **INFO** sampled 1130 frames @ 2 fps; median detail 9.01, median motion 2.28
- **PASS** contact sheet written (qc_contact.jpg)

## G8 Packaging — FAIL
- **PASS** thumbnail file present (thumb.jpg)
- **PASS** thumbnail is 1280×720 (got 1280,720)
- **PASS** thumbnail < 2 MB
- **PASS** Gemini title_score ≥ 8.0 (got 9)
- **FAIL** Gemini thumbnail_score ≥ 8.0 (got None)
- **PASS** description file present (description.txt)
- **PASS** chapters start at 0:00
- **PASS** ≥ 3 chapters (got 7)
- **PASS** chapters ≥ 10 s apart and ascending
- **PASS** all chapters inside the video length
- **PASS** footer present: “Not financial advice. Educational content only.”
- **WARN** AI disclosure line present

## G9 Upload — PASS
- **PASS** Studio channel ID verified = UCXpFxSdrrqU3oIL41l4SCZA (recorded UCXpFxSdrrqU3oIL41l4SCZA)
- **PASS** AI / altered-content label = Yes
- **PASS** Not made for kids
- **PASS** category set (got Education)
- **PASS** language set (got English (United States))
- **PASS** location set (got United States)

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
