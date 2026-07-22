/**
 * Shared helper for calling the Anthropic API directly, replacing the
 * Lovable AI gateway (ai.gateway.lovable.dev) used previously. Requires
 * ANTHROPIC_API_KEY to be set (see .env.example).
 *
 * Docs: https://docs.claude.com/en/api/messages
 */

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const ANTHROPIC_VERSION = "2023-06-01";

// Fast + inexpensive model — well suited to the structured JSON / short
// document generation this app needs. Swap to a larger model here if
// output quality needs improving later.
const DEFAULT_MODEL = "claude-haiku-4-5-20251001";

export async function callClaude(
  prompt: string,
  system: string,
  opts?: { model?: string; maxTokens?: number },
): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY missing");

  const res = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": ANTHROPIC_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: opts?.model ?? DEFAULT_MODEL,
      max_tokens: opts?.maxTokens ?? 2048,
      system,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    // Preserve "Gateway <status>" prefix so existing route error-status
    // mapping (429 -> rate limited, 402 -> billing) keeps working unchanged.
    throw new Error(`Gateway ${res.status}: ${text.slice(0, 300)}`);
  }

  const json = (await res.json()) as {
    content?: { type: string; text?: string }[];
  };
  const block = json.content?.find((c) => c.type === "text");
  return block?.text?.trim() || "";
}
