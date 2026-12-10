# Orbis Report: style guide (needs G3 score)
Channel UC7mXjg6JEl0o26DiI3p6x3w. Tokens: src/brand/orbis-report.ts.

## Look in one line
A global-affairs briefing room at night: ink-navy darkness, ice-blue data lines, ONE signal-red highlight on the fact being spoken; Cormorant serif headlines, Inter labels and numbers.

## Signature devices (every episode)
1. Briefing-room map/globe heroes with real data draped on them (@remotion/three), one per chapter.
2. Red ring + label on the single fact spoken; ice-blue everything else.
3. DocumentCard evidence (WMO, NOAA, FAO page) with red highlighter and source tag.
4. Odometer numbers (Inter tabular) with a tick on settle.
5. Chapter card: big number, serif title, red rule, sub hit, 3 s, opens on a picture, never black.
6. Camera drift on every beat; no static hold > 4 s.

## Pacing
New visual information every 3 to 5 s; ≥ 60% designed graphics; hook ≤ 30 s; music -20 to -24 dB under voice; -14 LUFS master, true peak ≤ -1.

## Audio
Charon, locked spec (Indian English newsreader), English master + Hindi track, same narrator character. G2b scores for every chunk.

## Style frames (G3)
cold-open, chapter-card, stat, chart, evidence, map → out/style/orbis-report/*.png via `remotion still`.

## Maps of India (all channels, from the next video, Rahul 2026-12-10)
Any map that shows India uses the official Government of India map (Survey of India outline, J&K, Ladakh and Arunachal Pradesh as India claims them). Never the default world-atlas / Natural Earth / d3 India shape. Add the official outline as `public/maps/india_official.*` and draw India from it. Orbis ep05 still uses the generic outline (left as is by Rahul's decision).
