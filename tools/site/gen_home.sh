#!/usr/bin/env bash
# Generates the homepage photos one at a time (parallel calls hit 429) with gpt-image-2 into frontend/googols-web/public/images/home (skips ones already made).
set -euo pipefail
cd "$(dirname "$0")"
out=../../frontend/googols-web/public/images/home; mkdir -p "$out" /tmp/homegen
export AOAI_ENDPOINT=$(az webapp config appsettings list -g googols-rg -n googols-app --query "[?name=='AzureOpenAI__Endpoint'].value" -o tsv)
export AOAI_KEY=$(az webapp config appsettings list -g googols-rg -n googols-app --query "[?name=='AzureOpenAI__ApiKey'].value" -o tsv)
for p in prompts/*.txt; do
  n=$(basename "$p" .txt)
  [ -s "$out/$n.jpg" ] && continue
  cp "$p" /tmp/homegen/prompt_$n.txt
  python3 ../syllabus/gen_grid.py /tmp/homegen/prompt_$n.txt high 1536x1024 && \
    python3 -c "from PIL import Image; Image.open('/tmp/homegen/grid_$n.png').convert('RGB').save('$out/$n.jpg', quality=82, optimize=True, progressive=True)" && echo "done $n" || echo "FAILED $n"
done
wait; unset AOAI_KEY AOAI_ENDPOINT
ls -l "$out"
