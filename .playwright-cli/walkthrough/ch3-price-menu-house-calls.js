async page => {
  await page.evaluate(() => {
    const el = document.getElementById('prices');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(700);

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 480px; padding: 14px 18px; border-radius: 14px; background: rgba(20, 60, 51, 0.95); border: 1.5px solid #DEC7A8; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #DEC7A8; margin-bottom: 4px;">3 · How to Use — Filterable Price Menu (R10–R200)</div>
      <div style="font-size: 14px; line-height: 1.45;">Filter by Nails, Hair, or On Request. Unpriced items ask on WhatsApp and cropped Pedicure lines are clearly flagged.</div>
    </div>
  `);

  await page.locator('#menu-filter-bar button.filter-tab', { hasText: 'Nails' }).click();
  await page.waitForTimeout(1300);
  await page.locator('#menu-filter-bar button.filter-tab', { hasText: 'Hair' }).click();
  await page.waitForTimeout(1300);
  await page.locator('#menu-filter-bar button.filter-tab', { hasText: 'All services' }).click();
  await page.waitForTimeout(900);
  await note.dispose();

  const note2 = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 480px; padding: 14px 18px; border-radius: 14px; background: rgba(74, 24, 56, 0.95); border: 1.5px solid #F1B89E; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #F1B89E; margin-bottom: 4px;">4 · What We Built — 2-Day Rule &amp; House Calls</div>
      <div style="font-size: 14px; line-height: 1.45;">Explains appointments 2 days in advance and displays verified mobile fees: Atlantis R40 and Mamre R60.</div>
    </div>
  `);
  await page.evaluate(() => {
    const el = document.getElementById('house-calls');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(2400);
  await note2.dispose();
}
