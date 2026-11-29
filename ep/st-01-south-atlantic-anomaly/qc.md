# QC — st-01-south-atlantic-anomaly  ·  PASS
Stage: pre · video: — · run 2026-11-29 17:45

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
- **PASS** channel 'science-today' is registered in tools/gates/channels.json
- **PASS** format 'long' is long|short
- **PASS** design tokens file src/brand/science-today.ts exists
- **PASS** style guide docs/style/science-today.md exists

## G1 Facts — PASS
- **PASS** facts.json has facts
- **PASS** fact 'saa_growth' has a source URL
- **PASS** fact 'finlay2025' has a source URL
- **PASS** fact 'saa_min' has a source URL
- **PASS** fact 'africa_cell' has a source URL
- **PASS** fact 'split' has a source URL
- **PASS** fact 'reverse_flux' has a source URL
- **PASS** fact 'belt_200' has a source URL
- **PASS** fact 'seu' has a source URL
- **PASS** fact 'hubble_orbit' has a source URL
- **PASS** fact 'hubble_saa' has a source URL
- **PASS** fact 'iss_alt' has a source URL
- **PASS** fact 'iss_dose' has a source URL
- **PASS** fact 'astrosat_orbit' has a source URL
- **PASS** fact 'astrosat_saa' has a source URL
- **PASS** fact 'hitomi' has a source URL
- **PASS** fact 'hitomi_jaxa' has a source URL
- **PASS** fact 'atlantic_kiss' has a source URL
- **PASS** fact 'engbers' has a source URL
- **PASS** fact 'tarduno' has a source URL
- **PASS** fact 'cmb' has a source URL
- **PASS** fact 'canada_strong' has a source URL
- **PASS** fact 'igrf_area' has a source URL
- **PASS** fact 'igrf_cell2' has a source URL
- **PASS** every number in script.md is in facts.json
- **PASS** every on-screen number in beats.md is in facts.json

## G2 Script — PASS
- **PASS** word count 1718 within (1200, 1900)
- **PASS** Gemini retention score ≥ 8.0 recorded (got 8.4)
- **PASS** Gemini chat link recorded
- **PASS** hook ≤ 30 s (got 23.8)

## G3 Style frames — PASS
- **PASS** style frames Gemini score ≥ 8.0 (got 8.2)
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
- **PASS** LITERAL footage ≤ 50% of beats (got 4%)
- **PASS** enough METAPHOR/HERO beats (≥ 1 per chapter)
- **INFO** 216 beats, 5 chapters, mix: DATA 38, EVIDENCE 18, HERO 22, LITERAL 8, MAP 33, METAPHOR 52, STATEMENT 45

## G5 Stills review — PASS
- **PASS** stills review score ≥ 8.0 (got 8.7, by gemini)
- **PASS** no open must-fix items (got 0)

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
