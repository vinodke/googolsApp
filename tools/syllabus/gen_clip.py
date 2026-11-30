#!/usr/bin/env python3
"""Makes one short AI motion clip from a lesson picture with Kling V3 Pro (fal on Microsoft Foundry), silent.
The clip is placed after a section in the lesson video by make_video.py (clips/sec-N.mp4).

  KLING_KEY=... KLING_HOST=https://<resource>.services.ai.azure.com IMAGE_URL=<readable url of the picture> \
  python3 gen_clip.py "<motion prompt>" out.mp4 [seconds]

Notes (checked 30 Nov 2026): the working route is /providers/falai/v1/kling/v3/pro/...; "model" is the deployment
name; duration is a string "3".."15"; auth with the resource key in an api-key header. The request is queued:
poll status_url until COMPLETED, then read response_url -> video.url and download it with the same header.
About $0.11 per second without audio. The picture and prompt are processed by fal (outside Microsoft).
"""
import json, os, sys, time, urllib.request

HOST = os.environ.get("KLING_HOST", "https://icoon-ai.services.ai.azure.com").rstrip("/")
KEY = os.environ["KLING_KEY"]
MODEL = os.environ.get("KLING_DEPLOYMENT", "Fal-Kling-V3-Pro")
STYLE = (" Keep the exact illustration style, colours and characters of the picture. Slow, gentle, smooth motion,"
         " no camera cuts, no new text or letters, child-friendly.")


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"api-key": KEY, "Content-Type": "application/json"})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < 5:
                time.sleep(20)
                continue
            raise SystemExit(f"HTTP {e.code} {e.read()[:300]!r}")


def main():
    prompt, out = sys.argv[1], sys.argv[2]
    secs = sys.argv[3] if len(sys.argv) > 3 else "5"
    sub = json.loads(call(f"{HOST}/providers/falai/v1/kling/v3/pro/image-to-video",
                          {"model": MODEL, "prompt": prompt + STYLE, "start_image_url": os.environ["IMAGE_URL"],
                           "duration": str(secs), "generate_audio": False}))
    for _ in range(90):
        s = json.loads(call(sub["status_url"])).get("status")
        if s == "COMPLETED":
            break
        time.sleep(10)
    else:
        raise SystemExit("timed out")
    video = json.loads(call(sub["response_url"]))["video"]["url"]
    data = call(video)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "wb").write(data)
    print("saved", out, len(data) // 1024, "KB")


if __name__ == "__main__":
    main()
