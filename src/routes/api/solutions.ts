import { createFileRoute } from "@tanstack/react-router";
import { callClaude } from "@/lib/anthropic";

type Body = {
  profile: string;
  problemTitle: string;
  authority: string;
  rights?: string[];
  language?: string;
};

const LANG_NAME: Record<string, string> = {
  en: "English", hi: "Hindi", bn: "Bengali", te: "Telugu", mr: "Marathi",
  ta: "Tamil", ur: "Urdu", gu: "Gujarati", kn: "Kannada", or: "Odia",
  ml: "Malayalam", pa: "Punjabi", as: "Assamese", mai: "Maithili",
  sat: "Santali", kok: "Konkani", sd: "Sindhi", ne: "Nepali",
  ks: "Kashmiri", sa: "Sanskrit", doi: "Dogri", mni: "Manipuri", brx: "Bodo",
};

function buildPrompt(b: Body) {
  const lang = LANG_NAME[b.language ?? "en"] ?? "English";
  return `You are a friendly Indian paralegal helping a citizen solve this problem WITHOUT needing to file a formal letter first.

Problem: ${b.problemTitle}
Authority usually involved: ${b.authority}
Known rights: ${(b.rights ?? []).join(" | ")}

Return a STRICT JSON object (no markdown fences, no commentary) with this shape:
{
  "summary": "1-2 sentence plain-language reassurance in ${lang}",
  "needsApplication": true | false,
  "steps": [
    {
      "title": "short imperative step in ${lang}",
      "detail": "1-3 sentence how-to in ${lang}",
      "links": [
        { "label": "human name", "href": "https://... or tel:1930 or mailto:..." }
      ]
    }
  ]
}

Rules:
- 4 to 6 steps, ordered from easiest/free to more formal.
- Embed REAL Indian helpline numbers (as tel: URIs) and official Government of India / state portal URLs where relevant. Examples: tel:1930 (Cybercrime), tel:112 (Emergency), tel:14567 (Elder line), tel:181 (Women helpline), tel:1098 (Childline), https://cybercrime.gov.in, https://consumerhelpline.gov.in, https://pgportal.gov.in, https://rtionline.gov.in, https://services.india.gov.in, https://labour.gov.in, https://ncw.nic.in, https://sha.gov.in. Never invent URLs.
- "needsApplication" = true ONLY if the last-resort step realistically requires a formal written application/complaint letter to an authority.
- Language: ${lang}. Keep tone respectful and simple. NO markdown, NO code fences. Output ONLY the JSON object.`;
}

const SYSTEM_PROMPT = "You return ONLY valid minified JSON. No prose, no markdown.";

function extractJson(raw: string): unknown {
  let s = raw.trim();
  if (s.startsWith("```")) s = s.replace(/^```(json)?/i, "").replace(/```$/i, "").trim();
  const first = s.indexOf("{");
  const last = s.lastIndexOf("}");
  if (first >= 0 && last > first) s = s.slice(first, last + 1);
  return JSON.parse(s);
}

export const Route = createFileRoute("/api/solutions")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as Body;
          if (!body?.problemTitle) {
            return Response.json({ error: "Missing problemTitle" }, { status: 400 });
          }
          const raw = await callClaude(buildPrompt(body), SYSTEM_PROMPT);
          if (!raw) return Response.json({ error: "Empty response" }, { status: 502 });
          const parsed = extractJson(raw) as {
            summary?: string;
            needsApplication?: boolean;
            steps?: { title: string; detail: string; links?: { label: string; href: string }[] }[];
          };
          return Response.json({
            summary: parsed.summary ?? "",
            needsApplication: parsed.needsApplication !== false,
            steps: Array.isArray(parsed.steps) ? parsed.steps : [],
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          const status = msg.startsWith("Gateway 429") ? 429 : msg.startsWith("Gateway 402") ? 402 : 500;
          return Response.json({ error: msg }, { status });
        }
      },
    },
  },
});
