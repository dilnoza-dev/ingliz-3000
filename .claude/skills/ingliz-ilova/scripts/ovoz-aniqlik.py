"""Ovoz aniqligi sinovi: nutqni tanish modeli (faster-whisper) ilovadagi tayyor ovoz boʻlaklarini «tinglaydi».

    .venv/bin/python .claude/skills/ingliz-ilova/scripts/ovoz-aniqlik.py <papka> <whisper-model-papka> [soʻzlar_soni] [gaplar_soni]

<papka> — ichida audio/index.json, audio/*.mp3, words.json, sentences.json boʻlgan papka (odatda repo ildizi;
eski versiyani solishtirish uchun: git archive HEAD audio words.json sentences.json | tar -x -C /tmp/eski).
Soʻzlar: aynan toʻgʻri tanilganlar foizi. Gaplar: WER (soʻz xatosi foizi). Qisqa soʻzlar (≤4 harf) uzunligi ham chiqadi.
Modelni bir marta yuklab oling (huggingface kutubxonasi proksi sertifikatini oʻqimaydi, shuning uchun curl):
    for f in config.json model.bin tokenizer.json vocabulary.txt; do
      curl -sSfL -o whisper-small.en/$f https://huggingface.co/Systran/faster-whisper-small.en/resolve/main/$f; done
    .venv/bin/pip install faster-whisper
Natija (2026-12): eski LJ Speech ovozi — soʻzlar ~64 %, Kristin — ~85 %. Eslatma: model yakka soʻzda ham adashadi
(see→C, twenty→20, grey→gray), shuning uchun raqamni faqat solishtirish uchun ishlating.
"""
import json, os, random, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

root, wdir = sys.argv[1], sys.argv[2]
NW = int(sys.argv[3]) if len(sys.argv) > 3 else 120
NS = int(sys.argv[4]) if len(sys.argv) > 4 else 30
ix = json.load(open(os.path.join(root, 'audio', 'index.json'), encoding='utf8'))
W = json.load(open(os.path.join(root, 'words.json'), encoding='utf8'))
S = json.load(open(os.path.join(root, 'sentences.json'), encoding='utf8'))
asr = WhisperModel(wdir, device='cpu', compute_type='int8')
cache = {}


def pcm(fi):
    if fi not in cache:
        raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', os.path.join(root, 'audio', ix['files'][fi]),
                              '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        cache[fi] = np.frombuffer(raw, np.float32)
    return cache[fi]


def clip(e):
    a = pcm(e[0])[int(e[1] * 16000):int((e[1] + e[2]) * 16000)]
    return np.concatenate([np.zeros(4000, np.float32), a, np.zeros(8000, np.float32)])


def hear(a, prompt=''):
    segs, _ = asr.transcribe(a, language='en', beam_size=5, without_timestamps=True, initial_prompt=prompt or None, vad_filter=False)
    return ' '.join(s.text for s in segs).strip()


def toks(s):
    return re.sub(r"[^a-z' ]", '', s.lower().replace('-', ' ')).split()


def wer(ref, hyp):
    r, h = toks(ref), toks(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        p, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (r[i - 1] != h[j - 1]))
    return d[len(h)] / max(1, len(r))


def speech_len(a):
    win = 160
    r = np.sqrt(np.convolve(a * a, np.ones(win) / win, 'valid')[::win])
    on = np.where(r > 0.03 * r.max())[0]
    return (on[-1] - on[0] + 1) * 0.01 if len(on) else 0


random.seed(7)
n = len(W)
wi = sorted(random.sample(range(0, min(n, 1000)), NW // 3) + random.sample(range(1000, min(n, 3000)), NW // 3)
            + random.sample(range(min(n, 3000), n), NW - 2 * (NW // 3)))
ok, miss, short = 0, [], []
for i in wi:
    a = clip(ix['w'][i])
    heard = hear(a, 'A single English vocabulary word:')
    if toks(heard) == toks(W[i][0]):
        ok += 1
    else:
        miss.append('%s→%s' % (W[i][0], heard[:20] or '∅'))
    if len(W[i][0]) <= 4:
        short.append(speech_len(a))
si = random.sample([k for k, s in enumerate(S) if ix['s'][k]], NS)
e = [wer(S[k][0], hear(clip(ix['s'][k]))) for k in si]
es = [wer(S[k][0], hear(clip(ix['ss'][k]))) for k in si if ix['ss'][k]]
print('Soʻzlar: %d/%d toʻgʻri (%d %%) | qisqa soʻz uzunligi %.2f s' % (ok, len(wi), round(100 * ok / len(wi)), sum(short) / max(1, len(short))))
print('Gaplar WER: oddiy %.1f %%, sekin %.1f %%' % (100 * sum(e) / len(e), 100 * sum(es) / max(1, len(es))))
print('Tanilmaganlar:', ', '.join(miss))
