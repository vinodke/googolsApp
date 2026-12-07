#!/usr/bin/env python3
"""Builds a narrated lesson video from a lesson plan (JSON) and the pictures compose_lesson.py made for it.

One slide per part of the lesson: title (pic-0), every section (pic-N), then the summary poster. Each slide shows the
lesson's own picture with a slow zoom, and its words typeset with real fonts (Malayalam shaped by raqm, never drawn
by an AI model). The narration is the lesson's own text read by Azure AI Speech (Malayalam or English voice).
Optional AI clips (short motion clips, e.g. from a video model) can be placed after a section: clips/sec-N.mp4.

  SPEECH_REGION=... SPEECH_KEY=... python3 make_video.py lesson.json picdir/ out/   [--clips clipdir/]
  -> out/vid-1.mp4 (H.264 720p, starts playing before it is fully downloaded) and out/vid-1.jpg (its still picture)
Without SPEECH_KEY it makes a silent draft with the same timing (for checking the look).
"""
import json, os, subprocess, sys, tempfile, urllib.request
from xml.sax.saxutils import escape
from PIL import Image, ImageDraw, ImageFilter, ImageFont, features

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.environ.get("FONT_DIR", os.path.join(HERE, "fonts"))
# (heading, body) fonts per script; Hindi lessons are typeset in Devanagari (Baloo 2 / Noto Sans Devanagari)
FONT_FILES = {"mlm": ("BalooChettan2.ttf", "NotoSansMalayalam.ttf"), "deva": ("Baloo2.ttf", "NotoSansDevanagari.ttf")}
SCRIPT = "mlm"
assert features.check("raqm"), "Pillow needs raqm for correct Malayalam shaping"
W, H = 1920, 1080              # slides are drawn large and zoomed down to 1280x720, so the zoom stays sharp
FPS = 25
NAVY, INK = (20, 48, 107), (33, 37, 41)
ACCENTS = [(52, 120, 246), (34, 160, 90), (245, 140, 30), (130, 80, 200), (20, 160, 170), (230, 70, 120)]
VOICES = {"ml": ("ml-IN", "ml-IN-SobhanaNeural"), "en": ("en-IN", "en-IN-NeerjaNeural"), "hi": ("hi-IN", "hi-IN-SwaraNeural")}
WORDS = {"ml": {"remember": "ഓർത്തുവയ്ക്കാം", "part": "ഭാഗം"}, "en": {"remember": "Remember", "part": "Part"},
         "hi": {"remember": "याद रखें", "part": "भाग"}}


def font(size, weight="Bold", body=False):
    f = ImageFont.truetype(os.path.join(FONTS, FONT_FILES[SCRIPT][1 if body else 0]), size,
                           layout_engine=ImageFont.Layout.RAQM)
    try:
        f.set_variation_by_name(weight.encode())
    except Exception:
        pass
    return f


def wrap(d, text, f, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= width or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + ([cur] if cur else [])


def fit(d, text, width, max_lines, size, weight="Bold", body=False, min_size=26):
    while True:
        f = font(size, weight, body)
        lines = wrap(d, text, f, width)
        if len(lines) <= max_lines or size <= min_size:
            return f, lines[:max_lines]
        size -= 2


def slide(pic_path, heading, caption, accent, chip=None, big_title=False):
    """Full-HD slide: blurred picture behind, the picture itself in a rounded card, words in a bar below."""
    pic = Image.open(pic_path).convert("RGB")
    bg = pic.copy()
    bg = bg.resize((W, int(W * bg.height / bg.width))) if bg.width / bg.height < W / H else bg.resize((int(H * bg.width / bg.height), H))
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = bg.filter(ImageFilter.GaussianBlur(28))
    im = Image.blend(bg, Image.new("RGB", (W, H), (245, 247, 252)), 0.55)
    d = ImageDraw.Draw(im)
    bar_h = 300 if big_title else 250
    box = (120, 70, W - 120, H - bar_h - 50)     # where the picture goes (kept inside the zoom-safe area)
    bw, bh = box[2] - box[0], box[3] - box[1]
    s = min(bw / pic.width, bh / pic.height)
    p = pic.resize((int(pic.width * s), int(pic.height * s)), Image.LANCZOS)
    x, y = box[0] + (bw - p.width) // 2, box[1] + (bh - p.height) // 2
    mask = Image.new("L", p.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, p.width, p.height), 36, fill=255)
    shadow = Image.new("RGBA", (p.width + 60, p.height + 60), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((30, 36, p.width + 30, p.height + 36), 40, fill=(20, 30, 60, 70))
    im.paste(shadow.filter(ImageFilter.GaussianBlur(14)), (x - 30, y - 30), shadow.filter(ImageFilter.GaussianBlur(14)))
    im.paste(p, (x, y), mask)
    # words bar
    by0 = H - bar_h - 20
    d.rounded_rectangle((110, by0, W - 110, H - 40), 40, fill=(255, 255, 255), outline=accent, width=5)
    tx = 170
    if chip:
        cf = font(40, "ExtraBold")
        cw = d.textlength(chip, font=cf) + 56
        d.rounded_rectangle((tx, by0 + 34, tx + cw, by0 + 96), 31, fill=accent)
        d.text((tx + cw / 2, by0 + 65), chip, font=cf, fill=(255, 255, 255), anchor="mm")
        tx += cw + 30
    hf, hl = fit(d, heading, W - 130 - tx - 60, 1, 84 if big_title else 64, "ExtraBold", min_size=40)
    d.text((tx, by0 + 66), hl[0] if hl else "", font=hf, fill=NAVY, anchor="lm")
    if caption:
        cf2, cl = fit(d, caption, W - 340, 2, 50 if big_title else 46, "SemiBold", body=True, min_size=32)
        cy = by0 + 66 + hf.size * 0.75 + 10
        for k, line in enumerate(cl):
            d.text((170, cy + k * cf2.size * 1.35), line, font=cf2, fill=INK)
    d.text((W - 160, by0 + 66), "Googols", font=font(40, "ExtraBold"), fill=accent, anchor="rm")
    return im


def tts(text, lang, out_mp3):
    region, key = os.environ.get("SPEECH_REGION"), os.environ.get("SPEECH_KEY")
    if not key:
        return False
    locale, voice = VOICES.get(lang, VOICES["en"])
    ssml = (f"<speak version='1.0' xml:lang='{locale}'><voice name='{voice}'><prosody rate='-12%'>"
            f"{escape(text)}</prosody></voice></speak>")
    req = urllib.request.Request(f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1", data=ssml.encode(),
                                 headers={"Content-Type": "application/ssml+xml", "Ocp-Apim-Subscription-Key": key,
                                          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "googols"})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                open(out_mp3, "wb").write(r.read())
            return True
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503) or attempt == 4:
                raise
            import time; time.sleep(5 * (attempt + 1))


FFMPEG = os.environ.get("FFMPEG", "ffmpeg")   # Cloud Shell: the static binary from pip's imageio-ffmpeg


def duration(path):
    """Seconds of audio/video, read from ffmpeg's own report (no ffprobe needed)."""
    import re
    err = subprocess.run([FFMPEG, "-hide_banner", "-i", path], capture_output=True, text=True).stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err).groups()
    return int(h) * 3600 + int(m) * 60 + float(s)


def run(*args):
    subprocess.run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def segment(png, mp3, seconds, out, zoom_in=True):
    """One slide as a clip: gentle zoom (1.00 -> 1.06 or back), soft fade in/out, narration underneath."""
    frames = int(seconds * FPS)
    z = f"1+0.06*on/{frames}" if zoom_in else f"1.06-0.06*on/{frames}"
    vf = (f"scale={W}:{H},zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1280x720:fps={FPS},"
          f"fade=t=in:st=0:d=0.4,fade=t=out:st={seconds - 0.4:.2f}:d=0.4,format=yuv420p")
    audio = ["-i", mp3] if mp3 else ["-f", "lavfi", "-t", f"{seconds:.2f}", "-i", "anullsrc=r=24000:cl=mono"]
    run("-loop", "1", "-framerate", str(FPS), "-t", f"{seconds:.2f}", "-i", png, *audio,
        "-filter_complex", f"[0:v]{vf}[v];[1:a]apad,atrim=0:{seconds:.2f},afade=t=out:st={seconds - 0.3:.2f}:d=0.3[a]",
        "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-c:a", "aac", "-b:a", "64k",
        "-ar", "24000", "-ac", "1", out)


def clip_segment(src, out):
    """An AI motion clip brought to the same size/format as the slides (its own sound is replaced by silence)."""
    fc = ("[0:v]split[a][b];[a]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=24:2[bg];"
          "[b]scale=1280:720:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,fps=25,format=yuv420p[v]")
    run("-i", src, "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-shortest",
        "-filter_complex", fc, "-map", "[v]", "-map", "1:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-c:a", "aac", "-b:a", "64k",
        "-ar", "24000", "-ac", "1", out)


def build(L, picdir, outdir, clipdir=None):
    lang = L.get("lang", "ml")
    words = WORDS.get(lang, WORDS["en"])
    parts = [dict(pic="pic-0.jpg", heading=L["title"], caption=L.get("subtitle", ""), say=f"{L['title']}. {L.get('subtitle', '')}",
                  big=True, accent=NAVY, chip=None)]
    for i, s in enumerate(L["sections"]):
        say = s["heading"] + ". " + " ".join(s["text"])
        parts.append(dict(pic=f"pic-{i + 1}.jpg", heading=s["heading"], caption=s.get("caption", ""), say=say, big=False,
                          accent=ACCENTS[i % len(ACCENTS)], chip=str(i + 1), clip=f"sec-{i + 1}.mp4"))
    if L.get("summary"):
        parts.append(dict(pic="poster.jpg", heading=words["remember"], caption=L["summary"], say=f"{words['remember']}. {L['summary']}",
                          big=False, accent=NAVY, chip=None))
    os.makedirs(outdir, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="vid-")
    clips = []
    for n, p in enumerate(parts):
        if not os.path.exists(os.path.join(picdir, p["pic"])):
            continue
        png = os.path.join(tmp, f"s{n:02d}.png")
        slide(os.path.join(picdir, p["pic"]), p["heading"], p["caption"], p["accent"], p["chip"], p["big"]).save(png)
        if n == 0:
            Image.open(png).convert("RGB").resize((1280, 720), Image.LANCZOS).save(os.path.join(outdir, "vid-1.jpg"), "JPEG", quality=85)
        mp3 = os.path.join(tmp, f"s{n:02d}.mp3")
        if tts(p["say"], lang, mp3):
            secs = duration(mp3) + 1.0
        else:
            mp3, secs = None, max(4.0, len(p["say"]) * 0.075)
        seg = os.path.join(tmp, f"s{n:02d}.mp4")
        segment(png, mp3, secs, seg, zoom_in=n % 2 == 0)
        clips.append(seg)
        extra = clipdir and p.get("clip") and os.path.join(clipdir, p["clip"])
        if extra and os.path.exists(extra):
            c = os.path.join(tmp, f"s{n:02d}c.mp4")
            clip_segment(extra, c)
            clips.append(c)
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    out = os.path.join(outdir, "vid-1.mp4")
    run("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", out)
    return out, duration(out)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    clipdir = sys.argv[sys.argv.index("--clips") + 1] if "--clips" in sys.argv else None
    if clipdir in args:
        args.remove(clipdir)
    L = json.load(open(args[0]))
    SCRIPT = "deva" if L.get("lang") == "hi" else "mlm"
    out, secs = build(L, args[1], args[2], clipdir)
    print(f"{out} {secs:.0f}s {os.path.getsize(out) // 1024} KB")
