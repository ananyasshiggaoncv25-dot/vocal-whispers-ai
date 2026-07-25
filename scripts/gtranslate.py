#!/usr/bin/env python3
"""
Translate missing keys for target languages using free web translation
endpoints. No API key required.

Translations are saved immediately after every successful string so progress is
never lost if the process is stopped or the sandbox times out.

Usage:
  python3 scripts/gtranslate.py mni brx
"""
import json, os, sys, time, re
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

# Bing covers a few Constitution languages that Google's free endpoint rejects.
BING_MAP = {
    "brx": "brx",  # Bodo
    "ks": "ks",    # Kashmiri
}

BING_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Edg/125.0.0.0"

class BingTranslator:
    def __init__(self, target_lang):
        self.target_lang = target_lang
        self.session = requests.Session()
        self.refresh()

    def refresh(self):
        url = f"https://www.bing.com/translator?from=en&to={self.target_lang}"
        html = self.session.get(url, headers={
            "User-Agent": BING_UA,
            "Accept-Language": "en-US,en;q=0.9",
        }, timeout=20).text
        ig = re.search(r'IG:"([A-F0-9]+)"', html)
        abuse = re.search(r'params_AbusePreventionHelper = \[([0-9]+),"([^"]+)",([0-9]+)\]', html)
        iid = re.search(r'data-iid="(translator\.[0-9]+)"', html)
        if not (ig and abuse and iid):
            raise RuntimeError("Could not initialize Bing translator session")
        self.ig = ig.group(1)
        self.key = abuse.group(1)
        self.token = abuse.group(2)
        self.iid = iid.group(1)
        self.sfx = 1

    def translate(self, text, retries=3):
        last_error = None
        for attempt in range(retries):
            try:
                url = f"https://www.bing.com/ttranslatev3?isVertical=1&&IG={self.ig}&IID={self.iid}&SFX={self.sfx}"
                self.sfx += 1
                r = self.session.post(url, data={
                    "fromLang": "en",
                    "to": self.target_lang,
                    "text": text,
                    "token": self.token,
                    "key": self.key,
                }, headers={
                    "User-Agent": BING_UA,
                    "Accept": "*/*",
                    "Accept-Language": "en-US,en;q=0.9",
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Origin": "https://www.bing.com",
                    "Referer": f"https://www.bing.com/translator?from=en&to={self.target_lang}",
                    "X-Requested-With": "XMLHttpRequest",
                }, timeout=25)
                if r.status_code in (401, 429):
                    self.refresh()
                    time.sleep(1 + attempt)
                    continue
                r.raise_for_status()
                data = r.json()
                if isinstance(data, dict) and data.get("statusCode"):
                    raise RuntimeError(f"Bing rejected language/request: {data}")
                translated = data[0]["translations"][0]["text"]
                if translated and translated.strip():
                    return translated
            except Exception as e:
                last_error = e
                if attempt == retries - 1:
                    raise
                self.refresh()
                time.sleep(1 + attempt)
        if last_error:
            raise last_error
        return None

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

def build_translator(lang, tl):
    if lang in BING_MAP:
        bing = BingTranslator(BING_MAP[lang])
        return lambda text: bing.translate(text)
    return lambda text: gtranslate(text, tl)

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
        translator = build_translator(lang, tl)
        done = 0
        saved_since_log = 0
        for s in missing:
            try:
                out = translator(s)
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
