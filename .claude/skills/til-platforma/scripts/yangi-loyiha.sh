#!/usr/bin/env bash
# Shablondan yangi til kursi / ilova loyihasini yaratadi va yigʻadi.
#   bash yangi-loyiha.sh <yangi-papka> [kontent-paketi]
# kontent-paketi — ishlar/<nom> papkasi (ichida manba/ boʻlishi kerak); koʻrsatilmasa ishlar/ingliz-4000 olinadi.
# Natija: <yangi-papka>/index.html darhol ochiladi (ovozlarsiz — ovoz uchun manba/ovoz.py ni ishga tushiring).
set -euo pipefail
SKILL="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${1:?Foydalanish: bash yangi-loyiha.sh <yangi-papka> [kontent-paketi]}"
PACK="${2:-$SKILL/ishlar/ingliz-4000}"
[ -d "$PACK/manba" ] || { echo "Kontent paketida manba/ papkasi yoʻq: $PACK" >&2; exit 1; }
if [ -e "$DEST" ] && [ -n "$(ls -A "$DEST" 2>/dev/null)" ]; then echo "Papka boʻsh emas: $DEST" >&2; exit 1; fi
mkdir -p "$DEST/audio"
cp -r "$SKILL/shablon/manba" "$DEST/manba"
cp -r "$SKILL/shablon/icons" "$DEST/icons"
cp "$SKILL/shablon/manifest.webmanifest" "$SKILL/shablon/.nojekyll" "$DEST/"
cp "$PACK"/manba/* "$DEST/manba/"
[ -f "$DEST/audio/index.json" ] || echo '{"v":2,"files":[],"w":[],"s":[],"ss":[],"x":{}}' > "$DEST/audio/index.json"
cd "$DEST"
node manba/build.js
node manba/tekshir.js
node manba/ilova.js
cat <<EOF

Tayyor: $(pwd)
Keyingi qadamlar (references/yangi-til.md):
  1. manba/*.txt va manba/grammatika.json ni yangi kontent bilan almashtiring, keyin: node manba/build.js && node manba/tekshir.js
  2. manba/sahifa.html dagi nom, LSKEY, til kodlari va til qoidalarini oʻzgartiring
  3. ovoz: python3 -m venv .venv && .venv/bin/pip install piper-tts cmudict && .venv/bin/python manba/ovoz.py
  4. node manba/ilova.js  →  sinash: python3 -m http.server 8765 → http://127.0.0.1:8765/index.html
EOF
