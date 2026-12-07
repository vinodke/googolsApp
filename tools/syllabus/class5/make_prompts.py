#!/usr/bin/env python3
"""Writes prompts/prompt_<key>.txt (one text-free 3x2 picture grid per lesson) from the lesson JSONs.
Panel 1 = hero picture, panels 2.. = section pictures, a filler panel if the lesson has fewer than 5 sections.
ml-MATHS/ml-BSC/ml-SS/ml-ICT reuse the en grids, so only en-*, ml-MAL*, and hi-HIN lessons get a prompt.
  python3 class5/make_prompts.py
"""
import glob, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
STYLE = ("A 3x2 grid of six separate square illustrations for a Class 5 children's lesson, each in its own panel, separated by wide plain "
         "white gutters, all six panels the same size. Consistent style across all panels: warm flat vector children's-book illustration, "
         "soft rounded shapes, bright friendly pastel colours, clean simple background, Kerala (South India) setting where relevant, cute and "
         "gentle, nothing scary. ABSOLUTELY NO text, letters, numbers, labels, captions or writing anywhere.")
POS = ["top-left", "top-middle", "top-right", "bottom-left", "bottom-middle", "bottom-right"]
FILLER = "Happy Kerala schoolchildren of Class 5 learning together in a bright classroom with books, plants and a computer (filler panel)."
n = 0
for f in sorted(glob.glob(os.path.join(HERE, "lessons", "*.json"))):
    k = os.path.basename(f)[:-5]
    if k.startswith(("ml-MATHS", "ml-BSC", "ml-SS", "ml-ICT")):
        continue
    L = json.load(open(f))
    pics = [L["hero_picture"]] + [s["picture"] for s in L["sections"]]
    pics += [FILLER] * (6 - len(pics))
    lines = [STYLE] + [f"Panel {i + 1} ({POS[i]}): {p}" for i, p in enumerate(pics[:6])]
    open(os.path.join(HERE, "prompts", f"prompt_{k}.txt"), "w").write("\n".join(lines) + "\n")
    n += 1
print(n, "prompts")
