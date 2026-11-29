#!/usr/bin/env bash
# Makes the narrated lesson video for every composed lesson in $OUT (after compose_all.sh): $OUT/<key>/vid-1.mp4 + vid-1.jpg.
# Narration: Azure AI Speech (Malayalam / English voice), key read from the web app's settings into this shell only.
# Usage (Cloud Shell, repo root): OUT=~/w/out bash tools/syllabus/class2/make_videos.sh [key ...]
set -u
HERE=$(cd "$(dirname "$0")" && pwd); TOOLS=$(dirname "$HERE")
: "${OUT:=$HOME/w/out}"; : "${FONT_DIR:=$HOME/w/fonts}"; : "${APP:=googols-app}"; : "${RG:=googols-rg}"; export FONT_DIR
pip install --user -q imageio-ffmpeg 2>/dev/null
export FFMPEG=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")
S=$(az webapp config appsettings list -g "$RG" -n "$APP" -o json)
export SPEECH_REGION=$(jq -r '.[]|select(.name=="Speech__Region").value' <<<"$S")
export SPEECH_KEY=$(jq -r '.[]|select(.name=="Speech__ApiKey").value' <<<"$S")
unset S
[ -n "$SPEECH_KEY" ] && [ "$SPEECH_KEY" != null ] || { echo "No Speech__ApiKey on the app - videos would be silent"; exit 1; }
keys=${*:-$(ls "$OUT/lessons" | sed 's/\.json$//')}
for k in $keys; do
  [ -f "$OUT/$k/vid-1.mp4" ] && { echo "skip $k"; continue; }
  python3 "$TOOLS/make_video.py" "$OUT/lessons/$k.json" "$OUT/$k" "$OUT/$k" || echo "FAILED $k"
done
unset SPEECH_KEY
ls "$OUT"/*/vid-1.mp4 | wc -l
