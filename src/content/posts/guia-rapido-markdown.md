---
title: "Guia rápido: como publicar novos posts em Markdown"
description: "Referência direta do formato de frontmatter e comandos para escrever e publicar textos."
pubDate: 2026-12-05
tags: ["markdown", "notas"]
draft: false
---

Este post serve como cola rápida para o fluxo de escrita do blog. Quando quiser começar a publicar seus próprios textos, você pode editar ou apagar os arquivos iniciais em `src/content/posts/`.

## Criando um novo artigo

Crie um arquivo `.md` dentro de `src/content/posts/`. O nome do arquivo define automaticamente a URL (por exemplo, `meu-primeiro-post.md` gera `/posts/meu-primeiro-post/`).

```markdown
---
title: "Título do artigo"
description: "Resumo curto usado nos metadados e no feed RSS."
pubDate: 2026-12-19
updatedDate: 2026-12-20
tags: ["engenharia", "typescript"]
draft: false
---

Escreva o conteúdo normalmente em **Markdown**.
```

### Campos do frontmatter

- `title` *(obrigatório)*: título exibido na home e no cabeçalho do post.
- `description` *(obrigatório)*: resumo curto para SEO e RSS.
- `pubDate` *(obrigatório)*: data de publicação no formato `YYYY-MM-DD`.
- `updatedDate` *(opcional)*: data da última revisão, exibida ao lado da data original.
- `tags` *(opcional)*: lista de assuntos para a navegação em `/tags/`.
- `draft` *(opcional)*: quando `true`, mantém o arquivo oculto do build final e do RSS.

## Comandos úteis

```bash
npm run dev      # servidor local com recarregamento instantâneo
npm run check    # validação estrita de TypeScript e templates Astro
npm test         # executa os testes unitários das utilidades
npm run build    # gera o site estático final em dist/
```
