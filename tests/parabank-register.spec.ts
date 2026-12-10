import { test, expect } from '@playwright/test';


test('New customer should register successfully', async ({ page }) => {

    const username = 'man400';
    const password = 'BankflowTest123!';
    // Step 1: Open ParaBank homepage
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // Step 2: Verify homepage title
    await expect(page).toHaveTitle(/ParaBank/);

    // Step 3: Click the Register link
    await page.getByRole('link', { name: 'Register' }).click();

    // Step 4: Verify registration page is displayed
    await expect(page.getByText('Signing up is easy!')).toBeVisible();

    // Step 5: Fill in customer details
    await page.locator('[name="customer.firstName"]').fill('Johkn');

    await page.locator('[name="customer.lastName"]').fill('Doe');

    await page.locator('[name="customer.address.street"]').fill('123 Main St');

    await page.locator('[name="customer.address.city"]').fill('Anytown');

    await page.locator('[name="customer.address.state"]').fill('CA');

    await page.locator('[name="customer.address.zipCode"]').fill('12345');

    await page.locator('[name="customer.phoneNumber"]').fill('5551234567');

    await page.locator('[name="customer.ssn"]').fill('123456789');

    // Step 6: Create a unique username and password
    
    await page.locator('[name="customer.username"]').fill(username);

    await page.locator('[name="customer.password"]').fill(password);

    await page.locator('[name="repeatedPassword"]').fill(password);

    // Step 7: Click the Register button
    await page.locator('input[value="Register"]').click();

    // Step 8: Verify successful registration
    await expect(
        page.getByText(/Your account was created successfully/)
    ).toBeVisible();

    // Step 9: Print newly created credentials
    console.log('Registration successful!');
    console.log('Username:', username);
    console.log('Password:', password);

});