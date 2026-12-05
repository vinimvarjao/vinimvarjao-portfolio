**English** · [Português (Brasil)](README.pt-BR.md)

[![Design](https://img.shields.io/badge/Design-Neo--Brutalism-yellow)](#)
[![Accessibility](https://img.shields.io/badge/A11y-WCAG%202.1%20AA-success)](A11Y_REPORT.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

# Vinícius Varjão: Growth Engineer portfolio

> Source code of the personal website of **Vinícius Varjão**, a Growth Engineer who builds software, paid media operations, and automation. Live at **[vinimvarjao.forjacorp.com](https://vinimvarjao.forjacorp.com)**.

> **"Product-driven engineering defined by technical authority, extreme quality (TDD), and accessible UX strategy."**

## At a glance

| | |
| --- | --- |
| **Person** | Vinícius Varjão, Growth Engineer (software, paid media, automation, integrations) |
| **Live site** | [vinimvarjao.forjacorp.com](https://vinimvarjao.forjacorp.com) ([English](https://vinimvarjao.forjacorp.com/en) · [Português](https://vinimvarjao.forjacorp.com/pt)) |
| **Contact hub** | [/en/bio](https://vinimvarjao.forjacorp.com/en/bio) · [/pt/bio](https://vinimvarjao.forjacorp.com/pt/bio) |
| **Profiles** | [LinkedIn](https://www.linkedin.com/in/vinimvarjao/) · [GitHub](https://github.com/vinimvarjao) · [Instagram](https://www.instagram.com/vinimvarjao/) · [X](https://x.com/vinimvarjao) |
| **This repo** | React 19 + TypeScript + Vite, bilingual (pt-BR/en), TDD, WCAG 2.1 AA, Docker + Nginx |

## Who is Vinícius Varjão?

Vinícius Varjão is a Growth Engineer based in Brazil. He builds software, paid media operations, and automation that help companies grow with more clarity, efficiency, and control. He works at the intersection of engineering and acquisition: PWAs, APIs, CRM integrations, reporting, and campaign operations. He graduated in Systems Analysis and Development at UNINASSAU and studied Computer Science at UFCG (not completed). This site is his portfolio and contact hub.

## What is this repository?

It is the source code of that website: a high-impact **Neo-Brutalist** portfolio plus a mobile-first `/bio` contact hub for qualified business conversations, optimized for **SEO**, **Accessibility**, and strict TDD.

---

## 🚀 Tech Stack & Infrastructure

- **Core**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 8](https://vitejs.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router) with localized portfolio and bio routes
- **Internationalization**: [i18next](https://www.i18next.com/) for Portuguese and English
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) for recognizable contact actions
- **Quality Control**: [Biome](https://biomejs.dev/) (unified linting, formatting, and optimization)
- **Testing Suite**:
    - **E2E**: [Playwright](https://playwright.dev/) (Chromium and Firefox)
    - **Unit/Component**: [Vitest](https://vitest.dev/)
    - **Accessibility**: [axe-core](https://github.com/dequelabs/axe-core) through Playwright
- **Workflows**: [Husky](https://typicode.github.io/husky/) & [lint-staged](https://github.com/lint-staged/lint-staged) (atomic commits and code quality)
- **Automation Memory**: managed via `.playwright-wizard-mcp/` to keep persistent UI knowledge for AI and automation.

---

## 🧭 Application Surfaces

| Route | Purpose |
| --- | --- |
| `/` | Redirects to the localized portfolio |
| `/:lang` | Full professional portfolio (`pt` or `en`) |
| `/bio` | Redirects to the localized contact hub |
| `/:lang/bio` | Mobile-first contact hub (`pt` or `en`) |
| `/:lang/projects/central-cria-6d` | Case study of a private project: screenshots on synthetic data, architecture, walkthrough on request |

### Bio Contact Hub

The `/bio` surface is designed for Instagram and other social profiles where a fast, qualified contact path matters more than a complete project showcase.

- Positions Vinícius as a **Growth Engineer** across software, paid media, automation, and integrations.
- Prioritizes WhatsApp as the primary call to action.
- Exposes approved secondary contacts: LinkedIn, Instagram, GitHub, X/Twitter, and email.
- Uses the ForjaCorp visual identity without presenting ForjaCorp as an operating company.
- Keeps project showcase links and current-employer details out of this focused conversion flow.
- Uses a direct alternate-language action: `English` on Portuguese pages and `Português` on English pages.

---

## 🔎 SEO & Answer-Engine Optimization

The site is a client-rendered SPA with a static HTML file generated for each route, so search and answer engines get their signals without running JavaScript:

- **Prerendered routes**: the SPA stays, but `npm run build` also runs [`scripts/prerender.ts`](scripts/prerender.ts), which writes one static HTML file per route (`dist/pt.html`, `dist/en/bio.html`, ...). Each file has its own title, description, canonical, `hreflang` alternates, Open Graph/Twitter tags, JSON-LD, and a `<noscript>` summary of the page in its language, so crawlers that do not run JavaScript read the right page. The text comes from the same locale files as the app, so it cannot drift. This is not full server-side rendering: visitors with JavaScript still get the client-rendered page.
- **Entity first**: `index.html` carries a schema.org `@graph` with a `WebSite` and a `Person` (name, job title, `sameAs` profiles, education); the case study adds an `Article` and a `BreadcrumbList`. It deliberately omits email, phone, and employer.
- **One head per page**: [`src/seo.ts`](src/seo.ts) holds the canonical host and each page's title and description; [`src/head.ts`](src/head.ts) applies them in the browser, and the build writes the same values into the static files. [`public/sitemap.xml`](public/sitemap.xml) lists every route with `pt-BR`/`en` alternates.
- **nginx**: unknown addresses return a real 404 (with `noindex`), trailing slashes redirect to the canonical URL, and text assets are gzipped.
- **Social preview**: [`public/og-card.png`](public/og-card.png), 1200x630, with `summary_large_image`.
- **[`llms.txt`](public/llms.txt)** and [`robots.txt`](public/robots.txt): a concise, machine-readable description of the person and the pages. `llms.txt` is an emerging convention, not a guarantee that any engine reads it.
- **Tests**: [`src/__tests__/seo.test.ts`](src/__tests__/seo.test.ts), [`scripts/render-page.test.ts`](scripts/render-page.test.ts) and [`tests/e2e/seo.spec.ts`](tests/e2e/seo.spec.ts) keep the structured data, static pages, sitemap, and canonical URLs in sync.

If the production domain changes, update `SITE_URL` in `src/seo.ts` and the static copies in `index.html`, `public/sitemap.xml`, `public/robots.txt`, and `public/llms.txt`.

---

## 🏃 Getting Started

### Prerequisites

- **Node.js 22.18+ or 24** (Vite 8 needs 20.19+/22.12+; the build step `scripts/prerender.ts` runs TypeScript natively, available from 22.18; the Docker image uses Node 24)
- Git

### Installation

```bash
git clone https://github.com/vinimvarjao/vinimvarjao-portfolio.git
cd vinimvarjao-portfolio
npm run setup
```

> [!NOTE]
> The one-time setup configures Git for the current operating system, installs the locked npm dependencies, installs the Chromium and Firefox binaries required by Playwright, and verifies the project. On Linux, Playwright may request administrator access to install browser system dependencies.

### Running Locally

```bash
npm run dev
```

Useful local routes:

```text
http://localhost:5173/pt
http://localhost:5173/en
http://localhost:5173/pt/bio
http://localhost:5173/en/bio
http://localhost:5173/en/projects/central-cria-6d
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server |
| `npm run build` | Type-checks (`tsc -b`), builds for production, and prerenders each route |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Biome checks |
| `npm run lint:fix` | Runs Biome checks and applies fixes |
| `npm run format` | Formats the code with Biome |
| `npm test` | Runs the Vitest unit/component suite once |
| `npm run test:watch` | Runs Vitest in watch mode |
| `npm run test:e2e` | Runs the Playwright E2E suite |
| `npm run test:all` | Runs unit/component and E2E tests |
| `npm run test:prod` | Builds, then runs the production smoke test against the build artifact |
| `npm run setup` | One-time project setup (see [Installation](#installation)) |

> Text files are normalized as UTF-8 with LF through `.editorconfig` and `.gitattributes` for consistent development across Windows and Linux.

### Git hooks

- **pre-commit**: `lint-staged` runs Biome on staged files.
- **pre-push**: `npm run build && npx playwright test`, so a push runs the full E2E suite.

---

## 🗂 Project Structure

```text
.
├── src/
│   ├── components/      # BioPage, Portfolio, Header, Footer, ExperienceTimeline…
│   ├── routes/          # TanStack Router routes ($lang, $lang.bio, bio, index)
│   ├── i18n/            # i18next config and locales (pt.json, en.json)
│   ├── __tests__/       # Vitest unit/component tests
│   └── test/            # Vitest setup
├── tests/               # Playwright: e2e specs, page objects, fixtures, helpers
├── public/              # Static assets (bio-assets, case-assets, flags, manifest, robots.txt, sitemap.xml, llms.txt)
├── scripts/             # setup.mjs (one-time setup) and the build-time prerender
├── .agents/             # Rules (CLAUDE.md) and workflows for AI agents
├── .playwright-wizard-mcp/  # Persistent UI knowledge for automation
├── Dockerfile · nginx.conf · docker-compose.yaml
└── A11Y_REPORT.md       # Accessibility audit report
```

---

## 🛠 Engineering Philosophy (TDD First)

This project follows the **Red-Green-Refactor** cycle. Every feature or UI tweak is first defined by a failing test, then implemented with minimal code, and finally refactored.

- **Zero `biome-ignore`**: no shortcuts; all code must pass the strict linting rules.
- **Atomic commits**: every change is tracked with semantic, atomic git commits.
- **Living specification**: [`.agents/rules/CLAUDE.md`](.agents/rules/CLAUDE.md) is the source of truth for AI-agent collaboration, and the agent workflows (TDD feature, a11y audit, performance audit, UI sync, CI/infra setup) live in [`.agents/workflows/`](.agents/workflows).

---

## ♿ Accessibility

The portfolio was audited against **WCAG 2.1 AA** with axe-core, Playwright, and Lighthouse, and the `/bio` hub has focused regression tests for mobile layout, interaction, and contrast. See [A11Y_REPORT.md](A11Y_REPORT.md) for the findings and fixes.

---

## 🐳 Docker & Deployment

This portfolio is optimized for **Coolify** (or any VPS) using a multi-stage Docker build.

### Building & Running Locally

```bash
# Build the production image
docker build -t portfolio .

# Run the container
docker run -p 8080:80 portfolio
```

### Deployment Strategy

- **Infrastructure**: [Dockerfile](Dockerfile) + [nginx.conf](nginx.conf)
- **Engine**: Nginx Alpine (ultra-lightweight)
- **Routing**: SPA support enabled (fallback to `index.html`)
- **Static assets**: bio files use `/bio-assets`; public directories must not reuse SPA route names.
- **CI/CD**: always run `npm run test:prod` before deployment to make sure the build artifact is functional.

---

## 🎨 Professional Identity

- **Expertise**: Software Development, Paid Media, Automation, and Integrations.
- **Positioning**: Growth Engineering that connects technology, acquisition, and business operations.
- **GitHub**: [@vinimvarjao](https://github.com/vinimvarjao)
- **LinkedIn**: [vinimvarjao](https://www.linkedin.com/in/vinimvarjao/)

---

## 📄 License

Released under the [MIT License](LICENSE). [NOTICE](NOTICE) lists the files it does not cover: `public/bio-assets/` (ForjaCorp logos and symbols, the author's photo) is all rights reserved, and its fonts keep their own licenses.

Built with ❤️ by **Vinícius Varjão** in 2026.
