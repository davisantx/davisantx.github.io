# davisantx.github.io

Site pessoal e blog minimalista em Markdown.

No ar em [davisantx.github.io](https://davisantx.github.io).

## Stack

- **Astro 7** (geração estática, `0 KB` de JavaScript no cliente)
- **TypeScript** (`strictest`) + validação de conteúdo com **Zod**
- **Lilex Variable** servida localmente (`@fontsource-variable/lilex`)
- **Shiki** com tema escuro customizado em build-time
- **RSS** gerado automaticamente em `/rss.xml`

## Estrutura

```text
src/
├── config.ts                 # nome, bio, links e URL do site
├── content.config.ts         # schemas Zod das coleções
└── content/
    ├── posts/*.md            # artigos do blog em Markdown
    ├── pages/sobre.md        # página /sobre/
    └── projects.json         # projetos exibidos em /projetos/
```

## Desenvolvimento

```bash
npm install
npm run dev       # servidor local
npm test          # testes unitários (Node test runner)
npm run check     # verificação estrita de TypeScript e Astro
npm run build     # gera o site estático em dist/
```

## Publicação

Todo `git push` na branch `main` executa testes, verificação de tipos, build e deploy automático no GitHub Pages via [deploy.yml](.github/workflows/deploy.yml).

Para publicar um novo texto, crie um arquivo `.md` em `src/content/posts/`:

```markdown
---
title: "Título do artigo"
description: "Resumo curto para metadados e RSS."
pubDate: 2026-12-19
tags: ["notas"]
draft: false
---
```
