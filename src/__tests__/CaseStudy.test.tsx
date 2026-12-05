import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CaseStudy } from "../components/CaseStudy";
import "../i18n/config";

vi.mock("@tanstack/react-router", () => ({
	Link: ({ children, to }: { children: React.ReactNode; to?: string }) => (
		<a href={to || "#"}>{children}</a>
	),
}));

describe("CaseStudy (Central Cria 6D)", () => {
	beforeEach(() => {
		document.title = "";
		document.head.innerHTML = '<meta name="description" content="" />';
	});

	it("presents the project and says the repository is private", () => {
		render(<CaseStudy lang="en" />);
		expect(
			screen.getByRole("heading", { level: 1, name: "Central Cria 6D" }),
		).toBeInTheDocument();
		expect(screen.getAllByText("Private repository").length).toBeGreaterThan(0);
	});

	it("shows real screenshots with alt text and says the data is synthetic", () => {
		render(<CaseStudy lang="en" />);
		const images = screen.getAllByRole("img");
		const sources = images.map((image) => image.getAttribute("src"));
		expect(sources).toContain("/case-assets/central-hub.webp");
		expect(sources).toContain("/case-assets/central-production-flow.webp");
		for (const image of images) {
			expect(image.getAttribute("alt")).toBeTruthy();
		}
		expect(screen.getByText(/No client data appears/i)).toBeInTheDocument();
	});

	it("explains the architecture in text, not only in a picture", () => {
		render(<CaseStudy lang="en" />);
		const architecture = screen.getByRole("region", { name: "Architecture" });
		const nodes = within(architecture).getAllByRole("listitem");
		expect(nodes.length).toBeGreaterThanOrEqual(4);
		expect(architecture).toHaveTextContent(/Supabase/);
		expect(architecture).toHaveTextContent(/Meta/);
	});

	it("offers a walkthrough through WhatsApp and a way back to the projects", () => {
		render(<CaseStudy lang="en" />);
		expect(screen.getByRole("link", { name: /walkthrough/i })).toHaveAttribute(
			"href",
			expect.stringMatching(/^https:\/\/wa\.me\/5579981370707\?text=/),
		);
		expect(
			screen.getByRole("link", { name: /back to projects/i }),
		).toBeInTheDocument();
	});

	it("sets its own title and description per language", () => {
		const { unmount } = render(<CaseStudy lang="pt" />);
		expect(document.title).toContain("Central Cria 6D");
		expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
			"content",
			expect.stringContaining("Central Cria 6D"),
		);
		expect(
			screen.getByRole("heading", { level: 1, name: "Central Cria 6D" }),
		).toBeInTheDocument();
		expect(screen.getAllByText("Repositório privado").length).toBeGreaterThan(
			0,
		);
		unmount();
	});

	it("never names agency clients or the partner", () => {
		for (const lang of ["pt", "en"] as const) {
			const { container, unmount } = render(<CaseStudy lang={lang} />);
			expect(container.textContent).not.toMatch(
				/Moov|Larissa|Geedu|Confraria|Abrazo|\bIOL\b/,
			);
			unmount();
		}
	});
});
