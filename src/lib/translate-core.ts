/**
 * Core translation logic shared by /api/translate and the offline build script.
 * Calls the Lovable AI Gateway to translate English strings into any of the
 * 22 supported Indian languages, in batches with per-item retry fallback.
 */

export const LANG_NAME: Record<string, string> = {
  en: "English", hi: "Hindi", bn: "Bengali", te: "Telugu", mr: "Marathi",
  ta: "Tamil", ur: "Urdu", gu: "Gujarati", kn: "Kannada", or: "Odia",
  ml: "Malayalam", pa: "Punjabi", as: "Assamese", mai: "Maithili",
  sat: "Santali", kok: "Konkani", sd: "Sindhi", ne: "Nepali",
  ks: "Kashmiri", sa: "Sanskrit", doi: "Dogri", mni: "Manipuri", brx: "Bodo",
};

async function callGateway(prompt: string, apiKey: string): Promise<string> {
  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: "You translate short legal/administrative phrases for Indian citizens. Output ONLY the requested JSON — no markdown, no commentary." },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Gateway ${res.status}: ${t.slice(0, 200)}`);
  }
  const j = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return j.choices?.[0]?.message?.content?.trim() || "";
}

function extractJson(raw: string): unknown {
  let s = raw.trim();
  if (s.startsWith("```")) s = s.replace(/^```(json)?/i, "").replace(/```$/i, "").trim();
  const first = s.indexOf("[");
  const last = s.lastIndexOf("]");
  if (first >= 0 && last > first) s = s.slice(first, last + 1);
  return JSON.parse(s);
}

export async function translateBatchOnce(
  texts: string[],
  lang: string,
  apiKey: string,
): Promise<string[]> {
  if (lang === "en" || texts.length === 0) return texts;
  const target = LANG_NAME[lang] ?? "English";
  const prompt = `Translate each item in this JSON array from English into ${target}. Preserve names, laws, Act & Section citations, URLs, phone numbers and years EXACTLY as-is. Keep tone simple and respectful. Return ONLY a JSON array of translated strings, same length and order as input.

Input:
${JSON.stringify(texts)}`;
  const raw = await callGateway(prompt, apiKey);
  const arr = extractJson(raw);
  if (!Array.isArray(arr) || arr.length !== texts.length) {
    throw new Error("Translation array shape mismatch");
  }
  return arr.map((x, i) => (typeof x === "string" && x.trim() ? x : texts[i]));
}

/**
 * Translate `texts` into `lang`. Batches of 15; on batch failure, retries
 * each string individually. Strings that still fail fall back to English.
 */
export async function translateStrings(
  texts: string[],
  lang: string,
  apiKey: string,
): Promise<string[]> {
  if (lang === "en" || texts.length === 0) return texts;
  const CHUNK = 8;
  const out: string[] = [];
  let batchFails = 0;
  let itemFails = 0;
  for (let i = 0; i < texts.length; i += CHUNK) {
    const slice = texts.slice(i, i + CHUNK);
    let translated: string[] | null = null;
    for (let attempt = 0; attempt < 3 && !translated; attempt++) {
      try {
        translated = await translateBatchOnce(slice, lang, apiKey);
      } catch (e) {
        if (attempt === 2) {
          batchFails++;
          if (batchFails <= 3) console.warn(`    batch fail [${lang}] @${i}: ${(e as Error).message}`);
        }
        await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
      }
    }
    if (!translated) {
      translated = [];
      for (const s of slice) {
        let one: string | null = null;
        for (let a = 0; a < 3 && !one; a++) {
          try {
            const [r] = await translateBatchOnce([s], lang, apiKey);
            one = r;
          } catch {
            await new Promise((r) => setTimeout(r, 700 * (a + 1)));
          }
        }
        if (!one) {
          itemFails++;
          one = s;
        }
        translated.push(one);
      }
    }
    out.push(...translated);
    await new Promise((r) => setTimeout(r, 150));
  }
  if (batchFails || itemFails) {
    console.warn(`  [${lang}] batch failures=${batchFails}, item failures=${itemFails}`);
  }
  return out;
}
