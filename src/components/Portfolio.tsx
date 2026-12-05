import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { contactLinks, isExternal } from "../contacts";
import { SkillsMarquee, StatusBadge } from "./Common";
import { GitHubIcon } from "./Icons";

const projects = [
	{
		id: 1,
		titleKey: "central",
		category: "Internal Platform / SaaS",
		tags: ["React", "TypeScript", "Supabase", "Tailwind"],
		repoUrl: null,
	},
	{
		id: 2,
		titleKey: "dindinho",
		category: "Fintech / PWA",
		tags: ["Angular", "Node.js", "Prisma", "MySQL"],
		repoUrl: "https://github.com/forjacorp/dindinho",
	},
	{
		id: 3,
		titleKey: "checkfacil",
		category: "Event Management / PWA",
		tags: ["React", "Node.js", "TypeScript", "Turborepo"],
		repoUrl: "https://github.com/forjacorp/checkFacil",
	},
];

const openSource = [
	{
		key: "emberpick",
		to: "/$lang/projects/emberpick",
		name: "Emberpick",
		url: "https://emberpick.forjacorp.com",
		compare: { en: "/compare/", pt: "/pt-br/comparar/" },
		tags: ["Android", "Fire TV", "GPL-3.0"],
	},
	{
		key: "canivety",
		to: "/$lang/projects/canivety",
		name: "Canivety",
		url: "https://canivety.forjacorp.com",
		compare: { en: "/compare/", pt: "/pt-br/comparar/" },
		tags: ["Python", "GTK4", "GPL-3.0"],
	},
];

const results = ["roas", "followers", "estimate"];

const automations = [
	{ key: "leads", tags: ["n8n", "Meta Lead Ads", "WhatsApp", "Sheets"] },
	{ key: "capi", tags: ["n8n", "Meta CAPI", "SHA-256", "Webhooks"] },
	{ key: "alerts", tags: ["n8n", "Meta Ads API", "WhatsApp"] },
	{ key: "ads", tags: ["n8n", "Meta Ads API", "Webhooks"] },
	{ key: "monitor", tags: ["n8n", "Evolution API", "Gmail"] },
];

const skills = [
	"React",
	"Angular",
	"TypeScript",
	"Node.js",
	"Playwright",
	"Vitest",
	"Prisma",
	"PostgreSQL",
	"MySQL",
	"Docker",
];

const education = [
	{ id: 1, key: "uninassau" },
	{ id: 2, key: "ufcg" },
];

const experience = [
	{ id: 1, key: "growth_lead" },
	{ id: 2, key: "growth_dev" },
	{ id: 3, key: "compass" },
];

export const Portfolio = () => {
	const { t, i18n } = useTranslation();
	const lang = i18n.language.startsWith("en") ? "en" : "pt";
	const [activeCard, setActiveCard] = useState<"exp" | "edu">("exp");

	useEffect(() => {
		const handleEvent = (e: Event) => {
			const customEvent = e as CustomEvent;
			if (customEvent.detail) setActiveCard(customEvent.detail);
		};
		window.addEventListener("setActiveCard", handleEvent);
		return () => window.removeEventListener("setActiveCard", handleEvent);
	}, []);

	const handleNavClick = (card: "exp" | "edu") => {
		setActiveCard(card);
	};

	return (
		<main>
			<section className="hero">
				<div className="container">
					<div className="bio-photo-frame">
						<img
							className="bio-photo"
							src="/bio-assets/vinicius.jpg"
							alt="Vinícius Varjão"
						/>
					</div>
					<StatusBadge />
					<h1 className="hero-title">
						{t("hero.title_1")} <br />
						{t("hero.title_2")}
					</h1>
					<div className="hero-description">{t("hero.description")}</div>
					<div className="hero-actions">
						<a href="#work" className="btn btn-primary">
							{t("hero.cta_work")}
						</a>
						<a href="#contact" className="hero-link">
							{t("hero.cta_contact")}
						</a>
					</div>
					<img
						className="home-decoration"
						src="/bio-assets/brackets-gradient.svg"
						alt=""
						aria-hidden="true"
					/>
				</div>
			</section>

			<SkillsMarquee skills={skills} />

			<section id="work" className="section">
				<div className="container">
					<h2>{t("work.title")}</h2>

					<div id="results">
						<h3>{t("growth.results_title")}</h3>
						<p className="section-intro">{t("growth.results_intro")}</p>
						<ul className="stats-grid">
							{results.map((key) => (
								<li key={key} className="stat-card">
									<p className="stat-value">
										{t(`growth.results.${key}.value`)}
									</p>
									<p className="stat-label">
										{t(`growth.results.${key}.label`)}
									</p>
									<p className="stat-context">
										{t(`growth.results.${key}.context`)}
									</p>
									<ul className="stat-facts">
										{(
											t(`growth.results.${key}.facts`, {
												returnObjects: true,
											}) as { value: string; label: string }[]
										).map((fact) => (
											<li key={fact.label}>
												<strong>{fact.value}</strong> {fact.label}
											</li>
										))}
									</ul>
								</li>
							))}
						</ul>
					</div>

					<div id="automations" data-testid="automations">
						<h3>{t("growth.automation_title")}</h3>
						<p className="section-intro">{t("growth.automation_intro")}</p>
						<div className="grid automation-grid">
							{automations.map((item) => (
								<div key={item.key} className="card">
									<div className="card-category">
										{t("growth.automation_category")}
									</div>
									<h4 className="card-title">
										{t(`growth.automations.${item.key}.title`)}
									</h4>
									<p className="card-text">
										{t(`growth.automations.${item.key}.description`)}
									</p>
									<div className="card-footer">
										{item.tags.map((tag) => (
											<span key={tag} className="tag">
												{tag}
											</span>
										))}
									</div>
								</div>
							))}
						</div>
					</div>

					<div id="code-projects">
						<h3>{t("work.code_title")}</h3>
						<div className="grid">
							{projects.map((project) => (
								<div key={project.id} className="card">
									<div className="card-category">{project.category}</div>
									<h4 className="card-title">
										{t(`projects.${project.titleKey}.title`)}
									</h4>
									<p className="card-text">
										{t(`projects.${project.titleKey}.description`)}
									</p>
									<div className="card-footer">
										{project.tags.map((tag) => (
											<span key={tag} className="tag">
												{tag}
											</span>
										))}
									</div>
									<div className="card-action">
										{project.repoUrl ? (
											<a
												href={project.repoUrl}
												className="btn"
												target="_blank"
												rel="noopener noreferrer"
											>
												<GitHubIcon />
												{t("work.view_source")}
												<span className="sr-only">
													{t("work.github_sr", {
														title: t(`projects.${project.titleKey}.title`),
													})}
												</span>
											</a>
										) : (
											<>
												<p className="private-badge">
													{t("work.private_repo")}
												</p>
												<Link
													to="/$lang/projects/central-cria-6d"
													params={{ lang }}
													className="btn btn-primary"
												>
													{t("work.view_case")}
													<span className="sr-only">
														{t("work.case_sr", {
															title: t(`projects.${project.titleKey}.title`),
														})}
													</span>
												</Link>
											</>
										)}
									</div>
								</div>
							))}
						</div>
					</div>

					<div id="open-source" data-testid="open-source">
						<h3>{t("opensource.title")}</h3>
						<p className="section-intro">{t("opensource.intro")}</p>
						<ul className="oss-list">
							{openSource.map((item) => (
								<li key={item.key}>
									<a
										href={item.url}
										id={`oss-${item.key}`}
										className="oss-name"
										target="_blank"
										rel="noopener noreferrer"
									>
										{item.name}
										<span className="sr-only">
											{t("work.github_sr", { title: item.name })}
										</span>
									</a>
									<p>{t(`opensource.items.${item.key}`)}</p>

									<div className="card-footer">
										{item.tags.map((tag) => (
											<span key={tag} className="tag">
												{tag}
											</span>
										))}
									</div>
									<div className="oss-links">
										<Link
											to={item.to}
											params={{ lang }}
											className="oss-compare"
											aria-describedby={`oss-${item.key}`}
										>
											{t("work.view_case")}
										</Link>
										<a
											href={`${item.url}${item.compare[lang]}`}
											className="oss-compare"
											aria-describedby={`oss-${item.key}`}
											target="_blank"
											rel="noopener noreferrer"
										>
											{t("opensource.compare")}
										</a>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<section id="resume" className="section resume-section">
				<div className="container">
					<h2>{t("resume.title")}</h2>
					<p className="resume-subtitle">{t("resume.subtitle")}</p>
					<div className="stacked-cards-container">
						<button
							type="button"
							className={`section-card experience-card ${activeCard === "exp" ? "is-active" : ""}`}
							onClick={() => handleNavClick("exp")}
						>
							<h2 className="card-heading">{t("resume.experience_title")}</h2>
							<div className="timeline">
								{experience.map((item) => (
									<div key={item.id} className="timeline-item">
										<div className="timeline-date">
											{t(`experience.${item.key}.period`)}
										</div>
										<div className="card-category">
											{t(`experience.${item.key}.narrative`)}
										</div>
										<h3>{t(`experience.${item.key}.company`)}</h3>
										<p className="timeline-role">
											{t(`experience.${item.key}.role`)}
										</p>
										<p className="timeline-text">
											{t(`experience.${item.key}.description`)}
										</p>
									</div>
								))}
							</div>
						</button>

						<button
							type="button"
							className={`section-card education-card ${activeCard === "edu" ? "is-active" : ""}`}
							onClick={() => handleNavClick("edu")}
						>
							<h2 className="card-heading">{t("resume.education_title")}</h2>
							<div className="timeline">
								{education.map((item) => (
									<div key={item.id} className="timeline-item">
										<div className="timeline-date">
											{t(`education.${item.key}.period`)}
										</div>
										<div className="card-category">
											{t(`education.${item.key}.narrative`)}
										</div>
										<h3>{t(`education.${item.key}.institution`)}</h3>
										<p className="timeline-role">
											{t(`education.${item.key}.degree`)} •{" "}
											{t(`education.${item.key}.status`)}
										</p>
										<p className="timeline-text">
											{t(`education.${item.key}.description`)}
										</p>
									</div>
								))}
							</div>
						</button>
					</div>
				</div>
			</section>

			<section id="about" className="section about-section">
				<div className="container">
					<h2>{t("about.title")}</h2>
					<div className="about-card">
						<p className="about-text">{t("about.content")}</p>
					</div>
				</div>
			</section>

			<section id="contact" className="section">
				<div className="container">
					<h2>{t("contact.title")}</h2>
					<div className="grid">
						{contactLinks(t("contact.whatsapp_message")).map(
							({ label, href, icon: Icon }, index) => (
								<a
									key={label}
									href={href}
									className={index === 0 ? "btn btn-primary" : "btn"}
									{...(isExternal(href) && {
										target: "_blank",
										rel: "noopener noreferrer",
									})}
								>
									<Icon aria-hidden="true" title={label} />
									{label}
									{isExternal(href) && (
										<span className="sr-only"> {t("contact.sr_tab")}</span>
									)}
								</a>
							),
						)}
					</div>
				</div>
			</section>
		</main>
	);
};
