// Kontent paketini boshqa formatlarga chiqaradi:
//   node eksport.js <ishlar/paket> <format> [chiqish-fayli]
// Formatlar:
//   sozlar-csv   — Excel uchun: №, dars, daraja, soʻz, talaffuz, turkum, tarjima, misol gap, misol tarjimasi
//   gaplar-csv   — Excel uchun: dars, inglizcha, oʻzbekcha
//   anki         — Anki import (TSV): old tomoni «soʻz /ipa/», orqa tomoni «tarjima<br>misol — tarjimasi», teg darsN
//   roʻyxat-md   — chop etish uchun Markdown: darslar boʻyicha soʻzlar jadvali
//   grammatika-md — grammatika dasturi: qoida, formula, misollar, mashqlar va javoblar
// Chiqish fayli koʻrsatilmasa — ekranga chiqaradi. CSV fayllar UTF-8 BOM bilan (Excel oʻzbekcha harflarni toʻgʻri koʻrsatadi).
const fs = require('fs');
const path = require('path');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..', 'ishlar', 'ingliz-4000'));
const fmt = process.argv[3] || 'sozlar-csv';
const out = process.argv[4];
const W = JSON.parse(fs.readFileSync(path.join(dir, 'tayyor', 'words.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(dir, 'tayyor', 'sentences.json'), 'utf8'));
const G = fs.existsSync(path.join(dir, 'tayyor', 'grammatika.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'tayyor', 'grammatika.json'), 'utf8')) : [];
const LEVEL = i => ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][Math.floor(i / 1000)] || '';
const POS = { n: 'ot', v: 'feʼl', a: 'sifat', d: 'ravish', p: 'olmosh', r: 'predlog', c: 'bogʻlovchi', x: 'boshqa' };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const example = (i) => {
  const li = Math.floor(i / 20) + 1, re = new RegExp('\\b' + esc(W[i][0].toLowerCase()) + '(s|es|ed|d|ing|er|est|ly)?\\b', 'i');
  return S.find(s => s[2] === li && re.test(s[0])) || S.find(s => re.test(s[0])) || null;
};
const csv = rows => '﻿' + rows.map(r => r.map(v => { v = String(v == null ? '' : v); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\n') + '\n';
let text;
if (fmt === 'sozlar-csv') {
  text = csv([['№', 'dars', 'daraja', 'soʻz', 'talaffuz', 'turkum', 'tarjima', 'misol', 'misol tarjimasi'],
    ...W.map((w, i) => { const e = example(i); return [i + 1, Math.floor(i / 20) + 1, LEVEL(i), w[0], w[3] || '', POS[w[2]] || w[2], w[1], e ? e[0] : '', e ? e[1] : '']; })]);
} else if (fmt === 'gaplar-csv') {
  text = csv([['dars', 'inglizcha', 'oʻzbekcha'], ...S.map(s => [s[2] || 'umumiy', s[0], s[1]])]);
} else if (fmt === 'anki') {
  text = '#separator:tab\n#html:true\n#tags column:3\n' + W.map((w, i) => { const e = example(i); return [w[0] + (w[3] ? ' ' + w[3] : ''), w[1] + (e ? '<br><i>' + e[0] + '</i> — ' + e[1] : ''), 'dars' + (Math.floor(i / 20) + 1) + ' ' + LEVEL(i)].map(x => x.replace(/\t/g, ' ')).join('\t'); }).join('\n') + '\n';
} else if (fmt === 'roʻyxat-md' || fmt === 'royxat-md') {
  const parts = ['# 4000 soʻz — darslar boʻyicha roʻyxat\n'];
  for (let li = 0; li * 20 < W.length; li++) {
    if (li % 50 === 0) parts.push('\n## ' + LEVEL(li * 20) + ' darajasi\n');
    parts.push('\n### ' + (li + 1) + '-dars\n\n| № | Soʻz | Talaffuz | Tarjima |\n|---|---|---|---|');
    for (let i = li * 20; i < Math.min(W.length, li * 20 + 20); i++) parts.push('| ' + (i + 1) + ' | ' + W[i][0] + ' | ' + (W[i][3] || '') + ' | ' + W[i][1] + ' |');
  }
  text = parts.join('\n') + '\n';
} else if (fmt === 'grammatika-md') {
  text = '# Grammatika dasturi\n' + G.map((g, k) => '\n## ' + (k + 1) + '. ' + g.t + ' (' + (5 * k + 1) + '–' + (5 * k + 5) + '-darslar)\n\n' + g.d + '\n\n**Qoida:** ' + g.f + '\n\n' +
    g.ex.map(([en, uz]) => '- *' + en + '* — ' + uz).join('\n') + '\n\n**Mashqlar:**\n\n' +
    g.q.map(([s, o, c, why], i) => (i + 1) + '. ' + s + ' (' + o.join(' / ') + ') — **' + o[c] + '**. ' + why).join('\n') + '\n').join('');
} else {
  console.error('Nomaʼlum format: ' + fmt + ' (sozlar-csv, gaplar-csv, anki, roʻyxat-md, grammatika-md)');
  process.exit(1);
}
if (out) { fs.writeFileSync(out, text); console.log('Yozildi:', out, '(' + Math.round(text.length / 1024) + ' KB)'); } else process.stdout.write(text);
