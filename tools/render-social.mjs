import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { promisify } from 'node:util';
import vm from 'node:vm';

const execFileAsync = promisify(execFile);
const rootDir = path.resolve(import.meta.dirname, '..');
const sandbox = { window: {}, Date, Math, Array, Object, String, Number, encodeURIComponent, RegExp };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'js/content.js'), 'utf8'), sandbox);
const C = sandbox.window.WILLOWS_CONTENT;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png'
};

fs.mkdirSync(path.join(rootDir, 'social/exports/backgrounds'), { recursive: true });
fs.mkdirSync(path.join(rootDir, 'social/exports/examples'), { recursive: true });
fs.mkdirSync(path.join(rootDir, 'social/exports/highlights'), { recursive: true });

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  const relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
  const fullPath = path.join(rootDir, relPath);
  if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(fullPath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}/social/template-renderer.html`;

const jobs = [];
for (const tpl of C.socialPack.templates) {
  const sz = C.socialPack.sizes.find((s) => s.id === tpl.format);
  jobs.push({
    url: `${baseUrl}?id=${encodeURIComponent(tpl.id)}&mode=background`,
    width: sz.width,
    height: sz.height,
    out: `social/exports/backgrounds/${tpl.id}.png`
  });
  jobs.push({
    url: `${baseUrl}?id=${encodeURIComponent(tpl.id)}&mode=example`,
    width: sz.width,
    height: sz.height,
    out: `social/exports/examples/${tpl.id}.png`
  });
}
for (const hl of C.socialPack.highlights) {
  jobs.push({
    url: `${baseUrl}?highlight=${encodeURIComponent(hl.id)}&mode=example`,
    width: 1080,
    height: 1920,
    out: `social/exports/highlights/${hl.id}.png`
  });
}

try {
  await execFileAsync('playwright-cli', ['-s=social-export', 'open', '--browser=chromium', `${baseUrl}?id=menu-nails&mode=example`], { cwd: rootDir });
  const batchScript = `async (page) => {
    const jobs = ${JSON.stringify(jobs)};
    for (const j of jobs) {
      await page.setViewportSize({ width: j.width, height: j.height });
      await page.goto(j.url, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: j.out });
    }
    return jobs.length;
  }`;
  await execFileAsync('playwright-cli', ['-s=social-export', 'run-code', batchScript], { cwd: rootDir, maxBuffer: 10 * 1024 * 1024 });
  console.log(`Exported ${jobs.length} exact-pixel social PNGs into social/exports/`);
} finally {
  try {
    await execFileAsync('playwright-cli', ['-s=social-export', 'close'], { cwd: rootDir });
  } catch {
    // ignore close error if already closed
  }
  server.close();
}
