import { type MouseEvent, useEffect } from "react";
import {
	FaGithub,
	FaInstagram,
	FaLinkedinIn,
	FaTwitter,
	FaWhatsapp,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { type BioLanguage, bioCopy as copy } from "../bio-copy";
import { EMAIL, whatsappUrl } from "../contacts";
import { applyHead } from "../head";

interface BioPageProps {
	lang: BioLanguage;
}

const contacts = [
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/vinimvarjao/",
		handle: "/in/vinimvarjao",
		icon: FaLinkedinIn,
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/vinimvarjao/",
		handle: "@vinimvarjao",
		icon: FaInstagram,
	},
	{
		label: "GitHub",
		href: "https://github.com/vinimvarjao",
		handle: "@vinimvarjao",
		icon: FaGithub,
	},
	{
		label: "Twitter",
		href: "https://x.com/vinimvarjao",
		handle: "@vinimvarjao",
		icon: FaTwitter,
	},
	{
		label: "E-mail",
		href: `mailto:${EMAIL}`,
		handle: EMAIL,
		icon: MdEmail,
	},
];

const whatsappHref = whatsappUrl(
	"Olá, Vinícius! Vim pelo seu link na bio e quero conversar sobre um projeto.",
);

const revealServices = (event: MouseEvent<HTMLButtonElement>) => {
	const services = document.getElementById("services");
	if (!services) return;

	event.preventDefault();
	const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		? "auto"
		: "smooth";

	services.scrollIntoView({ behavior, block: "start" });
	window.history.pushState(null, "", "#services");
};

export const BioPage = ({ lang }: BioPageProps) => {
	const content = copy[lang] as (typeof copy)["pt"];

	useEffect(() => applyHead(lang, "bio"), [lang]);

	return (
		<main className="bio-page">
			<img
				className="bio-decoration bio-decoration-brackets"
				src="/bio-assets/brackets-gradient.svg"
				alt=""
				aria-hidden="true"
			/>
			<img
				className="bio-decoration bio-decoration-star"
				src="/bio-assets/star-purple.svg"
				alt=""
				aria-hidden="true"
			/>

			<div className="bio-shell">
				<header className="bio-topbar">
					<a
						className="bio-home-link"
						href={`/${lang}`}
						aria-label={content.homeLabel}
					>
						<span className="bio-forja-symbol" aria-hidden="true" />
						<span className="sr-only">{content.homeLabel}</span>
					</a>
					<a
						className="bio-language"
						href={content.languageHref}
						aria-label={content.languageLabel}
					>
						{content.languageName}
					</a>
				</header>

				<section className="bio-hero" aria-labelledby="bio-title">
					<div className="bio-photo-frame">
						<img
							className="bio-photo"
							src="/bio-assets/vinicius.jpg"
							alt="Vinícius Varjão"
						/>
					</div>

					<p className="bio-eyebrow">
						<strong>{content.role}</strong>
						<span> · {content.eyebrow}</span>
					</p>
					<h1 id="bio-title">{content.title}</h1>
					<p className="bio-intro">{content.intro}</p>

					<div className="bio-availability">
						<span className="bio-status-dot" aria-hidden="true" />
						{content.availability}
					</div>

					<a
						className="bio-primary-cta"
						href={whatsappHref}
						target="_blank"
						rel="noopener noreferrer"
					>
						<span className="bio-primary-icon" aria-hidden="true">
							<FaWhatsapp />
						</span>
						<span className="bio-primary-copy">
							<strong>{content.cta}</strong>
							<small>{content.ctaNote}</small>
						</span>
						<span className="bio-cta-arrow" aria-hidden="true">
							↗
						</span>
					</a>

					<button
						type="button"
						className="bio-scroll-cue"
						onClick={revealServices}
					>
						{content.scrollCue}
						<span aria-hidden="true">↓</span>
					</button>
				</section>

				<section
					id="services"
					className="bio-section"
					aria-label={content.servicesLabel}
				>
					<div className="bio-section-heading">
						<p>{content.servicesKicker}</p>
						<h2>{content.servicesTitle}</h2>
						<span>{content.servicesIntro}</span>
					</div>

					<div className="bio-services">
						{content.services.map((service) => (
							<article className="bio-service-card" key={service.number}>
								<span className="bio-service-number">{service.number}</span>
								<h3>{service.title}</h3>
								<p>{service.description}</p>
								<ul
									aria-label={`${service.title}: tecnologias e especialidades`}
								>
									{service.tags.map((tag) => (
										<li key={tag}>{tag}</li>
									))}
								</ul>
							</article>
						))}
					</div>
				</section>

				<section className="bio-section bio-authority">
					<div className="bio-section-heading">
						<p>{content.authorityKicker}</p>
						<h2>{content.authorityTitle}</h2>
						<span>{content.authorityText}</span>
					</div>

					<div className="bio-signals">
						{content.signals.map((signal) => (
							<div className="bio-signal" key={signal.value}>
								<strong>{signal.value}</strong>
								<span>{signal.label}</span>
							</div>
						))}
					</div>
				</section>

				<section className="bio-section bio-contact">
					<div className="bio-section-heading">
						<p>{content.contactKicker}</p>
						<h2>{content.contactTitle}</h2>
						<span>{content.contactText}</span>
					</div>

					<a
						className="bio-primary-cta"
						href={whatsappHref}
						target="_blank"
						rel="noopener noreferrer"
					>
						<span className="bio-primary-icon" aria-hidden="true">
							<FaWhatsapp />
						</span>
						<span className="bio-primary-copy">
							<strong>{content.cta}</strong>
							<small>{content.ctaNote}</small>
						</span>
						<span className="bio-cta-arrow" aria-hidden="true">
							↗
						</span>
					</a>

					<nav
						className="bio-secondary-contacts"
						aria-label={content.secondaryLabel}
					>
						{contacts.map((contact) => {
							const ContactIcon = contact.icon;

							return (
								<a
									key={contact.label}
									href={contact.href}
									aria-label={contact.label}
									target={
										contact.href.startsWith("mailto:") ? undefined : "_blank"
									}
									rel={
										contact.href.startsWith("mailto:")
											? undefined
											: "noopener noreferrer"
									}
								>
									<span className="bio-contact-main">
										<span className="bio-contact-icon" aria-hidden="true">
											<ContactIcon />
										</span>
										<span className="bio-contact-copy">
											<strong>{contact.label}</strong>
											<small>{contact.handle}</small>
										</span>
									</span>
									<span className="bio-contact-arrow" aria-hidden="true">
										↗
									</span>
								</a>
							);
						})}
					</nav>
				</section>

				<footer className="bio-footer">
					<p>{content.footerText}</p>
					<div className="bio-brand-signature">
						<span>{content.brandText}</span>
						<img src="/bio-assets/forjacorp-logo.svg" alt="ForjaCorp" />
					</div>
				</footer>
			</div>
		</main>
	);
};
