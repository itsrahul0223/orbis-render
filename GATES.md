# Video Quality Gates — every video, every channel

No video moves to the next stage until its gate PASSES. No video is uploaded until
`python3 tools/gates/gates.py ep/<id> --stage all --video <file>` exits 0 and `ep/<id>/qc.md` shows ALL PASS.
A gate can only be skipped by Rahul in writing; the skip is recorded in `ep/<id>/gates.json` → `"waivers"`.

Applies to: Money Machine, Lumina, every future channel. Long videos and Shorts (Shorts use the `short` profile).

## Episode folder (copy `ep/_template/` → `ep/<id>/`)
| File | What | Filled by |
|---|---|---|
| `episode.json` | channel, format (long/short), voice file, composition id, fps, target length | Claude |
| `facts.json` | every number/claim with its primary source URL and the forms it appears in on screen | Claude (fact-check) |
| `script.md` | final script (digits version) | Gemini → Claude fact-check |
| `beats.md` | shot-by-shot beat sheet (one row per sentence) | Claude (documentary-visual-storytelling) |
| `gates.json` | scores and sign-offs that need eyes: Gemini scores, still review, channel check, waivers | Claude records, Gemini/Rahul score |
| `qc.md` / `qc.json` | written by the gate runner — never by hand | gates.py |

## The gates (in order) and the skills that feed each one
| Gate | Stage | Passes when | Auto? | Skills |
|---|---|---|---|---|
| **G0 Channel & brief** | pre | `episode.json` valid; channel has tokens file and `docs/style/<channel>.md` | auto | pro-channel-style-reverse-engineering, broadcast-motion-design-system |
| **G1 Facts** | pre | every fact has a source URL; every number in `script.md` and every on-screen number in `beats.md` matches `facts.json` | auto | content-research-and-sourcing, longform-explainer-edit |
| **G2 Script** | pre | word count in profile range; Gemini retention score ≥ 8/10 recorded; hook ≤ 30 s | auto + Gemini | longform-explainer-edit, hook-writer, youtube-long-form / shorts-vertical-premium |
| **G3 Style frames** | pre | Gemini "funded-studio" score ≥ 8/10 for the channel's style frames (per channel, refresh monthly) | Gemini | pro-channel-style-reverse-engineering, premium-video-typography, premium-video-motion |
| **G4 Beat sheet** | pre | a row every ≤ 5 s (long) / ≤ 3 s (short); every row has visual + type + component; designed-graphic share ≥ 60%; ≥ 1 hero per chapter; ≥ 1 evidence beat per chapter (finance) ; transitions ≤ 3 kinds; type mix within limits | auto | documentary-visual-storytelling, animated-data-graphics, hero-3d-moments, ai-illustration-asset-pipeline, cinematic-broll-grade, remotion-maps |
| **G5 Stills review** | build | one hold-frame still per beat rendered (contact sheet at 480 px + full size); Gemini/Rahul review ≥ 8/10 with no open "must fix" | Gemini | broadcast-motion-design-system, premium-video-motion, remotion-premium-toolkit, parallax-photo-animation |
| **G6 Render technical** | post | duration = composition ±0.5 s; resolution/fps per profile; −14 ±1 LUFS; true peak ≤ −1 dBTP; no black frames; no unplanned silence > 1 s | auto | pro-finishing-and-auto-qc, video-sound-design, video-making |
| **G7 Visual QC** | post | no near-empty frame run > 1.5 s; no frozen (no-motion) run > 8 s; contact sheet written | auto | pro-finishing-and-auto-qc, premium-video-motion |
| **G8 Packaging** | post | thumbnail 1280×720 JPG/PNG < 2 MB; Gemini scores recorded (title, thumbnail ≥ 8); description chapters start 0:00, ≥ 3, ≥ 10 s apart, inside video length; footer + AI disclosure present | auto + Gemini | thumbnail-design, youtube-publishing-and-metadata |
| **G9 Upload** | publish | channel ID verified in Studio before upload and recorded; settings checklist recorded (AI label, not for kids, category, language, location) | manual record | chrome-browser |

## Profiles
- `long`: 480–900 s, 1920×1080 or 2560×1440, 30 fps, beat gap ≤ 5 s, script 1,200–1,900 words.
- `short`: 15–60 s, 1080×1920, 30 fps, beat gap ≤ 3 s, script 60–160 words, hook ≤ 1.5 s.

## Commands
```
python3 tools/gates/gates.py ep/<id> --stage pre                    # G0–G5 before building
python3 tools/gates/gates.py ep/<id> --stage post --video out.mp4   # G6–G8 after render
python3 tools/gates/gates.py ep/<id> --stage all  --video out.mp4   # everything; must exit 0 before upload
```
CI: `.github/workflows/gates.yml` runs the post gates on any `render-*` branch that has `gates.txt` (`<ep_dir> <video_path>`), and commits `qc.md`.

## Rules
- A FAIL is fixed, not argued with. Thresholds change only by editing this file with Rahul's OK.
- Gemini scores are pasted into `gates.json` with the chat link; Claude never invents a score.
- "Not checked by ear" must stay visible in `qc.md` until Rahul or a phone listen confirms the mix.

## Standing rule: India maps (Rahul, 2026-12-10, all channels, from the next video)
G4 and G7: any scene showing a map of India must draw India from the official Government of India (Survey of India) outline asset, never the default world-atlas shape. Reviewer fails the gate if the default shape is used. (Orb05 ep05 is the one exemption.)
