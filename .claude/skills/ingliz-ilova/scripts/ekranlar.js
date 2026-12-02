// Asosiy ekranlarni telefon oʻlchamida (390×844, ×2) rasmga oladi — joylashuvni tekshirish va foydalanuvchiga koʻrsatish uchun.
//   node ekranlar.js <papka> [light|dark]     (APP_URL=http://127.0.0.1:8765/index.html)
// Natija: <papka>/1bosh.png … 7sozlamalar.png va hammasi bitta varaqda: <papka>/ekranlar.png (Pillow boʻlsa).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const OUT = path.resolve(process.argv[2] || 'ekranlar');
const SCHEME = process.argv[3] === 'dark' ? 'dark' : 'light';
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: SCHEME });
  // namunaviy holat: 13-dars, bir oz progress, bir haftalik javoblar
  await ctx.addInitScript(() => {
    if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', 1);
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    const words = {}; for (let i = 0; i < 260; i++) words[i] = [1 + (i % 5), day + 2, 3, 0];
    const days = {}; [[40, 33], [0, 0], [25, 21], [60, 51], [30, 27], [0, 0], [34, 31]].forEach(([a, c], k) => { if (a) days[day - 6 + k] = { a, c, s: 2, p: 1 }; });
    const hist = {}; for (let k = 10; k >= 1; k--) hist[day - k] = 55 + k;
    localStorage.setItem('ingliz3000:v1', JSON.stringify({ v: 1, updated: 1, cur: 12, words, lessons: { 0: 95, 1: 90 }, teach: {}, hist, hw: [], days, pron: {}, notes: [], gen: {},
      settings: { voice: 'auto', pmode: 'translate', tdir: 'uz2en', focus: -1, lvl: 'beginner' } }));
  });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const shot = async n => { await p.waitForTimeout(400); await p.screenshot({ path: path.join(OUT, n + '.png') }); };
  await p.goto(URL);
  await p.waitForFunction(() => document.querySelector('[data-n="words"]').textContent === '4000');
  await shot('1bosh');
  await p.goto(URL + '#ustoz'); await p.waitForSelector('#uBody .card'); await shot('2ustoz');
  await p.goto(URL + '#vazifalar'); await p.waitForTimeout(300); await shot('3vazifa');
  await p.goto(URL + '#sozlar'); await p.click('#szBody button:text-is("Testni boshlash")'); await p.waitForSelector('#szBody .opt');
  await p.click('#szBody .opt'); await shot('4test');
  await p.goto(URL + '#gaplar'); await p.waitForSelector('#gBody .tile'); await shot('5gaplar');
  await p.goto(URL + '#talaffuz'); await shot('6talaffuz');
  await p.goto(URL + '#sozlamalar'); await shot('7sozlamalar');
  const tabs = await p.evaluate(() => { const t = document.querySelector('.tabs'); return t.scrollWidth <= t.clientWidth + 1; });
  await b.close();
  console.log('rasmlar:', OUT, '| tablar sigʻadi:', tabs, '| xatolar:', errs.length ? errs : 'yoʻq');
  try {
    execFileSync('python3', ['-c', `
import sys, os
from PIL import Image
d = sys.argv[1]
names = sorted(f for f in os.listdir(d) if f[0].isdigit() and f.endswith('.png'))
ims = [Image.open(os.path.join(d, f)).convert('RGB') for f in names]
w, h = ims[0].size; sc = 0.42; tw, th = int(w * sc), int(h * sc); pad = 20; cols = 4
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (pad + cols * (tw + pad), pad + rows * (th + pad)), (16, 20, 36))
for i, im in enumerate(ims):
    r, c = divmod(i, cols)
    sheet.paste(im.resize((tw, th)), (pad + c * (tw + pad), pad + r * (th + pad)))
sheet.save(os.path.join(d, 'ekranlar.png'))
`, OUT]);
    console.log('varaq:', path.join(OUT, 'ekranlar.png'));
  } catch (e) { /* Pillow yoʻq — alohida rasmlar yetarli */ }
})();
