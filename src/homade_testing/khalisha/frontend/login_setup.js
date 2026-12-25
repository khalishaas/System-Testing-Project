const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://discord.com/login');

  console.log('Silakan login Discord secara manual.');

  await page.waitForURL(
    url => url.pathname.startsWith('/channels'),
    { timeout: 0 }
  );

  await context.storageState({
    path: 'playwright/.auth/discord.json',
    indexedDB: true
  });

  console.log('LOGIN BERHASIL! Session saved.');

  await browser.close();
})();