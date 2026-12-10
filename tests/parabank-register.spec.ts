
import { test, expect } from '@playwright/test';
import * as fs from 'node:fs';
import * as path from 'node:path';

// Generate random alphabetic names
function generateName(length: number): string {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    let name = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * letters.length);
        name += letters[randomIndex];
    }

    return name.charAt(0).toUpperCase() + name.slice(1);
}

// Generate random digits
function generateDigits(length: number): string {
    return Array.from(
        { length },
        () => Math.floor(Math.random() * 10)
    ).join('');
}

// Generate username: 6 lowercase letters + 8 digits
function generateUsername(): string {
    const letters = 'abcdefghijklmnopqrstuvwxyz';

    const randomName = Array.from(
        { length: 6 },
        () => letters[Math.floor(Math.random() * letters.length)]
    ).join('');

    return `${randomName}${generateDigits(8)}`;
}

test('New customer should register successfully', async ({ page }) => {

    // Generate customer details
    const firstName = generateName(8);
    const lastName = generateName(10);

    const street = `${generateDigits(4)} Main Street`;
    const city = generateName(8);
    const state = 'CA';
    const zipCode = generateDigits(5);
    const phoneNumber = generateDigits(10);
    const ssn = generateDigits(9);

    // Generate password
    const password = `Bank_${generateDigits(12)}!`;

    // Open ParaBank
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await expect(page).toHaveTitle(/ParaBank/);

    // Open registration page
    await page.getByRole('link', { name: 'Register' }).click();
    await expect(page.getByText('Signing up is easy!')).toBeVisible();

    // Fill customer information
    await page.locator('[name="customer.firstName"]').fill(firstName);
    await page.locator('[name="customer.lastName"]').fill(lastName);
    await page.locator('[name="customer.address.street"]').fill(street);
    await page.locator('[name="customer.address.city"]').fill(city);
    await page.locator('[name="customer.address.state"]').fill(state);
    await page.locator('[name="customer.address.zipCode"]').fill(zipCode);
    await page.locator('[name="customer.phoneNumber"]').fill(phoneNumber);
    await page.locator('[name="customer.ssn"]').fill(ssn);

    // Registration response locators
    const successMessage = page.getByText(
        /Your account was created successfully/i
    );

    const duplicateMessage = page.locator(
        '#customer\\.username\\.errors'
    );

    let registered = false;
    let username = '';

    // Try up to 5 generated usernames
    for (let attempt = 1; attempt <= 5; attempt++) {

        username = generateUsername();

        console.log(`Registration attempt ${attempt}: ${username}`);

        await page.locator('[name="customer.username"]').fill(username);
        await page.locator('[name="customer.password"]').fill(password);
        await page.locator('[name="repeatedPassword"]').fill(password);

        // Submit registration
        await page.locator('input[value="Register"]').click();

        // Wait for either success or duplicate username response
        await expect(
            successMessage.or(duplicateMessage)
        ).toBeVisible({ timeout: 15000 });

        if (await successMessage.isVisible()) {
            registered = true;

            // Save generated credentials for the login test
            const credentialsPath = path.join(
                process.cwd(),
                'tests',
                'test-data',
                'credentials.json'
            );

            fs.mkdirSync(path.dirname(credentialsPath), {
                recursive: true
            });

            fs.writeFileSync(
                credentialsPath,
                JSON.stringify({ username, password }, null, 2)
            );

            console.log('Credentials saved successfully!');
            console.log('Registration successful!');
            console.log('Registered username:', username);

            break;
        }

        console.log(
            `Username ${username} was rejected. Trying another username.`
        );
    }

    // Fail if all attempts were rejected
    expect(
        registered,
        'Registration failed after 5 username attempts.'
    ).toBe(true);

    // Print generated customer details (without password)
    console.log('Generated customer:', {
        firstName,
        lastName,
        street,
        city,
        state,
        zipCode,
        phoneNumber,
        ssn,
        username
    });
});
