# Tarix — changelog (append new entries at the bottom)

Format: `YYYY-MM-DD · commit · what changed — why / user request`.

- 2026-11 · early · App created: 3000 words (A1–B1, 150 lessons), 4-option word test, sentence building, translation, pronunciation, beginner mode; Uzbek UI. Moved from about-me to dilnoza-dev/ingliz-3000.
- 2026-11 · early · Recorded audio (Piper) + IPA for every word, speakers everywhere — the Claude mobile app has no speech synthesis.
- 2026-11 · early · ≥ 500 → 2375 lesson sentences, en→uz direction as its own stage, back button, working "Tekshirish" with guidance.
- 2026-11 · 37956f0 · Installable PWA on GitHub Pages; dark modern icon ("3000" + "B2").
- 2026-11-26 · 04ad829, bb45b76 · +1000 B2 words (lessons 151–200, 772 sentences), "3000 B2" name, speed fixes, phone-storage limit (16 audio files). Work split between two agents.
- 2026-11-26 · 7cf8f91 · Renamed to "4000 B2", icon redrawn.
- 2026-11-27 · 9a06da1 · Ustoz bilan dars (teacher-led lesson for every lesson) + 40-topic grammar syllabus with recorded examples.
- 2026-11-27 · 3ddd0d5 · Premium purple/sky design system (user's palette).
- 2026-11-27 · 1113838 · Switched to the icon-coloured always-dark design (user's choice among 3 samples).
- 2026-11-27 · 06755c0 · ✓/✗ counters in tests.
- 2026-11-27 · db07385 · Mastery rating in percent (60 % accuracy, 40 % word strength) + 7-day chart.
- 2026-11-27 · c6f970e · Rating history (saved daily, line chart, table).
- 2026-11-27 · a19bbcf, 9043a85 · Voice changed to public-domain LJ Speech (Piper `en_US-ljspeech-high`) so the app can be shared/sold; licences listed in README and settings.
- 2026-11-27 · 4ddda63 · Settings moved behind a ⚙️ button in the header.
- 2026-11-27 · 007a649 · Uy vazifalari: lesson homework, "Vazifa joylash" with share links, automatic checking agent (+ Claude review on claude.ai).
- 2026-11-28 · fd5ac5d · How-to instructions collapsed to one line.
- 2026-11-28 · c94cc10 · App picks up new versions when reopened (no-cache fetch, update check on foreground, auto-reload / "Yangilash" button).
- 2026-12-02 · 220b2de · Project knowledge saved as the `ingliz-ilova` skill.
- 2026-12-02 · 2c69587 · `til-platforma` skill: all content (4000 words, 3388 sentences, grammar — sources and built JSON), methodology, app template, export/statistics/bootstrap scripts, full request history. Both skills packaged as one plugin (`.claude/.claude-plugin/plugin.json`, marketplace `.claude-plugin/marketplace.json` named `dilnoza-til`).
- 2026-12-14 · (this commit) · All audio regenerated with the clearer Kristin voice (LibriVox, public domain): the user said every recording was too fast and unclear. Words said as "word." with a length guard against babble, sentences slower (1.2 / slow 1.5). Recogniser check: words 61 % → ≈85 %, sentence errors 6.4 % → 2.3 %. New script `scripts/ovoz-aniqlik.py`.
