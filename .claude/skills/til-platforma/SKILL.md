---
name: til-platforma
description: The owner's language-learning platform — every piece of work done so far, kept in one place and reusable. Contains the complete English-for-Uzbek-speakers course (4000 words A1–B2 with translations and IPA, 200 lessons, 3388 example sentences, a 40-topic grammar syllabus), the teaching methodology (teacher-led "Ustoz" lesson, spaced repetition, homework with an automatic checking agent, mastery rating), a ready app template (installable PWA + claude.ai artifact) with build, validation, audio and icon scripts, and the full history of the owner's requests and decisions. Use this skill whenever the user wants to start a new language course or app (any language, e.g. Russian, Korean, Arabic, Turkish for Uzbek speakers), reuse or export the 4000 words / sentences / grammar (Anki, Excel/CSV, printable lists, tests, books), create lessons, tests or homework, asks about the teaching method, or says "til platforma", "platformaga qoʻsh", "skilga qoʻsh", "ishlarimni joyla" — and whenever new work should be added to the platform. For day-to-day changes to the existing "4000 B2" app itself, the ingliz-ilova skill has the details.
---

# Til platforma — the owner's language-learning platform

This skill is the owner's archive and toolkit. It is meant to grow: every new course, language or tool they build gets added here, so nothing they worked on is lost. Treat everything under `ishlar/` as the owner's work — preserve it, never trim or "clean up" content without being asked.

## What is inside

```
ishlar/                      the owner's works (one folder per work) — the registry is ishlar/README.md
  ingliz-4000/               English for Uzbek speakers, "4000 B2" app (first work)
    haqida.md                what it is, numbers, links, decisions
    manba/                   human-made sources: words, lesson sentences, general sentences, grammar, IPA
    tayyor/                  built JSON (words.json, sentences.json, grammatika.json) ready to use
  _shablon.md                template for describing a new work
shablon/                     app template (the 4000 B2 app's code) to start a new course from
  manba/                     sahifa.html (the app), build.js, tekshir.js, ilova.js, ovoz.py, ikonka.py
  icons/ manifest.webmanifest .nojekyll
  README.md                  what to change for a new language / course
references/
  metodika.md                teaching method: lesson flow, spaced repetition, Ustoz steps, homework agent, rating
  kontent-qoidalari.md       how words, sentences, translations and grammar were written and checked
  yangi-til.md               step by step: a new language course from the template
  texnologiya.md             app architecture, build pipeline, audio, PWA, publishing (short; details in ingliz-ilova)
  dizayn.md                  design system and UX lessons
  mehnat-tarixi.md           full history of the owner's requests and what was built — append to it
scripts/
  yangi-loyiha.sh            create a new project folder from shablon/ + a content pack, and build it
  statistika.js              statistics of a content pack (words per level, sentences per lesson, coverage)
  eksport.js                 export a pack to CSV/TSV (Excel, Anki) or a printable Markdown word list
```

## Common tasks

- **Reuse the English course** (lists, tests, books, flashcards): read `ishlar/ingliz-4000/haqida.md`, use `tayyor/*.json` (or `manba/` sources), and `scripts/eksport.js` for files. Words are `[en, uz, pos, "/ipa/"]`; lesson `k` (1-based) = words `20(k-1) … 20k-1`; sentences `[en, uz, lesson]` with lesson 0 = general.
- **Start a new language course or app:** follow `references/yangi-til.md`; bootstrap with `scripts/yangi-loyiha.sh`, then replace the content pack and the language-specific parts listed in `shablon/README.md`.
- **Answer "how should we teach X":** `references/metodika.md` holds the method the owner approved (PPP, retrieval practice, spaced repetition, small chunks, comprehensible input, Paul Nation's four strands, shadowing).
- **Change the live 4000 B2 app:** use the `ingliz-ilova` skill (it lives in the app's repo). If the change is a new piece of work worth keeping, also record it here.

## Adding new work (the owner will keep adding)

1. Create `ishlar/<qisqa-nom>/` and fill `haqida.md` from `ishlar/_shablon.md` (what, for whom, status, numbers, links, decisions).
2. Put the human-made material in it (sources first, built files second). Keep the owner's original wording; fix only clear errors and note the fix.
3. Add a row to `ishlar/README.md` and an entry to `references/mehnat-tarixi.md` (date, request in the owner's words, what was done).
4. If the work brings a reusable method, script or design rule, put it in `references/` or `scripts/` too, so the next course can use it.
5. Run `node scripts/statistika.js ishlar/<qisqa-nom>` when it is a content pack, then commit (the skill lives in the repo `dilnoza-dev/ingliz-3000`, which is public — keep personal data out).
6. This skill and `ingliz-ilova` are also shipped as the plugin `til-platforma` (plugin root `.claude/`, manifest `.claude/.claude-plugin/plugin.json`; marketplace `dilnoza-til` in `.claude-plugin/marketplace.json`). After a change worth shipping, raise `version` in both files (1.0.0 → 1.1.0 for new work, 1.0.1 for fixes), run `claude plugin validate ./` from the repo root, then push. A new skill for the platform goes in `.claude/skills/<name>/` and joins the plugin automatically. Installed copies update with `/plugin marketplace update dilnoza-til`.

## Working with the owner

Reply in plain Uzbek (Latin), short lists, no jargon; show results (screenshots, sample files). For design or big changes they like to see samples first. They value that their effort is preserved and credited — mention what was saved and where.
