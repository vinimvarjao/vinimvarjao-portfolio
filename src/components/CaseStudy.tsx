import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "../contacts";
import { applyHead } from "../head";

interface CaseStudyProps {
	lang: "pt" | "en";
}

const features = ["hub", "flow", "meta", "analyst"];
const nodes = ["ui", "supabase", "meta", "agents"];
const practices = ["tests", "envs", "docs", "security"];
const facts = ["role", "period", "status", "repo", "stack"];
const shots = [
	{
		key: "hub",
		src: "/case-assets/central-hub.webp",
		width: 1440,
		height: 800,
	},
	{
		key: "flow",
		src: "/case-assets/central-production-flow.webp",
		width: 1440,
		height: 900,
	},
];

export const CaseStudy = ({ lang }: CaseStudyProps) => {
	const { i18n } = useTranslation();
	const t = i18n.getFixedT(lang);

	useEffect(() => applyHead(lang, "central"), [lang]);

	const whatsapp = t("central.cta.message");

	return (
		<main className="case">
			<div className="container">
				<Link to="/$lang" params={{ lang }} hash="work" className="case-back">
					<span aria-hidden="true">← </span>
					{t("central.back")}
				</Link>

				<header className="case-header">
					<p className="card-category">{t("central.eyebrow")}</p>
					<h1>{t("central.title")}</h1>
					<p className="case-lead">{t("central.lead")}</p>
					<dl className="case-facts" aria-label={t("central.facts_label")}>
						{facts.map((key) => (
							<div key={key}>
								<dt>{t(`central.facts.${key}.label`)}</dt>
								<dd>{t(`central.facts.${key}.value`)}</dd>
							</div>
						))}
					</dl>
				</header>

				<section aria-labelledby="case-what" className="case-section">
					<h2 id="case-what">{t("central.what.title")}</h2>
					<ul className="case-grid">
						{features.map((key) => (
							<li key={key} className="card">
								<h3 className="card-title">
									{t(`central.what.items.${key}.title`)}
								</h3>
								<p>{t(`central.what.items.${key}.body`)}</p>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="case-arch" className="case-section">
					<h2 id="case-arch">{t("central.arch.title")}</h2>
					<p className="section-intro">{t("central.arch.intro")}</p>
					<ol className="arch-flow">
						{nodes.map((key) => (
							<li key={key} className={`arch-node arch-${key}`}>
								<h3>{t(`central.arch.nodes.${key}.title`)}</h3>
								<p>{t(`central.arch.nodes.${key}.body`)}</p>
							</li>
						))}
					</ol>
				</section>

				<section aria-labelledby="case-eng" className="case-section">
					<h2 id="case-eng">{t("central.eng.title")}</h2>
					<ul className="case-grid">
						{practices.map((key) => (
							<li key={key} className="card">
								<h3 className="card-title">
									{t(`central.eng.items.${key}.title`)}
								</h3>
								<p>{t(`central.eng.items.${key}.body`)}</p>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="case-shots" className="case-section">
					<h2 id="case-shots">{t("central.shots.title")}</h2>
					<p className="section-intro">{t("central.shots.note")}</p>
					{shots.map(({ key, src, width, height }) => (
						<figure key={key} className="case-shot">
							<img
								src={src}
								width={width}
								height={height}
								loading="lazy"
								alt={t(`central.shots.${key}.alt`)}
							/>
							<figcaption>{t(`central.shots.${key}.caption`)}</figcaption>
						</figure>
					))}
				</section>

				<section aria-labelledby="case-cta" className="case-section case-cta">
					<h2 id="case-cta">{t("central.cta.title")}</h2>
					<p className="section-intro">{t("central.cta.body")}</p>
					<a
						href={whatsappUrl(whatsapp)}
						className="btn btn-primary"
						target="_blank"
						rel="noopener noreferrer"
					>
						<FaWhatsapp
							aria-hidden="true"
							title={t("central.cta.button")}
							style={{ marginRight: "8px" }}
						/>
						{t("central.cta.button")}
						<span className="sr-only"> {t("contact.sr_tab")}</span>
					</a>
				</section>
			</div>
		</main>
	);
};
