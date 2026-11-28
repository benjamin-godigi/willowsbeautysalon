async page => {
  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 470px; padding: 14px 18px; border-radius: 14px; background: rgba(74, 24, 56, 0.95); border: 1.5px solid #F1B89E; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #F1B89E; margin-bottom: 4px;">2 · How to Pitch — Show Demo Content Toggle</div>
      <div style="font-size: 14px; line-height: 1.45;">Click "Show demo content" in the top bar to highlight every placeholder item (gallery, reviews, hours, FAQ) for owner review.</div>
    </div>
  `);

  await page.locator('#toggle-demo-btn').click();
  await page.waitForTimeout(1400);

  await page.evaluate(() => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(1800);

  await page.evaluate(() => {
    const el = document.getElementById('gallery');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(2000);

  await page.locator('#toggle-demo-btn').click();
  await page.waitForTimeout(600);
  await note.dispose();
}
