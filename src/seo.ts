// Single source for the public address. index.html, sitemap.xml, robots.txt and llms.txt
// repeat it as static text; src/__tests__/seo.test.ts fails if they drift apart.
export const SITE_URL = "https://vinimvarjao.forjacorp.com";

export const canonicalUrl = (pathname: string) =>
	`${SITE_URL}${pathname.replace(/\/+$/, "") || "/"}`;
