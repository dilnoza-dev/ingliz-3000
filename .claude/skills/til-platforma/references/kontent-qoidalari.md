# Kontent qoidalari — how the content was made and checked

## Word lists

- Format `target|uzbek|pos` (pos: n v a d p r c x). One meaning per line; when a word has two common meanings give both in the Uzbek field separated by `;` (e.g. `cabinet|vazirlar mahkamasi; shkafcha|n`) or a short gloss in parentheses.
- A1–B1 (3000): the most useful everyday words, grouped so early lessons are concrete and frequent (greetings, family, food, numbers, body, home…), later lessons more abstract.
- B2 (1000): candidates written by hand (~1480 B2 words A–Z), duplicates of the first 3000 removed, then ranked by corpus frequency (`wordfreq` zipf) and the top 1000 kept, most frequent first; a few unpleasant words excluded on purpose.
- Duplicates are removed case-insensitively at build time (except "May").
- Translation quality: natural Uzbek a learner would say; verbs in the "-moq" infinitive; check homonyms (e.g. `dozen` = oʻn ikkita, not oʻnta).

## Sentences

- Short (beginner: 3–8 words; B2: up to ~12), natural, everyday topics (family, food, study, work, travel, Uzbekistan); avoid violence and sensitive topics.
- Every lesson sentence must contain at least one word of its own lesson (checked with the app's own lemmatiser), use as many different lesson words as possible across the lesson, and be unique across the whole course.
- 11–20 sentences per lesson (minimum 10). General sentences are ordered easiest first.
- Uzbek translations: natural, not word-for-word; keep proper nouns (Toshkent, Samarqand, Amir Temur, Registon).
- When a newly added word "steals" the lemma of an older sentence (e.g. B2 "misleading" vs A2 "mislead"), reword the older sentence.

## Uzbek orthography

Sources use plain `'`; the build turns `oʻ gʻ` into U+02BB and other apostrophes (`taʼlim`, `eʼlon`) into U+02BC. English contractions inside Uzbek text use `’` (U+2019). Don't mix Cyrillic.

## Pronunciation (IPA)

From the CMU Pronouncing Dictionary (US), ARPAbet → IPA with stress marks at syllable onsets; secondary stress only before the primary. Overrides for heteronyms (live, read, record, conduct (v), …) and words missing from CMU. For a new language, use a dictionary or a phonemizer with a clear licence and keep the same `word|/ipa/` file.

## Grammar syllabus (`grammatika.json`)

```json
{ "t": "title (Uzbek)", "d": "explanation (Uzbek, 2–4 sentences, compare with Uzbek)", "f": "formula",
  "ex": [["English example", "Uzbek"], …3],
  "q": [["sentence with ___", ["opt1", "opt2", "opt3"], correctIndex, "why (Uzbek)"], …4] }
```
Exactly one `___` per question, one unambiguous answer (check that no other option is also correct, e.g. "already"/"yet"), optional hint in parentheses (`___ (mening)`), reported-speech questions may use `«…» → …`.

## Validation (run before shipping)

`node manba/build.js` (also validates grammar) and `node manba/tekshir.js` (format, lesson range, uniqueness, own-lesson word, ≥ 10 per lesson). Both must be clean.
