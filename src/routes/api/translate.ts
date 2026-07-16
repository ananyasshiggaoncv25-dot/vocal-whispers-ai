import { createFileRoute } from "@tanstack/react-router";
import { translateStrings } from "@/lib/translate-core";

type Body = { texts: string[]; lang: string };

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
          const apiKey = process.env.LOVABLE_API_KEY;
          if (!apiKey) return Response.json({ error: "LOVABLE_API_KEY missing" }, { status: 500 });
          const translations = await translateStrings(body.texts, body.lang, apiKey);
          return Response.json({ translations });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          const status = msg.startsWith("Gateway 429") ? 429 : msg.startsWith("Gateway 402") ? 402 : 500;
          return Response.json({ error: msg }, { status });
        }
      },
    },
  },
});
