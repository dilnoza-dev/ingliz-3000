# Funksiyalar — feature behaviour

## Learning stages (unchanged core)

- **Soʻzlar:** intro list (word, IPA, POS, speaker) → quiz of 40 questions (2 rounds; en→uz, uz→en, listening), wrong answers come back 4 questions later. `finishQuiz` sets Leitner boxes (missed → due today, others tomorrow), best score, advances `state.cur`, and creates the lesson homework.
- **Takrorlash:** due words (box ≥ 1, due ≤ today), box +1 on first-try correct, back to box 1 when wrong.
- **Gaplar:** tiles (beginner: no extra tiles; intermediate: 2 distractors).
- **Tarjima:** both directions; rule-based diff; Claude explanation on claude.ai.
- **Talaffuz:** dictation capability on claude.ai or Web Speech in Android Chrome; tokens compared with `align`.
- Live counter in tests: `liveScore(right, wrong)` → ✓ n ✗ n and running %.
- Instructions (`howTo`) are a one-line `<details class="howto">`, closed by default; open/closed is remembered in `howOpen` for the session (re-renders keep it).

## Ustoz bilan dars (teacher-led lesson)

Steps built by `buildTeach(li)`: salom (plan + "methods" list) → isinish (5 recall questions from due words / previous lesson; skipped in lesson 1) → 4 × [tanish 5 words (audio, IPA, tips, example) + tekshir 5 questions] → grammatika (topic of `floor(li/5)`, 2 questions) → tinglash (4 sentences) → boʻsh joy (5 cloze) → gap tuzish (2) → tarjima (1 typed) → gapirish (2, mic or "Aytdim") → yakun (score, tallies, homework, next lesson). Teacher speech bubbles explain each method (PPP, retrieval practice, spaced repetition, Krashen input, Paul Nation's four strands, shadowing). `finishTeach` saves `state.teach[li]`, updates boxes, advances `cur`, creates homework. With Claude: "Ustozdan soʻrash" explains a word or grammar topic.

## Uy vazifalari + tekshiruvchi agent

Homework object: `{ id, title, src: 'dars'|'ozim'|'qabul', lesson, created, due, note, tasks, sub }`. Task types: `dict` (listen & write), `uz2en`, `en2uz`, `gap` (`text` with one `___`, `ans`), `choice` (`q`, `opts`, `c`), `write` (`words`, `min`, `note`).

- Lesson homework (`makeLessonHw(li)`): 2 dict, 2 uz2en, 1 en2uz, 2 gap, 1 write (3 lesson words ≥ 3 letters); due tomorrow; one per lesson.
- "Vazifa joylash": form for all 6 types or "Shu dars soʻzlaridan 8 ta topshiriq"; saved as `src: 'ozim'`; share link `https://dilnoza-dev.github.io/ingliz-3000/#vazifa=<base64url JSON>`. Importing validates and trims everything (`cleanTasks`) — treat link content as untrusted.
- Checking agent (`submitHw`): shows its steps; rule-based `checkTask` (LCS diff ≥ 92 % ✓, ≥ 60 % ½; same words wrong order; missing/extra words; articles; `grammarHints` patterns like "he are", "a apple", "didn't went"; gap word forms via `lemma`; free sentence: required word used, length, English-ness, capital + full stop). On claude.ai, `aiReview` asks Claude to re-score open answers (accepts other correct translations, gives corrected version + Uzbek note).
- Result `sub = { answers, res: [{score, v, msgs, expected, ai}], score, day, ai, tries }`; counts into `days` (and the rating); "Qayta bajarish" keeps answers; "Natijani ulashish" shares a text summary (navigator.share / clipboard).
- Be honest with the user: the phone app has no AI; only claude.ai adds Claude's review.

## Oʻzlashtirish reytingi + tarix

`ratingData()`: accuracy over the last 14 days (`days.c / days.a`) × 0.6 + word strength (average Leitner box / 5 of learned words) × 0.4. Levels: ≥ 85 "★ Aʼlo", ≥ 70 "Yaxshi", ≥ 50 "Oʻrtacha", else "Koʻproq mashq kerak". Home card shows the meter, both parts and a 7-day bar chart with tooltips. `snapRating()` (called by `touch()`) stores today's value in `state.hist`; the history card draws an SVG line chart (7 / 30 days / all, tooltip, weekly change, best day, table). Past days cannot be reconstructed — history starts when the feature shipped.

## Sozlamalar

Separate page behind the ⚙️ button: Darajam (beginner/intermediate), Ovoz (Claude-voice choice only shown when Claude is available), Holat chips + sync note, credits/licences.

## PWA behaviour (`manba/ilova.js` → `sw.js`)

- Core files network-first with `cache: 'no-cache'` (GitHub Pages sends max-age=600); audio cache-first, max 16 files; fonts stale-while-revalidate.
- Update flow: page calls `reg.update()` whenever it becomes visible and every 30 min; on `controllerchange` it reloads immediately on Bosh, elsewhere shows "⟳ Yangi versiya tayyor · Yangilash". First install never reloads.
- The version hash includes the page, data, icons and `ilova.js` itself, so any change produces a new service worker.
- Install button appears on `beforeinstallprompt` (Android Chrome); iPhone uses Share → "Bosh ekranga qoʻshish".

## Performance notes

Phone lag was fixed by: precomputed per-lesson sentence counts, focus-bar caching, smaller audio files (2 lessons each), decoding at 22 050 Hz with an LRU of 4 buffers, 16-file offline audio cache. Keep new features within this budget (no per-tap work over all words/sentences, no large DOM per render).
