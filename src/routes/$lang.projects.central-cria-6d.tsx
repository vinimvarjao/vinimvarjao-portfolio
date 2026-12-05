import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "../components/CaseStudy";

export const Route = createFileRoute("/$lang/projects/central-cria-6d")({
	component: CaseStudyRoute,
});

function CaseStudyRoute() {
	const { lang } = Route.useParams();

	return <CaseStudy lang={lang === "en" ? "en" : "pt"} />;
}
