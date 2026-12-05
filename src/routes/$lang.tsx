import {
	createFileRoute,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Portfolio } from "../components/Portfolio";
import { applyHead } from "../head";

export const Route = createFileRoute("/$lang")({
	component: LanguageWrapper,
});

function LanguageWrapper() {
	const { lang } = Route.useParams();
	const { i18n } = useTranslation();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const isHome = /^\/(pt|en)\/?$/.test(pathname);

	useEffect(() => {
		if (i18n.language !== lang) {
			i18n.changeLanguage(lang);
		}
	}, [lang, i18n]);

	// Child pages (bio, case studies) apply their own head.
	useEffect(() => {
		if (isHome) applyHead(lang === "en" ? "en" : "pt", "home");
	}, [lang, isHome]);

	return isHome ? <Portfolio /> : <Outlet />;
}
