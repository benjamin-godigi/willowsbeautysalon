async page => {
  await page.goto('http://localhost:3000/social/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 490px; padding: 14px 18px; border-radius: 14px; background: rgba(74, 24, 56, 0.95); border: 1.5px solid #F1B89E; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #F1B89E; margin-bottom: 4px;">7 · Deliverable B — 14-Day Social Pack &amp; Canva Kit</div>
      <div style="font-size: 14px; line-height: 1.45;">Reads from the same js/content.js file: toggle Example Renders vs. Textless Canva Backgrounds, plus 14-day calendar, Reels &amp; 40 captions.</div>
    </div>
  `);

  await page.waitForTimeout(1200);
  await page.locator('#mode-bg-btn').click();
  await page.waitForTimeout(1500);
  await page.locator('#mode-example-btn').click();
  await page.waitForTimeout(1000);

  await page.evaluate(() => {
    const el = document.getElementById('calendar');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(1600);

  await page.evaluate(() => {
    const el = document.getElementById('reels');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(1400);
  await note.dispose();

  const outro = await page.screencast.showOverlay(`
    <div style="position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(20, 60, 51, 0.84); backdrop-filter: blur(8px); font-family: 'Plus Jakarta Sans', system-ui, sans-serif;">
      <div style="max-width: 740px; padding: 42px 46px; border-radius: 28px; background: #FAF7F2; border: 2px solid #DEC7A8; box-shadow: 0 28px 70px rgba(0,0,0,0.38); color: #1F191C;">
        <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #143C33; margin-bottom: 10px;">Summary — Ready to Present &amp; Edit</div>
        <h2 style="margin: 0 0 18px; font-size: 34px; line-height: 1.15; color: #4A1838; font-family: Georgia, serif;">How to Use &amp; Update Your Kit</h2>
        <ul style="margin: 0 0 22px; padding-left: 20px; font-size: 16px; line-height: 1.65; color: #362A30;">
          <li><strong>Preview offline anytime:</strong> Open <code>index.html</code> or <code>social/index.html</code> directly in any browser.</li>
          <li><strong>Update in one place:</strong> Edit prices, hours, phone, or gallery items in <code>js/content.js</code>.</li>
          <li><strong>Export &amp; post:</strong> Use the 60 PNGs in <code>social/exports/</code> (textless Canva frames + sample posts).</li>
          <li><strong>Deploy for free:</strong> Drag-and-drop the folder to Netlify, Vercel, or GitHub Pages.</li>
        </ul>
      </div>
    </div>
  `);
  await page.waitForTimeout(3200);
  await outro.dispose();
}
