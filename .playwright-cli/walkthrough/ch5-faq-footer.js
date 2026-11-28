async page => {
  await page.evaluate(() => {
    const el = document.getElementById('faq');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(600);

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 470px; padding: 14px 18px; border-radius: 14px; background: rgba(20, 60, 51, 0.95); border: 1.5px solid #DEC7A8; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #DEC7A8; margin-bottom: 4px;">6 · FAQ &amp; About This Preview Checklist</div>
      <div style="font-size: 14px; line-height: 1.45;">Review policy FAQs and the footer transparency panel listing every verified, flagged, and demo item.</div>
    </div>
  `);

  await page.locator('#faq-list button.faq-trigger').nth(1).click();
  await page.waitForTimeout(1300);

  await page.evaluate(() => {
    const el = document.querySelector('footer.site-footer');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(2600);
  await note.dispose();
}
