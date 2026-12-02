// Regressiya sinovi: 1-, 151- va 200-darslarda beshala bosqichni foydalanuvchidek bosib chiqadi.
//   node sinov-bosqich.js            (APP_URL=http://127.0.0.1:8765/index.html, avval: bash serve.sh)
// Har dars uchun bitta JSON qator chiqaradi; hammasi joyida boʻlsa: "gapTuzish":"toʻgʻri", "uz2en"/"en2uz":"toʻgʻri",
// ovozFayllari == kutilgan, "xatolar":"yoʻq". Chiqish kodi 1 — biror narsa xato boʻlsa.
const path = require('path');
const { chromium } = require('playwright');
const REPO = path.resolve(__dirname, '..', '..', '..', '..');
const S = require(path.join(REPO, 'sentences.json'));
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const LESSONS = (process.env.LESSONS || '1,151,200').split(',').map(Number);
const pad = (n, k) => String(n).padStart(k, '0');

async function lessonRun(browser, L) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const audio = new Set();
  ctx.on('request', r => { const m = r.url().match(/audio\/(\w+)\.mp3/); if (m) audio.add(m[1]); });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(li => {
    if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', 1);
    localStorage.setItem('ingliz3000:v1', JSON.stringify({ v: 1, updated: 1, cur: li, words: {}, lessons: {}, days: {}, pron: {}, notes: [], gen: {},
      settings: { voice: 'auto', pmode: 'translate', tdir: 'uz2en', focus: li, lvl: 'beginner' } }));
  }, L - 1);
  const own = S.filter(s => s[2] === L);
  const r = { dars: L };
  await page.goto(URL + '#sozlar');
  await page.waitForFunction(() => document.querySelector('[data-n="words"]').textContent === '4000');
  await page.waitForTimeout(300);
  r.sozlar = await page.evaluate(() => ({ ipa: document.querySelectorAll('#szBody .ipa').length, karnay: document.querySelectorAll('#szBody .spk').length }));
  await page.click('#szBody button:text-is("Testni boshlash")');
  await page.waitForSelector('#szBody .opt');
  r.variantlar = await page.$$eval('#szBody .opt', o => o.length);
  const spk1 = await page.$('#szBody .qword .spk'); if (spk1) { await spk1.click(); await page.waitForTimeout(800); }
  await page.click('#szBody .opt');
  r.javob = (await page.textContent('#szBody .feedback')).split(' — ')[0].slice(0, 40);

  await page.goto(URL + '#gaplar'); await page.waitForSelector('#gBody .tile');
  const gtext = await page.textContent('#gBody');
  const g = own.find(s => gtext.includes(s[1]));
  r.gapManba = g ? 'oʻz darsi' : 'boshqa';
  if (g) {
    for (const w of g[0].split(/\s+/).map(x => x.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')).filter(Boolean)) {
      for (const t of await page.$$('#gBody .tiles .tile:not(.used)')) { if ((await t.textContent()).toLowerCase() === w.toLowerCase()) { await t.click(); break; } }
    }
    await page.click('#gBody button:text-is("Tekshirish")');
    r.gapTuzish = (await page.textContent('#gBody')).includes('Toʻgʻri! Barakalla.') ? 'toʻgʻri' : 'XATO';
    const spk2 = await page.$('#gBody .spk'); if (spk2) { await spk2.click(); await page.waitForTimeout(800); }
  }
  for (const [hash, key, pickText, answer] of [['tarjima-en', 'uz2en', s => s[1], s => s[0]], ['tarjima-uz', 'en2uz', s => s[0], s => s[1]]]) {
    await page.goto(URL + '#' + hash); await page.waitForSelector('#trInput');
    const txt = await page.textContent('#tBody');
    const t = own.find(s => txt.includes(pickText(s)));
    if (!t) { r[key] = 'gap topilmadi'; continue; }
    await page.fill('#trInput', answer(t)); await page.click('#tBody button:text-is("Tekshirish")'); await page.waitForTimeout(200);
    r[key] = /Aʼlo|Toʻgʻri/.test(await page.textContent('#tBody')) ? 'toʻgʻri' : 'XATO';
  }
  await page.goto(URL + '#talaffuz'); await page.waitForTimeout(500);
  const ptext = await page.textContent('#pBody');
  r.talaffuz = own.some(s => ptext.includes(s[1]) || ptext.includes(s[0])) ? 'oʻz darsi gapi' : 'boshqa gap';
  r.ovozFayllari = [...audio].sort().join(' ');
  r.kutilgan = ['d' + pad(Math.floor((L - 1) / 2), 3), 'w' + pad(Math.floor((L - 1) * 20 / 40), 3)].join(' ');
  r.xatolar = errors.length ? errors : 'yoʻq';
  await ctx.close();
  return r;
}

(async () => {
  const browser = await chromium.launch();
  let bad = false;
  for (const L of LESSONS) {
    const r = await lessonRun(browser, L);
    console.log(JSON.stringify(r));
    if (r.gapTuzish !== 'toʻgʻri' || r.uz2en !== 'toʻgʻri' || r.en2uz !== 'toʻgʻri' || r.xatolar !== 'yoʻq' || r.ovozFayllari !== r.kutilgan) bad = true;
  }
  await browser.close();
  console.log(bad ? 'NATIJA: muammo bor' : 'NATIJA: hammasi joyida');
  process.exitCode = bad ? 1 : 0;
})();
