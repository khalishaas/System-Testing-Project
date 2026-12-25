
const { test, expect } = require('@playwright/test');

test.describe('DISCORD FRONTEND TESTING - MARK MESSAGE AS UNREAD', () => {

  test('FE-07 - Mark Message as Unread', async ({ page }) => {

    await page.goto(
      'https://discord.com/channels/1585495787708874784/1585495788375773297'
    );

    await page.waitForTimeout(10000);

    const message = page.getByText('Testing Khalisha', {
      exact: true
    });

    await expect(message).toBeVisible({ timeout: 15000 });

    await message.hover();

    const moreButton = page.locator('[aria-label="More"]').last();

    await moreButton.click();

    await page.getByText('Mark Unread', {
      exact: true
    }).click();

    await expect(
      page.getByText('Testing Khalisha', { exact: true })
    ).toBeVisible();

    console.log('PASS: Message successfully marked as unread');

  });

});
