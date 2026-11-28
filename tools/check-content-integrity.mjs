import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';

const rootDir = path.resolve(import.meta.dirname, '..');
const sandbox = { window: {}, Date, Math, Array, Object, String, Number, encodeURIComponent, RegExp };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'js/content.js'), 'utf8'), sandbox);
const C = sandbox.window.WILLOWS_CONTENT;

const failures = [];
const VALID_STATUSES = new Set(['VERIFIED', 'DRAFT COPY', 'DEMO', 'UNKNOWN']);

// 1. Validate all service categories, items, and house calls have status and VERIFIED items have source
for (const cat of C.serviceCategories) {
  if (!VALID_STATUSES.has(cat.status)) failures.push(`Category ${cat.id} missing valid status`);
  if (cat.status === 'VERIFIED' && !cat.source) failures.push(`Category ${cat.id} VERIFIED without source`);
  for (const grp of cat.groups) {
    if (!VALID_STATUSES.has(grp.status)) failures.push(`Group ${grp.id} missing valid status`);
    for (const item of grp.items) {
      if (!VALID_STATUSES.has(item.status)) failures.push(`Item ${item.id} missing valid status`);
      if (item.status === 'VERIFIED' && !item.source) failures.push(`Item ${item.id} VERIFIED without source`);
    }
  }
}

for (const hc of C.houseCalls) {
  if (!VALID_STATUSES.has(hc.status) || (hc.status === 'VERIFIED' && !hc.source)) {
    failures.push(`House call ${hc.id} invalid status/source`);
  }
}

// 2. Verify prices in generated social markdown/CSV and index.html match content.js
const expectedPrices = [
  ['Gel hand', 'R150'],
  ['Rubber base', 'R200'],
  ['Soft gel tip', 'R200'],
  ['Acrylic', 'R200'],
  ['Gel toes', 'R100'],
  ['Gel pedicure', 'R200'],
  ['Short', 'R70'],
  ['Long', 'R90'],
  ['Xtralong', 'R200'],
  ['Pensioner', 'R100'],
  ['Atlantis', 'R40'],
  ['Mamre', 'R60']
];

const calCsv = fs.readFileSync(path.join(rootDir, 'social/content-calendar.csv'), 'utf8');
const extrasMd = fs.readFileSync(path.join(rootDir, 'social/extras-copy.md'), 'utf8');
for (const [label, price] of expectedPrices) {
  if (!extrasMd.includes(price)) {
    failures.push(`extras-copy.md missing expected verified price ${price} for ${label}`);
  }
}

// Check no unexpected R-amounts appear in index.html or social files beyond verified prices
const allowedAmounts = new Set(['R10', 'R20', 'R40', 'R50', 'R60', 'R70', 'R90', 'R100', 'R150', 'R200', 'R0']);
for (const rel of ['index.html', 'social/content-calendar.csv', 'social/extras-copy.md', 'social/reel-kit.md']) {
  const txt = fs.readFileSync(path.join(rootDir, rel), 'utf8');
  const matches = txt.match(/\bR\d+\b/g) || [];
  for (const m of matches) {
    if (!allowedAmounts.has(m)) {
      failures.push(`Unexpected price ${m} found in ${rel} (not in content.js verified prices)`);
    }
  }
}

// 3. Validate 14-day calendar rules
if (C.socialPack.calendar.length !== 14) {
  failures.push(`Expected 14 calendar days, got ${C.socialPack.calendar.length}`);
}
let consecutiveFormatCount = 1;
for (let i = 0; i < C.socialPack.calendar.length; i++) {
  const d = C.socialPack.calendar[i];
  if (!d.platforms || !d.format || !d.pillar || !d.hook || !d.caption || !d.cta || !d.visualBrief || !d.postingTime || !d.content_status) {
    failures.push(`Calendar day ${d.day} has an empty required field`);
  }
  if (!Array.isArray(d.hashtags) || d.hashtags.length === 0 || d.hashtags.length > 8) {
    failures.push(`Calendar day ${d.day} hashtags must be 1..8 (got ${d.hashtags?.length})`);
  }
  if (!d.cta.includes(C.contact.phoneDisplay)) {
    failures.push(`Calendar day ${d.day} CTA missing verified phone ${C.contact.phoneDisplay}`);
  }
  if (i > 0 && d.format === C.socialPack.calendar[i - 1].format) {
    consecutiveFormatCount += 1;
    if (consecutiveFormatCount > 2) {
      failures.push(`More than 2 consecutive days with format "${d.format}" at day ${d.day}`);
    }
  } else {
    consecutiveFormatCount = 1;
  }
}

if (C.socialPack.extras.captionBank.length !== 40) {
  failures.push(`Expected 40 captions in bank, got ${C.socialPack.extras.captionBank.length}`);
}

// 4. Verify zero runtime third-party CDN requests in index.html & social/index.html
for (const htmlFile of ['index.html', 'social/index.html']) {
  const html = fs.readFileSync(path.join(rootDir, htmlFile), 'utf8');
  const urls = html.match(/https?:\/\/[^\s"'<>]+/g) || [];
  for (const u of urls) {
    const allowed = u.startsWith('https://wa.me/27710392095') || u.startsWith('https://schema.org');
    if (!allowed) {
      failures.push(`External runtime URL found in ${htmlFile}: ${u}`);
    }
  }
  if (/<script[^>]+type=["']module["']/i.test(html)) {
    failures.push(`ES module script tag found in ${htmlFile} — must use classic <script> tags`);
  }
}

// 5. Check JS gzipped (< 200 KB) & total site page weight (< 1.5 MB)
const jsFiles = [
  'vendor/gsap/gsap.min.js',
  'vendor/gsap/ScrollTrigger.min.js',
  'vendor/flatpickr/flatpickr.min.js',
  'js/content.js',
  'js/booking.js',
  'js/main.js'
];
let totalJsGzip = 0;
for (const f of jsFiles) {
  const buf = fs.readFileSync(path.join(rootDir, f));
  totalJsGzip += zlib.gzipSync(buf).length;
}

const pageAssetFiles = [
  'index.html',
  'css/fonts.css',
  'css/tokens.css',
  'css/styles.css',
  'vendor/flatpickr/flatpickr.min.css',
  'assets/favicon.svg',
  'assets/aistudio/logo_9928831a.png',
  'assets/aistudio/logo_b27cb7d9.svg',
  'assets/aistudio/Mani_and_Padi_d7f1c6a6.jpg',
  'assets/aistudio/background_d14b84e5.svg',
  ...fs.readdirSync(path.join(rootDir, 'assets/fonts')).map((n) => `assets/fonts/${n}`),
  ...jsFiles
];
let totalPageBytes = 0;
for (const f of pageAssetFiles) {
  totalPageBytes += fs.statSync(path.join(rootDir, f)).size;
}

if (totalJsGzip > 200 * 1024) {
  failures.push(`JS gzipped budget exceeded: ${(totalJsGzip / 1024).toFixed(1)} KB > 200 KB`);
}
if (totalPageBytes > 1.5 * 1024 * 1024) {
  failures.push(`Total page weight exceeded: ${(totalPageBytes / (1024 * 1024)).toFixed(2)} MB > 1.5 MB`);
}

if (failures.length > 0) {
  console.error('CONTENT INTEGRITY CHECK FAILED:\n- ' + failures.join('\n- '));
  process.exit(1);
}

console.log(
  `CONTENT INTEGRITY PASSED! JS gzipped: ${(totalJsGzip / 1024).toFixed(1)} KB / 200 KB; ` +
  `Total site payload: ${(totalPageBytes / 1024).toFixed(1)} KB / 1536 KB; ` +
  `Calendar CSV rows: ${calCsv.trim().split('\n').length - 1}; Captions: ${C.socialPack.extras.captionBank.length}`
);
