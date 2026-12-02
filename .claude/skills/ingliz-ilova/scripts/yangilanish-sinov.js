// PWA yangilanish sinovi: oʻrnatilgan (SW boshqarayotgan) nusxa fondan qaytganda yangi versiyani oladimi?
//   node yangilanish-sinov.js [port]     (standart port 8795)
// Ilova fayllarini vaqtinchalik papkaga koʻchiradi, oʻsha papkani alohida portda xizmat qiladi, keyin serverdagi
// fayllarni «yangi versiya»ga oʻzgartiradi. Kutilgan natija: bosh sahifada oʻzi yangilanadi, boshqa boʻlimda «Yangilash» tugmasi chiqadi.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const REPO = path.resolve(__dirname, '..', '..', '..', '..');
const PORT = process.argv[2] || '8795';
const D = fs.mkdtempSync(path.join(os.tmpdir(), 'ingliz-upd-'));
fs.mkdirSync(path.join(D, 'audio'));
for (const f of ['index.html', 'sw.js', 'words.json', 'sentences.json', 'grammatika.json', 'manifest.webmanifest', 'audio/index.json']) fs.copyFileSync(path.join(REPO, f), path.join(D, f));
fs.cpSync(path.join(REPO, 'icons'), path.join(D, 'icons'), { recursive: true });
const server = spawn('python3', ['-m', 'http.server', PORT, '--bind', '127.0.0.1', '--directory', D], { stdio: 'ignore' });
const URL = 'http://127.0.0.1:' + PORT + '/index.html';
(async () => {
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto(URL + '#bosh');
  await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 });
  await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller);   // telefondagidek: SW allaqachon oʻrnatilgan
  const bump = tag => {
    fs.writeFileSync(path.join(D, 'index.html'), fs.readFileSync(path.join(D, 'index.html'), 'utf8').replace(/<body[^>]*>/, '<body data-ver="' + tag + '">'));
    fs.writeFileSync(path.join(D, 'sw.js'), fs.readFileSync(path.join(D, 'sw.js'), 'utf8').replace(/ingliz3000-core-[\w-]+/, 'ingliz3000-core-' + tag));
  };
  const foreground = () => p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  bump('v2'); await foreground();
  const ok1 = await p.waitForFunction(() => document.body && document.body.dataset.ver === 'v2', null, { timeout: 15000 }).then(() => true).catch(() => false);
  console.log('bosh sahifada yangi versiya oʻzi yuklandi:', ok1);
  await p.goto(URL + '#gaplar'); await p.waitForTimeout(500);
  bump('v3'); await foreground();
  const ok2 = await p.waitForSelector('#updateBtn:not([hidden])', { timeout: 15000 }).then(() => true).catch(() => false);
  console.log('boshqa boʻlimda «Yangilash» tugmasi chiqdi:', ok2);
  await b.close();
  server.kill();
  fs.rmSync(D, { recursive: true, force: true });
  process.exitCode = ok1 && ok2 ? 0 : 1;
})();
