import { test, expect } from '@playwright/test';
import * as fs from 'node:fs';
import * as path from 'node:path';

test('Verify registered customer account on Transfer Funds page', async ({ page }) => {

    // Read generated credentials
    const credentialsPath = path.join(
        process.cwd(),
        'tests',
        'test-data',
        'credentials.json'
    );

    const { username, password } = JSON.parse(
        fs.readFileSync(credentialsPath, 'utf-8')
    );

    // Login
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await page.locator('input[name="username"]').fill(username);
    await page.locator('input[name="password"]').fill(password);
    await page.locator('input[value="Log In"]').click();

    await expect(page).toHaveURL(/overview\.htm/);

    // Read account number from Accounts Overview
    const accountLink = page.locator('#accountTable tbody tr')
        .first()
        .locator('td')
        .first()
        .locator('a');

    await expect(accountLink).toBeVisible();

    const accountNumber = (await accountLink.innerText()).trim();

    console.log('Registered customer:', username);
    console.log('Registered account number:', accountNumber);

    // Navigate to Transfer Funds
    await page.getByRole('link', { name: 'Transfer Funds' }).click();

    await expect(
        page.getByRole('heading', { name: 'Transfer Funds' })
    ).toBeVisible();

    // Verify source account matches registered account
    const fromAccount = page.locator('#fromAccountId');

    await expect(
        fromAccount.locator('option', { hasText: accountNumber })
    ).toHaveCount(1);

    console.log('Verified source account:', accountNumber);

    // Select the dynamically discovered source account
    
    
    // Select the same registered account as source
    // Select the same registered account as source
   // Select the same registered account as destination
  const toAccount = page.locator('#toAccountId');
  await toAccount.selectOption({ label: accountNumber });

    // Select the same registered account as destination
    // Select the same registered account as source
   await fromAccount.selectOption({ label: accountNumber });

    // Verify both dropdowns contain the same account
    await expect(fromAccount).toHaveValue(accountNumber);
    await expect(toAccount).toHaveValue(accountNumber);

    console.log('Source account:', await fromAccount.inputValue());
    console.log('Destination account:', await toAccount.inputValue());

    // Enter Rs. 100
    const amountField = page.locator('#amount');
    await expect(amountField).toBeVisible();
    await amountField.fill('100');
    await expect(amountField).toHaveValue('100');

    console.log('Transfer amount entered: Rs. 100');

    // Click Transfer button
    const transferButton = page.locator(
        'input[type="submit"][value="Transfer"]'
    );

    await expect(transferButton).toBeVisible();
    await expect(transferButton).toBeEnabled();
    await transferButton.click();

    console.log('Transfer button clicked');
});
