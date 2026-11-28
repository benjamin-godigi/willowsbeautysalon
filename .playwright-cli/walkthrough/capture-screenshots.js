async page => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/01-website-hero.png' });

  await page.evaluate(() => {
    const el = document.getElementById('prices');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    window.scrollBy(0, -105);
  });
  await page.waitForTimeout(450);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/02-price-menu-filters.png' });

  await page.locator('#toggle-demo-btn').click();
  await page.evaluate(() => {
    const el = document.getElementById('gallery');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    window.scrollBy(0, -105);
  });
  await page.waitForTimeout(450);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/03-demo-toggle-highlight.png' });
  await page.locator('#toggle-demo-btn').click();

  await page.context().on('page', async newPage => {
    await newPage.close().catch(() => {});
  });
  await page.evaluate(() => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    window.scrollBy(0, -90);
  });
  await page.waitForTimeout(350);
  await page.locator('label.service-check-label', { hasText: 'Gel hand' }).click();
  await page.locator('label.service-check-label', { hasText: 'French' }).click();
  await page.locator('label.visit-radio-label', { hasText: 'House call: Atlantis' }).click();
  await page.locator('#booking-time-slots button.slot-btn', { hasText: '14:00' }).click();
  await page.locator('#client-name').fill('Chloe Daniels');
  await page.locator('#client-phone').fill('082 555 0142');
  await page.locator('#client-notes').fill('Short almond shape');
  await page.locator('#booking-submit-btn').click();
  await page.waitForTimeout(500);
  await page.locator('#booking-success-box').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/04-whatsapp-booking-ready.png' });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/05-mobile-responsive.png' });

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000/social/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(450);
  await page.screenshot({ path: '.aistudio/artifacts/computer_use/06-social-pack-canva-kit.png' });
}
