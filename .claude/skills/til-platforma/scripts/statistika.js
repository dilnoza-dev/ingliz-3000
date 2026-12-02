// Kontent paketi statistikasi:  node statistika.js <ishlar/paket>
// tayyor/words.json va tayyor/sentences.json boʻlsa — ulardan, boʻlmasa manba/ dagi matn fayllaridan oʻqiydi.
const fs = require('fs');
const path = require('path');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..', 'ishlar', 'ingliz-4000'));
const LESSON = 20;
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const lines = f => read(f).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));

let words, sentences;
if (fs.existsSync(path.join(dir, 'tayyor', 'words.json'))) {
  words = JSON.parse(read('tayyor/words.json'));
  sentences = JSON.parse(read('tayyor/sentences.json'));
} else {
  const m = fs.readdirSync(path.join(dir, 'manba'));
  const seen = new Set(); words = [];
  for (const f of m.filter(f => /^(b2-)?sozlar-\d+\.txt$/.test(f)).sort((a, b) => (a.startsWith('b2') - b.startsWith('b2')) || parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/))))
    for (const l of lines('manba/' + f)) { const [en, uz, pos] = l.split('|'); const k = en.toLowerCase(); if (!seen.has(k)) { seen.add(k); words.push([en, uz, pos]); } }
  sentences = fs.existsSync(path.join(dir, 'manba', 'gaplar.txt')) ? lines('manba/gaplar.txt').map(l => { const [en, uz] = l.split('|'); return [en, uz, 0]; }) : [];
  for (const f of m.filter(f => /^dars-gaplari-\d+\.txt$/.test(f)).sort()) for (const l of lines('manba/' + f)) { const [li, en, uz] = l.split('|'); sentences.push([en, uz, +li]); }
}
const lessons = Math.ceil(words.length / LESSON);
const pos = {};
for (const w of words) pos[w[2]] = (pos[w[2]] || 0) + 1;
const per = {};
for (const s of sentences) if (s[2]) per[s[2]] = (per[s[2]] || 0) + 1;
const counts = Array.from({ length: lessons }, (_, i) => per[i + 1] || 0);
// taxminiy qamrov: soʻz oʻz darsining gaplarida (oddiy shakllari bilan) uchraydimi
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let covered = 0;
words.forEach((w, i) => {
  const li = Math.floor(i / LESSON) + 1, base = w[0].toLowerCase();
  const re = new RegExp('\\b' + esc(base) + '(s|es|ed|d|ing|er|est|ly)?\\b', 'i');
  if (sentences.some(s => s[2] === li && re.test(s[0]))) covered++;
});
console.log('Paket:', dir);
console.log('Soʻzlar:', words.length, '| darslar:', lessons, '| IPA bor:', words.filter(w => w[3]).length);
for (let k = 0; k < words.length; k += 1000) console.log('  ' + (k + 1) + '–' + Math.min(words.length, k + 1000) + ':', Math.min(1000, words.length - k), 'ta soʻz');
console.log('Turkumlar:', Object.entries(pos).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
console.log('Gaplar:', sentences.length, '| umumiy:', sentences.filter(s => !s[2]).length, '| dars gaplari:', sentences.filter(s => s[2]).length);
console.log('Darsga gap: min', Math.min(...counts), '| max', Math.max(...counts), '| oʻrtacha', (counts.reduce((a, b) => a + b, 0) / lessons).toFixed(1), '| 10 tadan kam:', counts.filter(c => c < 10).length, 'ta dars');
console.log('Soʻzlarning oʻz dars gaplarida ishlatilishi (taxminiy):', Math.round(100 * covered / words.length) + '%');
if (fs.existsSync(path.join(dir, 'tayyor', 'grammatika.json')) || fs.existsSync(path.join(dir, 'manba', 'grammatika.json'))) {
  const g = JSON.parse(read(fs.existsSync(path.join(dir, 'tayyor', 'grammatika.json')) ? 'tayyor/grammatika.json' : 'manba/grammatika.json'));
  console.log('Grammatika:', g.length, 'mavzu |', g.reduce((n, t) => n + t.ex.length, 0), 'misol |', g.reduce((n, t) => n + t.q.length, 0), 'savol');
}
