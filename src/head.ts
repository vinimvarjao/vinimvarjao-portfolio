import {
	canonicalUrl,
	type Lang,
	LOCALES,
	type Page,
	pageMeta,
} from "./seo.ts";

const setContent = (selector: string, value: string) =>
	document.querySelector(selector)?.setAttribute("content", value);

/** Points the document head at one page. The build writes the same values into each page's static HTML. */
export const applyHead = (lang: Lang, page: Page) => {
	const { title, description, path } = pageMeta(lang, page);
	const url = canonicalUrl(path);

	document.documentElement.lang = LOCALES[lang].html;
	document.title = title;
	setContent('meta[name="description"]', description);
	setContent('meta[property="og:title"]', title);
	setContent('meta[property="og:description"]', description);
	setContent('meta[property="og:url"]', url);
	setContent('meta[property="og:locale"]', LOCALES[lang].og);
	setContent('meta[name="twitter:title"]', title);
	setContent('meta[name="twitter:description"]', description);

	let canonical = document.querySelector<HTMLLinkElement>(
		'link[rel="canonical"]',
	);
	if (!canonical) {
		canonical = document.createElement("link");
		canonical.rel = "canonical";
		document.head.append(canonical);
	}
	canonical.href = url;
};
