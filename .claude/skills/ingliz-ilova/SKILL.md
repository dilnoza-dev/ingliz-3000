---
name: ingliz-ilova
description: Maintain and extend the "4000 B2" English-learning app for Uzbek speakers (repo dilnoza-dev/ingliz-3000) — an installable PWA on GitHub Pages plus a private claude.ai artifact. Use this skill whenever the user asks to change, fix, add, test, redesign or publish anything in this app — words, lessons, sentences, grammar, audio/voice, the Ustoz (teacher) lesson, homework (uy vazifa) and its checking agent, tests and counters, mastery rating and its history, colours/design/icon, settings, phone updates, sharing — or mentions ingliz-3000, "4000 B2", dilnoza-dev.github.io/ingliz-3000 or the artifact W8NYMAPiM7G5fAvxxMTJ34. The user usually writes casual Uzbek ("ilovada …ni o'zgartir", "darsga qo'sh", "test qismi", "dizaynini …", "o'zgarmabti"); use the skill even when the app is not named.
---

# 4000 B2 — ingliz tili ilovasi

A single-page vanilla-JS app that teaches 4000 English words (A1–B2, 200 lessons of 20 words) to Uzbek speakers: word tests with 4 options, sentence building, translation both ways, pronunciation with the microphone, a teacher-led "Ustoz" lesson, homework with an automatic checker, and a mastery rating with history. Everything (UI, explanations, messages) is in Uzbek (Latin script); the learning content is English.

It ships twice from one source file:
- **Phone app (PWA):** https://dilnoza-dev.github.io/ingliz-3000/ — GitHub Pages from `main` / root. The user has it installed on an Android phone.
- **Claude artifact:** https://claude.ai/artifact/W8NYMAPiM7G5fAvxxMTJ34 — private to the user; here Claude features work (Claude explanations, homework AI review, Claude voice, progress sync).

## Golden rules

1. **Edit sources, then build.** The source of truth is `manba/sahifa.html` (page) and the text files in `manba/`. `index.html`, `sw.js`, `words.json`, `sentences.json`, `grammatika.json` are generated — never hand-edit them. After any change run the relevant build steps (below) so the phone app and the artifact stay identical.
2. **Don't break progress.** The saved-state key is `ingliz3000:v1` (localStorage, and the claude.ai db doc `data/users/<uid>/progress`). Keep it, and when adding state add a default in `DEF()` and a guard in `normalizeState()`. Renaming the app or redesigning never touches this.
3. **Test like the user.** Serve the repo locally and drive it with Playwright at 390×844 (the user's phone width). Run the regression script after every change and look at screenshots — layout problems at phone width are the most common bug. The live site host is not reachable from the container (the user declined to allow it), so always test locally.
4. **Ship to both places.** Commit + push to `main` (Pages redeploys in ~30 s), then republish the artifact from `manba/sahifa.html`. See `references/joylash.md`.
5. **Talk to the user in plain Uzbek.** They read on a phone and prefer plain, non-technical Uzbek. Say what changed, what they should do on their phone, and show screenshots. See `references/foydalanuvchi.md`.

## Typical change workflow

```bash
cd /home/user/ingliz-3000            # repo root (the clone may live elsewhere; use the repo root)
# 1. edit manba/sahifa.html and/or manba/*.txt|json
node manba/build.js                  # only if words / sentences / grammar sources changed
node manba/tekshir.js                # only if lesson sentences changed — must print "Muammo yoʻq."
node manba/ilova.js                  # ALWAYS: rebuilds index.html + sw.js (new version hash)
bash .claude/skills/ingliz-ilova/scripts/serve.sh 8765
node .claude/skills/ingliz-ilova/scripts/sinov-bosqich.js     # regression: 5 stages × lessons 1, 151, 200
node .claude/skills/ingliz-ilova/scripts/ekranlar.js /tmp/out # phone-size screenshots to inspect / send
git add -A && git commit -m "…" && git push origin main
# then: Artifact publish file_path=manba/sahifa.html url=https://claude.ai/artifact/W8NYMAPiM7G5fAvxxMTJ34
```

Playwright and Chromium are preinstalled in cloud sessions (`require('playwright')`). Write long patch scripts to files (Write tool) instead of heredocs with `$$(`, which a safety check blocks.

## Where things live (short map)

| Need | Look at |
|---|---|
| Page structure, views, state, key functions | `references/tuzilma.md` |
| Words, lessons, sentences, grammar syllabus, build & validation | `references/malumotlar.md` |
| Audio, voice model, IPA, regenerating sound | `references/ovoz.md` |
| Colours, tokens, components, icon, design history | `references/dizayn.md` |
| Ustoz lesson, homework + checking agent, rating, counters, settings, PWA updates | `references/funksiyalar.md` |
| Publishing to Pages and the artifact, phone update behaviour | `references/joylash.md` |
| How this user works and how to reply | `references/foydalanuvchi.md` |
| What was built, when, and why (changelog) | `references/tarix.md` |

Read only the file(s) the task needs.

## Test scripts (`scripts/`)

All take the app URL from `APP_URL` (default `http://127.0.0.1:8765/index.html`) and find the repo from their own location.

- `serve.sh [port]` — start a static server for the repo root (idempotent).
- `sinov-bosqich.js` — walks Soʻzlar (4 options, IPA, speakers), Gaplar (tiles), Tarjima both ways, Talaffuz for lessons 1, 151, 200; checks the right audio files load; prints `"xatolar":"yoʻq"` when clean.
- `ekranlar.js <outdir> [light|dark]` — screenshots of Bosh, Ustoz, Vazifa, Soʻzlar test, Gaplar, Talaffuz, Sozlamalar at 390 px (deviceScaleFactor 2) — use them to check layout and to show the user.
- `vazifa-sinov.js` — homework end to end: lesson homework, checking agent verdicts, "Vazifa joylash", share link import in a fresh browser.
- `yangilanish-sinov.js` — PWA update: an installed copy picks up a new version when it returns to the foreground.

Clicking text in Playwright: prefer `button:text-is("Tekshirish")` — bare `text=` can hit an instruction sentence that quotes the button name.

## Conventions worth knowing

- **Uzbek apostrophes.** Source text files use plain `'`; `build.js` turns `oʻ gʻ` into `ʻ` and other apostrophes into `ʼ`. In JS strings inside `sahifa.html` write the final characters (`oʻ`, `gʻ`, `ʼ`). English contractions inside Uzbek text use `’` (U+2019) so the converter leaves them alone.
- **Glyphs.** The fonts (Unbounded, Manrope) lack some symbols — `◐` rendered as `‹`. Use ✓ ✗ ½ ★ ↑ ↓ ⟳ which are known to render; check screenshots after adding any new symbol.
- **Lesson index.** In code lessons are 0-based (`li`), in data and UI 1-based (`li + 1`). Words of lesson `li` are `W[li*20 … li*20+19]`.
- **Escaping.** Build DOM with the `h()` helper (uses `textContent`), never `innerHTML` with data — homework links carry other people's text.
- **Performance.** Re-renders happen on every tap; keep renders cheap (no scans of all 3388 sentences per tap — precompute, as `LESSON_COUNT` does).

## Extending this skill

The user wants to keep adding to this skill. When a task teaches something reusable (a new feature, a decision, a preference, a pitfall), update the matching reference file and append a line to `references/tarix.md`, then commit the skill together with the code change. Keep SKILL.md short; put detail in `references/`.
