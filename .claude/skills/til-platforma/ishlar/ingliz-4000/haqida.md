# Ingliz tili 4000 — "4000 B2" ilovasi

- **Nima:** Oʻzbek tilida soʻzlashuvchilar uchun ingliz tili kursi va ilova (oʻzbekcha interfeys). Boshlangʻich darajadan B2 gacha.
- **Til:** ingliz → oʻzbek (lotin yozuvi).
- **Holati:** tayyor va ishlayapti (2026-yil noyabr–dekabr).
- **Havolalar:** ilova https://dilnoza-dev.github.io/ingliz-3000/ · repozitoriy https://github.com/dilnoza-dev/ingliz-3000 · Claude sahifasi https://claude.ai/artifact/W8NYMAPiM7G5fAvxxMTJ34 (yopiq) · ilovani yuritish boʻyicha batafsil: `ingliz-ilova` skilli (repoda `.claude/skills/ingliz-ilova/`).

## Raqamlar

| | |
|---|---|
| Soʻzlar | 4000 (A1 1–1000, A2 1001–2000, B1 2001–3000, B2 3001–4000), har birida tarjima, turkum va IPA talaffuz yozuvi |
| Darslar | 200 (har darsda 20 soʻz) |
| Gaplar | 3388: 241 umumiy (osondan qiyinga) + 3147 dars gapi (har darsda 11–20 ta, har biri oʻsha dars soʻzini ishlatadi) |
| Grammatika | 40 mavzu (har biri 5 darsga): tushuntirish, qoida, 3 misol, 4 savol — jami 120 misol, 160 savol |
| Ovozlar | 313 mp3 (~63 MB): har bir soʻz, har bir gap (oddiy va sekin), grammatika misollari — Kristin ovozi (LibriVox), jamoat mulki |
| Kod | bitta sahifali ilova (~2950 qator), PWA + Claude artifact |

## Tuzilma

- `manba/sozlar-1..6.txt` — A1–B1 soʻzlari, `inglizcha|oʻzbekcha|turkum` (birinchi 3000 noyob soʻz olinadi).
- `manba/b2-sozlar-1..2.txt` — B2 soʻzlari 3001–4000 (eng koʻp ishlatiladiganidan boshlab).
- `manba/talaffuz.txt` — `soʻz|/IPA/` (CMU lugʻati asosida, AQSh talaffuzi).
- `manba/gaplar.txt` — umumiy gaplar `inglizcha|oʻzbekcha`.
- `manba/dars-gaplari-01..20.txt` — `dars|inglizcha|oʻzbekcha` (dars raqami 1 dan).
- `manba/grammatika.json` — grammatika dasturi (format: `../../references/kontent-qoidalari.md`).
- `tayyor/words.json` — `[en, uz, turkum, "/ipa/"]` × 4000; `tayyor/sentences.json` — `[en, uz, dars]` × 3388 (dars 0 = umumiy); `tayyor/grammatika.json`.
- Oʻzbekcha matn manbada oddiy `'` bilan yozilgan; `build.js` uni `oʻ gʻ ʼ` ga aylantiradi (tayyor JSON da allaqachon toʻgʻri harflar).
- Turkumlar: n ot, v feʼl, a sifat, d ravish, p olmosh, r predlog, c bogʻlovchi, x boshqa.

## Ilovadagi imkoniyatlar

Soʻz testi (4 variant, tinglash), takrorlash (Leitner), gap tuzish, tarjima (ikki tomonga), talaffuz (mikrofon), Ustoz bilan dars (har bir dars uchun toʻliq mashgʻulot), uy vazifalari + tekshiruvchi agent + havola orqali vazifa ulashish, toʻgʻri/xato hisoblagichi, oʻzlashtirish reytingi va tarixi, sozlamalar (⚙️), oʻrnatiladigan ilova, internetsiz ishlash, avtomatik yangilanish. Batafsil: `../../references/metodika.md`.

## Qarorlar va sabablari

- Boshlangʻich foydalanuvchi uchun: oddiy gaplar, sekin ovoz, «Yordam» tugmalari; daraja sozlamada.
- Telefondagi Claude ilovasida brauzer ovozi yoʻq → barcha soʻz va gaplar oldindan ovozga yozilgan.
- Ovoz litsenziyasi: ilovani boshqalarga berish/sotish mumkin boʻlishi uchun jamoat mulki boʻlgan LJ Speech ovoziga oʻtilgan; 2026-12 da u tez va noaniq aytgani uchun aniqroq Kristin ovoziga (u ham jamoat mulki) almashtirildi.
- Dizayn: egasi uchta namunadan ilova belgisining rangidagi qorongʻi dizaynni tanlagan.
- B2 soʻzlari chastota boʻyicha tanlangan (eng koʻp ishlatiladiganlari birinchi).
- Telefon xotirasi: ovozlar kichik boʻlaklarda, telefonda faqat oxirgi 16 ta fayl saqlanadi.

## Keyingi qadamlar

Egasi «hali kamchiliklari bor, bir-ikki qismini oʻzgartirishim kerak» degan — kelgan soʻrovlar `ingliz-ilova` skilli bilan bajariladi va `../../references/mehnat-tarixi.md` ga yoziladi.
