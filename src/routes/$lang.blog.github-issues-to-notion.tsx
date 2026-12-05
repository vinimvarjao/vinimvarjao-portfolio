import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "../components/BlogPost";

export const Route = createFileRoute("/$lang/blog/github-issues-to-notion")({
	component: BlogPostRoute,
});

function BlogPostRoute() {
	const { lang } = Route.useParams();

	return <BlogPost lang={lang === "en" ? "en" : "pt"} />;
}
