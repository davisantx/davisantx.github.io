---
title: "Notas sobre minimalismo em interfaces de software"
description: "Como reduzir ruído visual, cortar JavaScript desnecessário e manter tipografia legível."
pubDate: 2026-12-12
tags: ["minimalismo", "arquitetura", "typescript"]
draft: false
---

Minimalismo não é tirar o que faz falta — é remover tudo o que existe apenas por inércia. Quando o objetivo principal de uma página é leitura, cada elemento extra cobra um preço em atenção, latência e manutenção.

## Menos peças móveis

Em um blog pessoal, o conteúdo muda apenas quando um novo texto é publicado. Compilar Markdown para HTML estático em tempo de build elimina servidores de aplicação, bancos de dados e hidratação no navegador.

```ts
export interface PostMeta {
  readonly title: string;
  readonly pubDate: Date;
  readonly tags: readonly string[];
  readonly draft: boolean;
}

export function isPublished(post: PostMeta): boolean {
  return !post.draft && post.pubDate.getTime() <= Date.now();
}
```

Com tipos bem definidos na fronteira entre o conteúdo e o build, erros de frontmatter (uma data mal formatada ou título ausente) falham antes mesmo do deploy.

## Orçamento de complexidade

| Camada | Escolha | Motivo |
| --- | --- | --- |
| Conteúdo | Markdown (`.md`) | Portável, legível sem ferramentas especiais |
| Tipagem | TypeScript estrito | Garante contratos no build sem custo em runtime |
| Estilo | CSS puro com variáveis | Poucos kilobytes, zero abstrações opacas |
| Cliente | `0 KB` de JavaScript | Carregamento imediato em qualquer conexão |

### O ganho invisível

Quando a interface desaparece do caminho, o que sobra é a ideia escrita. Esse silêncio visual torna a leitura mais agradável hoje e muito mais fácil de manter daqui a cinco anos.
