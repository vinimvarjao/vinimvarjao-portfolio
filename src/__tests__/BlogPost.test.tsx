import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BlogPost } from "../components/BlogPost";
import "../i18n/config";

vi.mock("@tanstack/react-router", () => ({
	Link: ({ children, to }: { children: React.ReactNode; to?: string }) => (
		<a href={to || "#"}>{children}</a>
	),
}));

describe("BlogPost", () => {
	beforeEach(() => {
		document.title = "";
		document.head.innerHTML = '<meta name="description" content="" />';
	});

	it("opens with the answer, lists the setup steps and the questions", () => {
		render(<BlogPost lang="en" />);
		expect(
			screen.getByRole("heading", { level: 1, name: /GitHub issues/i }),
		).toBeInTheDocument();
		expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(7);
		expect(screen.getAllByRole("heading", { level: 3 }).length).toBeGreaterThan(
			4,
		);
		const hrefs = screen
			.getAllByRole("link")
			.map((a) => a.getAttribute("href"));
		expect(hrefs).toContain(
			"https://github.com/vinimvarjao/github-issues-to-notion",
		);
		expect(document.title).toContain("Notion");
	});

	it("tells in first person why it was built", () => {
		render(<BlogPost lang="en" />);
		expect(
			screen.getByRole("heading", { level: 2, name: /Why I built/ }),
		).toBeInTheDocument();
		expect(screen.getByText(/Saturday at 2 pm/)).toBeInTheDocument();
	});

	it("renders in Portuguese with the page language set", () => {
		render(<BlogPost lang="pt" />);
		expect(
			screen.getByRole("heading", { level: 2, name: /Perguntas/ }),
		).toBeInTheDocument();
		expect(document.documentElement.lang).toBe("pt-BR");
	});
});
