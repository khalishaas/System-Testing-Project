
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './src/homade_testing/khalisha/frontend',
  timeout: 100000,
  workers: 1,
  preserveOutput: 'always',

  use: {
    browserName: 'chromium',
    headless: false,
    baseURL: 'https://discord.com',
    storageState: 'playwright/.auth/discord.json',
    screenshot: 'on',
    trace: 'retain-on-failure',
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
});
