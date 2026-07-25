#!/usr/bin/env python3
"""
Translate missing keys for target languages using Google Translate's free
web endpoint (translate.googleapis.com). No API key required.

Translations are saved immediately after every successful string so progress is
never lost if the process is stopped or the sandbox times out.

Usage:
  python3 scripts/gtranslate.py mni brx
"""
import json, os, sys, time, re, urllib.parse
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "src/data")

# Map our internal lang code -> Google Translate code
GMAP = {
    "hi": "hi", "bn": "bn", "te": "te", "mr": "mr", "ta": "ta", "ur": "ur",
    "gu": "gu", "kn": "kn", "or": "or", "ml": "ml", "pa": "pa", "as": "as",
    "mai": "mai", "sat": "sat", "kok": "gom", "sd": "sd", "ne": "ne",
    "ks": "ks", "sa": "sa", "doi": "doi", "mni": "mni-Mtei", "brx": "brx",
}

def load(path):
    raw = open(path, "r", encoding="utf-8").read().strip()
    if raw.startswith("en: "):
        raw = raw[4:]
    return json.loads(raw) if raw else {}

def save(path, obj):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)

def gtranslate(text, tl, retries=3):
    url = "https://translate.googleapis.com/translate_a/single"
    params = {
        "client": "gtx", "sl": "en", "tl": tl,
        "dt": "t", "q": text,
    }
    for attempt in range(retries):
        try:
            r = requests.get(url, params=params, timeout=20,
                             headers={"User-Agent": "Mozilla/5.0"})
            if r.status_code == 429:
                time.sleep(2 + attempt * 2)
                continue
            r.raise_for_status()
            data = r.json()
            # data[0] is list of [translated, original, ...] chunks
            return "".join(seg[0] for seg in data[0] if seg and seg[0])
        except Exception as e:
            if attempt == retries - 1:
                raise
            time.sleep(1 + attempt)
    return None

def main():
    langs = sys.argv[1:]
    if not langs:
        print("Usage: gtranslate.py <lang> [lang ...]"); sys.exit(1)

    en = load(os.path.join(DATA, "en.json"))
    sources = list(en.keys())
    print(f"Source strings: {len(sources)}")

    for lang in langs:
        tl = GMAP.get(lang)
        if not tl:
            print(f"[{lang}] no google code mapping, skipping"); continue
        path = os.path.join(DATA, f"{lang}.json")
        bucket = load(path) if os.path.exists(path) else {}
        missing = [s for s in sources if s not in bucket or not bucket[s]]
        print(f"[{lang} -> {tl}] {len(missing)} missing / {len(sources)} total")
        done = 0
        saved_since_log = 0
        for s in missing:
            try:
                out = gtranslate(s, tl)
                if out and out.strip():
                    bucket[s] = out
                    save(path, bucket)
                    saved_since_log += 1
            except Exception as e:
                print(f"  fail: {str(e)[:80]}")
            done += 1
            if done % 25 == 0 or saved_since_log >= 25:
                print(f"  [{lang}] {done}/{len(missing)} saved={len(bucket)}")
                saved_since_log = 0
            time.sleep(0.15)
        save(path, bucket)
        print(f"[{lang}] done. saved={len(bucket)}")

if __name__ == "__main__":
    main()
