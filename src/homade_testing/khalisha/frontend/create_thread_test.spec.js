
const { test, expect } = require('@playwright/test');

test.describe('DISCORD FRONTEND TESTING - CREATE THREAD', () => {

  test('FE-06 - Create Message Thread', async ({ page }) => {

    await page.goto(
      'https://discord.com/channels/1585495787708874784/1585495788375773297'
    );

    await page.waitForTimeout(10000);

    const bodyText = await page.locator('body').innerText();

    console.log('CURRENT URL:', page.url());
    console.log('PAGE TITLE:', await page.title());
    console.log('MESSAGE FOUND:', bodyText.includes('Testing Khalisha'));
    console.log('PAGE CONTENT:', bodyText.slice(-3000));

    await expect(page.locator('body')).toBeVisible();

    const message = page.getByText('Testing Khalisha', {
      exact: true
    });

    await expect(message).toBeVisible({ timeout: 15000 });

    await message.hover();

    const moreButton = page.locator('[aria-label="More"]').last();

    await moreButton.click();

    await page.getByText('Create Thread', {
      exact: true
    }).click();

    await expect(
      page.getByText(/thread name/i)
    ).toBeVisible();

    console.log('PASS: Create Thread menu successfully opened');

  });

});
