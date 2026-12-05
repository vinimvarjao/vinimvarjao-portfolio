import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { applyHead } from "../head";
import en from "../i18n/locales/en.json";
import pt from "../i18n/locales/pt.json";

const REPO = "https://github.com/vinimvarjao/github-issues-to-notion";

export const BlogPost = ({ lang }: { lang: "pt" | "en" }) => {
	const { i18n } = useTranslation();
	const t = i18n.getFixedT(lang);
	const post = { pt, en }[lang].post_issues;

	useEffect(() => applyHead(lang, "issuesNotion"), [lang]);

	return (
		<main className="case">
			<div className="container">
				<Link to="/$lang" params={{ lang }} className="case-back">
					<span aria-hidden="true">← </span>
					{t("blog.back")}
				</Link>

				<header className="case-header">
					<p className="card-category">{t("blog.eyebrow")}</p>
					<h1>{post.title}</h1>
					<p className="case-lead">{post.answer}</p>
					<p className="post-date">
						{t("blog.published")} <time dateTime={post.date}>{post.date}</time>
					</p>
				</header>

				<section aria-labelledby="post-why" className="case-section">
					<h2 id="post-why">{t("blog.why")}</h2>
					{post.why.map((p) => (
						<p key={p}>{p}</p>
					))}
				</section>

				<section aria-labelledby="post-setup" className="case-section">
					<h2 id="post-setup">{t("blog.setup")}</h2>
					<ol className="post-steps">
						{post.steps.map((step) => (
							<li key={step.name}>
								<strong>{step.name}.</strong> {step.text}
							</li>
						))}
					</ol>
				</section>

				<section aria-labelledby="post-faq" className="case-section">
					<h2 id="post-faq">{t("blog.faq")}</h2>
					{post.faq.map((item) => (
						<div key={item.q} className="post-qa">
							<h3>{item.q}</h3>
							<p>{item.a}</p>
						</div>
					))}
				</section>

				<section aria-labelledby="post-links" className="case-section case-cta">
					<h2 id="post-links">{t("blog.links")}</h2>
					<p className="case-links">
						<a
							href={REPO}
							className="btn btn-primary"
							target="_blank"
							rel="noopener noreferrer"
						>
							{post.links.repo}
							<span className="sr-only"> {t("contact.sr_tab")}</span>
						</a>
					</p>
				</section>
			</div>
		</main>
	);
};
