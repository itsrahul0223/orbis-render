# Science Today — style guide (DRAFT, needs G3 score)
Status: draft written 29 Nov 2026 from the channel logo + banner. G3 is not passed until 6 style frames are rendered and scored ≥ 8/10 (Gemini web chat, not the API quota) against reference channels.

## Channel
- YouTube: UCKsyW9ttHdloHiz01ePyGpw, handle @ScienceSimplifiedNow (handle still says "Simplified"; brand name in videos is **Science Today**, Rahul 29 Nov 2026).
- Audio: English master narrated in **Indian English**; second audio track in **Devanagari Hinglish** (Hindi with the English words Indians actually use). Free TTS only.
- Logo: the channel avatar (teal gradient circle, white atom, gold octagon with navy star). It appears as a bug on every frame and big on the end card. Never redraw or recolour it.

## Look in one line
A calm, cinematic space-and-Earth documentary: deep teal-navy darkness, glowing teal field lines, one gold highlight on the thing that matters.

## Tokens
src/brand/science-today.ts — bg #05181E, teal signal #18BCA3, gold accent #F5C84C, navy #0A2E5E; Inter (head/numbers), Switzer (body), Mukta (Devanagari).

## Signature devices
1. Teal field lines / orbits drawn with evolvePath (echoes the atom logo).
2. Gold ring + label on the single fact being spoken.
3. Globe hero (@remotion/three) with data draped on it — one per chapter max.
4. Agency/journal DocumentCard (ESA, NASA, journal abstract) with gold highlighter + source tag.
5. Chapter card: chapter number in gold, title in Inter 700, thin teal orbit sweep, low hit.
6. Scale comparisons (km, nT, years) as animated bars or dot grids.

## Pacing targets
Visual change every 3–5 s; ≥ 60% designed-graphic runtime; hook ≤ 30 s; music −20 to −24 dB under voice; −14 LUFS master on both audio tracks.

## Style frames (G3)
cold-open, chapter-card, stat, chart, evidence, map → out/style/science-today/*.png via `remotion still`.

## Maps of India (Rahul 2026-12-10)
Any map showing India uses the official Government of India map (Survey of India outline). Not the default world-atlas shape.
