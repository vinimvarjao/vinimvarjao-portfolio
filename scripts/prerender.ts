import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { PAGE_PATHS } from "../src/seo.ts";
import { LANGS, PAGES, renderNotFound, renderPage } from "./render-page.ts";

// Runs after `vite build`: writes one static HTML file per route (dist/pt.html,
// dist/pt/bio.html, ...) so crawlers that skip JavaScript read the right head and text.
const dist = resolve(import.meta.dirname, "../dist");
const template = readFileSync(resolve(dist, "index.html"), "utf8");

const write = (file: string, html: string) => {
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, html);
};

for (const lang of LANGS) {
	for (const page of PAGES) {
		write(
			resolve(dist, `${lang}${PAGE_PATHS[page]}.html`),
			renderPage(template, lang, page),
		);
	}
}
write(resolve(dist, "404.html"), renderNotFound(template));
console.log(`prerender: ${LANGS.length * PAGES.length} pages + 404.html`);
