async page => {
  await page.screencast.showActions({
    cursor: 'pointer',
    duration: 650,
    style: {
      point: 'width: 18px; height: 18px; border-radius: 50%; background: rgba(189, 52, 98, 0.82); box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.88);',
      highlight: 'outline: 2px solid #BD3462; background: rgba(241, 184, 158, 0.16);',
      title: 'display: none;'
    }
  });

  const intro = await page.screencast.showOverlay(`
    <div style="position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(31, 25, 28, 0.72); backdrop-filter: blur(8px); font-family: 'Plus Jakarta Sans', system-ui, sans-serif;">
      <div style="max-width: 760px; padding: 44px 48px; border-radius: 28px; background: #FAF7F2; border: 2px solid #DEC7A8; box-shadow: 0 28px 70px rgba(0,0,0,0.38); text-align: center; color: #1F191C;">
        <div style="display: inline-block; padding: 6px 14px; border-radius: 6px; background: #143C33; color: #DEC7A8; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 16px;">Concept Preview &amp; Walkthrough</div>
        <h1 style="margin: 0 0 12px; font-size: 40px; line-height: 1.12; color: #4A1838; font-family: Georgia, serif;">Willows Beauty Salon</h1>
        <p style="margin: 0 0 26px; font-size: 17px; line-height: 1.5; color: #4B3A42;">What we built and how to use the website, interactive WhatsApp booking builder, and 14-day social media &amp; Canva pack.</p>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; font-size: 13px; font-weight: 600;">
          <span style="padding: 9px 14px; border-radius: 8px; background: #FBF5F2; border: 1px solid #DEC7A8; color: #4A1838;">Zero-build Static Site</span>
          <span style="padding: 9px 14px; border-radius: 8px; background: #FBF5F2; border: 1px solid #DEC7A8; color: #4A1838;">Verified vs. Demo Integrity</span>
          <span style="padding: 9px 14px; border-radius: 8px; background: #FBF5F2; border: 1px solid #DEC7A8; color: #4A1838;">27 Canva Templates &amp; 14-Day Pack</span>
        </div>
      </div>
    </div>
  `);
  await page.waitForTimeout(3200);
  await intro.dispose();

  const note = await page.screencast.showOverlay(`
    <div style="position: fixed; bottom: 18px; right: 18px; max-width: 470px; padding: 14px 18px; border-radius: 14px; background: rgba(20, 60, 51, 0.95); border: 1.5px solid #DEC7A8; color: #FAF7F2; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.28);">
      <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #DEC7A8; margin-bottom: 4px;">1 · What We Built — Shopfront Identity</div>
      <div style="font-size: 14px; line-height: 1.45;">Blush, plum &amp; emerald arched-window design inspired by Willows' painted sign, with self-hosted fonts and zero external CDN calls.</div>
    </div>
  `);
  await page.locator('.hero__actions a[href="#booking"]').hover();
  await page.waitForTimeout(1600);
  await page.locator('.hero__facts').hover();
  await page.waitForTimeout(1800);
  await note.dispose();
}
