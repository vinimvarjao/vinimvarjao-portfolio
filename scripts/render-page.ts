import { bioCopy } from "../src/bio-copy.ts";
import { contactLinks } from "../src/contacts.ts";
import en from "../src/i18n/locales/en.json" with { type: "json" };
import pt from "../src/i18n/locales/pt.json" with { type: "json" };
import {
	canonicalUrl,
	type Lang,
	LOCALES,
	PAGE_PATHS,
	type Page,
	pageMeta,
	SITE_URL,
} from "../src/seo.ts";

export const LANGS: Lang[] = ["pt", "en"];
export const PAGES = Object.keys(PAGE_PATHS) as Page[];

const locales = { pt, en };

const t = (lang: Lang, key: string): string => {
	const value = key
		.split(".")
		.reduce<unknown>(
			(node, part) => (node as Record<string, unknown> | undefined)?.[part],
			locales[lang],
		);
	if (typeof value !== "string") throw new Error(`Missing ${lang}:${key}`);
	return value;
};

const esc = (text: string) =>
	text
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

const link = (href: string, label: string) =>
	`<a href="${esc(href)}">${esc(label)}</a>`;

const list = (items: string[]) =>
	`<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const pairs = (lang: Lang, prefix: string, keys: string[], body = "body") =>
	list(
		keys.map(
			(key) =>
				`<strong>${esc(t(lang, `${prefix}.${key}.title`))}</strong>: ${esc(t(lang, `${prefix}.${key}.${body}`))}`,
		),
	);

const contacts = () =>
	list(
		contactLinks("").map(({ label, href }) =>
			link(href.replace(/\?text=$/, ""), label),
		),
	);

const nav = (lang: Lang, page: Page) => {
	const other = lang === "en" ? "pt" : "en";
	return `<p>${link(`${SITE_URL}/${other}${PAGE_PATHS[page]}`, other === "en" ? "English" : "Português")}${page === "home" ? "" : ` · ${link(`${SITE_URL}/${lang}`, "Vinícius Varjão")}`}</p>`;
};

const home = (lang: Lang) => {
	const results = ["roas", "followers", "estimate"].map(
		(key) =>
			`<strong>${esc(t(lang, `growth.results.${key}.value`))}</strong> ${esc(t(lang, `growth.results.${key}.label`))}. ${esc(t(lang, `growth.results.${key}.context`))}`,
	);
	const projects = ["central", "dindinho", "checkfacil"].map((key) => {
		const title = esc(t(lang, `projects.${key}.title`));
		const text = esc(t(lang, `projects.${key}.description`));
		return key === "central"
			? `${link(`${SITE_URL}/${lang}${PAGE_PATHS.central}`, t(lang, "projects.central.title"))}: ${text}`
			: `<strong>${title}</strong>: ${text}`;
	});
	return `<h1>Vinícius Varjão, Growth Engineer</h1>
<p>${esc(t(lang, "seo.description"))}</p>
<h2>${esc(t(lang, "work.title"))}</h2>
<h3>${esc(t(lang, "growth.results_title"))}</h3>
<p>${esc(t(lang, "growth.results_intro"))}</p>
${list(results)}
<h3>${esc(t(lang, "growth.automation_title"))}</h3>
<p>${esc(t(lang, "growth.automation_intro"))}</p>
${pairs(lang, "growth.automations", ["leads", "capi", "alerts", "ads", "monitor"], "description")}
<h3>${esc(t(lang, "work.code_title"))}</h3>
${list(projects)}
<h2>${esc(t(lang, "about.title"))}</h2>
<p>${esc(t(lang, "about.content"))}</p>
<h2>${esc(t(lang, "contact.title"))}</h2>
${contacts()}`;
};

const bio = (lang: Lang) => {
	const copy = bioCopy[lang];
	return `<h1>${esc(copy.title)}, ${esc(copy.role)}</h1>
<p>${esc(copy.intro)}</p>
<h2>${esc(copy.servicesTitle)}</h2>
${list(copy.services.map((s) => `<strong>${esc(s.title)}</strong>: ${esc(s.description)}`))}
<p>${esc(copy.authorityText)}</p>
${contacts()}`;
};

const central = (lang: Lang) => {
	const facts = ["role", "period", "status", "repo", "stack"].map(
		(key) =>
			`<strong>${esc(t(lang, `central.facts.${key}.label`))}</strong>: ${esc(t(lang, `central.facts.${key}.value`))}`,
	);
	return `<h1>${esc(t(lang, "central.title"))}</h1>
<p>${esc(t(lang, "central.lead"))}</p>
${list(facts)}
<h2>${esc(t(lang, "central.what.title"))}</h2>
${pairs(lang, "central.what.items", ["hub", "flow", "meta", "analyst"])}
<h2>${esc(t(lang, "central.arch.title"))}</h2>
<p>${esc(t(lang, "central.arch.intro"))}</p>
${pairs(lang, "central.arch.nodes", ["ui", "supabase", "meta", "agents"])}
<h2>${esc(t(lang, "central.eng.title"))}</h2>
${pairs(lang, "central.eng.items", ["tests", "envs", "docs", "security"])}
<h2>${esc(t(lang, "central.cta.title"))}</h2>
<p>${esc(t(lang, "central.cta.body"))}</p>
${contacts()}`;
};

const OSS_KEYS = {
	emberpick: {
		what: ["home", "recs", "where", "debloat"],
		how: ["noroot", "nogradle", "replay"],
		limits: ["devices", "os6", "net"],
		site: "https://emberpick.forjacorp.com",
		github: "https://github.com/vinimvarjao/emberpick",
	},
	canivety: {
		what: ["webcam", "bluetooth", "system", "backup"],
		how: ["modules", "off", "selftest"],
		limits: ["tested", "flatpak", "webcam"],
		site: "https://canivety.forjacorp.com",
		github: "https://github.com/vinimvarjao/canivety",
	},
} as const;

const oss = (project: keyof typeof OSS_KEYS) => (lang: Lang) => {
	const cfg = OSS_KEYS[project];
	const facts = ["license", "status", "stack"].map(
		(key) =>
			`<strong>${esc(t(lang, `oss_case.labels.${key}`))}</strong>: ${esc(t(lang, `${project}.facts.${key}`))}`,
	);
	return `<h1>${esc(t(lang, `${project}.title`))}</h1>
<p>${esc(t(lang, `${project}.lead`))}</p>
${list(facts)}
<h2>${esc(t(lang, "oss_case.what"))}</h2>
${pairs(lang, `${project}.what_items`, [...cfg.what])}
<h2>${esc(t(lang, "oss_case.how"))}</h2>
${pairs(lang, `${project}.how_items`, [...cfg.how])}
<h2>${esc(t(lang, "oss_case.limits"))}</h2>
${pairs(lang, `${project}.limit_items`, [...cfg.limits])}
<h2>${esc(t(lang, "oss_case.links.title"))}</h2>
${list([link(cfg.site, t(lang, "oss_case.links.site")), link(cfg.github, t(lang, "oss_case.links.github"))])}`;
};

const post = (lang: Lang) => {
	const copy = locales[lang].post_issues;
	return `<h1>${esc(copy.title)}</h1>
<p>${esc(copy.answer)}</p>
<h2>${esc(t(lang, "blog.why"))}</h2>
${copy.why.map((p) => `<p>${esc(p)}</p>`).join("\n")}
<h2>${esc(t(lang, "blog.setup"))}</h2>
<ol>${copy.steps.map((s) => `<li><strong>${esc(s.name)}</strong>: ${esc(s.text)}</li>`).join("")}</ol>
<h2>${esc(t(lang, "blog.faq"))}</h2>
${copy.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join("\n")}
${list([link(POST_REPO, t(lang, "blog.repo"))])}`;
};

const bodies = {
	home,
	bio,
	central,
	emberpick: oss("emberpick"),
	canivety: oss("canivety"),
	issuesNotion: post,
};

const POST_REPO = "https://github.com/vinimvarjao/github-issues-to-notion";

const CASE_IMAGES: Partial<Record<Page, string>> = {
	central: "case-assets/central-hub.webp",
	emberpick: "case-assets/emberpick-home.webp",
	canivety: "case-assets/canivety-window-en.webp",
	issuesNotion: "og-card.png",
};

/** Replaces a tag of the template; fails the build when the template no longer has it. */
const swap = (html: string, pattern: RegExp, next: string) => {
	if (!pattern.test(html)) throw new Error(`index.html lost ${pattern}`);
	return html.replace(pattern, () => next);
};

const structuredData = (lang: Lang, page: Page, html: string) => {
	const { title, description, path } = pageMeta(lang, page);
	const url = canonicalUrl(path);
	const match = html.match(
		/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
	);
	if (!match?.[1]) throw new Error("index.html lost its JSON-LD block");
	const data = JSON.parse(match[1]) as {
		"@graph": Array<Record<string, unknown>>;
	};
	const person = data["@graph"].find((node) => node["@type"] === "Person");
	if (person) person.description = pageMeta(lang, "home").description;

	const caseImage = CASE_IMAGES[page];
	if (caseImage) {
		data["@graph"].push(
			{
				"@type": "Article",
				"@id": `${url}#article`,
				headline: title,
				description,
				inLanguage: LOCALES[lang].html,
				url,
				image: `${SITE_URL}/${caseImage}`,
				author: { "@id": `${SITE_URL}/#person` },
				isPartOf: { "@id": `${SITE_URL}/#website` },
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Vinícius Varjão",
						item: canonicalUrl(`/${lang}`),
					},
					{ "@type": "ListItem", position: 2, name: title, item: url },
				],
			},
		);
	}
	if (page === "issuesNotion") {
		const copy = locales[lang].post_issues;
		const article = data["@graph"].find((n) => n["@type"] === "Article");
		Object.assign(article ?? {}, {
			datePublished: copy.date,
			dateModified: copy.date,
		});
		data["@graph"].push(
			{
				"@type": "HowTo",
				"@id": `${url}#howto`,
				name: copy.title,
				inLanguage: LOCALES[lang].html,
				step: copy.steps.map((s, i) => ({
					"@type": "HowToStep",
					position: i + 1,
					name: s.name,
					text: s.text,
				})),
			},
			{
				"@type": "FAQPage",
				"@id": `${url}#faq`,
				inLanguage: LOCALES[lang].html,
				mainEntity: copy.faq.map((f) => ({
					"@type": "Question",
					name: f.q,
					acceptedAnswer: { "@type": "Answer", text: f.a },
				})),
			},
		);
	}
	return swap(
		html,
		/<script type="application\/ld\+json">[\s\S]*?<\/script>/,
		`<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n    </script>`,
	);
};

/** The built index.html, rewritten as the static page for one route. */
export const renderPage = (template: string, lang: Lang, page: Page) => {
	const { title, description, path } = pageMeta(lang, page);
	const url = canonicalUrl(path);
	const alternates = [
		...LANGS.map(
			(code) =>
				`<link rel="alternate" hreflang="${LOCALES[code].html}" href="${canonicalUrl(`/${code}${PAGE_PATHS[page]}`)}" />`,
		),
		`<link rel="alternate" hreflang="x-default" href="${canonicalUrl(`/en${PAGE_PATHS[page]}`)}" />`,
	];

	let html = template;
	html = swap(
		html,
		/<html lang="[^"]*">/,
		`<html lang="${LOCALES[lang].html}">`,
	);
	html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
	html = swap(
		html,
		/<meta name="description" content="[^"]*" \/>/,
		`<meta name="description" content="${esc(description)}" />`,
	);
	for (const [attr, key, value] of [
		["property", "og:url", url],
		["property", "og:title", title],
		["property", "og:description", description],
		["property", "og:locale", LOCALES[lang].og],
		["name", "twitter:title", title],
		["name", "twitter:description", description],
	] as const) {
		html = swap(
			html,
			new RegExp(`<meta ${attr}="${key}" content="[^"]*" />`),
			`<meta ${attr}="${key}" content="${esc(value)}" />`,
		);
	}
	html = structuredData(lang, page, html);
	html = swap(
		html,
		/<\/head>/,
		`    <link rel="canonical" href="${url}" />\n    ${alternates.join("\n    ")}\n  </head>`,
	);
	return swap(
		html,
		/<noscript>[\s\S]*?<\/noscript>/,
		`<noscript>\n${bodies[page](lang)}\n${nav(lang, page)}\n    </noscript>`,
	);
};

/** Shell for unknown addresses: served with status 404 and kept out of search indexes. */
export const renderNotFound = (template: string) => {
	let html = swap(
		template,
		/<title>[^<]*<\/title>/,
		"<title>Not found | Vinícius Varjão</title>",
	);
	html = swap(
		html,
		/<\/head>/,
		'    <meta name="robots" content="noindex" />\n  </head>',
	);
	return swap(
		html,
		/<noscript>[\s\S]*?<\/noscript>/,
		`<noscript>\n<h1>404</h1>\n<p>${link(`${SITE_URL}/en`, "Vinícius Varjão")}</p>\n    </noscript>`,
	);
};
