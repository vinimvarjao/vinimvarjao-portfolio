import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { contactLinks, isExternal } from "../contacts";
import { SkillsMarquee, StatusBadge, Sticker } from "./Common";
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
				<div className="container" style={{ textAlign: "left" }}>
					<StatusBadge />
					<h1 className="hero-title">
						{t("hero.title_1")} <br />
						{t("hero.title_2")}
					</h1>
					<div className="hero-description">{t("hero.description")}</div>
					<div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
						<a href="#work" className="btn btn-primary">
							{t("hero.cta_work")}
						</a>
						<a href="#contact" className="btn">
							{t("hero.cta_contact")}
						</a>
					</div>

					<Sticker
						text={t("stickers.paid")}
						top="15%"
						right="5%"
						rotation="5deg"
						className="sticker-1"
					/>
					<Sticker
						text={t("stickers.automation")}
						top="38%"
						right="6%"
						rotation="-8deg"
						className="sticker-2"
					/>
					<Sticker
						text={t("stickers.tdd")}
						top="75%"
						right="3%"
						rotation="3deg"
						className="sticker-3"
					/>
					<Sticker
						text={t("stickers.roas")}
						top="92%"
						left="2%"
						rotation="12deg"
						className="sticker-4"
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
									<p>{t(`growth.results.${key}.context`)}</p>
								</li>
							))}
						</ul>
					</div>

					<div id="automations" data-testid="automations">
						<h3>{t("growth.automation_title")}</h3>
						<p className="section-intro">{t("growth.automation_intro")}</p>
						<div className="grid">
							{automations.map((item) => (
								<div key={item.key} className="card">
									<div className="card-category">
										{t("growth.automation_category")}
									</div>
									<h4 className="card-title">
										{t(`growth.automations.${item.key}.title`)}
									</h4>
									<p style={{ fontWeight: 600, marginBottom: "1.5rem" }}>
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
									<p style={{ fontWeight: 600, marginBottom: "1.5rem" }}>
										{t(`projects.${project.titleKey}.description`)}
									</p>
									<div className="card-footer">
										{project.tags.map((tag) => (
											<span key={tag} className="tag">
												{tag}
											</span>
										))}
									</div>
									<div style={{ marginTop: "2rem" }}>
										{project.repoUrl ? (
											<a
												href={project.repoUrl}
												className="btn"
												style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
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
													style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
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
				</div>
			</section>

			<section id="resume" className="section resume-section">
				<div className="container">
					<h2 style={{ marginBottom: "1rem" }}>{t("resume.title")}</h2>
					<p style={{ marginBottom: "3rem", fontWeight: 600 }}>
						{t("resume.subtitle")}
					</p>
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
										<div
											className="card-category"
											style={{ marginBottom: "0.5rem" }}
										>
											{t(`experience.${item.key}.narrative`)}
										</div>
										<h3 style={{ marginBottom: "0.25rem" }}>
											{t(`experience.${item.key}.company`)}
										</h3>
										<p
											style={{
												fontWeight: 800,
												fontSize: "1.1rem",
												marginBottom: "1rem",
												textTransform: "uppercase",
												color: "var(--accent-secondary)",
											}}
										>
											{t(`experience.${item.key}.role`)}
										</p>
										<p style={{ fontWeight: 600 }}>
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
										<div
											className="card-category"
											style={{ marginBottom: "0.5rem" }}
										>
											{t(`education.${item.key}.narrative`)}
										</div>
										<h3 style={{ marginBottom: "0.25rem" }}>
											{t(`education.${item.key}.institution`)}
										</h3>
										<p
											style={{
												fontWeight: 800,
												fontSize: "1.1rem",
												marginBottom: "1rem",
												textTransform: "uppercase",
												color: "var(--accent-secondary)",
											}}
										>
											{t(`education.${item.key}.degree`)} •{" "}
											{t(`education.${item.key}.status`)}
										</p>
										<p style={{ fontWeight: 600 }}>
											{t(`education.${item.key}.description`)}
										</p>
									</div>
								))}
							</div>
						</button>
					</div>
				</div>
			</section>

			<section
				id="about"
				className="section"
				style={{
					background: "var(--accent-primary)",
					borderTop: "var(--border-main)",
				}}
			>
				<div className="container">
					<h2>{t("about.title")}</h2>
					<div
						style={{
							background: "var(--bg-primary)",
							border: "var(--border-main)",
							boxShadow: "var(--shadow-main)",
							padding: "2rem",
							maxWidth: "800px",
						}}
					>
						<p style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1.2 }}>
							{t("about.content")}
						</p>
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
									<Icon
										aria-hidden="true"
										title={label}
										style={{ marginRight: "8px" }}
									/>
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
