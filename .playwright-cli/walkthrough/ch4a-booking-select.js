async page => {
  await page.evaluate(() => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  await page.waitForTimeout(700);

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 450px; padding: 14px 18px; border-radius: 14px; background: rgba(20, 60, 51, 0.95); border: 1.5px solid #DEC7A8; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #DEC7A8; margin-bottom: 4px;">5 · How to Book — Live Estimate &amp; 2-Day Date Picker</div>
      <div style="font-size: 14px; line-height: 1.45;">Tick services and Salon or House Call to calculate the live total, then pick a date at least 2 days ahead.</div>
    </div>
  `);

  await page.locator('label.service-check-label', { hasText: 'Gel hand' }).click();
  await page.locator('label.service-check-label', { hasText: 'French' }).click();
  await page.locator('label.visit-radio-label', { hasText: 'House call: Atlantis' }).click();
  await page.waitForTimeout(600);

  await page.locator('input[aria-label="Preferred appointment date"]').click();
  await page.waitForTimeout(1000);
  await page.locator('.flatpickr-calendar.open span.flatpickr-day:not(.flatpickr-disabled)').nth(2).click();
  await page.locator('#booking-time-slots button.slot-btn', { hasText: '14:00' }).click();
  await page.waitForTimeout(800);
  await note.dispose();
}
