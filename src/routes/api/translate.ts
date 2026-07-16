import { createFileRoute } from "@tanstack/react-router";

type Body = { texts: string[]; lang: string };

const LANG_NAME: Record<string, string> = {
  en: "English", hi: "Hindi", bn: "Bengali", te: "Telugu", mr: "Marathi",
  ta: "Tamil", ur: "Urdu", gu: "Gujarati", kn: "Kannada", or: "Odia",
  ml: "Malayalam", pa: "Punjabi", as: "Assamese", mai: "Maithili",
  sat: "Santali", kok: "Konkani", sd: "Sindhi", ne: "Nepali",
  ks: "Kashmiri", sa: "Sanskrit", doi: "Dogri", mni: "Manipuri", brx: "Bodo",
};

async function callGateway(prompt: string): Promise<string> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("LOVABLE_API_KEY missing");
  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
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

async function translateBatch(texts: string[], lang: string): Promise<string[]> {
  if (lang === "en") return texts;
  const target = LANG_NAME[lang] ?? "English";
  const prompt = `Translate each item in this JSON array from English into ${target}. Preserve names, laws, Act & Section citations, URLs, phone numbers and years EXACTLY as-is. Keep tone simple and respectful. Return ONLY a JSON array of translated strings, same length and order as input.

Input:
${JSON.stringify(texts)}`;
  const raw = await callGateway(prompt);
  const arr = extractJson(raw);
  if (!Array.isArray(arr) || arr.length !== texts.length) {
    throw new Error("Translation array shape mismatch");
  }
  return arr.map((x, i) => (typeof x === "string" && x.trim() ? x : texts[i]));
}

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as Body;
          if (!Array.isArray(body?.texts) || !body.lang) {
            return Response.json({ error: "Missing texts or lang" }, { status: 400 });
          }
          if (body.texts.length === 0) return Response.json({ translations: [] });
          // Smaller chunks reduce chance of malformed JSON on long batches
          const CHUNK = 15;
          const out: string[] = [];
          for (let i = 0; i < body.texts.length; i += CHUNK) {
            const slice = body.texts.slice(i, i + CHUNK);
            let translated: string[];
            try {
              translated = await translateBatch(slice, body.lang);
            } catch {
              // Batch failed — retry each string individually; only the
              // strings that still fail fall back to their English source.
              translated = await Promise.all(
                slice.map(async (s) => {
                  try {
                    const [one] = await translateBatch([s], body.lang);
                    return one ?? s;
                  } catch {
                    return s;
                  }
                }),
              );
            }
            out.push(...translated);
          }
          return Response.json({ translations: out });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          const status = msg.startsWith("Gateway 429") ? 429 : msg.startsWith("Gateway 402") ? 402 : 500;
          return Response.json({ error: msg }, { status });
        }
      },
    },
  },
});
