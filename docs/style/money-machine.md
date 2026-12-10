# Money Machine — style guide (DRAFT, needs G3 score)
Status: draft written 29 Nov 2026 from Ep 01–02. G3 is not passed until 6 style frames are rendered and Gemini scores them ≥ 8/10 against reference channels (pro-channel-style-reverse-engineering). Record the score in each episode's gates.json → style_frames.

## Look in one line
Investigative finance documentary: dark navy room, paper evidence under a red highlighter, numbers that land like verdicts.

## Tokens
src/brand/money-machine.ts (navy #0E1621, red #FF3B30, Cabinet Grotesk / Satoshi / JetBrains Mono / Instrument Serif).

## Signature devices (use every episode)
1. DocumentCard evidence shots of the real 10-K line, red highlighter, source tag.
2. Odometer numbers in JetBrains Mono with a tick on settle.
3. MoneyFlow diagrams: money as moving dashes along pipes between labelled boxes.
4. One 3D hero object per chapter (vault, coin, card) — hero-3d-moments.
5. Chapter card: big number, title, red rule, sub-bass hit, 3 s.
6. Map fly-to for every named place.

## Lessons from Ep 02 (gate audit 29 Nov 2026)
- Near-empty frames (4:56–4:58 "Load $25.00" beat) — every beat needs a full composition, not a label on a void.
- 1.7 s near-black on the Costco chapter card (8:50) — chapter cards must open on a picture, not black.
- 8 near-static holds of 4–7 s (e.g. 10-K card 2:44, bars 6:02) — always run the camera layer (push-in + drift) during holds.
- Most scenes were footage + a card; target ≥ 60% designed-graphic runtime and metaphor/hero beats.

## Pacing targets
New visual information every 3–5 s; chapter 1.5–2.5 min; hook ≤ 30 s; music −20 to −24 dB under voice.

## Style frames to make (G3)
cold-open, chapter-card, stat, chart, evidence, map → `out/style/money-machine/*.png` via `remotion still`.

## Maps of India (Rahul 2026-12-10)
Any map showing India uses the official Government of India map (Survey of India outline). Not the default world-atlas shape.
