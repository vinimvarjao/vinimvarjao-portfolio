import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Portfolio } from "../components/Portfolio";
import "../i18n/config";

// Mock router hooks since Portfolio uses them via Header
import { vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
	useNavigate: () => vi.fn(),
	useRouter: () => ({ state: { location: { pathname: "/en" } } }),
	Link: ({ children, to }: { children: React.ReactNode; to?: string }) => (
		<a href={to || "#"}>{children}</a>
	),
	useParams: () => ({ lang: "en" }),
}));

describe("Portfolio Component", () => {
	it("renders the hero title", () => {
		render(<Portfolio />);
		const elements = screen.getAllByText(/Growth Engineer/i);
		expect(elements.length).toBeGreaterThanOrEqual(1);
		expect(elements[0]).toBeInTheDocument();
	});

	it("contains the hero section with the mission summary", () => {
		render(<Portfolio />);
		const elements = screen.getAllByText(/paid media/i);
		expect(elements.length).toBeGreaterThanOrEqual(1);
	});

	it("renders the 3 code projects, with Central Cria 6D as a private case study", () => {
		render(<Portfolio />);
		const section = within(
			document.getElementById("code-projects") as HTMLElement,
		);
		expect(section.getByText("Dindinho")).toBeInTheDocument();
		expect(section.getByText("CheckFacil")).toBeInTheDocument();
		expect(section.getByText("Central Cria 6D")).toBeInTheDocument();
		expect(
			section.queryByText("vinimvarjao-portfolio"),
		).not.toBeInTheDocument();
		expect(screen.queryByText(/Lojinho/i)).not.toBeInTheDocument();
		expect(section.getAllByRole("heading", { level: 4 })).toHaveLength(3);

		// Public repositories keep their GitHub button.
		expect(section.getAllByRole("link", { name: /GitHub/i })).toHaveLength(2);
	});

	it("replaces the GitHub button of the private repository with a walkthrough", () => {
		render(<Portfolio />);
		const section = within(
			document.getElementById("code-projects") as HTMLElement,
		);
		expect(section.getByText("Private repository")).toBeInTheDocument();
		const walkthrough = section.getByRole("link", { name: /case study/i });
		expect(walkthrough).toHaveAttribute(
			"href",
			expect.stringContaining("/projects/central-cria-6d"),
		);
	});

	it("shows anonymized campaign results", () => {
		render(<Portfolio />);
		expect(screen.getByText("23.41x")).toBeInTheDocument();
		expect(screen.getByText("R$ 0.44")).toBeInTheDocument();
		expect(screen.getByText("26.6x")).toBeInTheDocument();
		expect(
			screen.queryByText(/Moov|IOL|Larissa|Geedu/i),
		).not.toBeInTheDocument();
	});

	it("lists the n8n automations without a source-code button", () => {
		render(<Portfolio />);
		expect(
			screen.getByRole("heading", { name: "CRM to Meta Conversions API" }),
		).toBeInTheDocument();
		const automations = screen.getByTestId("automations");
		expect(
			within(automations).getAllByRole("heading", { level: 4 }),
		).toHaveLength(5);
		expect(within(automations).queryAllByRole("link")).toHaveLength(0);
	});

	it("links the open source projects to their landing pages", () => {
		render(<Portfolio />);
		const oss = within(screen.getByTestId("open-source"));
		for (const name of ["Emberpick", "Canivety"]) {
			expect(oss.getByRole("link", { name: new RegExp(name) })).toHaveAttribute(
				"href",
				`https://${name.toLowerCase()}.forjacorp.com`,
			);
		}
	});

	it("links every contact channel", () => {
		render(<Portfolio />);
		const contact = within(document.getElementById("contact") as HTMLElement);
		expect(contact.getByRole("link", { name: /WhatsApp/i })).toHaveAttribute(
			"href",
			expect.stringMatching(/^https:\/\/wa\.me\/5579981370707\?text=/),
		);
		const expected = [
			["E-mail", "mailto:vinimvarjao@gmail.com"],
			["LinkedIn", "https://www.linkedin.com/in/vinimvarjao/"],
			["Instagram", "https://www.instagram.com/vinimvarjao/"],
			["Twitter", "https://x.com/vinimvarjao"],
			["GitHub", "https://github.com/vinimvarjao"],
		] as const;
		for (const [name, href] of expected) {
			expect(
				contact.getByRole("link", { name: new RegExp(name) }),
			).toHaveAttribute("href", href);
		}
	});

	it("says plainly that the UFCG degree was not completed", () => {
		render(<Portfolio />);
		expect(
			screen.getByText(/Computer Science • Not completed/),
		).toBeInTheDocument();
		expect(
			screen.getByText(/Systems Analysis and Development • Graduated/),
		).toBeInTheDocument();
		expect(screen.queryByText(/^Academic Foundation$/)).not.toBeInTheDocument();
	});
});
