import { expect, test } from '@playwright/test';

test.describe('contact form', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
		await page.locator('[data-contact-open]:visible').first().click();
		await expect(page.locator('#contact-drawer form')).toBeVisible();
	});

	test('blocks an empty submit', async ({ page }) => {
		let posted = false;
		await page.route('https://formsubmit.co/**', (route) => ((posted = true), route.abort()));

		await page.locator('#submit-button').click();

		await expect(page.locator('#name')).toHaveJSProperty('validity.valueMissing', true);
		expect(
			await page
				.locator('#contact-drawer form')
				.evaluate((f: HTMLFormElement) => f.checkValidity()),
		).toBe(false);
		expect(posted).toBe(false);
	});

	test('rejects an invalid email', async ({ page }) => {
		await page.locator('#name').fill('John Doe');
		await page.locator('#email').fill('not-an-email');
		await page.locator('#message').fill('Hello');
		await page.locator('#submit-button').click();

		await expect(page.locator('#email')).toHaveJSProperty('validity.typeMismatch', true);
	});

	test('posts the message to FormSubmit', async ({ page }) => {
		const action = await page.locator('#contact-drawer form').getAttribute('action');
		expect(action).toMatch(/^https:\/\/formsubmit\.co\/.+@.+/);

		// Intercept: never send a real email from a test run.
		const request = page.waitForRequest((r) => r.url() === action && r.method() === 'POST');
		await page.route('https://formsubmit.co/**', (route) =>
			route.fulfill({ status: 200, body: 'ok' }),
		);

		await page.locator('#name').fill('John Doe');
		await page.locator('#email').fill('test@example.com');
		await page.locator('#message').fill('This is a test message.');
		await page.locator('#submit-button').click();

		const body = new URLSearchParams((await request).postData() ?? '');
		expect(body.get('name')).toBe('John Doe');
		expect(body.get('email')).toBe('test@example.com');
		expect(body.get('message')).toBe('This is a test message.');
		expect(body.get('_next')).toMatch(/\/thanks$/);
	});
});
