import { expect, test } from "@playwright/test";

const SITE_URL = "https://vinimvarjao.forjacorp.com";

test.describe("SEO metadata", () => {
	for (const path of ["/pt", "/en", "/en/bio"]) {
		test(`${path} exposes its own canonical URL`, async ({ page }) => {
			await page.goto(path);

			await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
				"href",
				`${SITE_URL}${path}`,
			);
		});
	}

	test("portfolio pages are titled around the person and the role", async ({
		page,
	}) => {
		await page.goto("/en");
		await expect(page).toHaveTitle(/Vinícius Varjão.*Growth Engineer/);

		await page.goto("/pt");
		await expect(page).toHaveTitle(/Vinícius Varjão.*Growth Engineer/);
	});

	test("serves the sitemap and llms.txt as real files", async ({ request }) => {
		const sitemap = await request.get("/sitemap.xml");
		expect(sitemap.headers()["content-type"]).toContain("xml");

		const llms = await request.get("/llms.txt");
		expect(await llms.text()).toMatch(/^# Vinícius Varjão/);
	});
});
