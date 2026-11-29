# QC — orbis-04-sr1  ·  PASS
Stage: pre · video: — · run 2026-11-29 21:01

| Gate | Status |
|---|---|
| G0 Channel & brief | PASS |
| G1 Facts | PASS |
| G2 Script | PASS |
| G3 Style frames | PASS |
| G4 Beat sheet | PASS |
| G5 Stills review | PASS |

## G0 Channel & brief — PASS
- **PASS** episode.json present
- **PASS** channel 'orbis' is registered in tools/gates/channels.json
- **PASS** format 'long' is long|short
- **PASS** design tokens file src/brand/orbis.ts exists
- **PASS** style guide docs/style/orbis.md exists

## G1 Facts — PASS
- **PASS** facts.json has facts
- **PASS** fact 'program_history' has a source URL
- **PASS** fact 'snap10a' has a source URL
- **PASS** fact 'timeline' has a source URL
- **PASS** fact 'mass' has a source URL
- **PASS** fact 'power' has a source URL
- **PASS** fact 'lifetime' has a source URL
- **PASS** fact 'arch' has a source URL
- **PASS** fact 'chem' has a source URL
- **PASS** fact 'solar' has a source URL
- **PASS** fact 'aeps' has a source URL
- **PASS** fact 'fuel' has a source URL
- **PASS** fact 'generic' has a source URL
- **PASS** fact 'rtg' has a source URL
- **PASS** fact 'soviet' has a source URL
- **PASS** fact 'cosmos' has a source URL
- **PASS** fact 'un' has a source URL
- **PASS** fact 'prometheus' has a source URL
- **PASS** fact 'lr1' has a source URL
- **PASS** fact 'ilrs' has a source URL
- **PASS** fact 'india' has a source URL
- **PASS** every number in script.md is in facts.json
- **PASS** every on-screen number in beats.md is in facts.json

## G2 Script — PASS
- **PASS** word count 1884 within (1200, 1900)
- **PASS** Gemini retention score ≥ 8.0 recorded (got 8.5)
- **PASS** Gemini chat link recorded
- **PASS** hook ≤ 30 s (got 29)

## G3 Style frames — PASS
- **PASS** style frames Gemini score ≥ 8.0 (got 8.5)
- **PASS** style frames reviewed within 35 days (age 0 d)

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
- **PASS** ≤ 3 transition kinds besides cuts (got ['wipe', 'zoom'])
- **PASS** LITERAL footage ≤ 50% of beats (got 11%)
- **PASS** enough METAPHOR/HERO beats (≥ 1 per chapter)
- **INFO** 345 beats, 7 chapters, mix: ARCHIVE 7, DATA 90, EVIDENCE 45, HERO 48, LITERAL 37, MAP 26, METAPHOR 49, STATEMENT 43

## G5 Stills review — PASS
- **PASS** stills review score ≥ 8.0 (got 8.5, by Gemini)
- **PASS** no open must-fix items (got 0)

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
