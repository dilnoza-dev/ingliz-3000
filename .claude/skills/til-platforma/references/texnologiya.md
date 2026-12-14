# Texnologiya — how the app is built

- **One file app:** `manba/sahifa.html` = styles + markup + one vanilla-JS IIFE (no framework, no bundler). It is published as-is as a claude.ai artifact and wrapped by `manba/ilova.js` into `index.html` for the PWA.
- **Data:** `words.json`, `sentences.json`, `grammatika.json`, `audio/index.json` fetched at start; built from text sources by `manba/build.js`; lesson sentences validated by `manba/tekshir.js` (it reuses the app's own `lemma`/`analyze` code from sahifa.html).
- **Audio:** `manba/ovoz.py` — Piper TTS (`en_US-kristin-medium`, public domain LibriVox data, MIT model; words said as "word." at length_scale 1.15 with a guard that re-synthesises clips that run too long, sentences 1.2, slow 1.5; clarity checked with a speech recogniser — see ingliz-ilova references/ovoz.md) renders every word (40 per mp3), every sentence (normal + slow, 2 lessons per mp3) and extra texts; `audio/index.json` maps text → [file, start, duration]; the page plays slices with Web Audio (22 050 Hz, 4 decoded files max). Flags: `--faqat-ipa`, `--faqat-qoshimcha`, `--sozlarni-qoldir`. Full run ≈ 60 min. Needs `ffmpeg`, `piper-tts`, `cmudict`.
- **Icon:** `manba/ikonka.py` (Pillow + Unbounded font) → `icons/`.
- **PWA:** `manifest.webmanifest`, `sw.js` (core files network-first with `cache: no-cache`; audio cache-first, max 16 files; update check when the app returns to the foreground; reload on the home page or a "Yangilash" button). Installed from Chrome's install prompt or "Add to Home screen".
- **Claude features (artifact only):** `window.claude.use('sample' | 'tts' | 'dictation' | 'db' | 'user')` — Claude explanations and homework review, Claude voice, dictation, progress sync per user. The PWA works fully without them (rule-based checks, recorded audio).
- **State:** localStorage `ingliz3000:v1` (+ claude.ai db); words' Leitner boxes, lesson scores, daily stats, rating history, homework.
- **Testing:** Playwright + Chromium at 390×844; regression and feature scripts live in the `ingliz-ilova` skill (`scripts/`). Always test locally (the Pages host is not reachable from the cloud container).
- **Publishing:** push to GitHub `main` → Pages; republish the artifact from `manba/sahifa.html` (+ changed data/audio, ≤ 255 files and ≤ 64 MB per publish).

Details per area: `ingliz-ilova` skill → `references/tuzilma.md`, `malumotlar.md`, `ovoz.md`, `funksiyalar.md`, `joylash.md`.
