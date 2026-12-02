# Maʼlumotlar — words, lessons, sentences, grammar

## Sources (`manba/`)

| File | Format | Notes |
|---|---|---|
| `sozlar-1.txt … sozlar-6.txt` | `en\|uz\|pos` | A1–B1. `build.js` takes the first 3000 unique (case-insensitive, except "May"). |
| `b2-sozlar-1.txt`, `b2-sozlar-2.txt` | same | B2 words 3001–4000, ordered most-frequent first (picked with `wordfreq` from a larger pool, duplicates of the first 3000 removed). |
| `talaffuz.txt` | `en\|/ipa/` | written by `ovoz.py` (CMU dict → IPA); `build.js` appends it as the 4th field. |
| `gaplar.txt` | `en\|uz` | 241 general sentences, easiest first (lesson 0). |
| `dars-gaplari-01.txt … -20.txt` | `lesson\|en\|uz` | 3147 lesson sentences, 10 lessons per file, 11–20 per lesson. Lesson numbers are 1-based. |
| `grammatika.json` | JSON | 40 topics; topic `k` covers lessons `5k+1 … 5k+5`. |

POS codes: `n` ot, `v` feʼl, `a` sifat, `d` ravish, `p` olmosh, `r` predlog, `c` bogʻlovchi, `x` boshqa.

Uzbek text in sources is written with plain `'` (`o'`, `g'`, `ta'lim`); `build.js` converts (`oʻ gʻ` → U+02BB, other `'` → U+02BC). Use `’` (U+2019) for English contractions inside Uzbek text.

Levels: A1 lessons 1–50, A2 51–100, B1 101–150, B2 151–200 (`LEVELS` in sahifa.html; `levelOf(i)` uses 1000 words per level).

## Build and validate

```bash
node manba/build.js     # → words.json, sentences.json, grammatika.json (validates grammar topics)
node manba/tekshir.js   # validates lesson sentences
node manba/ilova.js     # → index.html, sw.js (always last)
```

`tekshir.js` rules (fix every reported line before shipping):
- format `lesson|en|uz`, lesson within 1 … words/20;
- no duplicate English sentence (also against `gaplar.txt`);
- every sentence must contain at least one word of **its own** lesson, as seen by `analyze()` (so inflected forms must lemmatise; add irregular forms to `IRR` in sahifa.html if needed);
- at least 10 sentences per lesson.

Gotchas seen before:
- Adding new words can steal a lemma from an older lesson (e.g. B2 "misleading" took over the A2 sentence that used "mislead") — rerun `tekshir.js` after adding words and reword the old sentence.
- Words like "building", "married", "stole", "leaves" collide with other entries; reword or extend `IRR`.

## Writing sentences

Short, natural, everyday sentences (family, food, study, work, Uzbekistan, travel); beginner-friendly even for B2 words; accurate natural Uzbek. Aim for ~11–17 per lesson, use as many of the lesson's 20 words as possible, avoid violent or sensitive topics.

## Grammar syllabus (`manba/grammatika.json`)

Each topic: `{ t: title, d: Uzbek explanation, f: formula, ex: [[en, uz] ×3], q: [[sentence with ___, [3 options], correctIndex, Uzbek why] ×4] }`. `build.js` checks: 3 examples, 4 questions, exactly one `___`, 3 options, valid index. The Ustoz lesson shows the topic of `floor(li/5)` and asks questions `(2·pos) % 4` and `(2·pos+1) % 4` where `pos = li % 5`. The spoken form of a question (`gSpoken` in sahifa.html, `gram_spoken` in ovoz.py — keep identical) fills the blank, drops text in parentheses and anything before `→`.

## Adding content — checklist

1. Edit the source file(s).
2. New English text needs audio and IPA: see `ovoz.md` (`--faqat-ipa` for IPA only, `--faqat-qoshimcha` for grammar/guide texts, full run for words/sentences).
3. `build.js` → `tekshir.js` → `ilova.js` → tests → commit → publish (both places; new/changed data files must be included in the artifact publish).
4. Update counts in README and in `references/tarix.md`.
