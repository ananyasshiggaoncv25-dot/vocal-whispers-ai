import { createFileRoute } from "@tanstack/react-router";

/**
 * Zero-Trace Server Dispatch for stealth-mode cases (domestic violence,
 * workplace harassment, ragging, etc.).
 *
 * Sends the citizen's raw text via Resend from the project sandbox address
 * to a configured helpline/team inbox. The user's personal email account is
 * never involved — no trace in a personal Sent folder.
 *
 * Uses the Resend testing sandbox: from = onboarding@resend.dev (delivers
 * only to the Resend account owner until a custom domain is verified).
 * The destination inbox is configured via the EMERGENCY_TO_EMAIL secret.
 */

type Body = {
  caseTitle?: string;
  caseDescription?: string;
  currentSelectedLegalAct?: string;
  authority?: string;
};

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const Route = createFileRoute("/api/emergency-dispatch")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const lovableKey = process.env.LOVABLE_API_KEY;
          const resendKey = process.env.RESEND_API_KEY;
          if (!lovableKey || !resendKey) {
            return Response.json(
              { error: "Email service not configured. Please contact support." },
              { status: 500 },
            );
          }

          const body = (await request.json()) as Body;
          const title = (body.caseTitle || "").toString().slice(0, 300);
          const desc = (body.caseDescription || "").toString().slice(0, 8000);
          const act = (body.currentSelectedLegalAct || "").toString().slice(0, 500);
          const authority = (body.authority || "concerned authority").toString().slice(0, 300);

          if (!title.trim() || !desc.trim()) {
            return Response.json(
              { error: "Missing case title or description." },
              { status: 400 },
            );
          }

          // Destination inbox: user-configured or Resend sandbox fallback
          // (delivers to the Resend account owner only).
          const to = process.env.EMERGENCY_TO_EMAIL || "delivered@resend.dev";

          const subject = `[Nyayify Emergency Alert] ${title.slice(0, 120)}`;
          const html = `<!doctype html><html><body style="font-family:system-ui,sans-serif;color:#111;line-height:1.55">
<h2 style="margin:0 0 8px">🚨 Emergency Alert — Nyayify Stealth Dispatch</h2>
<p style="color:#555;margin:0 0 16px"><em>Anonymous alert relayed from a citizen who used the Nyayify Stealth Mode. No personal identifiers were collected on their device.</em></p>
<table style="border-collapse:collapse;width:100%;font-size:14px">
<tr><td style="padding:6px 8px;background:#f5f5f5;width:170px"><strong>Case</strong></td><td style="padding:6px 8px">${escapeHtml(title)}</td></tr>
<tr><td style="padding:6px 8px;background:#f5f5f5"><strong>Relevant law / basis</strong></td><td style="padding:6px 8px">${escapeHtml(act)}</td></tr>
<tr><td style="padding:6px 8px;background:#f5f5f5"><strong>Suggested authority</strong></td><td style="padding:6px 8px">${escapeHtml(authority)}</td></tr>
</table>
<h3 style="margin:20px 0 6px">Citizen's account</h3>
<div style="white-space:pre-wrap;border-left:3px solid #c04040;padding:8px 12px;background:#fff8f8">${escapeHtml(desc)}</div>
<p style="margin-top:24px;color:#777;font-size:12px">Sent via Resend sandbox (onboarding@resend.dev). Configure a verified domain and EMERGENCY_TO_EMAIL to route this directly to a helpline / NGO inbox.</p>
</body></html>`;

          const res = await fetch(`${GATEWAY_URL}/emails`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${lovableKey}`,
              "X-Connection-Api-Key": resendKey,
            },
            body: JSON.stringify({
              from: "Nyayify Stealth <onboarding@resend.dev>",
              to: [to],
              subject,
              html,
            }),
          });

          if (!res.ok) {
            const errText = await res.text().catch(() => "");
            console.error(`Resend gateway ${res.status}: ${errText}`);
            return Response.json(
              { error: `Dispatch failed (${res.status}). Please try again.` },
              { status: 502 },
            );
          }

          return Response.json({ ok: true });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          console.error("emergency-dispatch error:", msg);
          return Response.json({ error: msg }, { status: 500 });
        }
      },
    },
  },
});
