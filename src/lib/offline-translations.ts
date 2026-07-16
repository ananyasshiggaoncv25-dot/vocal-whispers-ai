/**
 * Offline-first translation lookup.
 *
 * On build, `scripts/build-translations.mjs` populates
 * `src/data/translations.json` with translated strings for all 22 supported
 * languages. At runtime the Wizard reads from that static file first, and only
 * hits `/api/translate` for strings that were added after the last build.
 */
import staticTable from "@/data/translations.json";
import type { Lang } from "@/lib/wizard-data";

type Table = Record<string, Record<string, string>>;
const TABLE = staticTable as Table;

const RUNTIME_CACHE_KEY = "nyayify.tr.v2";

function readRuntimeCache(): Table {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(RUNTIME_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Table) : {};
  } catch {
    return {};
  }
}

function writeRuntimeCache(cache: Table) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RUNTIME_CACHE_KEY, JSON.stringify(cache));
  } catch {
    /* ignore quota */
  }
}

/**
 * Translate `texts` into `lang` using the static offline table.
 * Any strings missing from the table are fetched from /api/translate as a
 * safety-net fallback and cached in localStorage for the current session.
 */
export async function translateStrings(texts: string[], lang: Lang): Promise<string[]> {
  if (lang === "en" || texts.length === 0) return texts;

  const staticBucket = TABLE[lang] ?? {};
  const runtimeCache = readRuntimeCache();
  const runtimeBucket = runtimeCache[lang] ?? {};

  const missing: { idx: number; text: string }[] = [];
  const result: string[] = texts.map((t, i) => {
    if (staticBucket[t]) return staticBucket[t];
    if (runtimeBucket[t]) return runtimeBucket[t];
    missing.push({ idx: i, text: t });
    return t;
  });

  if (missing.length === 0) return result;

  // Safety-net: strings not in the static table go to the live API once.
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
