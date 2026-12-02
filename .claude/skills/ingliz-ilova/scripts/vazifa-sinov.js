// Uy vazifalari sinovi: dars vazifasi + tekshiruvchi agent, «Vazifa joylash», havolani boshqa brauzerda qabul qilish.
//   node vazifa-sinov.js     (APP_URL=http://127.0.0.1:8765/index.html)
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const newPage = async seed => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    if (seed) await ctx.addInitScript(seed);
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    return p;
  };
  const ready = p => p.waitForFunction(() => document.querySelector('[data-n="words"]').textContent === '4000');
  const st = p => p.evaluate(() => JSON.parse(localStorage.getItem('ingliz3000:v1')));

  // 1) 1-dars tugagan foydalanuvchi: dars vazifasini oladi va topshiradi
  const p = await newPage(() => {
    if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', 1);
    localStorage.setItem('ingliz3000:v1', JSON.stringify({ v: 1, updated: 1, cur: 1, words: {}, lessons: { 0: 90 }, teach: {}, hist: {}, hw: [], days: {}, pron: {}, notes: [], gen: {}, settings: { voice: 'auto', pmode: 'translate', tdir: 'uz2en', focus: -1, lvl: 'beginner' } }));
  });
  await p.goto(URL + '#vazifalar'); await ready(p);
  await p.click('#vzBody button:text-is("1-dars uchun vazifa olish")');
  await p.waitForSelector('#vzBody .hwtask');
  const hw = (await st(p)).hw[0];
  console.log('vazifa:', hw.title, '|', hw.tasks.map(t => t.t).join(','));
  const answers = hw.tasks.map((t, i) => t.t === 'dict' ? (i === 0 ? t.en : t.en.split(' ').slice(1).join(' '))
    : t.t === 'uz2en' ? (i === 2 ? t.en : t.en.replace(/\.$/, '').split(' ').reverse().join(' '))
      : t.t === 'en2uz' ? t.uz : t.t === 'gap' ? t.ans : t.t === 'write' ? 'He are a good ' + t.words[0] + '.' : '');
  const fields = await p.$$('#vzBody .hwtask textarea, #vzBody .hwtask input[type="text"]');
  for (let i = 0; i < fields.length; i++) await fields[i].fill(answers[i]);
  await p.click('#vzBody button:text-is("Topshirish")');
  await p.waitForSelector('#vzBody .verdict', { timeout: 10000 });
  console.log('natija:', await p.textContent('#vzBody .score b'));
  console.log('agent:', (await p.$$eval('#vzBody .alog li', l => l.map(x => x.textContent))).join(' → '));
  (await p.$$eval('#vzBody .hwtask', c => c.map(x => x.querySelector('.verdict').textContent + ' | ' + [...x.querySelectorAll('.hwmsgs li')].map(l => l.textContent).join(' / '))))
    .forEach((x, i) => console.log('  ' + (i + 1) + ') ' + x));

  // 2) Vazifa joylash: 2 ta topshiriq, saqlash, havola
  await p.click('#vzBody button:text-is("Vazifa joylash")');
  await p.locator('#vzBody .hwform').nth(0).locator('input[type="text"]').fill('Sinov vazifasi');
  let f = p.locator('#vzBody .hwform').nth(1);
  await f.locator('input[type="text"]').nth(0).fill("Men kitob o'qiyman.");
  await f.locator('input[type="text"]').nth(1).fill('I read books.');
  await f.locator('button:text-is("+ Qoʻshish")').click();
  await p.locator('#vzBody .hwform').nth(1).locator('select').first().selectOption('choice');
  f = p.locator('#vzBody .hwform').nth(1);
  await f.locator('input[type="text"]').nth(0).fill('She ___ a teacher.');
  await f.locator('textarea').fill('is\nare\nam');
  await f.locator('input[type="number"]').fill('1');
  await f.locator('button:text-is("+ Qoʻshish")').click();
  await p.click('#vzBody button:text-is("Saqlash")');
  const link = await p.inputValue('#vzBody .sharebox input');
  console.log('havola uzunligi:', link.length);

  // 3) Havolani boshqa odam ochadi
  const q = await newPage(null);
  await q.goto(URL + '#' + link.split('#')[1]); await ready(q);
  await q.waitForSelector('#vzBody .hwtask');
  console.log('qabul qilindi:', await q.textContent('#vzBody .hwtitle'), '| topshiriqlar:', await q.$$eval('#vzBody .hwtask', x => x.length));
  await q.fill('#vzBody .hwtask textarea', 'I read a books');
  await q.click('#vzBody .hwtask .opt >> nth=0');
  await q.click('#vzBody button:text-is("Topshirish")');
  await q.waitForSelector('#vzBody .verdict', { timeout: 10000 });
  console.log('oʻquvchi natijasi:', await q.textContent('#vzBody .score b'));
  console.log('xatolar:', errs.length ? errs : 'yoʻq');
  process.exitCode = errs.length ? 1 : 0;
  await b.close();
})();
