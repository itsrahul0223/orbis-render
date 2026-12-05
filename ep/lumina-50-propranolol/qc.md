# QC — lumina-50-propranolol  ·  FAIL
Stage: pre · video: — · run 2026-12-05 10:50

| Gate | Status |
|---|---|
| G0 Channel & brief | PASS |
| G1 Facts | PASS |
| G2 Script | PASS |
| G3 Style frames | FAIL |
| G4 Beat sheet | PASS |
| G5 Stills review | FAIL |

## G0 Channel & brief — PASS
- **PASS** episode.json present
- **PASS** channel 'lumina' is registered in tools/gates/channels.json
- **PASS** format 'long' is long|short
- **PASS** design tokens file src/brand/lumina.ts exists
- **PASS** style guide docs/style/lumina.md exists

## G1 Facts — PASS
- **PASS** facts.json has facts
- **PASS** fact 'bmj' has a source URL
- **PASS** fact 'mhra' has a source URL
- **PASS** fact 'nice' has a source URL
- **PASS** fact 'licence' has a source URL
- **PASS** fact 'steenen' has a source URL
- **PASS** fact 'atenolol' has a source URL
- **PASS** fact 'smpc' has a source URL
- **PASS** fact 'nhs' has a source URL
- **PASS** every number in script.md is in facts.json
- **PASS** every on-screen number in beats.md is in facts.json

## G2 Script — PASS
- **PASS** word count 1386 within (1200, 1900)
- **PASS** Gemini retention score ≥ 8.0 recorded (got 8.1)
- **PASS** Gemini chat link recorded
- **PASS** hook ≤ 30 s (got 22)

## G3 Style frames — FAIL
- **FAIL** style frames Gemini score ≥ 8.0 (got None)

## G4 Beat sheet — PASS
- **PASS** beats.md exists with rows
- **PASS** every row has a valid time
- **PASS** rows are in time order
- **PASS** a new beat at least every 5.0 s
- **PASS** every row has visual + type + component
- **PASS** every type is a known type
- **PASS** designed-graphic layer on ≥ 60% of runtime (got 100%)
- **PASS** ≥ 1 HERO beat per chapter
- **PASS** ≥ 1 EVIDENCE beat per chapter
- **PASS** ≤ 3 transition kinds besides cuts (got ['fade', 'wipe'])
- **PASS** LITERAL footage ≤ 50% of beats (got 0%)
- **PASS** enough METAPHOR/HERO beats (≥ 1 per chapter)
- **INFO** 161 beats, 7 chapters, mix: DATA 24, EVIDENCE 21, HERO 13, METAPHOR 39, STATEMENT 64

## G5 Stills review — FAIL
- **FAIL** stills review score ≥ 8.0 (got None, by ?)
- **FAIL** no open must-fix items (got None)

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
