# Shablon — app template (code of the 4000 B2 app)

Copy of the working app (as of the skill's creation) to start a new course. Use `../scripts/yangi-loyiha.sh` rather than copying by hand.

```
manba/sahifa.html   the whole app (styles, markup, script) — also the claude.ai artifact page
manba/build.js      text sources → words.json, sentences.json, grammatika.json
manba/tekshir.js    validates lesson sentences
manba/ilova.js      sahifa.html → index.html + sw.js (PWA)
manba/ovoz.py       audio (Piper TTS) + IPA (CMU)
manba/ikonka.py     app icon
manifest.webmanifest, icons/, .nojekyll
```

Project layout it expects (same as github.com/dilnoza-dev/ingliz-3000):

```
<project>/
  manba/   sahifa.html build.js tekshir.js ilova.js ovoz.py ikonka.py + content sources (*.txt, grammatika.json)
  audio/index.json (+ mp3 after ovoz.py)   words.json sentences.json grammatika.json   (generated)
  index.html sw.js (generated)   manifest.webmanifest   icons/   .nojekyll
```

What must change for a new app/language: see `../references/yangi-til.md` (name, storage key `ingliz3000:v1`, cache prefix `ingliz3000-`, site URL `SITE_URL` used in homework share links, locale codes, tokeniser/lemmatiser, sound tips, grammar hints, Claude prompts, voice model).

When the live app changes a lot, refresh this copy from the repo (`manba/*` and `manifest.webmanifest`, `icons/`) and note it in `../references/mehnat-tarixi.md`.
