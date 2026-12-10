# QC — orb-05-el-nino  ·  PASS
Stage: pre · video: — · run 2026-12-10 10:16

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
- **PASS** channel 'orbis-report' is registered in tools/gates/channels.json
- **PASS** format 'long' is long|short
- **PASS** design tokens file src/brand/orbis-report.ts exists
- **PASS** style guide docs/style/orbis-report.md exists

## G1 Facts — PASS
- **PASS** facts.json has facts
- **PASS** fact 'wmo_djf' has a source URL
- **PASS** fact 'wmo_persist' has a source URL
- **PASS** fact 'wmo_fma' has a source URL
- **PASS** fact 'wmo_mam' has a source URL
- **PASS** fact 'wmo_dec' has a source URL
- **PASS** fact 'wmo_jan' has a source URL
- **PASS** fact 'wmo_feb' has a source URL
- **PASS** fact 'wmo_sub' has a source URL
- **PASS** fact 'wmo_since' has a source URL
- **PASS** fact 'wmo_date' has a source URL
- **PASS** fact 'noaa_sst' has a source URL
- **PASS** fact 'noaa_n34' has a source URL
- **PASS** fact 'noaa_n3' has a source URL
- **PASS** fact 'noaa_n12' has a source URL
- **PASS** fact 'noaa_hist' has a source URL
- **PASS** fact 'noaa_next' has a source URL
- **PASS** fact 'start' has a source URL
- **PASS** fact 'freq' has a source URL
- **PASS** fact 'records' has a source URL
- **PASS** fact 'prior' has a source URL
- **PASS** fact 'ecuador' has a source URL
- **PASS** fact 'monsoon' has a source URL
- **PASS** fact 'fao' has a source URL
- **PASS** fact 'mohaddes' has a source URL
- **PASS** fact 'goldman' has a source URL
- **PASS** fact 'lag' has a source URL
- **PASS** fact 'heat' has a source URL
- **PASS** fact 'd82' has a source URL
- **PASS** fact 'd97' has a source URL
- **PASS** fact 'd14' has a source URL
- **PASS** fact 'aso' has a source URL
- **PASS** fact 'oni_son' has a source URL
- **PASS** fact 'oni_2015' has a source URL
- **PASS** fact 'n34' has a source URL
- **PASS** fact 'oni_n' has a source URL
- **PASS** every number in script.md is in facts.json
- **PASS** every on-screen number in beats.md is in facts.json

## G2 Script — PASS
- **PASS** word count 1269 within (1200, 1900)
- **PASS** Gemini retention score ≥ 8.0 recorded (got 8.2)
- **PASS** Gemini chat link recorded
- **PASS** hook ≤ 30 s (got 28)

## G3 Style frames — PASS
- **PASS** style frames Gemini score ≥ 8.0 (got 8.0)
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
- **PASS** LITERAL footage ≤ 50% of beats (got 0%)
- **PASS** enough METAPHOR/HERO beats (≥ 1 per chapter)
- **INFO** 196 beats, 8 chapters, mix: DATA 94, EVIDENCE 35, HERO 17, MAP 14, METAPHOR 2, STATEMENT 34

## G5 Stills review — PASS
- **PASS** stills review score ≥ 8.0 (got 8.5, by gemini)
- **PASS** no open must-fix items (got 0)

_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_
