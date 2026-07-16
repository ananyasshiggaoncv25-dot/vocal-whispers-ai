import { createFileRoute } from "@tanstack/react-router";

// PRIVACY: This endpoint intentionally does NOT accept the applicant's name,
// address, contact, or the opposing party's name. Only the issue category and
// the citizen's description of the incident are sent to the AI. Personal
// identifying fields are merged into the final document client-side, after
// the AI response comes back, using the [APPLICANT_NAME] / [OPPOSING_PARTY]
// placeholder tokens the AI is instructed to emit.
type Body = {
  profile: string;
  problemTitle: string;
  problemBlurb?: string;
  authority: string;
  rights?: string[];
  steps?: string[];
  description?: string;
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
  const rights = (b.rights ?? []).filter(Boolean);
  const steps = (b.steps ?? []).filter(Boolean);
  const desc = (b.description || "").trim();
  const hasDesc = desc.length > 0;
  return `You are an experienced Indian paralegal drafting a FORMAL, authority-ready written application for a citizen who cannot afford a lawyer.

This draft MUST be tailored specifically to THIS citizen's matter — never produce a generic template. You MUST weave the citizen's own concrete facts (dates, amounts, places, actions, people's roles, timelines, prior efforts, documents mentioned) directly into the letter's numbered paragraphs. A generic complaint that could apply to any similar case is an INVALID output.

MATTER: ${b.problemTitle}
NATURE OF ISSUE (canonical description): ${b.problemBlurb || b.problemTitle}
ADDRESSED TO: ${b.authority}
CITIZEN'S ACCOUNT (verbatim source of facts — quote/paraphrase these facts, do NOT invent extras): ${hasDesc ? desc : "[Not specified — keep facts abstract but still explicitly tied to the exact matter above; do NOT fabricate names, dates, amounts, or locations.]"}

FACT-USE REQUIREMENT (mandatory when the citizen's account is not empty):
- Extract every concrete detail from the citizen's account — dates, amounts of money, locations, names of documents/schemes/employers/institutions, actions taken, dates of prior complaints, deadlines missed — and reference them explicitly in the numbered facts paragraphs.
- Do NOT paraphrase into vague language ("some money", "recently", "an authority"). Preserve the specifics as stated.
- The Subject line MUST reference the most identifying specific from the account (e.g. an amount, a month, a scheme name, an incident date) when one is available.
- If, and only if, the citizen's account is empty, keep facts general but STILL bind every paragraph to the specific matter title above — never fabricate concrete numbers, dates, or names.


PRIVACY NOTICE — the applicant's personal identity has been withheld from you on purpose. You MUST NOT invent, guess, or hallucinate any name, address, phone number, email, ID number, or the opposing party's name. Use ONLY the exact placeholder tokens shown below wherever such details belong, and the app will fill them in locally after you respond:
  - [APPLICANT_NAME] — for the applicant's full name (in signature and body)
  - [OPPOSING_PARTY] — for the opposing party / respondent when the matter needs one
  - [Date], [Place], [Address], [Contact], [Signature] — standard placeholders
Do not replace these tokens with any real name or address, even if one appears in the citizen's account.

LEGAL BASIS TO CITE (use ONLY these — do not invent other statutes):
${rights.length ? rights.map((r, i) => `  ${i + 1}. ${r}`).join("\n") : "  (none supplied — cite only well-known Indian statutes relevant to the matter)"}

RELIEF PATH FOR CONTEXT (do not copy verbatim; shape the prayer around this):
${steps.length ? steps.map((s, i) => `  ${i + 1}. ${s}`).join("\n") : "  (n/a)"}

STRICT FORMATTING RULES — follow exactly:
1. Output ONLY the letter text. No preamble, no markdown, no code fences, no commentary.
2. Language: ${lang}. Simple, respectful, official register.
3. Structure:
   - "To," then the authority's designation & address on separate lines.
   - "Subject:" a specific one-line summary of THIS matter (mention the actual issue, e.g. "Non-payment of wages for October 2024" not just "complaint").
   - Salutation ("Respected Sir/Madam,").
   - 3–5 short numbered paragraphs: (a) who the applicant is (refer to them as [APPLICANT_NAME]), (b) specific facts from the citizen's account, (c) the legal citation from the list above naming Act & Section, (d) prior efforts (if mentioned), (e) the exact relief prayed for, tailored to this matter.
   - Closing: "Yours faithfully," then [APPLICANT_NAME], then placeholders for [Date], [Place], [Contact], [Signature].
4. Under 350 words. Use the placeholder tokens above for any personal detail — never invent one.
5. Never say "I am an AI". Never tell the user to consult a lawyer.
6. If the citizen's account is empty, still make the letter matter-specific by referring to the exact problem ("${b.problemTitle}") in the subject and body — never write a generic complaint.`;
}

async function callGateway(prompt: string): Promise<string> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("LOVABLE_API_KEY missing");
  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: "You draft official Indian legal/administrative applications for ordinary citizens. Output plain text only. Never invent personal names or addresses — always use the placeholder tokens the user provides." },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Gateway ${res.status}: ${text.slice(0, 200)}`);
  }
  const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return json.choices?.[0]?.message?.content?.trim() || "";
}

export const Route = createFileRoute("/api/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const raw = (await request.json()) as Body & { fullName?: unknown; opposingParty?: unknown };
          // Defensive: strip any personal fields even if the client sends them.
          const body: Body = {
            profile: raw.profile,
            problemTitle: raw.problemTitle,
            problemBlurb: raw.problemBlurb,
            authority: raw.authority,
            rights: raw.rights,
            steps: raw.steps,
            description: raw.description,
            language: raw.language,
          };
          if (!body?.problemTitle || !body?.authority) {
            return Response.json({ error: "Missing fields" }, { status: 400 });
          }
          const letter = await callGateway(buildPrompt(body));
          if (!letter) return Response.json({ error: "Empty response" }, { status: 502 });
          return Response.json({ letter });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          const status = msg.startsWith("Gateway 429") ? 429 : msg.startsWith("Gateway 402") ? 402 : 500;
          return Response.json({ error: msg }, { status });
        }
      },
    },
  },
});
