import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import en from "../i18n/locales/en.json";
import pt from "../i18n/locales/pt.json";
import { canonicalUrl, SITE_URL } from "../seo";

const read = (file: string) =>
	readFileSync(resolve(process.cwd(), file), "utf8");

const indexHtml = read("index.html");

const jsonLd = () => {
	const match = indexHtml.match(
		/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
	);
	if (!match) throw new Error("JSON-LD block missing from index.html");
	return JSON.parse(match[1]) as { "@graph": Array<Record<string, unknown>> };
};

describe("canonicalUrl", () => {
	it("builds absolute canonical URLs without trailing slashes", () => {
		expect(canonicalUrl("/pt")).toBe(`${SITE_URL}/pt`);
		expect(canonicalUrl("/en/bio/")).toBe(`${SITE_URL}/en/bio`);
		expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
	});
});

describe("entity metadata (the person is the product)", () => {
	it("keeps the static head in sync with the canonical site and the English copy", () => {
		expect(indexHtml).toContain(`<title>${en.seo.title}</title>`);
		expect(indexHtml).toContain(
			`<meta name="description" content="${en.seo.description}" />`,
		);
		expect(indexHtml).toContain(
			`<meta property="og:url" content="${SITE_URL}/" />`,
		);
		expect(indexHtml).not.toContain('github.com/vinimvarjao" />');
		expect(indexHtml).not.toContain("/og-image.png");
	});

	it("points social previews at an image that exists in public/", () => {
		const image = indexHtml.match(
			/<meta property="og:image" content="([^"]+)"/,
		)?.[1];
		expect(image).toBeDefined();
		expect(image?.startsWith(`${SITE_URL}/`)).toBe(true);
		const file = image?.replace(SITE_URL, "public") ?? "";
		expect(existsSync(resolve(process.cwd(), file))).toBe(true);
	});

	it("describes Vinícius as a Person with verifiable profiles and no private contact data", () => {
		const graph = jsonLd()["@graph"];
		const person = graph.find((node) => node["@type"] === "Person");
		const site = graph.find((node) => node["@type"] === "WebSite");

		expect(person).toMatchObject({
			"@id": `${SITE_URL}/#person`,
			name: "Vinícius Varjão",
			jobTitle: "Growth Engineer",
			url: `${SITE_URL}/`,
		});
		expect(person?.sameAs).toEqual(
			expect.arrayContaining([
				"https://www.linkedin.com/in/vinimvarjao/",
				"https://github.com/vinimvarjao",
				"https://www.instagram.com/vinimvarjao/",
				"https://x.com/vinimvarjao",
			]),
		);
		expect(JSON.stringify(person?.alumniOf)).toContain("UNINASSAU");
		expect(JSON.stringify(person?.alumniOf)).not.toContain("UFCG");
		expect(person).not.toHaveProperty("email");
		expect(person).not.toHaveProperty("telephone");
		expect(person).not.toHaveProperty("worksFor");
		expect(site).toMatchObject({ "@id": `${SITE_URL}/#website` });
	});

	it("gives crawlers that skip JavaScript the same facts inside <noscript>", () => {
		const noscript = indexHtml.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1];
		expect(noscript).toContain("Vinícius Varjão");
		expect(noscript).toContain("Growth Engineer");
		expect(noscript).toContain(`${SITE_URL}/pt`);
		expect(noscript).toContain(`${SITE_URL}/en`);
	});

	it("uses the same role in the install manifest and the hero", () => {
		const manifest = JSON.parse(read("public/manifest.json")) as {
			name: string;
			description: string;
		};
		expect(manifest.name).toContain("Growth Engineer");
		expect(manifest.description).toContain("Growth Engineer");
		expect(`${en.hero.title_1} ${en.hero.title_2}`).toBe("Growth Engineer.");
		expect(`${pt.hero.title_1} ${pt.hero.title_2}`).toBe("Growth Engineer.");
	});

	it("has a Portuguese title and description for the localized routes", () => {
		expect(pt.seo.title).toContain("Vinícius Varjão");
		expect(pt.seo.title).toContain("Growth Engineer");
		expect(pt.seo.description).toContain("Growth Engineer");
	});
});

describe("crawler files", () => {
	it("lists every localized page in the sitemap with hreflang alternates", () => {
		const sitemap = read("public/sitemap.xml");
		for (const path of [
			"/pt",
			"/en",
			"/pt/bio",
			"/en/bio",
			"/pt/projects/central-cria-6d",
			"/en/projects/central-cria-6d",
			"/pt/projects/emberpick",
			"/en/projects/emberpick",
			"/pt/projects/canivety",
			"/en/projects/canivety",
			"/pt/blog/github-issues-to-notion",
			"/en/blog/github-issues-to-notion",
		]) {
			expect(sitemap).toContain(`<loc>${SITE_URL}${path}</loc>`);
		}
		expect(sitemap).toContain(
			`<xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE_URL}/pt"/>`,
		);
		expect(sitemap).toContain(
			`<xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/bio"/>`,
		);
	});

	it("points robots.txt at the real sitemap and keeps crawling open", () => {
		const robots = read("public/robots.txt");
		expect(robots).toContain("Allow: /");
		expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
	});

	it("publishes an llms.txt that answers who the person is", () => {
		const llms = read("public/llms.txt");
		expect(llms.startsWith("# Vinícius Varjão")).toBe(true);
		expect(llms).toContain("Growth Engineer");
		expect(llms).toContain(`${SITE_URL}/en`);
		expect(llms).toContain("https://github.com/vinimvarjao");
		expect(llms).toContain(`${SITE_URL}/en/projects/central-cria-6d`);
		expect(llms).toContain(`${SITE_URL}/en/blog/github-issues-to-notion`);
	});
});
