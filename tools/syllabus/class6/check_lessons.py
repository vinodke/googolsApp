#!/usr/bin/env python3
"""Checks every Class 6 lesson JSON against the shape compose/video/publish expect, and that each ml-MATHS/BSC/SS/ICT
lesson has the same number of sections as its en twin (they share one picture grid).  python3 class6/check_lessons.py"""
import glob, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); bad = 0
need = ["key", "grade", "subject", "chapter_no", "lang", "title", "subtitle", "hero_picture", "sections", "rhyme", "activity", "talk", "summary", "questions"]
for f in sorted(glob.glob(os.path.join(HERE, "lessons", "*.json"))):
    k = os.path.basename(f)[:-5]
    try:
        L = json.load(open(f))
    except Exception as e:
        print("BAD JSON", k, e); bad += 1; continue
    errs = [x for x in need if x not in L]
    if L.get("key") != k: errs.append("key mismatch")
    if L.get("grade") != 6: errs.append("grade")
    if not 4 <= len(L.get("sections", [])) <= 5: errs.append(f"{len(L.get('sections', []))} sections")
    for s in L.get("sections", []):
        for x in ("heading", "text", "points", "caption", "picture"):
            if not s.get(x): errs.append(f"section missing {x}")
    qs = L.get("questions", [])
    if len(qs) < 5: errs.append(f"{len(qs)} questions")
    for q in qs:
        if len(q.get("options", [])) != 4 or q.get("correct_index") != 0 or not q.get("prompt"): errs.append("question shape")
        if len(set(q.get("options", []))) != 4: errs.append("duplicate options: " + q.get("prompt", "")[:40])
    for p in ("ml-MATHS", "ml-BSC", "ml-SS", "ml-ICT"):
        if k.startswith(p):
            twin = os.path.join(HERE, "lessons", k.replace("ml-", "en-", 1) + ".json")
            if not os.path.exists(twin): errs.append("no en twin")
            elif len(json.load(open(twin))["sections"]) != len(L["sections"]): errs.append("section count differs from en twin")
    if errs:
        print(k, sorted(set(errs))); bad += 1
print(len(glob.glob(os.path.join(HERE, "lessons", "*.json"))), "lessons,", bad, "with problems")
sys.exit(1 if bad else 0)
