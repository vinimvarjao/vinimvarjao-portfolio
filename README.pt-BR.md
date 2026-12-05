[English](README.md) · **Português (Brasil)**

[![Design](https://img.shields.io/badge/Design-Neo--Brutalism-yellow)](#)
[![Acessibilidade](https://img.shields.io/badge/A11y-WCAG%202.1%20AA-success)](A11Y_REPORT.md)
[![Licença: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue)](LICENSE)

# Vinícius Varjão: portfólio de Growth Engineer

> Código-fonte do site pessoal de **Vinícius Varjão**, Growth Engineer que constrói software, operações de tráfego pago e automações. No ar em **[vinimvarjao.forjacorp.com](https://vinimvarjao.forjacorp.com)**.

> **"Engenharia orientada a produto, definida por autoridade técnica, qualidade extrema (TDD) e estratégia de UX acessível."**

## Resumo

| | |
| --- | --- |
| **Pessoa** | Vinícius Varjão, Growth Engineer (software, tráfego pago, automação, integrações) |
| **Site no ar** | [vinimvarjao.forjacorp.com](https://vinimvarjao.forjacorp.com) ([Português](https://vinimvarjao.forjacorp.com/pt) · [English](https://vinimvarjao.forjacorp.com/en)) |
| **Hub de contato** | [/pt/bio](https://vinimvarjao.forjacorp.com/pt/bio) · [/en/bio](https://vinimvarjao.forjacorp.com/en/bio) |
| **Perfis** | [LinkedIn](https://www.linkedin.com/in/vinimvarjao/) · [GitHub](https://github.com/vinimvarjao) · [Instagram](https://www.instagram.com/vinimvarjao/) · [X](https://x.com/vinimvarjao) |
| **Este repositório** | React 19 + TypeScript + Vite, bilíngue (pt-BR/en), TDD, WCAG 2.1 AA, Docker + Nginx |

## Quem é Vinícius Varjão?

Vinícius Varjão é Growth Engineer no Brasil. Ele constrói software, operações de tráfego pago e automações que ajudam empresas a crescer com mais clareza, eficiência e controle. Atua entre engenharia e aquisição: PWAs, APIs, integrações de CRM, relatórios e operação de campanhas. Formou-se em Análise e Desenvolvimento de Sistemas na UNINASSAU e cursou Ciência da Computação na UFCG (não concluída). Este site é o portfólio e o hub de contato dele.

## O que é este repositório?

É o código-fonte desse site: um portfólio **neo-brutalista** de alto impacto e um hub de contato `/bio` mobile-first para conversas comerciais qualificadas, otimizado para **SEO**, **acessibilidade** e TDD rigoroso.

---

## 🚀 Stack e infraestrutura

- **Base**: [React 19](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 8](https://vitejs.dev/)
- **Rotas**: [TanStack Router](https://tanstack.com/router) com rotas localizadas de portfólio e bio
- **Internacionalização**: [i18next](https://www.i18next.com/) para português e inglês
- **Ícones**: [React Icons](https://react-icons.github.io/react-icons/) para ações de contato reconhecíveis
- **Qualidade de código**: [Biome](https://biomejs.dev/) (lint, formatação e otimização unificados)
- **Testes**:
    - **E2E**: [Playwright](https://playwright.dev/) (Chromium e Firefox)
    - **Unitários/componentes**: [Vitest](https://vitest.dev/)
    - **Acessibilidade**: [axe-core](https://github.com/dequelabs/axe-core) via Playwright
- **Fluxo de trabalho**: [Husky](https://typicode.github.io/husky/) e [lint-staged](https://github.com/lint-staged/lint-staged) (commits atômicos e qualidade de código)
- **Memória de automação**: mantida em `.playwright-wizard-mcp/`, para guardar o conhecimento da interface para IA e automações.

---

## 🧭 Superfícies da aplicação

| Rota | Finalidade |
| --- | --- |
| `/` | Redireciona para o portfólio no idioma |
| `/:lang` | Portfólio profissional completo (`pt` ou `en`) |
| `/bio` | Redireciona para o hub de contato no idioma |
| `/:lang/bio` | Hub de contato mobile-first (`pt` ou `en`) |
| `/:lang/projects/central-cria-6d` | Estudo de caso de um projeto privado: telas com dados sintéticos, arquitetura e walkthrough sob demanda |

### Hub de contato `/bio`

A `/bio` foi pensada para o Instagram e outros perfis sociais, onde um caminho rápido e qualificado de contato importa mais que uma vitrine completa de projetos.

- Posiciona o Vinícius como **Growth Engineer** em software, mídia paga, automação e integrações.
- Prioriza o WhatsApp como chamada principal para ação.
- Expõe os contatos secundários aprovados: LinkedIn, Instagram, GitHub, X/Twitter e e-mail.
- Usa a identidade visual da ForjaCorp sem apresentá-la como empresa em operação.
- Deixa links de projetos e detalhes do empregador atual fora desse fluxo focado em conversão.
- Tem uma ação direta de troca de idioma: `English` nas páginas em português e `Português` nas páginas em inglês.

---

## 🔎 SEO e otimização para mecanismos de resposta (AEO)

O site é uma SPA renderizada no cliente, com um arquivo HTML estático gerado por rota, então buscadores e mecanismos de resposta recebem os sinais sem executar JavaScript:

- **Rotas pré-renderizadas**: a SPA continua, mas o `npm run build` também roda [`scripts/prerender.ts`](scripts/prerender.ts), que grava um HTML estático por rota (`dist/pt.html`, `dist/en/bio.html`, ...). Cada arquivo tem título, descrição, canonical, alternativas `hreflang`, tags Open Graph/Twitter, JSON-LD e um resumo em `<noscript>` no idioma da página, então rastreadores que não executam JavaScript leem a página certa. O texto vem dos mesmos arquivos de tradução do app, então não diverge. Não é renderização completa no servidor: quem tem JavaScript continua recebendo a página renderizada no cliente.
- **Entidade em primeiro lugar**: o `index.html` traz um `@graph` do schema.org com `WebSite` e `Person` (nome, cargo, perfis em `sameAs`, formação); o estudo de caso soma um `Article` e um `BreadcrumbList`. E-mail, telefone e empregador ficam de fora de propósito.
- **Um head por página**: [`src/seo.ts`](src/seo.ts) guarda o host canônico e o título e a descrição de cada página; [`src/head.ts`](src/head.ts) aplica no navegador e o build grava os mesmos valores nos arquivos estáticos. O [`public/sitemap.xml`](public/sitemap.xml) lista todas as rotas com alternativas `pt-BR`/`en`.
- **nginx**: endereços desconhecidos devolvem 404 de verdade (com `noindex`), a barra final redireciona para a URL canônica e os arquivos de texto saem com gzip.
- **Prévia social**: [`public/og-card.png`](public/og-card.png), 1200x630, com `summary_large_image`.
- **[`llms.txt`](public/llms.txt)** e [`robots.txt`](public/robots.txt): descrição curta e legível por máquina da pessoa e das páginas. O `llms.txt` é uma convenção emergente, sem garantia de que algum mecanismo o leia.
- **Testes**: [`src/__tests__/seo.test.ts`](src/__tests__/seo.test.ts), [`scripts/render-page.test.ts`](scripts/render-page.test.ts) e [`tests/e2e/seo.spec.ts`](tests/e2e/seo.spec.ts) mantêm dados estruturados, páginas estáticas, sitemap e URLs canônicas em sincronia.

Se o domínio de produção mudar, atualize `SITE_URL` em `src/seo.ts` e as cópias estáticas em `index.html`, `public/sitemap.xml`, `public/robots.txt` e `public/llms.txt`.

---

## 🏃 Primeiros passos

### Pré-requisitos

- **Node.js 22.18+ ou 24** (o Vite 8 exige 20.19+/22.12+; a etapa `scripts/prerender.ts` do build executa TypeScript nativamente, disponível a partir da 22.18; a imagem Docker usa Node 24)
- Git

### Instalação

```bash
git clone https://github.com/vinimvarjao/vinimvarjao-portfolio.git
cd vinimvarjao-portfolio
npm run setup
```

> [!NOTE]
> O setup, feito uma única vez, configura o Git para o sistema operacional atual, instala as dependências npm travadas, instala os navegadores Chromium e Firefox exigidos pelo Playwright e verifica o projeto. No Linux, o Playwright pode pedir acesso de administrador para instalar as dependências de sistema dos navegadores.

### Rodando localmente

```bash
npm run dev
```

Rotas locais úteis:

```text
http://localhost:5173/pt
http://localhost:5173/en
http://localhost:5173/pt/bio
http://localhost:5173/en/bio
http://localhost:5173/en/projects/central-cria-6d
```

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite |
| `npm run build` | Checa os tipos (`tsc -b`), gera o build de produção e pré-renderiza cada rota |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Roda as checagens do Biome |
| `npm run lint:fix` | Roda as checagens do Biome e aplica as correções |
| `npm run format` | Formata o código com o Biome |
| `npm test` | Roda a suíte Vitest (unitários/componentes) uma vez |
| `npm run test:watch` | Roda o Vitest em modo watch |
| `npm run test:e2e` | Roda a suíte E2E do Playwright |
| `npm run test:all` | Roda os testes unitários/componentes e os E2E |
| `npm run test:prod` | Gera o build e roda o smoke test de produção sobre o artefato |
| `npm run setup` | Setup inicial do projeto (veja [Instalação](#instalação)) |

> Os arquivos de texto são normalizados em UTF-8 com LF por meio de `.editorconfig` e `.gitattributes`, para manter o desenvolvimento consistente entre Windows e Linux.

### Hooks do Git

- **pre-commit**: o `lint-staged` roda o Biome nos arquivos em stage.
- **pre-push**: `npm run build && npx playwright test`, ou seja, todo push roda a suíte E2E completa.

---

## 🗂 Estrutura do projeto

```text
.
├── src/
│   ├── components/      # BioPage, Portfolio, Header, Footer, ExperienceTimeline…
│   ├── routes/          # Rotas do TanStack Router ($lang, $lang.bio, bio, index)
│   ├── i18n/            # Config do i18next e traduções (pt.json, en.json)
│   ├── __tests__/       # Testes unitários/componentes (Vitest)
│   └── test/            # Setup do Vitest
├── tests/               # Playwright: specs E2E, page objects, fixtures, helpers
├── public/              # Assets estáticos (bio-assets, case-assets, flags, manifest, robots.txt, sitemap.xml, llms.txt)
├── scripts/             # setup.mjs (setup único) e o pré-render do build
├── .agents/             # Regras (CLAUDE.md) e workflows para agentes de IA
├── .playwright-wizard-mcp/  # Conhecimento persistente da interface para automação
├── Dockerfile · nginx.conf · docker-compose.yaml
└── A11Y_REPORT.md       # Relatório da auditoria de acessibilidade
```

---

## 🛠 Filosofia de engenharia (TDD primeiro)

O projeto segue o ciclo **Red-Green-Refactor**. Toda funcionalidade ou ajuste de interface é definido antes por um teste que falha, implementado com o mínimo de código e, por fim, refatorado.

- **Zero `biome-ignore`**: sem atalhos; todo o código precisa passar nas regras estritas de lint.
- **Commits atômicos**: cada mudança é registrada em commits semânticos e atômicos.
- **Especificação viva**: [`.agents/rules/CLAUDE.md`](.agents/rules/CLAUDE.md) é a fonte de verdade para a colaboração com agentes de IA, e os workflows dos agentes (feature com TDD, auditoria de a11y, auditoria de performance, sincronia de UI, setup de CI/infra) ficam em [`.agents/workflows/`](.agents/workflows).

---

## ♿ Acessibilidade

O portfólio foi auditado segundo a **WCAG 2.1 AA** com axe-core, Playwright e Lighthouse, e o hub `/bio` tem testes de regressão focados em layout mobile, interação e contraste. Os achados e as correções estão em [A11Y_REPORT.md](A11Y_REPORT.md) (em inglês).

---

## 🐳 Docker e deploy

O portfólio é otimizado para o **Coolify** (ou qualquer VPS), com build Docker multi-stage.

### Build e execução local

```bash
# Gera a imagem de produção
docker build -t portfolio .

# Executa o contêiner
docker run -p 8080:80 portfolio
```

### Estratégia de deploy

- **Infraestrutura**: [Dockerfile](Dockerfile) + [nginx.conf](nginx.conf)
- **Servidor**: Nginx Alpine (ultraleve)
- **Rotas**: suporte a SPA habilitado (fallback para `index.html`)
- **Assets estáticos**: os arquivos da bio ficam em `/bio-assets`; pastas públicas não podem reutilizar nomes de rotas da SPA.
- **CI/CD**: rode sempre `npm run test:prod` antes do deploy, para garantir que o artefato de build funciona.

---

## 🎨 Identidade profissional

- **Especialidades**: desenvolvimento de software, mídia paga, automação e integrações.
- **Posicionamento**: Growth Engineering, que conecta tecnologia, aquisição e operação do negócio.
- **GitHub**: [@vinimvarjao](https://github.com/vinimvarjao)
- **LinkedIn**: [vinimvarjao](https://www.linkedin.com/in/vinimvarjao/)

---

## 📄 Licença

Distribuído sob a [Licença MIT](LICENSE). O [NOTICE](NOTICE) lista o que ela não cobre: `public/bio-assets/` (logos e símbolos da ForjaCorp, foto do autor) tem todos os direitos reservados, e as fontes mantêm suas próprias licenças.

Feito com ❤️ por **Vinícius Varjão** em 2026.
