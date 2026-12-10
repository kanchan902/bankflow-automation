import {test, expect} from '@playwright/test';
test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.fill('input[name="username"]', 'man400');
    await page.fill('input[name="password"]', 'BankflowTest123!');
    await page.click('input[value="Log In"]');
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
    await page.waitForTimeout(2000);

console.log('Current URL:', page.url());

console.log('Page content:', await page.locator('body').innerText());
});