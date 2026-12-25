
const { test, expect } = require('@playwright/test');

test.describe('DISCORD FRONTEND TESTING - REPLY MESSAGE', () => {

  test('FE-09 - Reply to Message', async ({ page }) => {

    await page.goto(
      'https://discord.com/channels/1585495787708874784/1585495788375773297'
    );

    await page.waitForTimeout(5000);

    const message = page.getByText(
      'Testing Khalisha',
      { exact: true }
    );

    await expect(message).toBeVisible({ timeout: 15000 });
    await message.hover();

    const moreButton = page.locator('[aria-label="More"]').last();
    await moreButton.click();

    await page.getByText('Reply', { exact: true }).click();

    await page.waitForTimeout(1500);

    const editor = page.locator('[contenteditable="true"]').last();

    await editor.fill('FE04 - Reply testing using Playwright');
    await editor.press('Enter');

    await expect(
      page.getByText('FE04 - Reply testing using Playwright', {
        exact: true
      })
    ).toBeVisible({ timeout: 15000 });

    console.log('PASS: Message successfully replied');

  });

});
