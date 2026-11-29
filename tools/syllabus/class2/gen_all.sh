#!/usr/bin/env bash
# Draws every Class 2 picture grid with gpt-image-2 (text-free; words are added later with real fonts). Skips grids already made.
# Usage (Cloud Shell, repo root): GRIDS=~/w/b bash tools/syllabus/class2/gen_all.sh   (runs 4 at a time)
set -u
HERE=$(cd "$(dirname "$0")" && pwd); TOOLS=$(dirname "$HERE"); : "${GRIDS:=$HOME/w/b}"; : "${APP:=googols-app}"; : "${RG:=googols-rg}"
mkdir -p "$GRIDS"; cp "$HERE"/prompts/*.txt "$GRIDS/"
S=$(az webapp config appsettings list -g "$RG" -n "$APP" -o json)
export AOAI_ENDPOINT=$(jq -r '.[]|select(.name=="AzureOpenAI__Endpoint").value' <<<"$S")
export AOAI_KEY=$(jq -r '.[]|select(.name=="AzureOpenAI__ApiKey").value' <<<"$S")
unset S
ls "$GRIDS"/prompt_*.txt | while read p; do
  g=${p/prompt_/grid_}; g=${g%.txt}.png
  [ -f "$g" ] || echo "$p"
done | xargs -P 4 -I{} python3 "$TOOLS/gen_grid.py" {} high 1536x1024
unset AOAI_KEY
ls "$GRIDS"/grid_*.png | wc -l
