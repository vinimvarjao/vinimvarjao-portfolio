---
trigger: always_on
---

# CLAUDE.md — Living Project Specification

> **Project Identity**: Vinícius Varjão - Professional Portfolio  
> **Standard**: Enterprise AI Integration

This file is the **Source of Truth** for all development workflows. It must be updated whenever project architectural decisions evolve.

---

## 🛠️ Commands

### Build & Dev

- **First-time Setup**: `npm run setup` (Local Git settings, locked dependencies, Playwright browsers, and full verification)
- **Dev Server**: `npm run dev`
- **Production Build**: `npm run build`
- **Preview Build**: `npm run preview`
- **Prod Smoke Test**: `npm run test:prod` (Verifies production build)

### Test (TDD Core)

- **E2E Tests**: `npm run test:e2e`
- **Unit/Component Tests**: `npm run test` (Watch: `npm run test:watch`)
- **Combined Verification**: `npm run test:all`

### Lint & Format

- **Strict Check**: `npm run lint` (`biome check .`)
- **Auto Fix**: `npm run lint:fix` (`biome check --write .`)

---

## 🧪 TDD Execution Workflow (MANDATORY)

This project follows a strict **Test-Driven Development** cycle. **NO** implementation code is to be written without a preceding failing test.

1.  **RED PHASE**: Identify the feature/bug. Write a test case in `tests/e2e/` (Playwright) or `src/__tests__/` (Vitest) that describes the expected behavior. Run the test and confirm it **fails**.
2.  **GREEN PHASE**: Write the **minimal** amount of code required to make the test pass. Do not over-engineer.
3.  **REFACTOR PHASE**: Clean up the code, optimize performance, and ensure it adheres to the style guide. Run all tests again to ensure zero regressions.

---

## 💎 Technical Guidelines

### React & Components

- **Version**: React 19 (Latest features).
- **Routing**: TanStack Router file routes. Localized surfaces live under `/$lang`; `/bio` redirects to `/$lang/bio`.
- **Internationalization**: Portuguese and English are first-class routes. Language switches must preserve the equivalent page context.
- **Styling**: Vanilla CSS with predefined CSS Variables in `src/index.css`. Use **Neo-Brutalism** (high contrast, bold borders, hard shadows) for a professional, engineered feel. Priority on **Mobile-First** responsiveness and **A11y** standards.
- **Complexity**: Priority $O(n)$ or $O(1)$. Analyze Big O before coding.
- **Batching**: Use batch operations for any side effect involving multiple items.

### Code Quality

- **Indentation**: Tabs (per `biome.json`).
- **Quotes**: Double quotes (`"`).
- **Anti-Patterns (Wall of Shame)**: No `any`, no hardcoded secrets, no brittle selectors.
- **❌ DO NOT**: Use `biome-ignore` comments. Fix the root cause or adjust `biome.json`.

---

## 🧭 Application Architecture

- The global favicon uses the simplified ForjaCorp radial symbol in the brand purple and orange; browser and manifest metadata must reference the same asset.

### Portfolio

- `/` redirects to the preferred localized portfolio.
- `/$lang` renders the full portfolio for `pt` or `en`.
- The global header and footer belong to the portfolio surface.

### Bio Contact Hub

- `/bio` redirects to the preferred localized bio route.
- `/$lang/bio` renders `BioPage` without the portfolio header or footer.
- The bio page is mobile-first and must not introduce horizontal overflow at 390px.
- WhatsApp is the primary CTA; approved secondary contacts are LinkedIn, Instagram, GitHub, X/Twitter, and email.
- Service priority is Software Development, Paid Media, then Automation and Integrations.
- The ForjaCorp identity is visual only and must remain discreet.
- The ForjaCorp visual reference (palette, fonts, logos, elements) lives outside this repository. When building or reviewing `/bio` UI, use the `forjacorp-brand` skill if it is available, and do not copy brand material into this repo beyond the runtime files in `public/bio-assets/`.
- Bio assets live under `/bio-assets`; never create `public/bio`, because that physical directory shadows the `/bio` SPA route in Nginx.
- The top-left portfolio link uses the original ForjaCorp radial symbol; do not replace it with ambiguous initials.
- Project showcase links, current-employer details, and pricing do not belong on this surface.
- With only two languages, the direct switch shows the alternate language by name (`English` or `Português`).

### Bio Quality Gates

- Component behavior: `src/__tests__/BioPage.test.tsx`.
- Deployment topology: `src/__tests__/deployment.test.ts`.
- Browser regression: `tests/e2e/bio.spec.ts`.
- Production route regression: `tests/production-smoke.spec.ts`.
- Verify mobile width, approved contact URLs, WhatsApp CTA count, alternate-language copy, and hover contrast.

---

## 💻 Cross-Platform Repository Rules

- `npm run setup` is the canonical bootstrap command after cloning the repository.
- `.gitattributes` is authoritative for LF line endings and binary asset handling.
- `.editorconfig` is authoritative for UTF-8, LF, final newlines, and trailing whitespace.
- Husky hooks must remain executable in Git (`100755`).
- Use `core.filemode=false` for Windows clones and `core.filemode=true` on native Linux filesystems.
- Do not commit executable-bit-only changes caused by Windows.
- `src/routeTree.gen.ts` is generated by TanStack Router and excluded from Biome checks.

---

## 🤖 AI Interaction & Living Spec

- **Implicit Research**: Always run `npm run dev` and `npm run test:e2e` before and after key changes.
- **Deployment**: Prefer `Dockerfile` multi-stage (Node + Nginx) for VPS/Coolify. Always run `npm run test:prod` before deployment.
- **Communication**: Be concise, focused, and report failures immediately.
- **❌ DO NOT**: Use `--no-verify` in any `git commit` or `git push` command. Hooks must always run to ensure quality.

---

## 📦 Automation Memory (.playwright-wizard-mcp/)

This directory stores the technical state of the UI for automation tools.

- **Maintenance**: Update `pages.md`, `project-config.md`, and `VERIFICATION.md` whenever the UI structure, primary narrative, or key selectors change.
- **Purpose**: Ensures that AI agents and automation scripts have a persistent "source of truth" about the interface, preventing discovery drift and brittle tests.
