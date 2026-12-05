import { bioCopy } from "./bio-copy.ts";
import en from "./i18n/locales/en.json" with { type: "json" };
import pt from "./i18n/locales/pt.json" with { type: "json" };

// Single source for the public address. index.html, sitemap.xml, robots.txt and llms.txt
// repeat it as static text; src/__tests__/seo.test.ts fails if they drift apart.
export const SITE_URL = "https://vinimvarjao.forjacorp.com";

export const canonicalUrl = (pathname: string) =>
	`${SITE_URL}${pathname.replace(/\/+$/, "") || "/"}`;

export type Lang = "pt" | "en";
export type Page =
	| "home"
	| "bio"
	| "central"
	| "emberpick"
	| "canivety"
	| "issuesNotion";

export const LOCALES = {
	pt: { html: "pt-BR", og: "pt_BR" },
	en: { html: "en", og: "en_US" },
} as const satisfies Record<Lang, { html: string; og: string }>;

export const PAGE_PATHS = {
	home: "",
	bio: "/bio",
	central: "/projects/central-cria-6d",
	emberpick: "/projects/emberpick",
	canivety: "/projects/canivety",
	issuesNotion: "/blog/github-issues-to-notion",
} as const satisfies Record<Page, string>;

/** Title, description and path of one page in one language. The browser (head.ts) and the build (scripts/render-page.ts) both read it. */
export const pageMeta = (lang: Lang, page: Page) => {
	const copy = { pt, en }[lang];
	const { title, description } = {
		home: copy.seo,
		bio: {
			title: bioCopy[lang].pageTitle,
			description: bioCopy[lang].description,
		},
		central: copy.central.seo,
		emberpick: copy.emberpick.seo,
		canivety: copy.canivety.seo,
		issuesNotion: copy.post_issues.seo,
	}[page];
	return { title, description, path: `/${lang}${PAGE_PATHS[page]}` };
};
