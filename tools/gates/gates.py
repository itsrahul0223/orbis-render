#!/usr/bin/env python3
"""Video quality gates. See GATES.md.

usage: gates.py EP_DIR [--stage pre|post|all] [--video FILE] [--root REPO_ROOT]
Writes EP_DIR/qc.md and EP_DIR/qc.json. Exit code 0 only if no gate FAILs.
"""
import argparse, json, os, re, subprocess, sys, datetime

PROFILES = {
    "long":  dict(dur=(480, 900), words=(1200, 1900), gap=5.0, sizes={(1920, 1080), (2560, 1440)}, hook=30),
    "short": dict(dur=(15, 60),   words=(60, 160),    gap=3.0, sizes={(1080, 1920)}, hook=1.5),
}
TYPES = {"LITERAL", "DATA", "EVIDENCE", "METAPHOR", "MAP", "ARCHIVE", "STATEMENT", "HERO"}
MIN_SCORE = 8.0


class Gate:
    def __init__(self, gid, name):
        self.id, self.name, self.items = gid, name, []

    def check(self, ok, msg, level="FAIL"):
        # level for a failed check: FAIL (blocks) or WARN (reported only)
        self.items.append(("PASS" if ok else level, msg))
        return ok

    def info(self, msg):
        self.items.append(("INFO", msg))

    @property
    def status(self):
        s = [i[0] for i in self.items]
        if "FAIL" in s: return "FAIL"
        if "WAIVED" in s: return "WAIVED"
        if "WARN" in s: return "WARN"
        if "TODO" in s: return "FAIL"
        return "PASS"


def load(path, default=None):
    try:
        with open(path) as f:
            return json.load(f) if path.endswith(".json") else f.read()
    except FileNotFoundError:
        return default


def tsec(s):
    s = s.strip()
    if not s: return None
    if ":" in s:
        p = [float(x) for x in s.split(":")]
        return p[0] * 60 + p[1] if len(p) == 2 else p[0] * 3600 + p[1] * 60 + p[2]
    return float(s)


def parse_beats(text):
    rows, header = [], None
    for line in text.splitlines():
        if not line.strip().startswith("|"): continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if header is None:
            header = [c.lower() for c in cells]; continue
        if set("".join(cells)) <= set("-: "): continue
        rows.append(dict(zip(header, cells)))
    return rows


NUM_RE = re.compile(r"\$?\d[\d,]*(?:\.\d+)?\s?(?:%|[BMK]\b|billion|million|thousand)?", re.I)


def norm_num(s):
    return re.sub(r"[\s,$]", "", s).lower().replace("billion", "b").replace("million", "m").replace("thousand", "k")


def numbers_in(text):
    return [m.group(0).strip() for m in NUM_RE.finditer(text)]


def fact_forms(facts):
    forms = set()
    for f in facts.get("facts", []):
        for x in f.get("forms", []):
            forms.add(norm_num(x))
            for n in numbers_in(x): forms.add(norm_num(n))
    for a in facts.get("allow_numbers", []): forms.add(norm_num(a))
    return forms


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def waived(gj, gid):
    return any(w.get("gate") == gid for w in gj.get("waivers", []))


# ---------------- PRE gates ----------------
def g0(ep, epj, root, chans):
    g = Gate("G0", "Channel & brief")
    if not g.check(epj is not None, "episode.json present"): return g
    ch = epj.get("channel")
    g.check(ch in chans, f"channel '{ch}' is registered in tools/gates/channels.json")
    g.check(epj.get("format") in PROFILES, f"format '{epj.get('format')}' is long|short")
    if ch in chans:
        c = chans[ch]
        g.check(os.path.exists(os.path.join(root, c["tokens"])), f"design tokens file {c['tokens']} exists")
        g.check(os.path.exists(os.path.join(root, c["style_guide"])), f"style guide {c['style_guide']} exists")
    return g


def g1(ep, facts, script, beats):
    g = Gate("G1", "Facts")
    if not g.check(facts is not None and facts.get("facts"), "facts.json has facts"): return g
    for f in facts["facts"]:
        if f.get("id") == "example": g.check(False, "template example fact still present"); continue
        g.check(str(f.get("source", "")).startswith("http"), f"fact '{f.get('id')}' has a source URL")
    forms = fact_forms(facts)
    bad = sorted({n for n in numbers_in(script or "") if norm_num(n) not in forms})
    g.check(not bad, "every number in script.md is in facts.json" + (f" — unmatched: {', '.join(bad[:15])}" if bad else ""))
    bad2 = []
    for r in beats or []:
        for n in numbers_in(r.get("onscreen", "")):
            if norm_num(n) not in forms: bad2.append(f"{r.get('t')}:{n}")
    g.check(not bad2, "every on-screen number in beats.md is in facts.json" + (f" — unmatched: {', '.join(bad2[:15])}" if bad2 else ""))
    return g


def g2(ep, epj, script, gj):
    g = Gate("G2", "Script")
    prof = PROFILES.get((epj or {}).get("format", "long"), PROFILES["long"])
    body = re.sub(r"^#.*$", "", script or "", flags=re.M)
    w = len(body.split())
    g.check(prof["words"][0] <= w <= prof["words"][1], f"word count {w} within {prof['words']}")
    s = gj.get("script", {})
    sc = s.get("gemini_retention_score")
    g.check(sc is not None and sc >= MIN_SCORE, f"Gemini retention score ≥ {MIN_SCORE} recorded (got {sc})")
    g.check(bool(s.get("chat")), "Gemini chat link recorded", "WARN")
    hk = s.get("hook_seconds")
    g.check(hk is not None and hk <= prof["hook"], f"hook ≤ {prof['hook']} s (got {hk})")
    return g


def g3(gj):
    g = Gate("G3", "Style frames")
    s = gj.get("style_frames", {})
    sc = s.get("gemini_score")
    g.check(sc is not None and sc >= MIN_SCORE, f"style frames Gemini score ≥ {MIN_SCORE} (got {sc})")
    d = s.get("date")
    if d:
        try:
            age = (datetime.date.today() - datetime.date.fromisoformat(d)).days
            g.check(age <= 35, f"style frames reviewed within 35 days (age {age} d)", "WARN")
        except ValueError:
            g.check(False, f"style_frames.date '{d}' is ISO yyyy-mm-dd")
    return g


def g4(epj, beats, chans):
    g = Gate("G4", "Beat sheet")
    if not g.check(beats, "beats.md exists with rows"): return g
    prof = PROFILES.get((epj or {}).get("format", "long"), PROFILES["long"])
    ts = []
    for r in beats:
        try: ts.append(tsec(r.get("t", "")))
        except ValueError: ts.append(None)
    g.check(all(t is not None for t in ts), "every row has a valid time")
    tv = [t for t in ts if t is not None]
    g.check(tv == sorted(tv), "rows are in time order")
    gaps = [(b - a, a) for a, b in zip(tv, tv[1:])]
    big = [f"{int(a//60)}:{a%60:04.1f} (+{d:.1f}s)" for d, a in gaps if d > prof["gap"]]
    g.check(not big, f"a new beat at least every {prof['gap']} s" + (f" — gaps at {', '.join(big[:12])}" if big else ""))
    miss = [r.get("t") for r in beats if not (r.get("visual") and r.get("component") and r.get("type"))]
    g.check(not miss, "every row has visual + type + component" + (f" — missing at {', '.join(miss[:12])}" if miss else ""))
    badt = [f"{r.get('t')}:{r.get('type')}" for r in beats if r.get("type", "").upper() not in TYPES]
    g.check(not badt, "every type is a known type" + (f" — {', '.join(badt[:8])}" if badt else ""))
    # time-weighted designed-graphic share
    end = tv[-1] + prof["gap"] if tv else 0
    dur = [(b - a) for a, b in zip(tv, tv[1:] + [end])]
    gfx = sum(d for d, r in zip(dur, beats) if r.get("gfx", "").lower() in ("yes", "y", "1", "true"))
    share = gfx / sum(dur) if dur and sum(dur) else 0
    g.check(share >= 0.60, f"designed-graphic layer on ≥ 60% of runtime (got {share:.0%})")
    chapters = {}
    for r in beats: chapters.setdefault(r.get("ch", "0"), []).append(r.get("type", "").upper())
    body = {k: v for k, v in chapters.items() if k not in ("0", "", "end", "outro")}
    noh = [k for k, v in body.items() if "HERO" not in v]
    g.check(not noh, "≥ 1 HERO beat per chapter" + (f" — none in chapter {', '.join(noh)}" if noh else ""))
    ch = chans.get((epj or {}).get("channel"), {})
    if ch.get("requires_evidence_per_chapter") and (epj or {}).get("format") == "long":
        noe = [k for k, v in body.items() if "EVIDENCE" not in v]
        g.check(not noe, "≥ 1 EVIDENCE beat per chapter" + (f" — none in chapter {', '.join(noe)}" if noe else ""))
    trans = {r.get("transition", "").lower().split(":")[0] for r in beats if r.get("transition")} - {"cut", "hard cut", ""}
    g.check(len(trans) <= 3, f"≤ 3 transition kinds besides cuts (got {sorted(trans)})")
    allt = [r.get("type", "").upper() for r in beats]
    lit = allt.count("LITERAL") / len(allt)
    g.check(lit <= 0.50, f"LITERAL footage ≤ 50% of beats (got {lit:.0%})", "WARN")
    g.check(allt.count("METAPHOR") + allt.count("HERO") >= max(2, len(body)), "enough METAPHOR/HERO beats (≥ 1 per chapter)", "WARN")
    g.info(f"{len(beats)} beats, {len(body)} chapters, mix: " + ", ".join(f"{t} {allt.count(t)}" for t in sorted(TYPES) if allt.count(t)))
    return g


def g5(gj):
    g = Gate("G5", "Stills review")
    s = gj.get("stills_review", {})
    sc = s.get("score")
    g.check(sc is not None and sc >= MIN_SCORE, f"stills review score ≥ {MIN_SCORE} (got {sc}, by {s.get('by') or '?'})")
    g.check(s.get("must_fix_open") == 0, f"no open must-fix items (got {s.get('must_fix_open')})")
    return g


# ---------------- POST gates ----------------
def probe(video):
    r = run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate:format=duration",
             "-of", "json", video])
    j = json.loads(r.stdout)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    n, d = v["r_frame_rate"].split("/")
    return dict(w=v["width"], h=v["height"], fps=float(n) / float(d), dur=float(j["format"]["duration"]),
                audio=any(s["codec_type"] == "audio" for s in j["streams"]))


def g6(epj, video, gj, expected_frames=None):
    g = Gate("G6", "Render technical")
    if not g.check(video and os.path.exists(video), f"video file exists ({video})"): return g
    p = probe(video)
    prof = PROFILES.get((epj or {}).get("format", "long"), PROFILES["long"])
    g.info(f"{p['w']}x{p['h']} @ {p['fps']:.2f} fps, {p['dur']:.2f} s")
    g.check((p["w"], p["h"]) in prof["sizes"], f"resolution allowed for profile {sorted(prof['sizes'])}")
    g.check(abs(p["fps"] - (epj or {}).get("fps", 30)) < 0.01, "frame rate matches episode.json")
    g.check(prof["dur"][0] <= p["dur"] <= prof["dur"][1], f"duration within {prof['dur']} s")
    if expected_frames:
        g.check(abs(p["dur"] - expected_frames / p["fps"]) <= 0.5, f"duration = composition ({expected_frames} f) ±0.5 s")
    if not g.check(p["audio"], "has an audio track"): return g
    r = run(["ffmpeg", "-nostats", "-i", video, "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"])
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)
    LRA = re.findall(r"LRA:\s+(-?[\d.]+) LU", r.stderr)
    i, tp = float(I[-1]), float(TP[-1])
    g.check(-15.0 <= i <= -13.0, f"integrated loudness −14 ±1 LUFS (got {i})")
    g.check(tp <= -0.9, f"true peak ≤ −1 dBTP (got {tp})")
    if LRA: g.check(float(LRA[-1]) <= 11.5, f"LRA ≤ 11 LU (got {LRA[-1]})", "WARN")
    r = run(["ffmpeg", "-nostats", "-i", video, "-map", "0:a", "-af", "silencedetect=noise=-45dB:d=1", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    planned = (epj or {}).get("planned_silences", [])  # [[start, end], ...]
    tail = p["dur"] - 25  # end screen may be quiet
    unpl = []
    for s, e in zip(starts, ends + [p["dur"]] * (len(starts) - len(ends))):
        if s >= tail: continue
        if any(ps - 1 <= s and e <= pe + 1 for ps, pe in planned): continue
        unpl.append(f"{s:.1f}–{e:.1f}s")
    g.check(not unpl, "no unplanned silence > 1 s" + (f" — at {', '.join(unpl[:10])}" if unpl else ""))
    r = run(["ffmpeg", "-nostats", "-i", video, "-map", "0:v", "-vf", "blackdetect=d=0.5:pix_th=0.06", "-an", "-f", "null", "-"])
    bl = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", r.stderr)
    bl = [(float(a), float(b)) for a, b in bl if float(a) > 0.2]  # allow fade-in from black at 0
    g.check(not bl, "no black / near-black run ≥ 0.5 s" + (f" — at {', '.join(f'{a:.1f}s' for a,b in bl[:10])}" if bl else ""))
    if gj.get("audio_checked_by_ear"):
        g.info("mix checked by ear: yes")
    else:
        g.check(False, "mix NOT yet checked by ear (phone speaker) — meters only", "WARN")
    return g


def g7(video, ep):
    g = Gate("G7", "Visual QC")
    if not video or not os.path.exists(video):
        g.check(False, "video file exists"); return g
    import numpy as np
    W, H, FPS = 160, 90, 2
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={FPS},scale={W}:{H},format=gray",
                        "-f", "rawvideo", "-"], capture_output=True)
    fr = np.frombuffer(r.stdout, np.uint8).reshape(-1, H, W).astype(np.float32)
    n = len(fr)
    # detail = mean gradient energy; near-empty frames (flat slate) have almost none
    gx = np.abs(np.diff(fr, axis=2)).mean(axis=(1, 2))
    gy = np.abs(np.diff(fr, axis=1)).mean(axis=(1, 2))
    detail = gx + gy
    motion = np.r_[0, np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))]
    def runs(mask, min_len):
        out, s = [], None
        for i, m in enumerate(list(mask) + [False]):
            if m and s is None: s = i
            if not m and s is not None:
                if (i - s) / FPS >= min_len: out.append((s / FPS, i / FPS))
                s = None
        return out
    empty = runs(detail < 1.2, 1.5)
    tail = n / FPS - 25
    empty = [(a, b) for a, b in empty if a < tail and a > 0.5]
    g.check(not empty, "no near-empty frame run > 1.5 s" + (f" — at {', '.join(f'{a:.1f}–{b:.1f}s' for a,b in empty[:10])}" if empty else ""))
    frozen = [(a, b) for a, b in runs(motion < 0.08, 8.0) if a < tail]
    g.check(not frozen, "no frozen (no-motion) run > 8 s — camera always alive" + (f" — at {', '.join(f'{a:.1f}–{b:.1f}s' for a,b in frozen[:10])}" if frozen else ""))
    still = runs(motion < 0.15, 4.0)
    still = [(a, b) for a, b in still if a < tail]
    g.check(not still, "no near-static run > 4 s (ambient motion layer present)" + (f" — at {', '.join(f'{a:.1f}–{b:.1f}s' for a,b in still[:10])}" if still else ""), "WARN")
    g.info(f"sampled {n} frames @ {FPS} fps; median detail {np.median(detail):.2f}, median motion {np.median(motion):.2f}")
    # contact sheet every 5 s
    sheet = os.path.join(ep, "qc_contact.jpg")
    rr = run(["ffmpeg", "-y", "-v", "error", "-i", video, "-vf", "fps=1/5,scale=320:-2,tile=8x15", "-frames:v", "1", "-q:v", "4", sheet])
    g.check(rr.returncode == 0 and os.path.exists(sheet), f"contact sheet written ({os.path.basename(sheet)})")
    return g


def g8(ep, epj, gj, video, chans):
    g = Gate("G8", "Packaging")
    pk = gj.get("packaging", {})
    th = pk.get("thumbnail") and os.path.join(ep, pk["thumbnail"]) if pk.get("thumbnail") and not os.path.isabs(pk["thumbnail"]) else pk.get("thumbnail")
    if g.check(th and os.path.exists(th), f"thumbnail file present ({pk.get('thumbnail')})"):
        r = run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", th])
        g.check(r.stdout.strip() == "1280,720", f"thumbnail is 1280×720 (got {r.stdout.strip()})")
        g.check(os.path.getsize(th) < 2 * 1024 * 1024, "thumbnail < 2 MB")
    for k in ("title_score", "thumbnail_score"):
        v = pk.get(k)
        g.check(v is not None and v >= MIN_SCORE, f"Gemini {k} ≥ {MIN_SCORE} (got {v})")
    df = pk.get("description_file")
    dpath = df and (df if os.path.isabs(df) else os.path.join(ep, df))
    if g.check(dpath and os.path.exists(dpath), f"description file present ({df})"):
        desc = open(dpath).read()
        ts = [tsec(m) for m in re.findall(r"^\s*(\d{1,2}:\d{2}(?::\d{2})?)\b", desc, re.M)]
        dur = probe(video)["dur"] if video and os.path.exists(video) else None
        if (epj or {}).get("format") == "long":
            g.check(ts and ts[0] == 0, "chapters start at 0:00")
            g.check(len(ts) >= 3, f"≥ 3 chapters (got {len(ts)})")
            g.check(all(b - a >= 10 for a, b in zip(ts, ts[1:])), "chapters ≥ 10 s apart and ascending")
            if dur: g.check(all(t < dur for t in ts), "all chapters inside the video length")
        foot = chans.get((epj or {}).get("channel"), {}).get("footer")
        if foot: g.check(foot.lower() in desc.lower(), f"footer present: “{foot}”")
        g.check(re.search(r"\bAI\b|synthetic|AI-generated", desc, re.I) is not None, "AI disclosure line present", "WARN")
    return g


def g9(gj, epj, chans):
    g = Gate("G9", "Upload")
    up = gj.get("upload", {})
    exp = chans.get((epj or {}).get("channel"), {}).get("youtube_channel_id")
    g.check(up.get("channel_id_verified") == exp and exp, f"Studio channel ID verified = {exp} (recorded {up.get('channel_id_verified') or '—'})")
    c = up.get("checklist", {})
    g.check(c.get("ai_label") is True, "AI / altered-content label = Yes")
    g.check(c.get("not_for_kids") is True, "Not made for kids")
    for k in ("category", "language", "location"):
        g.check(bool(c.get(k)), f"{k} set (got {c.get(k) or '—'})")
    return g


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ep")
    ap.add_argument("--stage", default="all", choices=["pre", "post", "publish", "all"])
    ap.add_argument("--video")
    ap.add_argument("--frames", type=int, help="composition durationInFrames")
    ap.add_argument("--root", default=os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
    a = ap.parse_args()
    ep = a.ep.rstrip("/")
    chans = load(os.path.join(os.path.dirname(__file__), "channels.json"), {})
    epj = load(os.path.join(ep, "episode.json"))
    facts = load(os.path.join(ep, "facts.json"))
    script = load(os.path.join(ep, "script.md"))
    beats = parse_beats(load(os.path.join(ep, "beats.md"), "") or "")
    gj = load(os.path.join(ep, "gates.json"), {}) or {}

    gates = []
    if a.stage in ("pre", "all"):
        gates += [g0(ep, epj, a.root, chans), g1(ep, facts, script, beats), g2(ep, epj, script, gj),
                  g3(gj), g4(epj, beats, chans), g5(gj)]
    if a.stage in ("post", "all"):
        gates += [g6(epj, a.video, gj, a.frames), g7(a.video, ep), g8(ep, epj, gj, a.video, chans)]
    if a.stage in ("publish", "all"):
        gates += [g9(gj, epj, chans)]
    for g in gates:
        if waived(gj, g.id) and g.status == "FAIL":
            w = next(w for w in gj["waivers"] if w.get("gate") == g.id)
            g.items = [("WAIVED" if s == "FAIL" else s, m) for s, m in g.items]
            g.info(f"waived by {w.get('by')} on {w.get('date')}: {w.get('reason')}")

    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    overall = "FAIL" if any(g.status == "FAIL" for g in gates) else "PASS"
    md = [f"# QC — {os.path.basename(ep)}  ·  {overall}", f"Stage: {a.stage} · video: {a.video or '—'} · run {now}", "",
          "| Gate | Status |", "|---|---|"]
    md += [f"| {g.id} {g.name} | {g.status} |" for g in gates]
    for g in gates:
        md += ["", f"## {g.id} {g.name} — {g.status}"]
        md += [f"- **{s}** {m}" for s, m in g.items]
    md += ["", "_Written by tools/gates/gates.py — do not edit by hand. Rules: GATES.md_"]
    open(os.path.join(ep, "qc.md"), "w").write("\n".join(md) + "\n")
    json.dump({"overall": overall, "stage": a.stage, "run": now,
               "gates": [{"id": g.id, "name": g.name, "status": g.status, "items": g.items} for g in gates]},
              open(os.path.join(ep, "qc.json"), "w"), indent=1, ensure_ascii=False)
    for g in gates:
        print(f"{g.id:3} {g.status:6} {g.name}")
        for s, m in g.items:
            if s != "PASS": print(f"      {s}: {m}")
    print("OVERALL", overall)
    sys.exit(0 if overall == "PASS" else 1)


if __name__ == "__main__":
    main()
