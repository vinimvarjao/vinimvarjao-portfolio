import { expect, test } from "@playwright/test";
import { expectNoA11yViolations } from "../utils/a11y-helper";

const CASE = "/en/projects/central-cria-6d";

test.describe("Central Cria 6D case study", () => {
	test("opens from the project card, with a walkthrough instead of GitHub", async ({
		page,
	}) => {
		await page.goto("/en");
		const card = page.locator("#code-projects .card", {
			hasText: "Central Cria 6D",
		});
		await expect(card.getByText("Private repository")).toBeVisible();
		await expect(card.getByRole("link", { name: /GitHub/i })).toHaveCount(0);
		await card.getByRole("link", { name: /case study/i }).click();
		await expect(page).toHaveURL(new RegExp(`${CASE}$`));
		await expect(
			page.getByRole("heading", { level: 1, name: "Central Cria 6D" }),
		).toBeVisible();
	});

	test("loads both screenshots", async ({ page }) => {
		await page.goto(CASE);
		const shots = page.locator("figure.case-shot img");
		await expect(shots).toHaveCount(2);
		for (const shot of await shots.all()) {
			await shot.scrollIntoViewIfNeeded();
			await expect
				.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth))
				.toBeGreaterThan(0);
		}
	});

	test("sets title and canonical for the case page", async ({ page }) => {
		await page.goto(CASE);
		await expect(page).toHaveTitle(/Central Cria 6D/);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			"href",
			"https://vinimvarjao.forjacorp.com/en/projects/central-cria-6d",
		);
	});

	test("keeps the page when switching language", async ({ page }) => {
		await page.goto(CASE);
		await page.getByRole("button", { name: "Change Language" }).click();
		await expect(page).toHaveURL(/\/pt\/projects\/central-cria-6d$/);
		await expect(page.getByText("Repositório privado").first()).toBeVisible();
	});

	test("header links lead back to the portfolio sections", async ({ page }) => {
		await page.goto(CASE);
		await page.getByRole("link", { name: "Work" }).first().click();
		await expect(page).toHaveURL(/\/en#work$/);
		await expect(page.locator("#work")).toBeInViewport();
	});

	test("has no accessibility violations in light and dark mode", async ({
		page,
	}) => {
		await page.goto(CASE);
		await expectNoA11yViolations(page);
		await page.getByRole("button", { name: "Toggle Dark Mode" }).click();
		// Colors transition for 150ms; audit only once they settle.
		await expect(page.locator("body")).toHaveCSS(
			"background-color",
			"rgb(0, 0, 0)",
		);
		await expectNoA11yViolations(page);
	});

	test("does not overflow horizontally on mobile", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(CASE);
		const overflow = await page.evaluate(
			() =>
				document.documentElement.scrollWidth -
				document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(0);
	});
});
