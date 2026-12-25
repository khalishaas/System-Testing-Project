
const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  console.log('Starting Discord authentication setup...');

  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Opening Discord login page...');

  await page.goto('https://discord.com/login');

  console.log('Silakan login Discord secara manual.');

  await page.waitForURL('**/channels/**', {
    timeout: 0
  });

  fs.mkdirSync('.auth', { recursive: true });

  await context.storageState({
    path: '.auth/discord.json'
  });

  console.log('Discord login session berhasil disimpan.');

  await browser.close();
})();
