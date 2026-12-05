import {
	createFileRoute,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Portfolio } from "../components/Portfolio";
import { canonicalUrl } from "../seo";

export const Route = createFileRoute("/$lang")({
	component: LanguageWrapper,
});

function LanguageWrapper() {
	const { lang } = Route.useParams();
	const { i18n } = useTranslation();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});

	useEffect(() => {
		if (i18n.language !== lang) {
			i18n.changeLanguage(lang);
		}
		document.documentElement.lang = lang;
	}, [lang, i18n]);

	useEffect(() => {
		let canonical = document.querySelector<HTMLLinkElement>(
			'link[rel="canonical"]',
		);
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.rel = "canonical";
			document.head.append(canonical);
		}
		canonical.href = canonicalUrl(pathname);

		// BioPage sets its own title and description; effects of children run first.
		if (pathname.endsWith("/bio")) return;
		const t = i18n.getFixedT(lang);
		document.title = t("seo.title");
		document
			.querySelector<HTMLMetaElement>('meta[name="description"]')
			?.setAttribute("content", t("seo.description"));
	}, [lang, pathname, i18n]);

	return pathname.endsWith("/bio") ? <Outlet /> : <Portfolio />;
}
