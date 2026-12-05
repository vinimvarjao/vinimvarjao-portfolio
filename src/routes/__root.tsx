import {
	createRootRoute,
	Outlet,
	useNavigate,
	useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const Route = createRootRoute({
	component: RootLayout,
});

function RootLayout() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const navigate = useNavigate();
	const isBioPage = pathname === "/bio" || pathname.endsWith("/bio");
	const isHome = /^\/(pt|en)\/?$/.test(pathname);
	const lang = pathname.startsWith("/en") ? "en" : "pt";
	// Pages under /:lang/projects/ and /:lang/blog/ sit outside the portfolio home.
	const homePath =
		pathname.includes("/projects/") || pathname.includes("/blog/")
			? `/${lang}`
			: "";
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isVisible, setIsVisible] = useState(false);
	const [isDarkMode, setIsDarkMode] = useState(() => {
		if (typeof window !== "undefined") {
			const saved = localStorage.getItem("darkMode");
			return saved ? JSON.parse(saved) : false;
		}
		return false;
	});

	useEffect(() => {
		const toggleVisibility = () => {
			if (window.scrollY > 300) setIsVisible(true);
			else setIsVisible(false);
		};
		window.addEventListener("scroll", toggleVisibility);
		return () => window.removeEventListener("scroll", toggleVisibility);
	}, []);

	useEffect(() => {
		const root = window.document.documentElement;
		if (isDarkMode) root.classList.add("dark");
		else root.classList.remove("dark");
		localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
	}, [isDarkMode]);

	const handleNavClick = (card: "exp" | "edu") => {
		setIsMobileMenuOpen(false);
		const dispatchCard = () =>
			// Updates the active card in the Portfolio component
			window.dispatchEvent(new CustomEvent("setActiveCard", { detail: card }));
		if (homePath) {
			// Leaving a project page: wait for the portfolio to mount before choosing the card.
			navigate({ to: "/$lang", params: { lang }, hash: "resume" }).then(() =>
				setTimeout(dispatchCard, 0),
			);
			return;
		}
		document.getElementById("resume")?.scrollIntoView({ behavior: "smooth" });
		dispatchCard();
	};

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "auto" });
	};

	if (isBioPage) return <Outlet />;

	const page = (
		<>
			<Header
				isDarkMode={isDarkMode}
				toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
				isMobileMenuOpen={isMobileMenuOpen}
				setIsMobileMenuOpen={setIsMobileMenuOpen}
				handleNavClick={handleNavClick}
				homePath={homePath}
				showThemeToggle={!isHome}
			/>
			<Outlet />
			<Footer handleNavClick={handleNavClick} homePath={homePath} />
			{isVisible && (
				<button
					type="button"
					onClick={scrollToTop}
					className="scroll-to-top"
					aria-label="Scroll to top"
				>
					↑
				</button>
			)}
		</>
	);

	// Home uses the /bio surface (tokens, background, type); .home-page scopes its styles.
	return isHome ? <div className="bio-page home-page">{page}</div> : page;
}
