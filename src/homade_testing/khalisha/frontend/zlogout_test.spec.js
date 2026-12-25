
const { test, expect } = require('@playwright/test');

test.describe('DISCORD FRONTEND TESTING - LOGOUT', () => {

  test('FE-10 - Logout from Discord', async ({ page }) => {

    await page.goto(
      'https://discord.com/channels/1585495787708874784/1585495788375773297'
    );

    await page.waitForTimeout(5000);

    const settingsButton = page.locator(
      '[aria-label="User Settings"]'
    ).last();

    await expect(settingsButton).toBeVisible({ timeout: 15000 });
    await settingsButton.click();

    await page.waitForTimeout(3000);

    const logoutButton = page.getByText('Log Out', {
      exact: true
    });

    await expect(logoutButton).toBeVisible({ timeout: 15000 });
    await logoutButton.click();

    await page.waitForTimeout(1500);

    const confirmButton = page.getByRole('button', {
      name: /log out/i
    }).last();

    await expect(confirmButton).toBeVisible();
    await confirmButton.click();

    await expect(page).toHaveURL(/login/, {
      timeout: 20000
    });

    console.log('PASS: Successfully logged out from Discord');

  });

});
