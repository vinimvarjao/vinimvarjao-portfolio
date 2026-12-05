import { createFileRoute } from "@tanstack/react-router";
import { OssCase } from "../components/OssCase";

export const Route = createFileRoute("/$lang/projects/emberpick")({
	component: EmberpickRoute,
});

function EmberpickRoute() {
	const { lang } = Route.useParams();

	return <OssCase lang={lang === "en" ? "en" : "pt"} project="emberpick" />;
}
