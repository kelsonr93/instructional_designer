// Mock SCORM 2004 LMS test for a Parta SCORM export of a single-file HTML eCourse.
//
// Usage: node tools/scorm-mock-lms/run.js <path-to-export.zip | unzipped-folder> [width] [height]
//
// What it checks:
//   1. Status on launch, partway through and on the last page before Finish (expected: incomplete).
//   2. Status after "Finish course" (expected: completed / passed / progress 1).
// It plays through every gated page with the reference course's selectors
// (MCQs, sorts, error review, role cards, steps, ratings, reflections).
// Uses the Playwright that is pre-installed in the cloud environment.

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const src = process.argv[2];
const W = +(process.argv[3] || 1366), H = +(process.argv[4] || 768);
if (!src) { console.error('Usage: node run.js <export.zip|folder> [width] [height]'); process.exit(1); }

let root = path.resolve(src);
if (root.endsWith('.zip')) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scorm-'));
  execFileSync('unzip', ['-q', '-o', root, '-d', dir]);
  root = dir;
}
const manifest = fs.readFileSync(path.join(root, 'imsmanifest.xml'), 'utf8');
const launch = (manifest.match(/href="(driver\/index\.html[^"]*)"/) || manifest.match(/adlcp:scormType="sco"[^>]*href="([^"]+)"/) || [])[1];
if (!launch) { console.error('No SCO launch file found in imsmanifest.xml'); process.exit(1); }
console.log('Manifest:', (manifest.match(/schemaversion>([^<]*)/) || [])[1], '| launch:', launch);

const LMS = `<!doctype html><html><body style="margin:0"><script>
window.lmsLog=[]; window.cmi={"cmi.completion_status":"not attempted","cmi.success_status":"unknown","cmi.entry":"ab-initio","cmi.mode":"normal","cmi.learner_id":"t1","cmi.learner_name":"Test, Learner","cmi.suspend_data":"","cmi.location":"","cmi.credit":"credit"};
window.API_1484_11={Initialize(){lmsLog.push("Initialize");return"true"},Terminate(){lmsLog.push("Terminate");return"true"},
GetValue(k){return cmi[k]!==undefined?cmi[k]:(/_count$/.test(k)?"0":"")},
SetValue(k,v){cmi[k]=String(v);if(/status|progress/.test(k))lmsLog.push(k+"="+v);return"true"},
Commit(){return"true"},GetLastError(){return"0"},GetErrorString(){return""},GetDiagnostic(){return""}};
</script><iframe src="/pkg/${launch}" style="width:100vw;height:100vh;border:0"></iframe></body></html>`;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'text/xml' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/' || u === '/lms.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(LMS); }
  const f = path.join(root, u.replace(/^\/pkg\//, ''));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

server.listen(0, async () => {
  const port = server.address().port;
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  let ok = false;
  try {
    await pg.goto(`http://localhost:${port}/lms.html`);
    let p = null;
    for (let t = 0; t < 60 && !p; t++) { await pg.waitForTimeout(500); p = pg.frames().find(f => f.url().includes('/templates/content/')); }
    if (!p) throw new Error('Course frame not found (is the embed a zip archive?)');
    await p.waitForSelector('#count');
    const st = () => pg.evaluate(() => [cmi['cmi.completion_status'], cmi['cmi.success_status'], cmi['cmi.progress_measure'] || '0'].join(' / '));
    const idx = async () => (await p.textContent('#count')).match(/(\d+) of (\d+)/);
    const results = { launch: await st() };
    const total = +(await idx())[2];
    for (let n = 0; n < total - 1; n++) {
      const before = (await idx())[1];
      await p.click('#btn-next', { force: true }); await p.waitForTimeout(40);
      if ((await idx())[1] !== before) continue;
      for (const r of await p.$$('[data-conf]')) { if ((await r.getAttribute('value')) === '2') await r.check(); }
      if (await p.$('[data-mcq]')) { for (const o of await p.$$('.opt input')) { await o.check(); await p.click('[data-check]'); if (await p.$('.fb.right')) break; } }
      for (const r of await p.$$('[data-role]')) await r.click();
      if (await p.$('#step-all') && await p.isVisible('#step-all')) await p.click('#step-all');
      for (const row of await p.$$('[data-cls]')) { for (const bt of await row.$$('[data-pick]')) { await bt.click(); if (await row.$('.mini-fb.right')) break; } }
      if (await p.$('#spot-check')) { for (const i of [1, 3, 4, 6]) await p.check('#sp-' + i); await p.click('#spot-check'); }
      for (const ta of await p.$$('[data-refl]')) await ta.fill('I will check the trust document carefully.');
      await p.waitForTimeout(40); await p.click('#btn-next'); await p.waitForTimeout(40);
      if (n === Math.floor(total / 2)) results.midway = await st();
    }
    await pg.waitForTimeout(1500);
    results.lastPageBeforeFinish = await st();
    await p.click('#btn-next'); await pg.waitForTimeout(3000);
    results.afterFinish = await st();
    console.log(results);
    ok = !/completed|passed/.test(results.launch + results.midway + results.lastPageBeforeFinish) && results.afterFinish.startsWith('completed / passed');
  } catch (e) { console.error(e.message); }
  console.log(ok ? 'PASS: incomplete until Finish, completed/passed after.' : 'FAIL');
  if (errs.length) console.log('Page errors:', errs);
  await b.close(); server.close(); process.exit(ok ? 0 : 1);
});
