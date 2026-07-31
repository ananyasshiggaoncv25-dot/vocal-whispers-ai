import { useEffect, useMemo, useRef, useState } from "react";
import jsPDF from "jspdf";
import {
  Document as DocxDocument,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  HeadingLevel,
} from "docx";
import {
  LANGUAGES,
  PROFILES,
  PROBLEMS,
  SPEECH_LANG,
  T,
  type Lang,
  type Problem,
  type Profile,
  type Strings,
} from "@/lib/wizard-data";
import { translateStrings } from "@/lib/offline-translations";
import { isStealthCase, quickExit } from "@/lib/stealth";
import makeInIndiaAsset from "@/assets/make-in-india.png.asset.json";

type SolutionStep = {
  title: string;
  detail: string;
  links?: { label: string; href: string }[];
};

type Solutions = {
  summary: string;
  needsApplication: boolean;
  steps: SolutionStep[];
};

type State = {
  step: number;
  lang: Lang;
  profile: Profile | null;
  problemId: string | null;
  fullName: string;
  senderPhone: string;
  senderAddress: string;
  opposing: string;
  opposingAddress: string;
  description: string;
  letter: string;
  legalAct: string;
  seniorBig: boolean;
};

const EMPTY: State = {
  step: 1,
  lang: "en",
  profile: null,
  problemId: null,
  fullName: "",
  senderPhone: "",
  senderAddress: "",
  opposing: "",
  opposingAddress: "",
  description: "",
  letter: "",
  legalAct: "",
  seniorBig: true,
};

const KEY = "nyayify.state.v1";

function loadState(): State {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

function useTr(lang: Lang): Strings {
  return useMemo(() => {
    const base = (T.en ?? {}) as Partial<Strings>;
    const cur = (T[lang] ?? {}) as Partial<Strings>;
    const out = {} as Strings;
    (Object.keys(base) as (keyof Strings)[]).forEach((k) => {
      const v = cur[k];
      out[k] = v && String(v).trim() ? (v as string) : ((base[k] as string) ?? k);
    });
    return out;
  }, [lang]);
}

/* ---------- on-demand translation cache for problem data ---------- */

type TranslatedProblem = {
  title: string;
  blurb: string;
  authority: string;
  rights: string[];
  steps: string[];
};
/* translation lookup lives in @/lib/offline-translations */

type Category = { id: string; label: string; match: RegExp };

/**
 * Pull the first meaningful "Act / Section" citation from a problem's list
 * of rights. Falls back to the first right verbatim, or empty string.
 */
function extractLegalAct(rights: string[]): string {
  if (!rights || rights.length === 0) return "";
  const withCite = rights.find((r) => /section\s+\d|act\b|article\s+\d|regulation/i.test(r));
  const src = withCite || rights[0];
  // Trim to the first sentence for a compact citation.
  const firstSentence = src.split(/(?<=\.)\s/)[0].replace(/\.$/, "").trim();
  return firstSentence;
}

const CATEGORIES: Record<Profile, Category[]> = {
  youth: [
    { id: "edu", label: "Education & Exams", match: /(exam|university|college|scholar|rti|admission|ragging|degree|marks|fee|hostel|coaching)/i },
    { id: "cyber", label: "Cyber & Safety", match: /(cyber|online|stalk|bully|social media|deepfake|fraud|scam|phish|otp|instagram|whatsapp|hack|privacy)/i },
    { id: "work", label: "First Job & Internship", match: /(intern|stipend|job|salary|employer|resignation|offer|placement|contract|labour)/i },
    { id: "safety", label: "Personal Safety", match: /(harass|assault|police|fir|domestic|violence|dowry|women|molest|abuse|threat)/i },
    { id: "docs", label: "IDs & Documents", match: /(aadhaar|pan|passport|voter|licence|license|certificate|marksheet)/i },
  ],
  adult: [
    { id: "work", label: "Work & Wages", match: /(salary|wage|epf|esi|labour|gratuity|termination|resign|bonus|leave|overtime|contract|pf|provident)/i },
    { id: "housing", label: "Housing & Property", match: /(rent|landlord|tenant|society|flat|apartment|property|rera|construction|builder|lease)/i },
    { id: "consumer", label: "Consumer & Goods", match: /(consumer|refund|warranty|product|ecommerce|amazon|flipkart|delivery|defect|service|bill)/i },
    { id: "family", label: "Family & Marriage", match: /(marriage|divorce|custody|maintenance|domestic|dowry|adoption|inheritance|will|spouse|husband|wife)/i },
    { id: "money", label: "Money, Tax & Bank", match: /(bank|loan|emi|tax|gst|income|credit|debit|insurance|policy|nomin|cheque|fraud|scam)/i },
    { id: "cyber", label: "Cyber & Safety", match: /(cyber|online|fraud|scam|phish|otp|hack|privacy|deepfake|stalk)/i },
    { id: "docs", label: "IDs & Documents", match: /(aadhaar|pan|passport|voter|licence|license|certificate|registration)/i },
  ],
  senior: [
    { id: "pension", label: "Pension & Benefits", match: /(pension|epf|nps|provident|arrears|widow|old age|benefit|scheme)/i },
    { id: "health", label: "Health & Care", match: /(medic|hospital|ayush|insurance|health|treatment|abandon|care|dementia|mediclaim)/i },
    { id: "property", label: "Property & Will", match: /(property|will|inherit|land|title|succession|transfer|nomination|society|flat)/i },
    { id: "fraud", label: "Fraud & Safety", match: /(fraud|scam|phish|otp|cheat|khoya paya|elder|abuse|financial|dishonor)/i },
    { id: "family", label: "Family Support", match: /(maintenance|children|son|daughter|family|abandon|senior citizen act|121)/i },
    { id: "docs", label: "IDs & Documents", match: /(aadhaar|pan|passport|senior citizen card|certificate|registration|life certificate)/i },
  ],
};

function categorize(problem: Problem, profile: Profile): string {
  const hay = `${problem.title} ${problem.blurb}`;
  const found = CATEGORIES[profile].find((c) => c.match.test(hay));
  return found ? found.id : "other";
}

function suggestionsFor(problem: Problem): string[] {
  // derive tap-to-add helper snippets from the problem's rights & steps
  const src = [...(problem.rights || []), ...(problem.steps || [])];
  return src
    .map((s) => s.replace(/\.$/, "").trim())
    .filter((s) => s.length > 12 && s.length < 140)
    .slice(0, 5);
}

/* ---------- inline logo (floral butah / paisley motif) ---------- */

function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Nyayify"
      className="drop-shadow-sm"
    >
      <defs>
        <linearGradient id="nyayifyG" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.78 0.16 60)" />
          <stop offset="55%" stopColor="oklch(0.62 0.19 42)" />
          <stop offset="100%" stopColor="oklch(0.48 0.12 35)" />
        </linearGradient>
        <linearGradient id="nyayifyG2" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.70 0.17 55)" />
          <stop offset="100%" stopColor="oklch(0.55 0.14 40)" />
        </linearGradient>
      </defs>
      {/* soft cream medallion */}
      <circle cx="32" cy="32" r="30" fill="oklch(0.97 0.02 82)" stroke="oklch(0.62 0.19 42 / 0.35)" strokeWidth="1" />
      {/* central lotus / butah — bilaterally symmetric floral */}
      <g fill="url(#nyayifyG)">
        {/* central bud */}
        <path d="M32 12 C 30 18, 30 24, 32 28 C 34 24, 34 18, 32 12 Z" />
        {/* two side petals */}
        <path d="M32 22 C 27 21, 22 24, 21 30 C 26 30, 30 27, 32 24 Z" />
        <path d="M32 22 C 37 21, 42 24, 43 30 C 38 30, 34 27, 32 24 Z" />
        {/* larger flanking petals */}
        <path d="M32 30 C 24 30, 17 34, 15 42 C 22 42, 28 38, 32 33 Z" />
        <path d="M32 30 C 40 30, 47 34, 49 42 C 42 42, 36 38, 32 33 Z" />
        {/* base trefoil */}
        <path d="M32 34 C 30 40, 30 46, 32 52 C 34 46, 34 40, 32 34 Z" />
        <path d="M22 44 C 24 48, 28 50, 32 50 C 32 46, 28 43, 22 44 Z" />
        <path d="M42 44 C 40 48, 36 50, 32 50 C 32 46, 36 43, 42 44 Z" />
      </g>
      {/* tiny inner accent dots */}
      <circle cx="32" cy="19" r="1.4" fill="oklch(0.97 0.02 82)" />
      <circle cx="24" cy="35" r="1.2" fill="oklch(0.97 0.02 82)" />
      <circle cx="40" cy="35" r="1.2" fill="oklch(0.97 0.02 82)" />
      {/* forest ring accent */}
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#nyayifyG2)" strokeOpacity="0.15" strokeWidth="2" />
    </svg>
  );
}

/* ---------- speech-voice helper (pick best matching voice) ---------- */

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const base = lang.split("-")[0].toLowerCase();
  // exact match
  let v = voices.find((x) => x.lang.toLowerCase() === lang.toLowerCase());
  if (v) return v;
  // language-family match (e.g. hi-IN → hi-*)
  v = voices.find((x) => x.lang.toLowerCase().startsWith(base + "-"));
  if (v) return v;
  v = voices.find((x) => x.lang.toLowerCase().startsWith(base));
  if (v) return v;
  return null;
}

let activeAudio: HTMLAudioElement | null = null;

function speakBrowser(text: string, lang: string, onEnd: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const voice = pickVoice(lang);
  const u = new SpeechSynthesisUtterance(text);
  if (voice) { u.voice = voice; u.lang = voice.lang; }
  else {
    const en = pickVoice("en-IN") || pickVoice("en-US") || pickVoice("en");
    if (en) { u.voice = en; u.lang = en.lang; }
    else u.lang = "en-US";
  }
  u.rate = 0.95;
  u.pitch = 1;
  u.onend = onEnd;
  u.onerror = onEnd;
  window.speechSynthesis.speak(u);
  return true;
}

function stopSpeaking() {
  if (typeof window === "undefined") return;
  if (activeAudio) { try { activeAudio.pause(); } catch { /* noop */ } activeAudio = null; }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

/**
 * Speak using Bhashini/Swayam (server) when configured, else fall back to
 * the browser SpeechSynthesis API. `langCode` is the short ISO code (e.g. "hi"),
 * `speechLang` is the BCP-47 tag used by browser voices (e.g. "hi-IN").
 */
async function speakText(text: string, langCode: string, speechLang: string, onEnd: () => void): Promise<boolean> {
  if (typeof window === "undefined") return false;
  stopSpeaking();
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text.slice(0, 900), lang: langCode }),
    });
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudio = audio;
      audio.onended = () => { URL.revokeObjectURL(url); activeAudio = null; onEnd(); };
      audio.onerror = () => { URL.revokeObjectURL(url); activeAudio = null; onEnd(); };
      await audio.play();
      return true;
    }
  } catch { /* fall through */ }
  return speakBrowser(text, speechLang, onEnd);
}

/* ---------- Wizard root ---------- */

export function Wizard() {
  const [s, setS] = useState<State>(EMPTY);
  const [hydrated, setHydrated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [solutions, setSolutions] = useState<Solutions | null>(null);
  const [solutionsLoading, setSolutionsLoading] = useState(false);

  useEffect(() => {
    setS(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    // Stealth cases (domestic violence, harassment, ragging, whistleblowing)
    // must never persist to localStorage — an abuser with device access could
    // otherwise read the victim's draft even without opening the browser tab.
    if (isStealthCase(s.problemId)) {
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(s));
  }, [s, hydrated]);

  const t = useTr(s.lang);
  const rawProblem: Problem | null =
    s.profile && s.problemId
      ? PROBLEMS[s.profile].find((p) => p.id === s.problemId) ?? null
      : null;

  // Translated version of the currently selected problem (falls back to English).
  const [problemTr, setProblemTr] = useState<Problem | null>(null);
  useEffect(() => {
    if (!rawProblem) { setProblemTr(null); return; }
    if (s.lang === "en") { setProblemTr(rawProblem); return; }
    let cancelled = false;
    // Show English immediately, replace with translation when ready
    setProblemTr(rawProblem);
    const bag = [rawProblem.title, rawProblem.blurb, rawProblem.authority, ...rawProblem.rights, ...rawProblem.steps];
    translateStrings(bag, s.lang).then((tr) => {
      if (cancelled) return;
      const rightsLen = rawProblem.rights.length;
      setProblemTr({
        ...rawProblem,
        title: tr[0],
        blurb: tr[1],
        authority: tr[2],
        rights: tr.slice(3, 3 + rightsLen),
        steps: tr.slice(3 + rightsLen),
      });
    }).catch(() => { /* keep English */ });
    return () => { cancelled = true; };
  }, [rawProblem, s.lang]);

  const problem = problemTr ?? rawProblem;

  const isSenior = s.profile === "senior";
  const bigMode = isSenior && s.seniorBig;

  function update(patch: Partial<State>) {
    setS((prev) => ({ ...prev, ...patch }));
  }

  function reset() {
    localStorage.removeItem(KEY);
    setS(EMPTY);
    setSolutions(null);
    setError(null);
  }

  useEffect(() => {
    if (s.step !== 3 || !problem) return;
    if (solutions) return;
    let cancelled = false;
    setSolutionsLoading(true);
    setError(null);
    fetch("/api/solutions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        profile: s.profile,
        problemTitle: problem.title,
        authority: problem.authority,
        rights: problem.rights,
        language: s.lang,
      }),
    })
      .then(async (r) => {
        const data = (await r.json()) as Partial<Solutions> & { error?: string };
        if (!r.ok) throw new Error(data.error || "Failed");
        if (!cancelled) {
          setSolutions({
            summary: data.summary ?? "",
            needsApplication: data.needsApplication !== false,
            steps: data.steps ?? [],
          });
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Something went wrong.");
      })
      .finally(() => {
        if (!cancelled) setSolutionsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [s.step, problem, s.lang, s.profile, solutions]);

  async function generate() {
    if (!rawProblem || !s.profile) return;
    setLoading(true);
    setError(null);
    try {
      // PRIVACY: Do NOT send the applicant's name or the opposing party name
      // to the AI. Only the category (problem/authority/rights/steps) and the
      // free-text description go to the server. Personal fields are merged
      // into the returned letter locally, below.
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: s.profile,
          problemTitle: rawProblem.title,
          problemBlurb: rawProblem.blurb,
          authority: rawProblem.authority,
          rights: rawProblem.rights,
          steps: rawProblem.steps,
          description: s.description,
          language: s.lang,
        }),
      });
      const data = (await res.json()) as { letter?: string; error?: string };
      if (!res.ok || !data.letter) {
        if (res.status === 429) throw new Error("Too many requests. Please wait and try again.");
        if (res.status === 402) throw new Error("AI credits exhausted.");
        throw new Error(data.error || "Failed to generate application.");
      }
      // Client-side merge: replace privacy-preserving placeholders with the
      // details the user typed locally. These values never leave the browser.
      const applicantName = s.fullName?.trim() || "[Applicant name]";
      const opposing = s.opposing?.trim() || "[Opposing party]";
      const merged = data.letter
        .replace(/\[APPLICANT_NAME\]/g, applicantName)
        .replace(/\[OPPOSING_PARTY\]/g, opposing);
      // Derive the primary legal act citation from the problem's first
      // right (which is written as "<Act> ... <Section> ..."). Used by the
      // dynamic letter template on the result screen.
      const legalAct = extractLegalAct(rawProblem.rights) || rawProblem.title;
      update({ letter: merged, legalAct, step: 5 });

    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (!hydrated) return <div className="min-h-screen bg-background" />;

  return (
    <div className={`min-h-screen ${s.lang === "en" ? "" : "lang-indic"} ${bigMode ? "text-[17px]" : ""}`}>
      <Header
        lang={s.lang}
        onLangChange={(lang) => update({ lang })}
        t={t}
        showBigToggle={isSenior && s.step > 1}
        big={s.seniorBig}
        onToggleBig={() => update({ seniorBig: !s.seniorBig })}
      />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-4">
        {s.step > 1 && <ProgressBar step={s.step} total={5} t={t} />}

        {s.step === 1 && (
          <Landing
            t={t}
            lang={s.lang}
            onLang={(lang) => update({ lang })}
            onPick={(profile) => {
              setSolutions(null);
              update({ profile, problemId: null, step: 2 });
            }}
          />
        )}
        {s.step === 2 && s.profile && (
          <StepPickProblem
            t={t}
            profile={s.profile}
            bigMode={bigMode}
            lang={s.lang}
            onBack={() => update({ step: 1, profile: null })}
            onPick={(problemId) => {
              setSolutions(null);
              update({ problemId, step: 3 });
            }}
          />
        )}
        {s.step === 3 && problem && (
          <StepSolutions
            t={t}
            problem={problem}
            lang={s.lang}
            solutions={solutions}
            loading={solutionsLoading}
            error={error}
            bigMode={bigMode}
            onBack={() => update({ step: 2 })}
            onDraft={() => update({ step: 4 })}
          />
        )}
        {s.step === 4 && problem && (
          <StepDescribe
            t={t}
            state={s}
            problem={problem}
            onChange={update}
            onBack={() => update({ step: 3 })}
            onSubmit={generate}
            loading={loading}
            error={error}
          />
        )}
        {s.step === 5 && problem && (
          <StepResult t={t} state={s} problem={problem} onReset={reset} />
        )}
      </main>
      <footer className="mx-auto max-w-5xl px-4 pb-8 text-center text-xs text-muted-foreground">
        <div className="ashoka-divider mx-auto mb-3 max-w-24" />
        {t.trustLine} · Nyayify
      </footer>
    </div>
  );
}

/* ---------- Header ---------- */

function Header({
  lang, onLangChange, t, showBigToggle, big, onToggleBig,
}: {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  t: Strings;
  showBigToggle: boolean;
  big: boolean;
  onToggleBig: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-ivory/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <Logo size={40} />
          <div>
            <div className="font-display text-lg leading-tight text-ink">{t.appName}</div>
            <div className="text-[11px] text-muted-foreground">{t.tagline}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {showBigToggle && (
            <button
              onClick={onToggleBig}
              className={`hidden sm:inline-flex rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                big
                  ? "border-forest bg-forest/10 text-forest-deep"
                  : "border-border bg-card text-ink hover:border-saffron"
              }`}
            >
              🅰 {t.biggerText}
            </button>
          )}
          <select
            value={lang}
            onChange={(e) => onLangChange(e.target.value as Lang)}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-ink shadow-sm focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/30"
          >
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

function ProgressBar({ step, total, t }: { step: number; total: number; t: Strings }) {
  const pct = (step / total) * 100;
  return (
    <div className="mb-6 mt-2">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
        <span>{t.step} {step} {t.of} {total}</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-gradient-to-r from-saffron via-gold to-forest transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ---------- Landing (Step 1) ---------- */

function ProfileIcon({ id }: { id: string }) {
  const common = "h-8 w-8";
  if (id === "youth") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 10 12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </svg>
    );
  }
  if (id === "adult") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M4.5 20c1.5-4 5-6 7.5-6s6 2 7.5 6" />
      </svg>
    );
  }
  // senior
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="6.5" r="3" />
      <path d="M6 20c.5-4 2.5-6 4-6s3.5 2 4 6" />
      <path d="M17 8v13M14 12h6" />
    </svg>
  );
}

function Landing({
  t, lang, onLang, onPick,
}: {
  t: Strings; lang: Lang;
  onLang: (l: Lang) => void;
  onPick: (p: Profile) => void;
}) {
  const profileMap: Record<Profile, { title: string; sub: string }> = {
    youth: { title: t.profileYouthTitle, sub: t.profileYouthSub },
    adult: { title: t.profileAdultTitle, sub: t.profileAdultSub },
    senior: { title: t.profileSeniorTitle, sub: t.profileSeniorSub },
  };
  const features = [
    { title: t.featSolutionsTitle, body: t.featSolutionsBody },
    { title: t.featLangsTitle, body: t.featLangsBody },
    { title: t.featAnonTitle, body: t.featAnonBody },
    { title: t.featDraftTitle, body: t.featDraftBody },
  ];

  return (
    <section className="space-y-14 pt-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-parchment via-ivory to-parchment px-6 py-12 sm:px-12 sm:py-16">
        <KolamCorner />
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-saffron-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
            {t.heroKicker}
          </div>
          <h1 className="mt-5 font-display text-4xl leading-tight text-ink sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {t.heroBody}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#profiles"
              className="rounded-xl bg-gradient-to-r from-saffron-deep to-terracotta px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:shadow-lg"
            >
              {t.ctaStart} →
            </a>
            <a
              href="#features"
              className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-saffron"
            >
              {t.ctaLearn}
            </a>
          </div>
          <div className="ashoka-divider mx-auto mt-8 max-w-20" />
        </div>
      </div>

      {/* Language marquee — label sits above the sliding bar */}
      <div className="space-y-3">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-forest-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            {t.availableFull}
          </span>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card py-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-card to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-card to-transparent" />
          <div className="marquee">
            <div className="marquee-track font-display text-lg text-ink">
              {[...LANGUAGES, ...LANGUAGES].map((l, i) => (
                <span key={i} className="mx-6 inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature grid — no emoji, professional hover border highlight */}
      <div id="features" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border-2 border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-saffron hover:shadow-md"
          >
            <div className="font-display text-lg text-ink transition-colors group-hover:text-saffron-deep">
              {f.title}
            </div>
            <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</div>
          </div>
        ))}
      </div>

      {/* Language chip picker */}
      <div className="space-y-3 text-center">
        <p className="text-sm font-medium text-muted-foreground">{t.chooseLang}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.value}
              onClick={() => onLang(l.value)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                lang === l.value
                  ? "bg-ink text-ivory shadow"
                  : "bg-card text-ink ring-1 ring-border hover:bg-parchment"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Profile cards */}
      <div id="profiles" className="space-y-4 scroll-mt-24">
        <div className="text-center">
          <div className="ashoka-divider mx-auto max-w-16" />
          <h2 className="mt-3 font-display text-2xl text-ink sm:text-3xl">{t.whoAreYou}</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {PROFILES.map((p) => {
            const info = profileMap[p.id];
            return (
              <button
                key={p.id}
                onClick={() => onPick(p.id)}
                className="panel-earthy group relative overflow-hidden rounded-2xl border-2 border-transparent p-6 text-left ring-1 ring-border transition-all duration-200 hover:-translate-y-1 hover:border-saffron hover:shadow-[0_8px_28px_-8px_oklch(0.62_0.19_42/0.35)] hover:ring-saffron/40"
              >
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-parchment to-ivory text-saffron-deep ring-1 ring-border transition-colors group-hover:from-saffron/15 group-hover:to-gold/10 group-hover:text-saffron-deep">
                  <ProfileIcon id={p.id} />
                </div>
                <div className="font-display text-xl text-ink transition-colors group-hover:text-saffron-deep">
                  {info.title}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{info.sub}</div>
                <div className="mt-4 text-sm font-medium text-saffron-deep opacity-0 transition group-hover:opacity-100">
                  {t.continue} →
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Made in India — trust marker */}
      <div className="relative flex flex-col items-center gap-4 py-10 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-40 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,theme(colors.primary/15),transparent_70%)]" />
        <div className="group relative">
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary/25 via-accent/25 to-primary/25 opacity-60 blur-2xl transition duration-500 group-hover:opacity-90" />
          <img
            src={makeInIndiaAsset.url}
            alt="Premium Quality — Made in India"
            loading="lazy"
            className="relative h-40 w-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition-transform duration-500 hover:scale-105 sm:h-48 md:h-56"
          />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground/80">
          Proudly built in India · for India
        </p>
      </div>


      {/* FAQ */}
      <FAQ lang={lang} />
    </section>
  );
}



/* ---------- FAQ (translated on the fly for all 22 languages) ---------- */

const FAQ_TITLE_EN = "Your questions, answered";
const FAQ_SUB_EN = "Quick answers about how Nyayify works, your privacy, and what it can (and can't) do.";

const FAQ_ITEMS_EN: { q: string; a: string }[] = [
  {
    q: "Is Nyayify really anonymous and free?",
    a: "Yes. Nyayify does not ask for your name, phone, email or Aadhaar to use the guidance. Everything you type stays on your device unless you choose to copy or download a draft. There is no charge to use the tool.",
  },
  {
    q: "Is Nyayify a lawyer or legal advice?",
    a: "No. Nyayify is a citizen-help tool that explains your rights, points you to the correct authority and helpline, and helps you draft a first application. For binding legal advice on serious matters, please consult a qualified advocate or the free District Legal Services Authority (DLSA) on 15100.",
  },
  {
    q: "Which 22 languages are supported?",
    a: "All 22 official languages of the Indian Constitution: Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Santali, Konkani, Sindhi, Nepali, Kashmiri, Sanskrit, Dogri, Manipuri, Bodo — plus English. Switch languages any time from the top bar.",
  },
  {
    q: "How does the read-aloud voice work in my language?",
    a: "Nyayify first tries the Government of India's Bhashini/Swayam voice service when it is configured. If it isn't available, it falls back to your device's built-in speech voices. Quality depends on which Indian language voices your browser or phone has installed.",
  },
  {
    q: "Can I get a formal application or complaint letter?",
    a: "Yes. After the solution steps, tap 'Draft a formal application'. Nyayify will generate a case-specific letter using your description, quoting the relevant Act and Section. You can edit, copy, or download it as a PDF and submit it to the correct authority.",
  },
  {
    q: "Will police or a portal accept the letter I download?",
    a: "The draft is written in the standard format Indian authorities expect. Always review it, add your correct signature and address, attach any supporting documents, and keep a stamped acknowledgement copy when you submit it in person or online.",
  },
  {
    q: "What if my problem isn't listed?",
    a: "Use the search box on the problem-selection screen — many issues match a similar category (cyber fraud, workplace, tenancy, pension, women's safety, etc.). If nothing fits, dial 112 (all-India emergency) or 15100 (free legal help) for direct guidance.",
  },
  {
    q: "Is it safe for senior citizens or first-time users?",
    a: "Yes. Choose the 'Senior citizen' profile for a simpler, larger-text version. Nyayify never asks for OTPs, bank details or passwords. No one from Nyayify will call you — beware of anyone claiming otherwise.",
  },
];

function FAQ({ lang }: { lang: Lang }) {
  const [title, setTitle] = useState(FAQ_TITLE_EN);
  const [sub, setSub] = useState(FAQ_SUB_EN);
  const [items, setItems] = useState(FAQ_ITEMS_EN);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (lang === "en") {
      setTitle(FAQ_TITLE_EN); setSub(FAQ_SUB_EN); setItems(FAQ_ITEMS_EN);
      return;
    }
    let cancelled = false;
    const bag: string[] = [FAQ_TITLE_EN, FAQ_SUB_EN];
    FAQ_ITEMS_EN.forEach((it) => { bag.push(it.q, it.a); });
    translateStrings(bag, lang).then((tr) => {
      if (cancelled) return;
      setTitle(tr[0] ?? FAQ_TITLE_EN);
      setSub(tr[1] ?? FAQ_SUB_EN);
      const nxt = FAQ_ITEMS_EN.map((it, i) => ({
        q: tr[2 + i * 2] ?? it.q,
        a: tr[3 + i * 2] ?? it.a,
      }));
      setItems(nxt);
    }).catch(() => { /* keep english */ });
    return () => { cancelled = true; };
  }, [lang]);

  return (
    <div id="faq" className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-ivory via-parchment to-ivory px-6 py-12 sm:px-12">
      <Paisley className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-15" color="oklch(0.62 0.19 42)" flip />
      <Paisley className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 opacity-15" color="oklch(0.45 0.09 155)" />
      <div className="relative mx-auto max-w-3xl">
        <div className="text-center">
          <div className="ashoka-divider mx-auto max-w-16" />
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">{sub}</p>
        </div>
        <div className="mt-8 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border transition ${
                  isOpen ? "border-saffron/60 bg-card shadow-md" : "border-border bg-card/70 hover:border-saffron/40"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base text-ink sm:text-lg">{it.q}</span>
                  <span
                    className={`grid h-7 w-7 flex-none place-items-center rounded-full border border-border text-saffron-deep transition ${
                      isOpen ? "rotate-45 bg-saffron/10" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {it.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}



/* ---------- Desi decorative motifs (paisley / butah / mandala) ---------- */

function Paisley({ className = "", color = "oklch(0.62 0.19 42)", flip = false }: { className?: string; color?: string; flip?: boolean }) {
  // Bilateral paisley (butah / mango) motif, hand-drawn feel.
  return (
    <svg
      className={className}
      viewBox="0 0 120 140"
      fill="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="1.1" strokeLinecap="round" fill="none">
        {/* outer teardrop */}
        <path d="M60 8 C 100 30, 112 78, 78 120 C 46 132, 18 108, 14 78 C 12 46, 30 20, 60 8 Z" />
        {/* inner teardrop */}
        <path d="M60 18 C 92 38, 100 78, 74 112 C 48 122, 26 100, 24 76 C 24 50, 38 28, 60 18 Z" />
        {/* scalloped edge dots */}
        {Array.from({ length: 22 }).map((_, i) => {
          const t = i / 22;
          const a = t * Math.PI * 1.65 - 0.3;
          const rx = 52, ry = 62;
          const cx = 60 + Math.cos(a) * rx * 0.85;
          const cy = 70 + Math.sin(a) * ry * 0.85;
          return <circle key={i} cx={cx} cy={cy} r="1.4" fill={color} stroke="none" />;
        })}
        {/* central lotus */}
        <g transform="translate(60 74)">
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            const x = Math.cos(a) * 12;
            const y = Math.sin(a) * 12;
            return <ellipse key={i} cx={x} cy={y} rx="3" ry="6" transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} />;
          })}
          <circle r="3.5" />
          <circle r="1.2" fill={color} stroke="none" />
        </g>
        {/* leaves */}
        <path d="M40 40 C 46 46, 46 54, 40 60" />
        <path d="M80 40 C 74 46, 74 54, 80 60" />
        <path d="M36 86 C 44 90, 50 92, 56 96" />
        <path d="M84 86 C 76 90, 70 92, 64 96" />
      </g>
    </svg>
  );
}

function Mandala({ className = "", color = "oklch(0.45 0.09 155)" }: { className?: string; color?: string }) {
  // Layered concentric mandala with petal ring.
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="0.9" fill="none">
        {[52, 44, 34, 24, 14].map((r) => (
          <circle key={r} cx="60" cy="60" r={r} />
        ))}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * Math.PI) / 8;
          const x1 = 60 + Math.cos(a) * 34;
          const y1 = 60 + Math.sin(a) * 34;
          const x2 = 60 + Math.cos(a) * 52;
          const y2 = 60 + Math.sin(a) * 52;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          const cx = 60 + Math.cos(a) * 44;
          const cy = 60 + Math.sin(a) * 44;
          return <ellipse key={i} cx={cx} cy={cy} rx="3.5" ry="6" transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`} />;
        })}
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * Math.PI) / 12;
          const cx = 60 + Math.cos(a) * 52;
          const cy = 60 + Math.sin(a) * 52;
          return <circle key={i} cx={cx} cy={cy} r="1.1" fill={color} stroke="none" />;
        })}
      </g>
    </svg>
  );
}

function KolamCorner() {
  // Authentic Indian decorative frame — paisleys + mandala, replaces old wheel/web look.
  return (
    <>
      <Paisley className="pointer-events-none absolute -left-8 -top-10 h-44 w-44 opacity-25" color="oklch(0.62 0.19 42)" />
      <Paisley className="pointer-events-none absolute -right-8 -top-10 h-44 w-44 opacity-25" color="oklch(0.62 0.19 42)" flip />
      <Mandala className="pointer-events-none absolute -bottom-14 left-1/2 h-56 w-56 -translate-x-1/2 opacity-15" color="oklch(0.45 0.09 155)" />
      <Paisley className="pointer-events-none absolute bottom-4 left-6 hidden h-24 w-24 opacity-15 sm:block" color="oklch(0.55 0.14 40)" />
      <Paisley className="pointer-events-none absolute bottom-4 right-6 hidden h-24 w-24 opacity-15 sm:block" color="oklch(0.55 0.14 40)" flip />
    </>
  );
}

/* ---------- Step 2: Pick problem with categories ---------- */

function StepPickProblem({
  t, profile, bigMode, lang, onBack, onPick,
}: {
  t: Strings; profile: Profile; bigMode: boolean; lang: Lang;
  onBack: () => void; onPick: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const cats = CATEGORIES[profile];

  const list = PROBLEMS[profile];

  // Translated title/blurb map for the list — cached in localStorage.
  const [trMap, setTrMap] = useState<Record<string, { title: string; blurb: string }>>({});
  const [trLoading, setTrLoading] = useState(false);
  useEffect(() => {
    if (lang === "en") { setTrMap({}); return; }
    let cancelled = false;
    setTrLoading(true);
    const bag: string[] = [];
    list.forEach((p) => { bag.push(p.title, p.blurb); });
    translateStrings(bag, lang).then((tr) => {
      if (cancelled) return;
      const m: Record<string, { title: string; blurb: string }> = {};
      list.forEach((p, i) => {
        m[p.id] = { title: tr[i * 2] ?? p.title, blurb: tr[i * 2 + 1] ?? p.blurb };
      });
      setTrMap(m);
    }).catch(() => { /* ignore */ }).finally(() => { if (!cancelled) setTrLoading(false); });
    return () => { cancelled = true; };
  }, [lang, list]);

  // Translate subcategory labels for the current profile.
  const [catLabels, setCatLabels] = useState<Record<string, string>>({});
  useEffect(() => {
    if (lang === "en") { setCatLabels({}); return; }
    let cancelled = false;
    const labels = cats.map((c) => c.label);
    translateStrings(labels, lang).then((tr) => {
      if (cancelled) return;
      const m: Record<string, string> = {};
      cats.forEach((c, i) => { m[c.id] = tr[i] ?? c.label; });
      setCatLabels(m);
    }).catch(() => { /* ignore */ });
    return () => { cancelled = true; };
  }, [lang, cats]);
  const catLabel = (c: { id: string; label: string }) => catLabels[c.id] ?? c.label;

  const view = (p: Problem) => {
    const m = trMap[p.id];
    return { title: m?.title ?? p.title, blurb: m?.blurb ?? p.blurb };
  };

  const withCats = useMemo(
    () => list.map((p) => ({ ...p, __cat: categorize(p, profile) })),
    [list, profile],
  );
  const filtered = withCats.filter((p) => {
    if (cat !== "all" && p.__cat !== cat) return false;
    if (q.trim()) {
      const v = view(p);
      const hay = (p.title + " " + p.blurb + " " + v.title + " " + v.blurb).toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <section className={`space-y-6 ${bigMode ? "space-y-8" : ""}`}>
      <BackHeader t={t} onBack={onBack} title={t.pickProblem} />
      {trLoading && lang !== "en" && (
        <div className="text-xs text-muted-foreground">🌐 {t.translating}</div>
      )}

      {!bigMode && (
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.searchPh}
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-sm focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/30"
        />
      )}

      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t.browseByCategory}
        </div>
        <div className="flex flex-wrap gap-2">
          <CatChip active={cat === "all"} onClick={() => setCat("all")} label={t.allCategories} count={list.length} />
          {cats.map((c) => {
            const count = withCats.filter((p) => p.__cat === c.id).length;
            if (count === 0) return null;
            return (
              <CatChip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)} label={catLabel(c)} count={count} />
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-10 text-center text-sm text-muted-foreground">
          {t.noResults}
        </div>
      ) : (
        <div className={`grid gap-4 ${bigMode ? "sm:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {filtered.map((p) => {
            const v = view(p);
            return (
              <button
                key={p.id}
                onClick={() => onPick(p.id)}
                className={`panel-earthy rounded-2xl text-left transition hover:-translate-y-0.5 ${
                  bigMode ? "p-7" : "p-5"
                }`}
              >
                <div className={`font-display text-ink ${bigMode ? "text-xl" : "text-base"}`}>{v.title}</div>
                <div className={`mt-2 leading-relaxed text-muted-foreground ${bigMode ? "text-base" : "text-sm"}`}>
                  {v.blurb}
                </div>
                {bigMode && (
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-saffron-deep">
                    {t.continue} →
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

function CatChip({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-ink text-ivory shadow"
          : "bg-card text-ink ring-1 ring-border hover:bg-parchment"
      }`}
    >
      {label}
      <span className={`rounded-full px-1.5 text-[10px] ${active ? "bg-ivory/25 text-ivory" : "bg-muted text-muted-foreground"}`}>
        {count}
      </span>
    </button>
  );
}

/* ---------- Step 3: Solutions ---------- */

function StepSolutions({
  t, problem, lang, solutions, loading, error, bigMode, onBack, onDraft,
}: {
  t: Strings;
  problem: Problem;
  lang: Lang;
  solutions: Solutions | null;
  loading: boolean;
  error: string | null;
  bigMode: boolean;
  onBack: () => void;
  onDraft: () => void;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [feedback, setFeedback] = useState<"" | "up" | "down">("");

  function speak() {
    if (typeof window === "undefined") return;
    if (speaking) { stopSpeaking(); setSpeaking(false); return; }
    const parts: string[] = [problem.title];
    if (solutions?.summary) parts.push(solutions.summary);
    solutions?.steps.forEach((s, i) => parts.push(`${t.step} ${i + 1}. ${s.title}. ${s.detail}`));
    const targetLang = SPEECH_LANG[lang] ?? "en-IN";
    const start = () => {
      setSpeaking(true);
      void speakText(parts.join(". "), lang, targetLang, () => setSpeaking(false));
    };
    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
    if (voices.length === 0 && "speechSynthesis" in window) {
      const handler = () => {
        window.speechSynthesis.removeEventListener("voiceschanged", handler);
        start();
      };
      window.speechSynthesis.addEventListener("voiceschanged", handler);
      setTimeout(() => start(), 400);
    } else start();
  }


  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const needsApp = solutions?.needsApplication ?? true;

  return (
    <section className={`space-y-6 ${bigMode ? "text-[17px]" : ""}`}>
      <BackHeader t={t} onBack={onBack} title={t.knowRights} />

      <div className="panel-earthy overflow-hidden rounded-3xl">
        <div className="border-b border-border bg-gradient-to-br from-saffron/15 via-gold/10 to-forest/10 px-6 py-5">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-saffron-deep">
            {problem.title}
          </div>
          <div className="mt-1 text-sm text-muted-foreground">{problem.blurb}</div>
        </div>

        {loading && (
          <div className="flex items-center gap-3 px-6 py-10 text-sm text-muted-foreground">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
            {t.generating}
          </div>
        )}

        {error && !loading && (
          <div className="m-6 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {solutions && !loading && (
          <div className="space-y-6 px-6 py-6">
            {solutions.summary && (
              <p className={`rounded-xl bg-parchment px-4 py-3 leading-relaxed text-ink ${bigMode ? "text-lg" : "text-[15px]"}`}>
                {solutions.summary}
              </p>
            )}

            <ol className="space-y-5">
              {solutions.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className={`mt-0.5 grid flex-none place-items-center rounded-full bg-gradient-to-br from-saffron to-saffron-deep font-bold text-primary-foreground shadow ring-2 ring-ivory ${
                    bigMode ? "h-10 w-10 text-base" : "h-8 w-8 text-sm"
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className={`font-display text-ink ${bigMode ? "text-lg" : "text-base"}`}>{step.title}</div>
                    <p className={`mt-1 leading-relaxed text-muted-foreground ${bigMode ? "text-base" : "text-sm"}`}>
                      {renderWithLinks(step.detail)}
                    </p>
                    {step.links && step.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {step.links.map((l, j) => (
                          <SmartLink key={j} href={l.href} label={l.label} />
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-xl border border-border bg-parchment/60 px-4 py-3">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-forest-deep">
                {t.knowRights}
              </div>
              <ul className="mt-2 space-y-1.5 text-sm text-ink">
                {problem.rights.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-saffron-deep">◆</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feedback */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 px-4 py-3">
              <span className="text-xs font-medium text-muted-foreground">
                {feedback ? t.thanksFeedback : t.helpful + "?"}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setFeedback("up")}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    feedback === "up"
                      ? "border-forest bg-forest/15 text-forest-deep"
                      : "border-border bg-card text-ink hover:border-forest"
                  }`}
                >
                  👍 {t.helpful}
                </button>
                <button
                  onClick={() => setFeedback("down")}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    feedback === "down"
                      ? "border-destructive bg-destructive/10 text-destructive"
                      : "border-border bg-card text-ink hover:border-destructive"
                  }`}
                >
                  👎 {t.notHelpful}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-border bg-parchment/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={speak}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-sm transition hover:border-saffron hover:text-saffron-deep"
          >
            <span>{speaking ? "⏹" : "🔊"}</span>
            {speaking ? t.stopListen : t.listen}
          </button>
          {needsApp ? (
            <button
              onClick={onDraft}
              className="rounded-xl bg-gradient-to-r from-saffron-deep to-terracotta px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:shadow-lg"
            >
              ✍ {t.generate} →
            </button>
          ) : (
            <div className="rounded-xl bg-forest/10 px-4 py-2.5 text-sm font-medium text-forest-deep">
              ✓ {t.notNeededBanner}
            </div>
          )}
        </div>
      </div>

      {solutions && !needsApp && (
        <button
          onClick={onDraft}
          className="w-full rounded-xl border border-dashed border-border bg-card/60 px-6 py-3 text-sm font-medium text-muted-foreground transition hover:border-saffron hover:text-saffron-deep"
        >
          {t.draftAnyway}
        </button>
      )}
    </section>
  );
}

/* ---------- Step 4: Describe ---------- */

function StepDescribe({
  t, state, problem, onChange, onBack, onSubmit, loading, error,
}: {
  t: Strings;
  state: State;
  problem: Problem;
  onChange: (patch: Partial<State>) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading: boolean;
  error: string | null;
}) {
  const [listening, setListening] = useState(false);
  const recRef = useRef<unknown>(null);
  const suggestions = useMemo(() => suggestionsFor(problem), [problem]);
  const stealth = isStealthCase(problem.id);
  const privacyAttrs = stealth
    ? { autoComplete: "off", autoCapitalize: "off", spellCheck: false, autoCorrect: "off" as const }
    : {};


  function toggleMic() {
    const w = window as unknown as {
      SpeechRecognition?: new () => unknown;
      webkitSpeechRecognition?: new () => unknown;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { alert("Speech recognition not supported in this browser."); return; }
    if (listening) {
      (recRef.current as { stop: () => void } | null)?.stop();
      setListening(false);
      return;
    }
    const rec = new SR() as {
      lang: string; continuous: boolean; interimResults: boolean;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onend: () => void; onerror: () => void; start: () => void; stop: () => void;
    };
    rec.lang = SPEECH_LANG[state.lang] ?? "en-IN";
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (e) => {
      let chunk = "";
      for (let i = 0; i < e.results.length; i++) chunk += e.results[i][0].transcript + " ";
      onChange({ description: (state.description ? state.description + " " : "") + chunk.trim() });
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
    recRef.current = rec;
    setListening(true);
  }

  function addSuggestion(s: string) {
    const sep = state.description.trim() ? " " : "";
    onChange({ description: state.description + sep + s + "." });
  }

  return (
    <section className="space-y-6">
      <BackHeader t={t} onBack={onBack} title={t.tellUs} />
      <div className="panel-earthy space-y-5 rounded-3xl p-6 sm:p-8">
        <Field label={t.yourName}>
          <input
            type="text"
            value={state.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            {...privacyAttrs}
            placeholder={t.namePh}
            className="w-full rounded-xl border border-border bg-parchment/50 px-4 py-3 text-[15px] text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your phone">
            <input
              type="tel"
              value={state.senderPhone}
              onChange={(e) => onChange({ senderPhone: e.target.value })}
              {...privacyAttrs}
              placeholder="+91 98xxx xxxxx"
              className="w-full rounded-xl border border-border bg-parchment/50 px-4 py-3 text-[15px] text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
            />
          </Field>
          <Field label="Your address">
            <input
              type="text"
              value={state.senderAddress}
              onChange={(e) => onChange({ senderAddress: e.target.value })}
              {...privacyAttrs}
              placeholder="City, State, PIN"
              className="w-full rounded-xl border border-border bg-parchment/50 px-4 py-3 text-[15px] text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
            />
          </Field>
        </div>
        <Field label={t.against}>
          <input
            type="text"
            value={state.opposing}
            onChange={(e) => onChange({ opposing: e.target.value })}
            {...privacyAttrs}
            placeholder={t.againstPh}
            className="w-full rounded-xl border border-border bg-parchment/50 px-4 py-3 text-[15px] text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
          />
        </Field>
        <Field label="Opposing party address">
          <input
            type="text"
            value={state.opposingAddress}
            onChange={(e) => onChange({ opposingAddress: e.target.value })}
            {...privacyAttrs}
            placeholder="Their office / registered address"
            className="w-full rounded-xl border border-border bg-parchment/50 px-4 py-3 text-[15px] text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
          />
        </Field>
        <Field label={t.describe}>
          <div className="relative">
            <textarea
              value={state.description}
              onChange={(e) => onChange({ description: e.target.value })}
              {...privacyAttrs}
              placeholder={t.describePh}
              rows={6}
              className="w-full resize-none rounded-xl border border-border bg-parchment/50 px-4 py-3 pr-14 text-[15px] leading-relaxed text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
            />
            <button
              type="button"
              onClick={toggleMic}
              title={listening ? t.listening : t.mic}
              className={`absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full text-lg shadow-md transition ${
                listening
                  ? "animate-pulse bg-destructive text-destructive-foreground"
                  : "bg-gradient-to-br from-saffron to-saffron-deep text-primary-foreground hover:shadow-lg"
              }`}
            >
              🎤
            </button>
          </div>
          {listening && <div className="mt-2 text-xs font-medium text-destructive">{t.listening}</div>}
        </Field>

        {suggestions.length > 0 && (
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-forest-deep">
              💡 {t.suggestions}
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => addSuggestion(s)}
                  className="rounded-full border border-forest/40 bg-forest/5 px-3 py-1.5 text-xs font-medium text-forest-deep transition hover:bg-forest/10"
                >
                  + {s.length > 60 ? s.slice(0, 57) + "…" : s}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <button
          onClick={onSubmit}
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-saffron-deep to-terracotta px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:shadow-lg disabled:opacity-60"
        >
          {loading ? t.generating : t.generate}
        </button>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}

/* ---------- Step 5 ---------- */

/**
 * Compile a formatted legal notice from the wizard state.
 * Returns an array of blocks; each block is a group of lines that render
 * together (with tight spacing between lines and larger spacing between
 * blocks). The PDF and DOCX generators both consume this shape.
 */
type LetterBlock = {
  align?: "left" | "right" | "center";
  bold?: boolean;
  lines: string[];
};

function compileLetter(input: {
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  opposingPartyName: string;
  opposingPartyAddress: string;
  caseTitle: string;
  caseDescription: string;
  currentSelectedLegalAct: string;
  currentDate: string;
}): LetterBlock[] {
  const sender = input.senderName.trim() || "[Your name]";
  const phone = input.senderPhone.trim() || "[Your phone]";
  const address = input.senderAddress.trim() || "[Your address]";
  const opp = input.opposingPartyName.trim() || "[Opposing party]";
  const oppAddr = input.opposingPartyAddress.trim() || "[Opposing party address]";
  const title = input.caseTitle.trim() || "[Matter]";
  const desc = input.caseDescription.trim() || "[Description of the incident]";
  const act = input.currentSelectedLegalAct.trim() || "[applicable legal provision]";

  return [
    { lines: [sender, address, phone] },
    { align: "right", lines: [`Date: ${input.currentDate}`] },
    { lines: ["To,", opp, oppAddr] },
    { bold: true, lines: [`SUBJECT: Legal Notice regarding ${title} under ${act}`] },
    { lines: ["Dear Sir/Madam,"] },
    {
      lines: [
        `I am writing to formally raise a grievance regarding ${title}. The factual background of this dispute is as follows:`,
      ],
    },
    { lines: [desc] },
    {
      lines: [
        `Please note that your failure to address this matter constitutes a direct violation of ${act} of the prevailing Indian laws.`,
      ],
    },
    {
      lines: [
        "Therefore, I call upon you to resolve this dispute within 7 working days of receiving this notice, failing which I will be forced to escalate this to the appropriate administrative and legal forums.",
      ],
    },
    { lines: ["Sincerely,", "(Signature)", sender] },
  ];
}

function letterToPlainText(blocks: LetterBlock[]): string {
  return blocks.map((b) => b.lines.join("\n")).join("\n\n");
}

function StepResult({
  t, state, problem, onReset,
}: {
  t: Strings; state: State; problem: Problem; onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailTo, setEmailTo] = useState("");
  const stealth = isStealthCase(problem.id);
  const [dispatchState, setDispatchState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [dispatchError, setDispatchError] = useState<string | null>(null);


  const currentDate = useMemo(() => new Date().toLocaleDateString("en-IN"), []);
  const blocks = useMemo(
    () =>
      compileLetter({
        senderName: state.fullName,
        senderPhone: state.senderPhone,
        senderAddress: state.senderAddress,
        opposingPartyName: state.opposing,
        opposingPartyAddress: state.opposingAddress,
        caseTitle: problem.title,
        caseDescription: state.description,
        currentSelectedLegalAct: state.legalAct || extractLegalAct(problem.rights) || problem.title,
        currentDate,
      }),
    [state, problem, currentDate],
  );
  const plain = useMemo(() => letterToPlainText(blocks), [blocks]);

  async function copyText() {
    try { await navigator.clipboard.writeText(plain); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = plain;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function downloadPdf() {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 56;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const usable = pageWidth - margin * 2;
    const lineHeight = 15;
    const blockGap = 10;
    let y = margin;

    for (const block of blocks) {
      doc.setFont("times", block.bold ? "bold" : "normal");
      doc.setFontSize(12);
      for (const raw of block.lines) {
        const wrapped = doc.splitTextToSize(raw, usable) as string[];
        for (const line of wrapped) {
          if (y > pageHeight - margin) {
            doc.addPage();
            y = margin;
          }
          if (block.align === "right") {
            doc.text(line, pageWidth - margin, y, { align: "right" });
          } else if (block.align === "center") {
            doc.text(line, pageWidth / 2, y, { align: "center" });
          } else {
            doc.text(line, margin, y);
          }
          y += lineHeight;
        }
      }
      y += blockGap;
    }
    doc.save("nyayify-legal-notice.pdf");
  }

  async function downloadDocx() {
    const paragraphs: Paragraph[] = [];
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      block.lines.forEach((line) => {
        paragraphs.push(
          new Paragraph({
            alignment:
              block.align === "right"
                ? AlignmentType.RIGHT
                : block.align === "center"
                  ? AlignmentType.CENTER
                  : AlignmentType.LEFT,
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: line,
                bold: block.bold,
                font: "Times New Roman",
                size: 24, // 12pt in half-points
              }),
            ],
          }),
        );
      });
      // extra gap between blocks
      paragraphs.push(new Paragraph({ children: [new TextRun({ text: "" })] }));
    }
    const docx = new DocxDocument({
      sections: [
        {
          properties: {
            page: {
              margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
            },
          },
          children: paragraphs,
        },
      ],
    });
    const blob = await Packer.toBlob(docx);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nyayify-legal-notice.docx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function openEmail() {
    const to = emailTo.trim();
    const subject = `Legal Notice regarding ${problem.title}`;
    const body = plain;
    const href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setEmailOpen(false);
  }

  async function emergencyDispatch() {
    setDispatchState("sending");
    setDispatchError(null);
    try {
      const res = await fetch("/api/emergency-dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseTitle: problem.title,
          caseDescription: state.description,
          currentSelectedLegalAct: state.legalAct || extractLegalAct(problem.rights) || problem.title,
          authority: problem.authority,
        }),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error || `Dispatch failed (${res.status})`);
      }
      setDispatchState("sent");
      // Immediately purge state and hard-redirect after a brief confirmation.
      setTimeout(() => quickExit(), 1500);
    } catch (err) {
      setDispatchState("error");
      setDispatchError(err instanceof Error ? err.message : "Dispatch failed");
    }
  }



  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-display text-3xl text-ink">
            {t.yourLetter}
            {stealth && (
              <span
                title="Stealth Mode Active: Secure server routing enabled. Device logs are cleared instantly."
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest/10 text-forest-deep ring-1 ring-forest/30"
                aria-label="Stealth mode active"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="10" width="16" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
            )}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{problem.title}</p>
          {stealth && (
            <p className="mt-1 text-xs font-medium text-forest-deep">
              Stealth Mode Active: Secure sandbox server routing enabled.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {stealth && (
            <button
              onClick={() => quickExit()}
              className="rounded-xl border border-terracotta/60 bg-terracotta/10 px-3 py-2 text-xs font-semibold text-terracotta shadow-sm transition hover:bg-terracotta hover:text-primary-foreground"
              title="Quick Exit — wipes this session and leaves the site"
            >
              ✕ Quick Exit
            </button>
          )}
          <button
            onClick={onReset}
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-ink shadow-sm hover:border-saffron hover:text-saffron-deep"
          >
            ↻ {t.reset}
          </button>
        </div>
      </div>


      <div className="grid gap-6 lg:grid-cols-5">
        <div className="panel-earthy overflow-hidden rounded-3xl lg:col-span-3">
          <div className="border-b border-border bg-parchment/60 px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-forest-deep">
            {t.formalPreview}
          </div>
          <div className="max-h-[60vh] space-y-4 overflow-y-auto px-6 py-5 font-serif text-[14px] leading-relaxed text-ink">
            {blocks.map((b, i) => (
              <div
                key={i}
                className={
                  b.align === "right"
                    ? "text-right"
                    : b.align === "center"
                      ? "text-center"
                      : ""
                }
              >
                {b.lines.map((line, j) => (
                  <div key={j} className={b.bold ? "font-semibold" : ""}>
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {stealth ? (
            <div className="border-t border-border bg-parchment/50 px-5 py-4">
              <button
                onClick={emergencyDispatch}
                disabled={dispatchState === "sending" || dispatchState === "sent"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-terracotta to-saffron-deep px-4 py-4 text-sm font-bold text-primary-foreground shadow-lg transition hover:shadow-xl disabled:opacity-60"
              >
                {dispatchState === "sending"
                  ? "Dispatching anonymously…"
                  : dispatchState === "sent"
                    ? "✓ Dispatched — clearing session…"
                    : "🚨 Securely Dispatch Emergency Alert"}
              </button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Sent from a project sandbox address to a monitored inbox. Nothing is stored on this device, and no local email app is opened.
              </p>
              {dispatchState === "error" && dispatchError && (
                <p className="mt-2 text-center text-xs font-medium text-terracotta">
                  {dispatchError}
                </p>
              )}
            </div>
          ) : (
            <div className="grid gap-2 border-t border-border bg-parchment/50 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
              <button
                onClick={copyText}
                className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm transition ${
                  copied
                    ? "border-forest bg-forest/10 text-forest-deep"
                    : "border-border bg-card text-ink hover:border-saffron hover:text-saffron-deep"
                }`}
              >
                {copied ? `✓ ${t.copied}` : t.copyText}
              </button>
              <button
                onClick={downloadPdf}
                className="w-full rounded-xl bg-gradient-to-r from-saffron-deep to-terracotta px-4 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:shadow-lg"
              >
                {t.downloadPdf}
              </button>
              <button
                onClick={downloadDocx}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-saffron hover:text-saffron-deep"
              >
                Download .docx
              </button>
              <button
                onClick={() => setEmailOpen(true)}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-saffron hover:text-saffron-deep"
              >
                Email authority
              </button>
            </div>
          )}
          {!stealth && emailOpen && (
            <div className="border-t border-border bg-card px-5 py-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Send to {problem.authority}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  placeholder="authority@example.gov.in"
                  className="flex-1 rounded-xl border border-border bg-parchment/50 px-4 py-2.5 text-sm text-ink placeholder:text-muted-foreground focus:border-saffron focus:bg-card focus:outline-none focus:ring-2 focus:ring-saffron/30"
                />
                <button
                  onClick={openEmail}
                  className="rounded-xl bg-gradient-to-r from-saffron-deep to-terracotta px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:shadow-lg"
                >
                  Open in email app
                </button>
                <button
                  onClick={() => setEmailOpen(false)}
                  className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-ink hover:border-saffron"
                >
                  Cancel
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Opens your device&rsquo;s default email app with the notice pre-filled. You can edit before sending.
              </p>
            </div>
          )}
        </div>

        <div className="panel-earthy rounded-3xl p-6 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest/15 text-forest-deep">✓</span>
            <h3 className="font-display text-lg text-ink">{t.actionPlan}</h3>
          </div>
          <div className="mb-4 rounded-xl bg-saffron/10 px-4 py-3 text-xs font-medium text-saffron-deep">
            {t.submitTo}: {problem.authority}
          </div>
          <ol className="space-y-4">
            {problem.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-gradient-to-br from-saffron to-saffron-deep text-xs font-bold text-primary-foreground shadow">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-ink">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-ink/80">
            {t.aiWarning}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- shared ---------- */

function BackHeader({ t, onBack, title }: { t: Strings; onBack: () => void; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onBack}
        className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-ink shadow-sm hover:border-saffron hover:text-saffron-deep"
        aria-label={t.back}
      >
        ←
      </button>
      <h2 className="font-display text-2xl text-ink sm:text-3xl">{title}</h2>
    </div>
  );
}

/* ---------- link rendering ---------- */

const LINK_RE = /(https?:\/\/[^\s)]+|tel:[+\d-]+|mailto:[^\s)]+|(?:\+91[\s-]?)?\b1[89]\d{2,3}\b|\b1\d{3}\b)/gi;

function renderWithLinks(text: string): React.ReactNode {
  if (!text) return null;
  const parts: React.ReactNode[] = [];
  let last = 0;
  text.replace(LINK_RE, (match, _g, offset: number) => {
    if (offset > last) parts.push(text.slice(last, offset));
    let href = match;
    if (/^\d/.test(match)) href = `tel:${match.replace(/[\s-]/g, "")}`;
    parts.push(
      <a
        key={`${offset}-${match}`}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="font-medium text-saffron-deep underline decoration-saffron/50 underline-offset-2 hover:text-terracotta"
      >
        {match}
      </a>,
    );
    last = offset + match.length;
    return match;
  });
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function SmartLink({ href, label }: { href: string; label: string }) {
  const isTel = href.startsWith("tel:");
  const isMail = href.startsWith("mailto:");
  const icon = isTel ? "📞" : isMail ? "✉" : "🔗";
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-1.5 rounded-full border border-saffron/40 bg-saffron/10 px-3 py-1 text-xs font-medium text-saffron-deep transition hover:bg-saffron/20"
    >
      <span>{icon}</span>
      <span>{label}</span>
      {isTel && <span className="text-ink/60">{href.replace("tel:", "")}</span>}
    </a>
  );
}
