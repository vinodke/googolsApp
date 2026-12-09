#!/usr/bin/env bash
# Makes the narrated lesson video for every composed Class 6 lesson (after compose_all.sh and make_clips.sh):
# $OUT/<key>/vid-1.mp4 + vid-1.jpg. AI clips from $CLIPS/<grid key>/sec-N.mp4 are added after their section
# (ml Maths/BSC/SS/ICT use the en clips). Narration: Azure AI Speech on the AI Services resource (key read into this shell only).
# Usage (Cloud Shell, repo root): OUT=~/w/out CLIPS=~/w/clips nohup bash tools/syllabus/class6/make_videos.sh > ~/w/vid.log 2>&1 &
set -u
HERE=$(cd "$(dirname "$0")" && pwd); TOOLS=$(dirname "$HERE")
: "${OUT:=$HOME/w/out}"; : "${CLIPS:=$HOME/w/clips}"; : "${FONT_DIR:=$HOME/w/fonts}"; : "${AI:=icoon-ai}"; : "${AIRG:=icoon-ai}"; : "${JOBS:=4}"
export OUT CLIPS FONT_DIR TOOLS
pip install --user -q imageio-ffmpeg 2>/dev/null
export FFMPEG=$(python3 -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())")
export SPEECH_REGION=$(az cognitiveservices account show -n "$AI" -g "$AIRG" --query location -o tsv)
export SPEECH_KEY=$(az cognitiveservices account keys list -n "$AI" -g "$AIRG" --query key1 -o tsv 2>/dev/null)
[ -n "$SPEECH_KEY" ] || { echo "No speech key - videos would be silent"; exit 1; }
one() {
  k=$1; [ -f "$OUT/$k/vid-1.mp4" ] && return 0
  g=${k/ml-MATHS/en-MATHS}; g=${g/ml-ICT/en-ICT}; g=${g/ml-BSC/en-BSC}; g=${g/ml-SS/en-SS}
  c=(); [ -d "$CLIPS/$g" ] && c=(--clips "$CLIPS/$g")
  python3 "$TOOLS/make_video.py" "$OUT/lessons/$k.json" "$OUT/$k" "$OUT/$k" "${c[@]}" || echo "FAILED $k"
}
export -f one
ls "$OUT/lessons" | sed 's/\.json$//' | xargs -P "$JOBS" -I{} bash -c 'one {}'
unset SPEECH_KEY
echo ALLDONE $(ls "$OUT"/*/vid-1.mp4 | wc -l) videos
