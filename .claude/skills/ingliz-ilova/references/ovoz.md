# Ovoz — audio and pronunciation

## Voice and licence

- Engine: **Piper TTS** (MIT). Voice model: **`en_US-ljspeech-high`** (rhasspy/piper-voices, MIT), trained on **LJ Speech** — public domain. The user chose this so the app can be shared or sold freely; do not switch to a voice with a non-commercial dataset (the earlier `en_US-lessac-medium` was dropped for that reason — its Blizzard 2013 licence could not be confirmed).
- IPA comes from the **CMU Pronouncing Dictionary** (`cmudict` Python package), converted to IPA in `ovoz.py` (`arpa_to_ipa`, stress marks placed at syllable onsets, secondary stress only before the primary).
- Credits are shown in Sozlamalar → "Mualliflik va litsenziyalar" and in README.

## Setup (fresh session)

```bash
cd <repo>
python3 -m venv .venv && .venv/bin/pip install piper-tts cmudict   # .venv is git-ignored
which ffmpeg || sudo apt-get install -y ffmpeg
# model files download automatically to .venv/voices from huggingface.co on first run
```

## Commands

```bash
.venv/bin/python manba/ovoz.py --faqat-ipa          # only manba/talaffuz.txt (seconds)
.venv/bin/python manba/ovoz.py --faqat-qoshimcha    # only x*.mp3: rules, guide words, grammar examples & questions (~3 min)
.venv/bin/python manba/ovoz.py --sozlarni-qoldir    # everything except word audio
.venv/bin/python manba/ovoz.py                      # everything (~60 min with ljspeech-high) — run in the background
node manba/build.js && node manba/ilova.js
```

Run long generations with `run_in_background` and wait for the completion notification; don't commit half-written audio (the phone would mix old and new clips). Afterwards check: every file in `audio/index.json` exists, no clip shorter than 0.15 s or absurdly long, and a few files decode in Chromium (`OfflineAudioContext.decodeAudioData`).

## Layout (`audio/index.json`)

`{ v, files: [...], w: [[file, start, dur] × 4000], s: [...], ss: [...] (slow), x: { text: [file, start, dur] } }`
- `w000–w099.mp3`: 40 words per file (2 lessons), length_scale 1.1, 32 kbps.
- `d000–d099` / `ds000–ds099`: lesson sentences, 2 lessons per file, normal (1.1) and slow (1.45), 24 kbps.
- `s00–s04` / `ss00–ss04`: general sentences, 50 per file.
- `x00–x02`: extra texts (`EXTRA` list + grammar examples/questions not already in sentences).
Small files keep phone memory low: the page decodes at 22 050 Hz and keeps at most 4 decoded files; the service worker keeps only the 16 most recently used mp3 (≈2 MB) offline.

Total ≈ 63 MB, 313 files.

## Pronunciation overrides (in `ovoz.py`)

- `VOICE_OVERRIDE` — espeak IPA for words whose default reading is the wrong sense (live, tear, close, use, conduct (v), convert (v), …).
- `CMU_OVERRIDE` — ARPAbet for the transcription (heteronyms, words missing from cmudict like "offence").
Add both when a new word has a verb/noun stress difference that matters for the lesson's meaning.

## In the page

`speak(text)` finds a clip by exact text (`REC.map`, `REC.slow` for slow), so the text spoken must equal the text recorded (for grammar questions use `gSpoken`). Pronunciation tips for words (`sayTips`) are derived from the IPA (θ ð w æ ŋ ʒ ɝ, silent letters, stressed syllable).
