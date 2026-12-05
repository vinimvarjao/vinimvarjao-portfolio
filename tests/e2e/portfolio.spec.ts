import { expect, test } from "../fixtures";

test.describe("Portfolio Core Functionality", () => {
	test.beforeEach(async ({ portfolioPage }) => {
		await portfolioPage.goto();
	});

	test("hero section elements are visible", async ({ portfolioPage }) => {
		await expect(portfolioPage.heroTitle).toBeVisible();
		await expect(portfolioPage.heroTitle).toContainText(/Growth/i);
		await expect(portfolioPage.heroTitle).toContainText(/Engineer/i);
		await expect(
			portfolioPage.page.getByText(/paid media, and automation/i),
		).toBeVisible();
		await expect(portfolioPage.viewProjectsBtn).toBeVisible();
	});

	test("navigation links are present and visible", async ({
		portfolioPage,
	}) => {
		await expect(portfolioPage.brand).toBeVisible();
		await expect(portfolioPage.navWork).toBeVisible();
		await expect(portfolioPage.navAbout).toBeVisible();
		await expect(portfolioPage.navContact).toBeVisible();
	});

	test("availability badge is displayed", async ({ portfolioPage }) => {
		await expect(portfolioPage.statusBadge).toBeVisible();
		await expect(portfolioPage.statusBadge).toContainText(
			"Available for new opportunities",
		);
	});

	test("view projects button scrolls to work section", async ({
		portfolioPage,
	}) => {
		await portfolioPage.clickViewProjects();
		await expect(portfolioPage.sectionWorks).toBeInViewport();
	});

	test("project grid displays correct number of projects", async ({
		portfolioPage,
	}) => {
		const count = await portfolioPage.getProjectCount();
		expect(count).toBeGreaterThanOrEqual(4);
	});

	test("campaign results are anonymized", async ({ portfolioPage }) => {
		const results = portfolioPage.page.locator("#results");
		await expect(results).toContainText("23.41x");
		await expect(results).toContainText("R$ 0.44");
		await expect(results).toContainText("26.6x");
		await expect(portfolioPage.page.locator("main")).not.toContainText(
			/Moov|IOL|Larissa|Geedu|Confraria|Abrazo/,
		);
	});

	test("automations are listed without source links", async ({
		portfolioPage,
	}) => {
		const automations = portfolioPage.page.locator("#automations");
		await expect(automations.getByRole("heading", { level: 4 })).toHaveCount(5);
		await expect(automations.getByRole("link")).toHaveCount(0);
		await expect(automations).toContainText("CRM to Meta Conversions API");
	});

	test("contact section lists every channel", async ({ portfolioPage }) => {
		const contact = portfolioPage.page.locator("#contact");
		for (const name of [
			"WhatsApp",
			"E-mail",
			"LinkedIn",
			"Instagram",
			"Twitter",
			"GitHub",
		]) {
			await expect(
				contact.getByRole("link", { name: new RegExp(name) }),
			).toBeVisible();
		}
	});

	test("project cards contain details", async ({ portfolioPage }) => {
		const firstProject = portfolioPage.projectCards.first();
		await expect(firstProject.getByRole("heading", { level: 4 })).toBeVisible();
		await expect(firstProject.locator(".card-category")).toBeVisible();
		await expect(firstProject.locator(".tag").first()).toBeVisible();
	});

	test("the approach section is visible", async ({ portfolioPage }) => {
		await expect(portfolioPage.sectionAbout).toBeVisible();
		await expect(portfolioPage.page.getByText("The Approach")).toBeVisible();
	});

	test("footer displays social links", async ({ portfolioPage }) => {
		await expect(portfolioPage.footer).toBeVisible();
		await expect(
			portfolioPage.footer.getByRole("link", { name: /GitHub/i }),
		).toBeVisible();
		const expected = [
			["LinkedIn", "https://www.linkedin.com/in/vinimvarjao/"],
			["Instagram", "https://www.instagram.com/vinimvarjao/"],
			["Twitter", "https://x.com/vinimvarjao"],
			["E-mail", "mailto:vinimvarjao@gmail.com"],
			["GitHub", "https://github.com/vinimvarjao"],
		] as const;
		for (const [name, href] of expected) {
			await expect(
				portfolioPage.footer.getByRole("link", { name: new RegExp(name) }),
			).toHaveAttribute("href", href);
		}
		await expect(
			portfolioPage.footer.getByRole("link", { name: /WhatsApp/ }),
		).toHaveAttribute("href", /^https:\/\/wa\.me\/5579981370707/);
	});

	test("footer states the positioning instead of a generic slogan", async ({
		portfolioPage,
	}) => {
		await expect(portfolioPage.footer).toContainText("Growth Engineer");
		await expect(portfolioPage.footer).not.toContainText(
			"Product Engineering mindset",
		);
	});

	test("contains the real projects: GitHub links, plus a case study for the private one", async ({
		portfolioPage,
	}) => {
		await expect(
			portfolioPage.page.getByRole("heading", { name: "Dindinho" }),
		).toBeVisible();
		await expect(
			portfolioPage.page.getByRole("heading", { name: "CheckFacil" }),
		).toBeVisible();
		await expect(
			portfolioPage.page.getByRole("heading", { name: /Lojinho/i }),
		).toHaveCount(0);
		await expect(
			portfolioPage.page.getByRole("heading", { name: "Central Cria 6D" }),
		).toBeVisible();

		// Check if each project card has a link (GitHub or Live)
		const projectLinks = portfolioPage.page
			.locator("#code-projects .card")
			.getByRole("link");
		const count = await projectLinks.count();
		expect(count).toBe(3);

		// Specifically check for 'View Source' or 'GitHub'
		await expect(
			portfolioPage.page
				.getByRole("link", { name: /View Source|GitHub/i })
				.first(),
		).toBeVisible();
	});
});

test.describe("Portfolio Premium Features", () => {
	test.beforeEach(async ({ portfolioPage }) => {
		await portfolioPage.goto();
	});

	test("dark mode toggle changes theme", async ({ portfolioPage }) => {
		// Default should be light (no .dark class on html)
		const html = portfolioPage.page.locator("html");
		await expect(html).not.toHaveClass(/dark/);

		// Click toggle
		await portfolioPage.darkModeToggle.click();
		await expect(html).toHaveClass(/dark/);
		await expect(portfolioPage.darkModeToggle).toContainText(/LIGHT/i);

		// Toggle back
		await portfolioPage.darkModeToggle.click();
		await expect(html).not.toHaveClass(/dark/);
	});

	test("skills marquee is visible", async ({ portfolioPage }) => {
		await expect(portfolioPage.marquee).toBeVisible();
		await expect(portfolioPage.marquee).toContainText(/React/i);
	});

	test("stickers are present and tied to evidence", async ({
		portfolioPage,
	}) => {
		const count = await portfolioPage.stickers.count();
		expect(count).toBeGreaterThanOrEqual(4);
		await expect(portfolioPage.stickers).toContainText([
			"PAID MEDIA + CODE",
			"AUTOMATION WITH n8n",
			"TEST-DRIVEN",
			"MEASURED IN ROAS",
		]);
	});
});
