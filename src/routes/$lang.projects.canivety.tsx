import { createFileRoute } from "@tanstack/react-router";
import { OssCase } from "../components/OssCase";

export const Route = createFileRoute("/$lang/projects/canivety")({
	component: CanivetyRoute,
});

function CanivetyRoute() {
	const { lang } = Route.useParams();

	return <OssCase lang={lang === "en" ? "en" : "pt"} project="canivety" />;
}
