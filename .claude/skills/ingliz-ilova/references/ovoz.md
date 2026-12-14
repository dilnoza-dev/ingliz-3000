# Ovoz — audio and pronunciation

## Voice and licence

- Engine: **Piper TTS** (MIT). Voice model: **`en_US-kristin-medium`** (rhasspy/piper-voices, MIT), US female voice trained on **LibriVox** recordings — public domain. The user chose this so the app can be shared or sold freely; do not switch to a voice with a non-commercial dataset (the earlier `en_US-lessac-medium` was dropped for that reason — its Blizzard 2013 licence could not be confirmed).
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
.venv/bin/python manba/ovoz.py --faqat-sozlar       # only word (w*) and extra (x*) clips, sentences kept (~20 min)
.venv/bin/python manba/ovoz.py                      # everything (~1 h) — run in the background
node manba/build.js && node manba/ilova.js
```

Run long generations with `run_in_background` and wait for the completion notification; don't commit half-written audio (the phone would mix old and new clips). Afterwards check: every file in `audio/index.json` exists, no clip shorter than 0.15 s or absurdly long, and a few files decode in Chromium (`OfflineAudioContext.decodeAudioData`).

## Layout (`audio/index.json`)

`{ v, files: [...], w: [[file, start, dur] × 4000], s: [...], ss: [...] (slow), x: { text: [file, start, dur] } }`
- `w000–w099.mp3`: 40 words per file (2 lessons), length_scale 1.15 (`WORD_SCALE`), 32 kbps. Each word goes through `word_clip`: tried as `word.` (clearest), then `word,`, then `word!` (`WORD_FORMS`) until the speech is no longer than 0.35 s + 0.13 s per phoneme — Kristin sometimes keeps babbling for 1–4 s after `word.` ("March." always did). Single words in `EXTRA` use the same routine.
- `d000–d099` / `ds000–ds099`: lesson sentences, 2 lessons per file, normal (`SENT_SCALE` 1.2, ≈2.5 words/s) and slow (`SLOW_SCALE` 1.5, ≈2 words/s), 24 kbps.
- `s00–s04` / `ss00–ss04`: general sentences, 50 per file.
- `x00–x02`: extra texts (`EXTRA` list + grammar examples/questions not already in sentences).
Small files keep phone memory low: the page decodes at 22 050 Hz and keeps at most 4 decoded files; the service worker keeps only the 16 most recently used mp3 (≈2 MB) offline.

Total ≈ 63 MB, 313 files.

## Clarity — choosing the voice and speed (2026-12)

The user reported that every recording was "too fast and unclear" (e.g. the Ustoz word chips). Measured, not guessed:
- `scripts/ovoz-aniqlik.py` lets a speech recogniser (faster-whisper `small.en`) listen to the shipped clips: % of words recognised exactly, sentence WER, length of short words. Use it before and after any voice change (old version: `git archive HEAD audio words.json sentences.json | tar -x -C <dir>`).
- After the switch, measured on the shipped files: words 61 % → 82 % (≈86 % counting spelling-only misses like see→C, twenty→20, grey→gray), sentence WER 6.4 % → 2.3 % (normal) and 2.1 % → 0.5 % (slow).
- Results on 120 words / 30 sentences (synthesised directly): LJ Speech (old) 64 % words, WER 4.3 %, short words 0.31 s · **Kristin 85 %, 3.5 %, 0.53 s** · John (male) 83 %, 3.5 %. On a smaller 28-word test: Norman 9/28 (bad), Joe 19/28, LJ Speech 15/28, Kristin 21/28, John 24/28.
- Pitfalls: LJ Speech says isolated words clipped (`he`→"you", `she`→"shoo"); making it slower (length_scale 1.5–1.8) did **not** help. Slowing Kristin/John beyond ~1.2 for words lowers clarity too. A trailing full stop makes the model finish the word (88 % vs 68 % without punctuation, where 12 % of clips also ran long), but see the babble guard above. After any regeneration, list the longest word clips (duration ÷ letters) — babble shows up there first. Cutting the word out of a carrier phrase ("Now, he.") was worse.
- Permissive English Piper voices (dataset licence from each voice's MODEL_CARD): ljspeech, kristin, norman, john (LibriVox, public domain), joe (CC0), libritts_r (CC BY, but fine-tuned from lessac — avoid). Non-commercial, avoid: lessac, ryan, hfc_female/hfc_male (CC BY-NC-SA). If the user wants a male voice, `en_US-john-medium` is the second choice.
- Proxy notes: huggingface_hub ignores the proxy CA, so fetch model files with `curl`; faster-whisper's own decoder breaks with the installed `av`, so feed it PCM decoded by ffmpeg (the script does).

## Pronunciation overrides (in `ovoz.py`)

- `VOICE_OVERRIDE` — espeak IPA for words whose default reading is the wrong sense (live, tear, close, use, conduct (v), convert (v), …).
- `CMU_OVERRIDE` — ARPAbet for the transcription (heteronyms, words missing from cmudict like "offence").
Add both when a new word has a verb/noun stress difference that matters for the lesson's meaning.

## In the page

`speak(text)` finds a clip by exact text (`REC.map`, `REC.slow` for slow), so the text spoken must equal the text recorded (for grammar questions use `gSpoken`). Pronunciation tips for words (`sayTips`) are derived from the IPA (θ ð w æ ŋ ʒ ɝ, silent letters, stressed syllable).
