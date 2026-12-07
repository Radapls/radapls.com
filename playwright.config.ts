import { defineConfig, devices } from '@playwright/test';

// Runs against the production build: `astro dev` answers every route with
// HTTP 404 (withastro/astro#18223), so status checks need `astro preview`.
const PORT = 4321;

export default defineConfig({
	testDir: 'e2e',
	forbidOnly: !!process.env.CI,
	// CI: inline annotations on the PR + an HTML report uploaded on failure
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: { baseURL: `http://localhost:${PORT}` },
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	webServer: {
		command: `pnpm astro build && pnpm astro preview --port ${PORT}`,
		// Astro 7 auto-daemonizes preview when it detects an AI agent, which
		// orphans the server; any value here disables that detection.
		env: { ASTRO_PREVIEW_BACKGROUND: 'off' },
		url: `http://localhost:${PORT}`,
		reuseExistingServer: !process.env.CI,
		timeout: 180_000,
	},
});
