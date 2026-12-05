import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OssCase } from "../components/OssCase";
import "../i18n/config";

vi.mock("@tanstack/react-router", () => ({
	Link: ({ children, to }: { children: React.ReactNode; to?: string }) => (
		<a href={to || "#"}>{children}</a>
	),
}));

describe("OssCase", () => {
	beforeEach(() => {
		document.title = "";
		document.head.innerHTML = '<meta name="description" content="" />';
	});

	it.each([
		["emberpick", "Emberpick", "https://emberpick.forjacorp.com"],
		["canivety", "Canivety", "https://canivety.forjacorp.com"],
	] as const)("presents %s and links to its site and comparison", (project, name, site) => {
		render(<OssCase lang="en" project={project} />);
		expect(screen.getByRole("heading", { level: 1, name })).toBeInTheDocument();
		const hrefs = screen
			.getAllByRole("link")
			.map((link) => link.getAttribute("href"));
		expect(hrefs).toContain(site);
		expect(hrefs).toContain(`${site}/compare/`);
		expect(document.title).toContain(name);
		for (const image of screen.getAllByRole("img")) {
			expect(image.getAttribute("alt")).toBeTruthy();
		}
	});

	it("states limits and answers in the page language", () => {
		render(<OssCase lang="pt" project="canivety" />);
		expect(
			screen.getByRole("heading", { level: 2, name: /Limites/ }),
		).toBeInTheDocument();
		expect(document.documentElement.lang).toBe("pt-BR");
	});
});
