/**
 * One-time offline translation builder.
 *
 * Iterates every non-English supported language and translates every
 * user-visible English string in the app (problem titles/blurbs/authorities/
 * rights/steps, category labels, FAQ, feature titles). Writes the result to
 * src/data/translations.json for offline lookup.
 *
 * Usage:
 *   LOVABLE_API_KEY=... bun run scripts/build-translations.mjs
 *
 * Expensive — hits the AI gateway thousands of times. Run once and commit
 * the resulting JSON.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { translateStrings } from "../src/lib/translate-core.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DATA_DIR = join(ROOT, "src/data");
const outPath = (lang) => join(DATA_DIR, `${lang}.json`);
function readBucket(lang) {
  const p = outPath(lang);
  if (!existsSync(p)) return {};
  try {
    const raw = readFileSync(p, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function writeBucket(lang, bucket) {
  writeFileSync(outPath(lang), JSON.stringify(bucket, null, 2));
}

const apiKey = process.env.LOVABLE_API_KEY;
if (!apiKey) {
  console.error("Missing LOVABLE_API_KEY env var.");
  process.exit(1);
}

// Dynamic import so this script works with plain node/bun.
const { PROBLEMS, PROFILES, LANGUAGES, T } = await import("../src/lib/wizard-data.ts");

// ---- Collect every English string we want translated ---------------------

const CATEGORY_LABELS = [
  "Education & Exams", "Cyber & Safety", "First Job & Internship", "Personal Safety", "IDs & Documents",
  "Work & Wages", "Housing & Property", "Consumer & Goods", "Family & Marriage", "Money, Tax & Bank",
  "Pension & Benefits", "Health & Care", "Property & Will", "Fraud & Safety", "Family Support",
];

const FAQ_STRINGS = [
  "Your questions, answered",
  "Quick answers about how Nyayify works, your privacy, and what it can (and can't) do.",
  "Is Nyayify really anonymous and free?",
  "Yes. Nyayify does not ask for your name, phone, email or Aadhaar to use the guidance. Everything you type stays on your device unless you choose to copy or download a draft. There is no charge to use the tool.",
  "Is Nyayify a lawyer or legal advice?",
  "No. Nyayify is a citizen-help tool that explains your rights, points you to the correct authority and helpline, and helps you draft a first application. For binding legal advice on serious matters, please consult a qualified advocate or the free District Legal Services Authority (DLSA) on 15100.",
  "Which 22 languages are supported?",
  "All 22 official languages of the Indian Constitution: Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Santali, Konkani, Sindhi, Nepali, Kashmiri, Sanskrit, Dogri, Manipuri, Bodo — plus English. Switch languages any time from the top bar.",
  "How does the read-aloud voice work in my language?",
  "Nyayify first tries the Government of India's Bhashini/Swayam voice service when it is configured. If it isn't available, it falls back to your device's built-in speech voices. Quality depends on which Indian language voices your browser or phone has installed.",
  "Can I get a formal application or complaint letter?",
  "Yes. After the solution steps, tap 'Draft a formal application'. Nyayify will generate a case-specific letter using your description, quoting the relevant Act and Section. You can edit, copy, or download it as a PDF and submit it to the correct authority.",
  "Will police or a portal accept the letter I download?",
  "The draft is written in the standard format Indian authorities expect. Always review it, add your correct signature and address, attach any supporting documents, and keep a stamped acknowledgement copy when you submit it in person or online.",
  "What if my problem isn't listed?",
  "Use the search box on the problem-selection screen — many issues match a similar category (cyber fraud, workplace, tenancy, pension, women's safety, etc.). If nothing fits, dial 112 (all-India emergency) or 15100 (free legal help) for direct guidance.",
  "Is it safe for senior citizens or first-time users?",
  "Yes. Choose the 'Senior citizen' profile for a simpler, larger-text version. Nyayify never asks for OTPs, bank details or passwords. No one from Nyayify will call you — beware of anyone claiming otherwise.",
];

function collectEnglish() {
  const set = new Set();

  // Problems: title, blurb, authority, rights[], steps[]
  for (const profile of Object.keys(PROBLEMS)) {
    for (const p of PROBLEMS[profile]) {
      set.add(p.title);
      set.add(p.blurb);
      set.add(p.authority);
      (p.rights || []).forEach((r) => set.add(r));
      (p.steps || []).forEach((s) => set.add(s));
    }
  }

  // Profile titles/subtitles
  for (const pf of PROFILES) {
    set.add(pf.title);
    set.add(pf.subtitle);
  }

  // UI strings (T.en values)
  if (T && T.en) {
    for (const v of Object.values(T.en)) {
      if (typeof v === "string" && v.trim()) set.add(v);
    }
  }

  CATEGORY_LABELS.forEach((s) => set.add(s));
  FAQ_STRINGS.forEach((s) => set.add(s));

  return Array.from(set).filter((s) => typeof s === "string" && s.trim());
}

// ---- Build ---------------------------------------------------------------

const englishStrings = collectEnglish();
const targetLangs = LANGUAGES.map((l) => l.value).filter((l) => l !== "en");

console.log(`Translating ${englishStrings.length} strings into ${targetLangs.length} languages...`);

const existing = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const output = { ...existing };

const SLICE = 150; // strings per checkpoint save

for (const lang of targetLangs) {
  const bucket = output[lang] ?? {};
  let missing = englishStrings.filter((s) => !bucket[s]);
  if (missing.length === 0) {
    console.log(`  [${lang}] up to date (${Object.keys(bucket).length})`);
    continue;
  }
  console.log(`  [${lang}] translating ${missing.length} missing strings...`);
  for (let i = 0; i < missing.length; i += SLICE) {
    const slice = missing.slice(i, i + SLICE);
    const translated = await translateStrings(slice, lang, apiKey);
    slice.forEach((src, k) => {
      const tr = translated[k];
      if (tr && tr.trim() && tr !== src) bucket[src] = tr;
    });
    output[lang] = bucket;
    writeFileSync(OUT, JSON.stringify(output, null, 2));
    console.log(`  [${lang}] checkpoint ${Math.min(i + SLICE, missing.length)}/${missing.length} (saved ${Object.keys(bucket).length})`);
  }
  console.log(`  [${lang}] done (${Object.keys(bucket).length} total)`);
}

console.log("Done.");
