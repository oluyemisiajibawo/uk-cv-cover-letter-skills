#!/usr/bin/env python3
"""Lint the extracted text of a CV or cover letter against UK/ATS house rules.

Usage:
  python check_cv_text.py extracted.txt [--url https://... ...] [--txt]

Extract text first, e.g.:
  python -c "import docx,sys;print('\\n'.join(p.text for p in docx.Document(sys.argv[1]).paragraphs))" cv.docx > cv.txt
  pdftotext -layout cv.pdf cv.txt

--url  : each URL must appear complete and unbroken
--txt  : also apply Workday .txt rules (bullets start with "• ", no markdown, no tabs)
Exit code 1 if any problem is found.
"""
import argparse
import re
import sys

BANNED = [
    "results-driven", "strategic thinker", "team player", "responsible for",
    "proven track record", "delve", "leverage", "leveraged", "leveraging",
    "intricate", "ultimately", "foster", "fostered", "fostering", "robust",
    "dynamic", "seamless", "seamlessly", "synergy", "cutting-edge",
    "in today's world", "it is important to note", "a testament to",
    "spearheaded", "facilitated", "orchestrated", "helped", "worked on",
    "assisted", "passionate about", "references available",
    "curriculum vitae",
]
US_SPELLINGS = {
    "organization": "organisation", "optimize": "optimise", "optimized": "optimised",
    "color": "colour", "center": "centre", "analyze": "analyse", "analyzed": "analysed",
    "prioritize": "prioritise", "prioritized": "prioritised", "defense": "defence",
    "utilize": "use", "behavior": "behaviour", "standardize": "standardise",
    "modernize": "modernise", "favor": "favour",
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--url", action="append", default=[])
    ap.add_argument("--txt", action="store_true")
    a = ap.parse_args()
    text = open(a.path, encoding="utf-8").read()
    low = text.lower()
    problems = []

    if "—" in text:
        problems.append(f"em-dash found {text.count(chr(0x2014))} time(s)")
    for w in BANNED:
        n = len(re.findall(r"\b" + re.escape(w) + r"\b", low))
        if n:
            problems.append(f"banned phrase '{w}' x{n}")
    for us, uk in US_SPELLINGS.items():
        if re.search(r"\b" + us + r"\b", low):
            problems.append(f"US spelling '{us}' -> '{uk}'")
    if "$" in text:
        problems.append("dollar sign found - use pounds for UK applications")
    if re.search(r"HYPERLINK\s+\"", text) or "fldChar" in text:
        problems.append("hyperlink field-code artefact in extracted text")
    for u in a.url:
        if u not in text:
            problems.append(f"URL missing or broken: {u}")

    words = len(re.findall(r"\b\w+\b", text))

    if a.txt:
        for i, line in enumerate(text.splitlines(), 1):
            if "\t" in line:
                problems.append(f"line {i}: tab character")
            if re.match(r"\s*(#|\*\*|\|)", line) or "**" in line:
                problems.append(f"line {i}: markdown symbol")
            if re.match(r"\s*[-*●▪–]\s", line):
                problems.append(f"line {i}: bullet must start with '• '")
            if line.startswith("•") and not line.startswith("• "):
                problems.append(f"line {i}: bullet needs one space after '•'")

    print(f"Words: {words}")
    if problems:
        print("PROBLEMS:")
        for p in problems:
            print(" -", p)
        sys.exit(1)
    print("OK - no problems found")


if __name__ == "__main__":
    main()
