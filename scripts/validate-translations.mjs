/**
 * Build-time validator for offline translations.
 *
 * Collects every required English string from the wizard data, FAQ, and
 * category labels, then checks each language JSON in src/data/ has a
 * non-empty translation for every key. Exits with code 1 (failing the
 * build) if any language is missing keys.
 *
 * Usage:
 *   bun run scripts/validate-translations.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DATA_DIR = join(ROOT, "src/data");

const { PROBLEMS, PROFILES, LANGUAGES, T } = await import("../src/lib/wizard-data.ts");

const CATEGORY_LABELS = [
  "Education & Exams", "Cyber & Safety", "First Job & Internship", "Personal Safety", "IDs & Documents",
  "Work & Wages", "Housing & Property", "Consumer & Goods", "Family & Marriage", "Money, Tax & Bank",
  "Pension & Benefits", "Health & Care", "Property & Will", "Fraud & Safety", "Family Support",
];

const FAQ_STRINGS = [
  "Your questions, answered",
  "Quick answers about how Nyayify works, your privacy, and what it can (and can't) do.",
  "Is Nyayify really anonymous and free?",
  "Is Nyayify a lawyer or legal advice?",
  "Which 22 languages are supported?",
  "How does the read-aloud voice work in my language?",
  "Can I get a formal application or complaint letter?",
  "Will police or a portal accept the letter I download?",
  "What if my problem isn't listed?",
  "Is it safe for senior citizens or first-time users?",
];

function collectRequired() {
  const set = new Set();
  for (const profile of Object.keys(PROBLEMS)) {
    for (const p of PROBLEMS[profile]) {
      set.add(p.title);
      set.add(p.blurb);
      if (p.authority) set.add(p.authority);
      (p.rights || []).forEach((r) => set.add(r));
      (p.steps || []).forEach((s) => set.add(s));
    }
  }
  for (const pf of PROFILES) {
    set.add(pf.title);
    set.add(pf.subtitle);
  }
  if (T && T.en) {
    for (const v of Object.values(T.en)) {
      if (typeof v === "string" && v.trim()) set.add(v);
    }
  }
  CATEGORY_LABELS.forEach((s) => set.add(s));
  FAQ_STRINGS.forEach((s) => set.add(s));
  return Array.from(set).filter((s) => typeof s === "string" && s.trim());
}

function readBucket(lang) {
  const p = join(DATA_DIR, `${lang}.json`);
  if (!existsSync(p)) return null;
  try {
    const raw = readFileSync(p, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error(`  [${lang}] failed to parse JSON:`, e.message);
    return {};
  }
}

const required = collectRequired();
const targetLangs = LANGUAGES.map((l) => l.value).filter((l) => l !== "en");

console.log(`Validating ${required.length} required keys across ${targetLangs.length} languages...`);

const report = [];
let totalMissing = 0;

for (const lang of targetLangs) {
  const bucket = readBucket(lang);
  if (bucket === null) {
    report.push({ lang, status: "MISSING FILE", missing: required.length, samples: [] });
    totalMissing += required.length;
    continue;
  }
  const missing = required.filter((k) => {
    const v = bucket[k];
    return !(typeof v === "string" && v.trim());
  });
  if (missing.length) {
    report.push({
      lang,
      status: "INCOMPLETE",
      missing: missing.length,
      samples: missing.slice(0, 3),
    });
    totalMissing += missing.length;
  } else {
    report.push({ lang, status: "ok", missing: 0, samples: [] });
  }
}

for (const r of report) {
  if (r.status === "ok") {
    console.log(`  ✓ [${r.lang}] complete`);
  } else {
    console.log(`  ✗ [${r.lang}] ${r.status} — ${r.missing} missing`);
    for (const s of r.samples) {
      console.log(`      · ${JSON.stringify(s).slice(0, 100)}`);
    }
  }
}

if (totalMissing > 0) {
  const warnOnly = process.argv.includes("--warn");
  console.error(`\nTranslation validation ${warnOnly ? "WARNING" : "FAILED"}: ${totalMissing} missing keys across ${report.filter((r) => r.status !== "ok").length} languages.`);
  console.error(`Run: bun run build:translations`);
  if (!warnOnly) process.exit(1);
}

console.log(`\nAll ${targetLangs.length} languages have every required key. ✓`);
