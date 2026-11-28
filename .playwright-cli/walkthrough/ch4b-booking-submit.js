async page => {
  page.context().on('page', async newPage => {
    await newPage.close().catch(() => {});
  });

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; left: 18px; max-width: 440px; padding: 14px 18px; border-radius: 14px; background: rgba(74, 24, 56, 0.95); border: 1.5px solid #F1B89E; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #F1B89E; margin-bottom: 4px;">5b · How to Book — Pre-Filled WhatsApp Summary</div>
      <div style="font-size: 14px; line-height: 1.45;">Enter client name &amp; SA mobile number to generate a ready-to-send WhatsApp booking message to 071 039 2095.</div>
    </div>
  `);

  await page.locator('#client-name').scrollIntoViewIfNeeded();
  await page.locator('#client-name').pressSequentially('Chloe Daniels', { delay: 35 });
  await page.locator('#client-phone').pressSequentially('082 555 0142', { delay: 35 });
  await page.locator('#client-notes').pressSequentially('Short almond shape', { delay: 25 });
  await page.locator('#booking-submit-btn').click();
  await page.waitForTimeout(450);
  await page.locator('#booking-success-box').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2600);
  await note.dispose();
}
