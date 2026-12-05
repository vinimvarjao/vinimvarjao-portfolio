import { useTranslation } from "react-i18next";
import { contactLinks, isExternal } from "../contacts";

interface FooterProps {
	handleNavClick: (card: "exp" | "edu") => void;
	/** Prefix for in-page anchors; set on pages other than the portfolio home. */
	homePath?: string;
}

export const Footer = ({ handleNavClick, homePath = "" }: FooterProps) => {
	const { t } = useTranslation();

	return (
		<footer className="footer">
			<div className="container">
				<nav className="footer-nav" aria-label="Footer Navigation">
					<ul className="nav-links">
						<li>
							<a href={`${homePath}#work`} className="nav-link">
								{t("nav.work")}
							</a>
						</li>
						<li>
							<button
								type="button"
								onClick={() => handleNavClick("exp")}
								className="nav-link"
							>
								{t("nav.experience")}
							</button>
						</li>
						<li>
							<button
								type="button"
								onClick={() => handleNavClick("edu")}
								className="nav-link"
							>
								{t("nav.education")}
							</button>
						</li>
						<li>
							<a href={`${homePath}#about`} className="nav-link">
								{t("nav.about")}
							</a>
						</li>
						<li>
							<a href={`${homePath}#contact`} className="nav-link">
								{t("nav.contact")}
							</a>
						</li>
					</ul>
				</nav>
				<div className="footer-socials">
					{contactLinks(t("contact.whatsapp_message")).map(
						({ label, href, icon: Icon }) => (
							<a
								key={label}
								href={href}
								className="nav-link"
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
				<p className="footer-copy">{t("footer.copy")}</p>
				<div className="footer-brand">
					<img src="/bio-assets/forjacorp-logo.svg" alt="ForjaCorp" />
				</div>
			</div>
		</footer>
	);
};
