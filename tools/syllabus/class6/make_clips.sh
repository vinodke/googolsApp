#!/usr/bin/env bash
# Makes the AI motion clips listed in clips.txt from the composed lesson pictures (run after compose_all.sh).
# Usage (Cloud Shell, repo root): OUT=~/w/out CLIPS=~/w/clips bash tools/syllabus/class6/make_clips.sh
# Each picture is shared with Kling through a 1-hour read-only link to the private 'exports' container.
# Cost: about $0.11 per second of clip (5 s each). Skips clips already made.
set -u
HERE=$(cd "$(dirname "$0")" && pwd); TOOLS=$(dirname "$HERE")
: "${OUT:=$HOME/w/out}"; : "${CLIPS:=$HOME/w/clips}"; : "${ST:=googolsst10298}"; : "${RG:=googols-rg}"
: "${AI:=icoon-ai}"; : "${AIRG:=icoon-ai}"
export KLING_HOST="https://$AI.services.ai.azure.com"
export KLING_KEY=$(az cognitiveservices account keys list -n "$AI" -g "$AIRG" --query key1 -o tsv 2>/dev/null)
K=$(az storage account keys list -n "$ST" -g "$RG" --query [0].value -o tsv 2>/dev/null)
grep -v '^#' "$HERE/clips.txt" | while read -r key sec prompt; do
  [ -z "$key" ] && continue
  out="$CLIPS/$key/sec-$sec.mp4"; [ -s "$out" ] && { echo "skip $key $sec"; continue; }
  pic="$OUT/$key/pic-$sec.jpg"; [ -f "$pic" ] || { echo "no picture $pic"; continue; }
  blob="clipsrc/$key-pic-$sec.jpg"; E=$(date -u -d '+1 hour' +%Y-%m-%dT%H:%MZ)   # fresh link per clip (a run can take over an hour)
  az storage blob upload --account-name "$ST" --account-key "$K" -c exports -n "$blob" -f "$pic" --overwrite -o none 2>/dev/null
  S=$(az storage blob generate-sas --account-name "$ST" --account-key "$K" -c exports -n "$blob" --permissions r --expiry "$E" -o tsv 2>/dev/null)
  IMAGE_URL="https://$ST.blob.core.windows.net/exports/$blob?$S" python3 "$TOOLS/gen_clip.py" "$prompt" "$out" 5 || echo "FAILED $key $sec"
  az storage blob delete --account-name "$ST" --account-key "$K" -c exports -n "$blob" -o none 2>/dev/null
done
unset KLING_KEY K
ls "$CLIPS"/*/sec-*.mp4 2>/dev/null | wc -l
