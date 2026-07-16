import { createFileRoute } from "@tanstack/react-router";

/**
 * Bhashini (Swayam / भाषिणी) TTS proxy.
 *
 * The Government of India's Bhashini platform requires per-project API keys.
 * When BHASHINI_API_KEY (and optionally BHASHINI_USER_ID) are configured as
 * secrets, this route returns Bhashini-generated audio bytes. When they are
 * not configured, it returns HTTP 501 so the client falls back to the
 * browser's built-in SpeechSynthesis.
 */

// ULCA / Bhashini language codes are the same 2-letter ISO codes we already use.
const SUPPORTED = new Set([
  "hi","en","bn","te","mr","ta","ur","gu","kn","or","ml","pa","as",
  "mai","sat","kok","sd","ne","ks","sa","doi","mni","brx",
]);

async function bhashiniSpeak(text: string, lang: string): Promise<ArrayBuffer | null> {
  const apiKey = process.env.BHASHINI_API_KEY;
  const userId = process.env.BHASHINI_USER_ID;
  if (!apiKey) return null;

  // Step 1: pipeline configuration to get callback URL + inference service id
  const pipelineRes = await fetch(
    "https://meity-auth.ulcacontrib.org/ulca/apis/v0/model/getModelsPipeline",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        userID: userId ?? "",
        ulcaApiKey: apiKey,
      },
      body: JSON.stringify({
        pipelineTasks: [{ taskType: "tts", config: { language: { sourceLanguage: lang } } }],
        pipelineRequestConfig: { pipelineId: "64392f96daac500b55c543cd" },
      }),
    },
  );
  if (!pipelineRes.ok) return null;
  const cfg = (await pipelineRes.json()) as {
    pipelineResponseConfig?: { config?: { serviceId?: string }[] }[];
    pipelineInferenceAPIEndPoint?: {
      callbackUrl?: string;
      inferenceApiKey?: { name?: string; value?: string };
    };
  };
  const serviceId = cfg.pipelineResponseConfig?.[0]?.config?.[0]?.serviceId;
  const callbackUrl = cfg.pipelineInferenceAPIEndPoint?.callbackUrl;
  const headerName = cfg.pipelineInferenceAPIEndPoint?.inferenceApiKey?.name;
  const headerValue = cfg.pipelineInferenceAPIEndPoint?.inferenceApiKey?.value;
  if (!serviceId || !callbackUrl || !headerName || !headerValue) return null;

  // Step 2: inference
  const inferRes = await fetch(callbackUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", [headerName]: headerValue },
    body: JSON.stringify({
      pipelineTasks: [{
        taskType: "tts",
        config: { language: { sourceLanguage: lang }, serviceId, gender: "female" },
      }],
      inputData: { input: [{ source: text }] },
    }),
  });
  if (!inferRes.ok) return null;
  const infer = (await inferRes.json()) as {
    pipelineResponse?: { audio?: { audioContent?: string }[] }[];
  };
  const b64 = infer.pipelineResponse?.[0]?.audio?.[0]?.audioContent;
  if (!b64) return null;
  const bin = atob(b64);
  const buf = new ArrayBuffer(bin.length);
  const view = new Uint8Array(buf);
  for (let i = 0; i < bin.length; i++) view[i] = bin.charCodeAt(i);
  return buf;
}

export const Route = createFileRoute("/api/tts")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { text, lang } = (await request.json()) as { text?: string; lang?: string };
          if (!text || !lang) return Response.json({ error: "Missing text or lang" }, { status: 400 });
          if (!SUPPORTED.has(lang)) return Response.json({ error: "Unsupported language" }, { status: 400 });
          if (!process.env.BHASHINI_API_KEY) {
            return Response.json(
              { error: "Bhashini not configured — using browser TTS fallback" },
              { status: 501 },
            );
          }
          const audio = await bhashiniSpeak(text.slice(0, 900), lang);
          if (!audio) return Response.json({ error: "Bhashini call failed" }, { status: 502 });
          return new Response(audio, {
            headers: {
              "Content-Type": "audio/wav",
              "Cache-Control": "no-store",
            },
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          return Response.json({ error: msg }, { status: 500 });
        }
      },
    },
  },
});
