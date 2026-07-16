
Big multi-part change. Grouping into 5 workstreams.

## 1. Static offline translations

- Add `scripts/build-translations.ts` — a Node script that iterates every language (22 non-English) × every string in `src/lib/wizard-data.ts` (PROBLEMS titles/blurbs/rights/steps/authority, PROFILES titles/subtitles, T[] UI strings, plus new FAQ + category-label arrays) and hits the existing `translateBatch` logic (extracted into `src/lib/translate-core.ts` so both the API route and the script share it).
- Output `src/data/translations.json` — shape: `{ [lang]: { [englishSource]: translatedString } }`.
- Wizard's `translateStrings()` becomes synchronous: look up in the static JSON first; only fall back to `/api/translate` if a string is missing (safety net).
- Run once via `bun run scripts/build-translations.ts` (uses `LOVABLE_API_KEY` from env). This will consume AI credits — I'll warn before running.

## 2. UI polish

- Language slider: move the "Available in 22 languages" label ABOVE the slider row.
- Landing/features section: strip emoji prefixes; add hover state with highlighted border (using existing accent tokens).
- Rename "Frequently Asked Questions" → "Your questions, answered".

## 3. Dynamic legal letter template

- Rewrite the PDF (`jsPDF`) + DOCX generation in `Wizard.tsx` to compile from state fields:
  `senderName, senderPhone, senderAddress, opposingPartyName, opposingPartyAddress, caseTitle, caseDescription, currentSelectedLegalAct, currentDate`.
- Layout: sender block top-left, right-aligned date, "To," recipient block, SUBJECT line, salutation, three body paragraphs referencing `currentSelectedLegalAct`, closing + signature.
- PDF: distinct `doc.text()` blocks with computed y-positions and proper wrapping.
- DOCX: styled `Paragraph` objects with spacing via the `docx` npm package (already installed).
- The legal act string keeps coming from the existing AI `/api/generate` (or the problem's rights) — we reference it inside the template, not dump the raw text as the whole body.

## 4. Bhashini secure proxy

- `/api/tts` already proxies through the server using `process.env.BHASHINI_API_KEY`. I'll add `BHASHINI_API_KEY` + `BHASHINI_USER_ID` as secrets via `add_secret` so the user pastes them once and they stay hidden. Same pattern for a new `/api/bhashini-translate` fallback route (optional gold-standard).

## 5. "Email the authority" option

- On the final step, add an "Email this to the authority" button that opens `mailto:<authority>?subject=<subject>&body=<letterText>`. Because we don't have authority email addresses in `wizard-data.ts`, the button opens a small dialog letting the user type/paste the recipient email, or picks a pre-known one when we have it (I'll add an optional `authorityEmail` field to select high-traffic problems like NCH, RTI, cybercrime).

## Technical notes

- Bundle size: `translations.json` for 22 langs × ~2500 English strings ≈ 3-5 MB gzipped down significantly. Acceptable, and it's split as a JSON asset (`import ... from '@/data/translations.json'` — lazy-loadable if needed).
- Script uses batched chunks of 15, retries per item on failure — same logic as `/api/translate`. Progress logged per language.
- I will NOT run the AI translation script automatically — it costs credits and takes minutes. I'll wire everything up and give you a single `bun run` command to execute when you're ready.

## Order of operations

1. Extract translate-core, add offline JSON loader + fallback (empty JSON initially).
2. Add build script.
3. UI polish (slider label, emoji removal, hover borders, FAQ rename).
4. Rewrite PDF/DOCX generation with dynamic template.
5. Add mailto button.
6. Prompt user to add Bhashini secrets + run the translation script.

Approve and I'll execute steps 1-5 immediately, then hand you the two remaining manual actions.
