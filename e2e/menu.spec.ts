import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true });

// State classes must still win the cascade after a ClientRouter swap, which
// re-orders stylesheets (inlined critical CSS used to land last and beat them).
test('menu and scroll-up still show after navigating to a case', async ({ page }) => {
	const toggle = page.locator('#nav-toggle');
	const menu = page.locator('#nav-menu');

	await page.goto('/');
	for (const slug of ['wibx', 'ericsson', 'wibx']) {
		await toggle.tap();
		await expect(menu).toBeInViewport({ ratio: 0.9 });
		await page.locator(`.nav-menu-case[href="/case-studies/${slug}/"]`).tap();
		await page.waitForURL(`**/case-studies/${slug}/`);
		await expect(menu).not.toBeInViewport();
	}

	await page.evaluate(() => window.scrollTo(0, 1500));
	await expect(page.locator('#scroll-up')).toHaveCSS('opacity', '1');
});
