/**
 * Offline-first translation lookup.
 *
 * Each of the 22 supported non-English languages has its own JSON file under
 * `src/data/<lang>.json` mapping English source strings to translations.
 * These files are statically imported so they are bundled with the app and
 * available instantly on language switch — no network round-trip, no AI call.
 *
 * Missing strings (added after the last translation build) transparently fall
 * back to `/api/translate` once and are cached in localStorage for the session.
 */
import type { Lang } from "@/lib/wizard-data";

import as from "@/data/as.json";
import bn from "@/data/bn.json";
import brx from "@/data/brx.json";
import doi from "@/data/doi.json";
import gu from "@/data/gu.json";
import hi from "@/data/hi.json";
import kn from "@/data/kn.json";
import kok from "@/data/kok.json";
import ks from "@/data/ks.json";
import mai from "@/data/mai.json";
import ml from "@/data/ml.json";
import mni from "@/data/mni.json";
import mr from "@/data/mr.json";
import ne from "@/data/ne.json";
import or from "@/data/or.json";
import pa from "@/data/pa.json";
import sa from "@/data/sa.json";
import sat from "@/data/sat.json";
import sd from "@/data/sd.json";
import ta from "@/data/ta.json";
import te from "@/data/te.json";
import ur from "@/data/ur.json";

type Dict = Record<string, string>;

const TABLE: Partial<Record<Lang, Dict>> = {
  as: as as Dict,
  bn: bn as Dict,
  brx: brx as Dict,
  doi: doi as Dict,
  gu: gu as Dict,
  hi: hi as Dict,
  kn: kn as Dict,
  kok: kok as Dict,
  ks: ks as Dict,
  mai: mai as Dict,
  ml: ml as Dict,
  mni: mni as Dict,
  mr: mr as Dict,
  ne: ne as Dict,
  or: or as Dict,
  pa: pa as Dict,
  sa: sa as Dict,
  sat: sat as Dict,
  sd: sd as Dict,
  ta: ta as Dict,
  te: te as Dict,
  ur: ur as Dict,
};

const RUNTIME_CACHE_KEY = "nyayify.tr.v3";
type RuntimeTable = Partial<Record<Lang, Dict>>;

function readRuntimeCache(): RuntimeTable {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(RUNTIME_CACHE_KEY);
    return raw ? (JSON.parse(raw) as RuntimeTable) : {};
  } catch {
    return {};
  }
}

function writeRuntimeCache(cache: RuntimeTable) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RUNTIME_CACHE_KEY, JSON.stringify(cache));
  } catch {
    /* ignore quota */
  }
}

/**
 * Translate `texts` into `lang`. Reads from the bundled per-language JSON
 * synchronously; only strings missing from the bundle hit `/api/translate`.
 */
export async function translateStrings(texts: string[], lang: Lang): Promise<string[]> {
  if (lang === "en" || texts.length === 0) return texts;

  const staticBucket = TABLE[lang] ?? {};
  const runtimeCache = readRuntimeCache();
  const runtimeBucket: Dict = runtimeCache[lang] ?? {};

  const missing: { idx: number; text: string }[] = [];
  const result: string[] = texts.map((t, i) => {
    if (staticBucket[t]) return staticBucket[t];
    if (runtimeBucket[t]) return runtimeBucket[t];
    missing.push({ idx: i, text: t });
    return t;
  });

  if (missing.length === 0) return result;

  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: missing.map((m) => m.text), lang }),
    });
    if (!res.ok) return result;
    const data = (await res.json()) as { translations?: string[] };
    const tr = data.translations ?? [];
    missing.forEach((m, k) => {
      const v = tr[k];
      if (v && v.trim()) {
        runtimeBucket[m.text] = v;
        result[m.idx] = v;
      }
    });
    runtimeCache[lang] = runtimeBucket;
    writeRuntimeCache(runtimeCache);
  } catch {
    /* keep English fallback */
  }
  return result;
}

/**
 * Synchronous lookup — returns the bundled translation or the English source.
 * Use this where React can't await (e.g. deriving strings during render).
 */
export function translateSync(text: string, lang: Lang): string {
  if (lang === "en") return text;
  return TABLE[lang]?.[text] ?? text;
}
