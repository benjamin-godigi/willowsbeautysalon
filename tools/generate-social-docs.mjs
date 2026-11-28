import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = path.resolve(import.meta.dirname, '..');
const sandbox = { window: {}, Date, Math, Array, Object, String, Number, encodeURIComponent, RegExp };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'js/content.js'), 'utf8'), sandbox);
const C = sandbox.window.WILLOWS_CONTENT;

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

// 1. content-calendar.csv
const csvHeaders = [
  'day', 'platforms', 'format', 'pillar', 'hook', 'caption',
  'hashtags', 'cta', 'visual_brief', 'suggested_posting_time', 'content_status'
];
const csvRows = [csvHeaders.join(',')];
for (const d of C.socialPack.calendar) {
  csvRows.push([
    d.day,
    d.platforms,
    d.format,
    d.pillar,
    d.hook,
    d.caption,
    d.hashtags.join(' '),
    d.cta,
    d.visualBrief,
    d.postingTime,
    d.content_status
  ].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(rootDir, 'social/content-calendar.csv'), csvRows.join('\n') + '\n');

// 2. content-calendar.md
let calMd = `# Willows Beauty Salon — 14-Day Social Content Calendar\n\n`;
calMd += `All prices and contact details read from \`js/content.js\` (WhatsApp/Call: **${C.contact.phoneDisplay}**).\n\n`;
calMd += `| Day | Platforms | Format | Pillar | Hook | Caption | Hashtags (<=8) | CTA | Visual Brief | Time | content_status |\n`;
calMd += `| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n`;
for (const d of C.socialPack.calendar) {
  calMd += `| ${d.day} | ${d.platforms} | ${d.format} | ${d.pillar} | ${d.hook} | ${d.caption.replace(/\|/g, '\\|')} | ${d.hashtags.join(' ')} | ${d.cta} | ${d.visualBrief} | ${d.postingTime} | ${d.content_status} |\n`;
}
fs.writeFileSync(path.join(rootDir, 'social/content-calendar.md'), calMd);

// 3. reel-kit.md
let reelMd = `# Willows Beauty Salon — 5-Format Phone Reel Kit\n\n`;
reelMd += `Phone-shootable in natural daylight. No tripod or studio lighting required.\n\n`;
for (const r of C.socialPack.reels) {
  reelMd += `## ${r.title} (${r.format} · ${r.durationSec}s)\n`;
  reelMd += `- **Equipment:** ${r.equipment}\n`;
  reelMd += `- **Cover template:** \`${r.coverTemplate}\`\n\n`;
  reelMd += `| Timing | Shot | On-Screen Text |\n| --- | --- | --- |\n`;
  for (const s of r.shots) {
    reelMd += `| ${s.time} | ${s.shot} | ${s.onScreenText} |\n`;
  }
  reelMd += `\n`;
}
fs.writeFileSync(path.join(rootDir, 'social/reel-kit.md'), reelMd);

// 4. extras-copy.md
const ex = C.socialPack.extras;
let extrasMd = `# Willows Beauty Salon — Profile Copy, WhatsApp Templates & 40-Caption Bank\n\n`;
extrasMd += `## Instagram Bio\n\`\`\`\n${ex.instagramBio}\n\`\`\`\n\n`;
extrasMd += `**Link text:** ${ex.instagramLinkText}\n\n`;
extrasMd += `## Facebook About\n${ex.facebookAbout}\n\n`;
extrasMd += `## WhatsApp Business Messages\n`;
extrasMd += `- **Greeting:** ${ex.whatsappBusiness.greeting}\n`;
extrasMd += `- **Away message:** ${ex.whatsappBusiness.away}\n`;
extrasMd += `- **Booking confirmation:** ${ex.whatsappBusiness.bookingConfirmation}\n`;
extrasMd += `- **Reminder:** ${ex.whatsappBusiness.bookingReminder}\n`;
extrasMd += `- **Review request:** ${ex.whatsappBusiness.reviewRequest}\n\n`;
extrasMd += `### Quick Replies\n`;
for (const q of ex.whatsappBusiness.quickReplies) {
  extrasMd += `- \`${q.shortcut}\`: ${q.text}\n`;
}
extrasMd += `\n## 40-Caption Bank\n`;
for (const c of ex.captionBank) {
  extrasMd += `${c}\n`;
}
fs.writeFileSync(path.join(rootDir, 'social/extras-copy.md'), extrasMd);

// 5. CANVA-HANDOFF.md
let canvaMd = `# Willows Beauty Salon — Canva Handoff Kit & Brand Sheet\n\n`;
canvaMd += `## 1. Brand Colour Palette\n\n| Name | Hex | Usage |\n| --- | --- | --- |\n`;
for (const p of C.canvaHandoff.palette) {
  canvaMd += `| ${p.name} | \`${p.hex}\` | ${p.usage} |\n`;
}
canvaMd += `\n## 2. Fonts\n\n| Role | Canva Font | Weight |\n| --- | --- | --- |\n`;
for (const f of C.canvaHandoff.fonts) {
  canvaMd += `| ${f.role} | ${f.canvaEquivalent} | ${f.weight} |\n`;
}
canvaMd += `\n## 3. Exact Canvas Sizes & Safe Zones\n\n| Format | Dimensions | Safe Margin (Top / Right / Bottom / Left px) |\n| --- | --- | --- |\n`;
for (const s of C.socialPack.sizes) {
  canvaMd += `| ${s.label} | ${s.width} × ${s.height} px | ${s.safeMargin.top} / ${s.safeMargin.right} / ${s.safeMargin.bottom} / ${s.safeMargin.left} |\n`;
}
canvaMd += `\n## 4. Named Text Slot Specs (Per Format)\n\n`;
canvaMd += `> **Important Canva Note:** Always upload the **textless background PNG** from \`social/exports/backgrounds/\` and add native Canva text layers on top. Do **not** upload an SVG expecting Canva to preserve editable text boxes — Canva flattens or converts text paths.\n\n`;
canvaMd += `### IG Feed Portrait (1080 × 1350)\n`;
canvaMd += `- **slot_wordmark:** x=88, y=96, w=904, font=Alex Brush 82pt, align=left\n`;
canvaMd += `- **slot_eyebrow:** x=88, y=184, w=904, font=Plus Jakarta Sans 22pt SemiBold, tracking=180, align=left\n`;
canvaMd += `- **slot_headline:** x=88, y=310, w=904, font=Cormorant Garamond 66pt SemiBold, align=left\n`;
canvaMd += `- **slot_body_or_menu:** x=88, y=430, w=904, font=Plus Jakarta Sans 32pt Regular / Cormorant Garamond 40pt prices (right-aligned)\n`;
canvaMd += `- **slot_cta:** x=88, y=1190, w=904, font=Plus Jakarta Sans 26pt SemiBold, align=left\n\n`;
canvaMd += `### IG Square / Carousel (1080 × 1080)\n`;
canvaMd += `- **slot_wordmark:** x=88, y=88, w=904, font=Alex Brush 74pt, align=left\n`;
canvaMd += `- **slot_headline:** x=88, y=260, w=904, font=Cormorant Garamond 58pt SemiBold, align=left\n`;
canvaMd += `- **slot_body:** x=88, y=365, w=904, font=Plus Jakarta Sans 30pt Regular\n`;
canvaMd += `- **slot_cta:** x=88, y=940, w=904, font=Plus Jakarta Sans 24pt SemiBold\n\n`;
canvaMd += `### Story / Reel Cover / WA Status (1080 × 1920)\n`;
canvaMd += `- **slot_wordmark:** x=84, y=250, w=912, font=Alex Brush 84pt, align=center\n`;
canvaMd += `- **slot_headline:** x=84, y=540, w=912, font=Cormorant Garamond 72pt SemiBold, align=center\n`;
canvaMd += `- **slot_interactive_zone (Poll / Quiz / Slots):** x=84, y=760, w=912, h=580\n`;
canvaMd += `- **slot_cta:** x=84, y=1560, w=912, font=Plus Jakarta Sans 28pt SemiBold, align=center\n\n`;
canvaMd += `### Facebook Post (1200 × 630) & Cover (820 × 312)\n`;
canvaMd += `- Keep all text inside safe margins (64px top/bottom, 84px sides on Post; 36px top/bottom, 72px sides on Cover) so mobile profile crop does not clip phone numbers.\n\n`;
canvaMd += `## 5. Step-by-Step Guide to Turn Background PNGs into Editable Canva Templates\n`;
canvaMd += `1. Create a new Canva design with the exact pixel dimensions above.\n`;
canvaMd += `2. Upload the matching textless PNG from \`social/exports/backgrounds/<template-id>.png\`.\n`;
canvaMd += `3. Right-click the image in Canva -> **Set image as background** (lock the layer).\n`;
canvaMd += `4. Turn on **File -> Settings -> Show margins** and verify text stays inside the safe margins.\n`;
canvaMd += `5. Add Canva text boxes matching the named slots above (\`Alex Brush\`, \`Cormorant Garamond\`, \`Plus Jakarta Sans\`).\n`;
canvaMd += `6. For any post using sample reviews, placeholder photos, or sample slots, keep a clear **Sample** tag only while previewing, and remove it once real client photos/quotes replace the demo.\n\n`;
canvaMd += `## 6. Asset Folder Structure\n\`\`\`\nsocial/\n  index.html\n  template-renderer.html\n  content-calendar.csv\n  content-calendar.md\n  reel-kit.md\n  extras-copy.md\n  CANVA-HANDOFF.md\n  exports/\n    backgrounds/   # Textless PNGs at exact pixel sizes\n    examples/      # Example renders with sample copy\n    highlights/    # 6 Highlight cover PNGs (1080x1920)\n\`\`\`\n`;

fs.writeFileSync(path.join(rootDir, 'social/CANVA-HANDOFF.md'), canvaMd);
console.log('Generated social calendar CSV/MD, reel-kit.md, extras-copy.md, and CANVA-HANDOFF.md');
