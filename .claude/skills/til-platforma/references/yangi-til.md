# Yangi til — a new language course from the template

Goal: the same app and method for another language (e.g. Russian, Korean, Turkish, Arabic, German for Uzbek speakers), reusing everything that is language-independent.

## 1. Plan with the owner

Ask (briefly, in Uzbek): which language, which levels, how many words, app name, whether to start from the English word list's meanings (translate the 4000 concepts) or from a frequency list of the new language. Show a small sample (one lesson: 20 words + 10 sentences) before producing everything.

## 2. Bootstrap

```bash
bash ${CLAUDE_SKILL_DIR:-.claude/skills/til-platforma}/scripts/yangi-loyiha.sh <new-folder> [ishlar/<pack>]
```
This copies `shablon/` (app code, icons, manifest) and a content pack into a new folder with the app's layout (`manba/` + generated files), writes an empty `audio/index.json`, and runs the build so the app opens immediately. Without a pack argument it uses the English pack as a working example.

## 3. Replace the content

Write the new language's `sozlar-*.txt`, `dars-gaplari-*.txt`, `gaplar.txt`, `grammatika.json`, `talaffuz.txt` in the same formats (see `kontent-qoidalari.md`), keeping 20 words per lesson. Save the finished pack also as `ishlar/<new>/` in this skill.

## 4. Language-specific code (search in `manba/sahifa.html`)

| What | Where / name | English version does |
|---|---|---|
| App name, title, brand, storage key | `<title>`, `.brand`, `LSKEY = 'ingliz3000:v1'`, manifest, `ilova.js` meta, cache names `ingliz3000-` in `ilova.js` | must be unique per app, or progress mixes between apps |
| Tokenising / comparing | `toks()`, `CONTR` (contractions), `num2w` | English-specific; adapt for the new script (Cyrillic, Hangul, Arabic) |
| Lemmatising | `lemma()`, `IRR` | English suffix rules + irregular verbs; write rules for the new language or match whole words |
| Speech | `speakSynth` `lang: 'en-US'`, Web Speech `r.lang = 'en-US'`, Claude TTS `language: 'en'`, dictation `language: 'en'` | change locale |
| Sound guide & tips | `SOUNDS`, `sayTips()` (IPA-based tips for Uzbek speakers) | rewrite for the new language's difficult sounds |
| Grammar hints in the homework agent | `grammarHints()` | English patterns (he are, a apple…) — write new ones |
| Claude prompts | `askClaude` prompt texts (Ustoz, homework review, sentence generation) | say "English" — change language name |
| Right-to-left scripts | CSS `direction`, tile order | add `dir="rtl"` for Arabic/Persian text elements |
| Fonts | Google Fonts link | make sure the font covers the script (e.g. Noto Sans KR / Arabic) |

Keep the Uzbek UI texts; they are shared.

## 5. Audio and licences

`ovoz.py` uses Piper TTS. Pick a Piper voice for the language whose MODEL_CARD dataset licence allows sharing/commercial use (public domain, CC0, CC BY with attribution) — check the card at `https://huggingface.co/rhasspy/piper-voices/tree/main/<lang>/…`. Set `MODEL` / `MODEL_URL`, adjust `VOICE_OVERRIDE`, and replace the CMU/IPA part for non-English languages. Record the voice and its licence in README and in the app settings credits.

## 6. Icon, design, publishing

`manba/ikonka.py` (`NUMBER`, `LABEL`), keep the design system (see `dizayn.md`) or let the owner choose from samples. Publish like the English app (new GitHub repo + Pages, optional claude.ai artifact) — see the `ingliz-ilova` skill's `references/joylash.md`.

## 7. Record it

Add `ishlar/<new>/haqida.md`, a row in `ishlar/README.md`, and an entry in `mehnat-tarixi.md`.
