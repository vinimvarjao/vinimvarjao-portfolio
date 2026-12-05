import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { applyHead } from "../head";

export type OssProject = "emberpick" | "canivety";

interface OssCaseProps {
	lang: "pt" | "en";
	project: OssProject;
}

const SITES: Record<
	OssProject,
	{
		site: string;
		compare: { en: string; pt: string };
		github: string;
		releases: string;
		what: string[];
		how: string[];
		limits: string[];
		shots: {
			key: string;
			src: { en: string; pt: string };
			w: number;
			h: number;
		}[];
	}
> = {
	emberpick: {
		site: "https://emberpick.forjacorp.com",
		compare: { en: "/compare/", pt: "/pt-br/comparar/" },
		github: "https://github.com/vinimvarjao/emberpick",
		releases: "https://github.com/vinimvarjao/emberpick/releases/latest",
		what: ["home", "recs", "where", "debloat"],
		how: ["noroot", "nogradle", "replay"],
		limits: ["devices", "os6", "net"],
		shots: [
			{
				key: "home",
				src: {
					en: "/case-assets/emberpick-home.webp",
					pt: "/case-assets/emberpick-home.webp",
				},
				w: 1600,
				h: 900,
			},
			{
				key: "health",
				src: {
					en: "/case-assets/emberpick-health.webp",
					pt: "/case-assets/emberpick-health.webp",
				},
				w: 1600,
				h: 900,
			},
		],
	},
	canivety: {
		site: "https://canivety.forjacorp.com",
		compare: { en: "/compare/", pt: "/pt-br/comparar/" },
		github: "https://github.com/vinimvarjao/canivety",
		releases: "https://github.com/vinimvarjao/canivety/releases/latest",
		what: ["webcam", "bluetooth", "system", "backup"],
		how: ["modules", "off", "selftest"],
		limits: ["tested", "flatpak", "webcam"],
		shots: [
			{
				key: "window",
				src: {
					en: "/case-assets/canivety-window-en.webp",
					pt: "/case-assets/canivety-window-pt.webp",
				},
				w: 930,
				h: 730,
			},
		],
	},
};

const facts = ["role", "license", "status", "repo", "stack"];

export const OssCase = ({ lang, project }: OssCaseProps) => {
	const { i18n } = useTranslation();
	const t = i18n.getFixedT(lang);
	const cfg = SITES[project];
	const factValue = (key: string) =>
		key === "role" || key === "repo"
			? t(`oss_case.${key}`)
			: t(`${project}.facts.${key}`);

	useEffect(() => applyHead(lang, project), [lang, project]);

	const grid = (title: string, group: string, keys: string[], id: string) => (
		<section aria-labelledby={id} className="case-section">
			<h2 id={id}>{title}</h2>
			<ul className="case-grid">
				{keys.map((key) => (
					<li key={key} className="card">
						<h3 className="card-title">
							{t(`${project}.${group}.${key}.title`)}
						</h3>
						<p>{t(`${project}.${group}.${key}.body`)}</p>
					</li>
				))}
			</ul>
		</section>
	);

	return (
		<main className="case">
			<div className="container">
				<Link to="/$lang" params={{ lang }} hash="work" className="case-back">
					<span aria-hidden="true">← </span>
					{t("oss_case.back")}
				</Link>

				<header className="case-header">
					<p className="card-category">{t("oss_case.eyebrow")}</p>
					<h1>{t(`${project}.title`)}</h1>
					<p className="case-lead">{t(`${project}.lead`)}</p>
					<dl className="case-facts" aria-label={t("oss_case.facts_label")}>
						{facts.map((key) => (
							<div key={key}>
								<dt>{t(`oss_case.labels.${key}`)}</dt>
								<dd>{factValue(key)}</dd>
							</div>
						))}
					</dl>
				</header>

				{grid(t("oss_case.what"), "what_items", cfg.what, `${project}-what`)}
				{grid(t("oss_case.how"), "how_items", cfg.how, `${project}-how`)}
				{grid(
					t("oss_case.limits"),
					"limit_items",
					cfg.limits,
					`${project}-limits`,
				)}

				<section aria-labelledby={`${project}-shots`} className="case-section">
					<h2 id={`${project}-shots`}>{t("oss_case.shots")}</h2>
					<p className="section-intro">{t(`${project}.shots_note`)}</p>
					{cfg.shots.map(({ key, src, w, h }) => (
						<figure key={key} className="case-shot">
							<img
								src={src[lang]}
								width={w}
								height={h}
								loading="lazy"
								alt={t(`${project}.shots.${key}.alt`)}
							/>
							<figcaption>{t(`${project}.shots.${key}.caption`)}</figcaption>
						</figure>
					))}
				</section>

				<section
					aria-labelledby={`${project}-links`}
					className="case-section case-cta"
				>
					<h2 id={`${project}-links`}>{t("oss_case.links.title")}</h2>
					<p className="case-links">
						{[
							["site", cfg.site],
							["compare", `${cfg.site}${cfg.compare[lang]}`],
							["github", cfg.github],
							["releases", cfg.releases],
						].map(([key, href]) => (
							<a
								key={key}
								href={href}
								className="btn btn-primary"
								target="_blank"
								rel="noopener noreferrer"
							>
								{t(`oss_case.links.${key}`)}
								<span className="sr-only"> {t("contact.sr_tab")}</span>
							</a>
						))}
					</p>
				</section>
			</div>
		</main>
	);
};
