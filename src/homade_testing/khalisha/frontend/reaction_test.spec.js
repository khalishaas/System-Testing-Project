
const { test, expect } = require('@playwright/test');

test.describe('DISCORD FRONTEND TESTING - ADD REACTION', () => {

  test('FE-08 - Add Reaction to Message', async ({ page }) => {

    await page.goto(
      'https://discord.com/channels/1585495787708874784/1585495788375773297'
    );

    await page.waitForTimeout(5000);

    const message = page.getByText('Testing Khalisha', {
      exact: true
    });

    await expect(message).toBeVisible({ timeout: 15000 });

    await message.hover();

    const addReactionButton = page.locator(
      '[aria-label="Add Reaction"]'
    ).last();

    await addReactionButton.click();

    await page.waitForTimeout(2000);

    const emoji = page.getByRole('button', {
      name: /:thumbsup:/i
    }).first();

    await expect(emoji).toBeVisible({ timeout: 10000 });
    await emoji.click();

    console.log('PASS: Reaction successfully added to message');

  });

});
