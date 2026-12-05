export type BioLanguage = "pt" | "en";

// Copy of the /bio page, kept outside the component so the build step that writes
// the static HTML (scripts/prerender.ts) reads the same text.
export const bioCopy = {
	pt: {
		htmlLang: "pt-BR",
		pageTitle: "Falar com Vinícius Varjão | Growth Engineer",
		description:
			"Software, tráfego pago e automações para empresas que buscam crescer com mais clareza, eficiência e controle.",
		homeLabel: "Página inicial",
		languageLabel: "Ver página em inglês",
		languageName: "English",
		languageHref: "/en/bio",
		role: "Growth Engineer",
		eyebrow: "Tecnologia aplicada ao crescimento",
		title: "Vinícius Varjão",
		intro:
			"Construo software, operações automatizadas e estratégias de aquisição para empresas que querem crescer com mais clareza, eficiência e controle.",
		availability:
			"Disponível para projetos selecionados e contratos recorrentes",
		cta: "Falar sobre um projeto",
		ctaNote: "Conte seu cenário. Eu respondo pessoalmente.",
		scrollCue: "Veja como posso ajudar",
		servicesLabel: "Serviços",
		servicesKicker: "Como posso ajudar",
		servicesTitle: "Três frentes. Uma visão de negócio.",
		servicesIntro:
			"Entro para entender o problema, desenhar a solução e entregar algo que funcione no mundo real.",
		services: [
			{
				number: "01",
				title: "Desenvolvimento de software",
				description:
					"Sites, plataformas, PWAs, APIs e sistemas internos construídos para resolver gargalos reais — não apenas para parecer modernos.",
				tags: ["React", "TypeScript", "Node.js"],
			},
			{
				number: "02",
				title: "Tráfego pago",
				description:
					"Campanhas, rastreamento e funis orientados por dados, com foco em eficiência, escala sustentável e decisões de negócio.",
				tags: ["Meta Ads", "Google Ads", "GA4 · GTM"],
			},
			{
				number: "03",
				title: "Automações e integrações",
				description:
					"Fluxos que conectam ferramentas e reduzem trabalho manual, usando automação, APIs, CRMs e sistemas operacionais.",
				tags: ["n8n", "Make", "APIs · CRM"],
			},
		],
		authorityKicker: "Experiência multidisciplinar",
		authorityTitle: "Execução técnica com visão de crescimento.",
		authorityText:
			"Minha experiência passa por liderança de performance, engenharia de automação, rastreamento avançado e desenvolvimento de produtos digitais. Enxergo tecnologia, marketing e operação como partes do mesmo sistema.",
		signals: [
			{
				value: "3 anos",
				label: "entre software, performance e automação",
			},
			{
				value: "Growth Lead",
				label: "experiência com liderança e estratégia",
			},
			{
				value: "Do código à operação",
				label: "soluções pensadas para gerar valor real",
			},
		],
		contactKicker: "Vamos conversar",
		contactTitle: "Tem um problema bom para resolver?",
		contactText:
			"Se você busca alguém que entenda tecnologia e negócio na mesma conversa, me conte o contexto. Avalio pessoalmente cada projeto.",
		secondaryLabel: "Outros contatos",
		footerText: "Projetos pontuais · Contratos recorrentes · Trabalho remoto",
		brandText: "Identidade visual",
	},
	en: {
		htmlLang: "en",
		pageTitle: "Work with Vinícius Varjão | Growth Engineer",
		description:
			"Software, paid media, and automation for companies ready to grow with more clarity, efficiency, and control.",
		homeLabel: "Portfolio home",
		languageLabel: "View page in Portuguese",
		languageName: "Português",
		languageHref: "/pt/bio",
		role: "Growth Engineer",
		eyebrow: "Technology applied to growth",
		title: "Vinícius Varjão",
		intro:
			"I build software, automated operations, and acquisition strategies for companies ready to grow with more clarity, efficiency, and control.",
		availability: "Available for selected projects and ongoing partnerships",
		cta: "Talk about a project",
		ctaNote: "Share your context. I reply personally.",
		scrollCue: "See how I can help",
		servicesLabel: "Services",
		servicesKicker: "How I can help",
		servicesTitle: "Three capabilities. One business perspective.",
		servicesIntro:
			"I step in to understand the problem, design the solution, and deliver something that works in the real world.",
		services: [
			{
				number: "01",
				title: "Software development",
				description:
					"Websites, platforms, PWAs, APIs, and internal systems built to solve real bottlenecks — not just to look modern.",
				tags: ["React", "TypeScript", "Node.js"],
			},
			{
				number: "02",
				title: "Paid media",
				description:
					"Data-driven campaigns, tracking, and funnels focused on efficiency, sustainable scale, and better business decisions.",
				tags: ["Meta Ads", "Google Ads", "GA4 · GTM"],
			},
			{
				number: "03",
				title: "Automation and integrations",
				description:
					"Workflows that connect tools and reduce manual work using automation, APIs, CRMs, and operational systems.",
				tags: ["n8n", "Make", "APIs · CRM"],
			},
		],
		authorityKicker: "Multidisciplinary experience",
		authorityTitle: "Technical execution with a growth perspective.",
		authorityText:
			"My experience spans performance leadership, automation engineering, advanced tracking, and digital product development. I see technology, marketing, and operations as parts of the same system.",
		signals: [
			{
				value: "3 years",
				label: "across software, performance, and automation",
			},
			{
				value: "Growth Lead",
				label: "leadership and strategy experience",
			},
			{
				value: "Code to operations",
				label: "solutions designed to create real value",
			},
		],
		contactKicker: "Let's talk",
		contactTitle: "Have a meaningful problem to solve?",
		contactText:
			"If you need someone who understands technology and business in the same conversation, share the context. I personally review every project.",
		secondaryLabel: "Other contacts",
		footerText: "One-off projects · Ongoing partnerships · Remote work",
		brandText: "Visual identity",
	},
} satisfies Record<BioLanguage, object>;
