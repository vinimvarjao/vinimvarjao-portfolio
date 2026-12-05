import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { LANGS, PAGES, renderNotFound, renderPage } from "./render-page.ts";

const template = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

describe("renderPage", () => {
	it("gives every route its own head, canonical and alternates", () => {
		const titles = new Set<string>();
		for (const lang of LANGS) {
			for (const page of PAGES) {
				const html = renderPage(template, lang, page);
				const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
				expect(title.length).toBeGreaterThan(0);
				expect(title.length).toBeLessThanOrEqual(60);
				titles.add(title);
				expect(html).toContain(
					`<html lang="${lang === "pt" ? "pt-BR" : "en"}">`,
				);
				expect(html).toContain('rel="canonical"');
				expect(html).toContain('hreflang="x-default"');
				expect(html).toContain('hreflang="pt-BR"');
			}
		}
		expect(titles.size).toBe(LANGS.length * PAGES.length);
	});

	it("puts the page text inside <noscript> in the page language", () => {
		const pt = renderPage(template, "pt", "home");
		expect(pt).toContain("<noscript>");
		expect(pt).toContain("Resultados de campanhas");
		expect(pt).toContain("23,41x");

		const central = renderPage(template, "en", "central");
		expect(central).toContain("Central Cria 6D");
		expect(central).toContain('"@type": "Article"');
		expect(central).toContain('"@type": "BreadcrumbList"');
	});

	it("keeps clients and the partner out of the static pages", () => {
		for (const lang of LANGS) {
			for (const page of PAGES) {
				expect(renderPage(template, lang, page)).not.toMatch(
					/Moov|Larissa|Geedu|Confraria|Abrazo/,
				);
			}
		}
	});

	it("marks the 404 shell noindex", () => {
		expect(renderNotFound(template)).toContain('content="noindex"');
	});
});
