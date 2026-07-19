/**
 * Privacy Level Engine — stealth vs standard cases.
 *
 * Stealth cases route documents through the server-side emergency dispatch
 * (Resend) instead of local PDF/DOCX/mailto, disable browser autocomplete
 * on form inputs, and offer a Quick Exit that clears all app state and
 * redirects to a neutral site.
 */
export const STEALTH_CASE_IDS: ReadonlySet<string> = new Set([
  "anonymous-dv-act-help",          // Domestic Violence / Spousal Abuse
  "icc-workplace-harassment",       // Workplace Sexual Harassment (POSH)
  "anti-ragging-ugc-complaint",     // Campus Ragging / Discrimination
  "bribe-demand-property-clearance", // Whistleblowing / Corruption reporting
]);

export function isStealthCase(problemId: string | null | undefined): boolean {
  if (!problemId) return false;
  return STEALTH_CASE_IDS.has(problemId);
}

const STORAGE_KEYS = [
  "nyayify.state.v1",
  "nyayify.tr.v2",
];

/**
 * Quick Exit: wipe every trace of this session from the browser and
 * navigate to a neutral destination. Called after a successful stealth
 * dispatch or when the panic button is pressed.
 */
export function quickExit(redirect = "https://www.google.com") {
  if (typeof window === "undefined") return;
  try {
    STORAGE_KEYS.forEach((k) => localStorage.removeItem(k));
    sessionStorage.clear();
    // Best-effort cookie wipe (path=/)
    document.cookie.split(";").forEach((c) => {
      const eq = c.indexOf("=");
      const name = (eq > -1 ? c.slice(0, eq) : c).trim();
      if (name) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      }
    });
  } catch { /* ignore */ }
  // Replace so the app is not in history.
  window.location.replace(redirect);
}
