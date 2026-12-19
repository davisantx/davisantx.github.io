export interface PostDataLike {
  readonly title: string;
  readonly description: string;
  readonly pubDate: Date;
  readonly updatedDate?: Date | undefined;
  readonly tags: readonly string[];
  readonly draft: boolean;
}

export interface PostEntryLike {
  readonly id: string;
  readonly body?: string | undefined;
  readonly data: PostDataLike;
}

export interface TagSummary<T extends PostEntryLike> {
  readonly slug: string;
  readonly label: string;
  readonly count: number;
  readonly posts: readonly T[];
}

export interface AdjacentPosts<T extends PostEntryLike> {
  readonly prev: T | undefined;
  readonly next: T | undefined;
}

/**
 * Ordena posts do mais recente para o mais antigo,
 * usando o `id` como desempate determinístico.
 */
export function sortPostsByDateDesc<T extends PostEntryLike>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => {
    const diff = b.data.pubDate.getTime() - a.data.pubDate.getTime();
    if (diff !== 0) {
      return diff;
    }
    return a.id.localeCompare(b.id);
  });
}

/**
 * Filtra rascunhos em produção e retorna os posts ordenados cronologicamente (mais recentes primeiro).
 */
export function filterPublishedPosts<T extends PostEntryLike>(
  posts: readonly T[],
  includeDrafts = false,
): T[] {
  const visible = includeDrafts ? posts : posts.filter((post) => !post.data.draft);
  return sortPostsByDateDesc(visible);
}

/**
 * Converte uma tag em português (com acentos ou espaços) em slug limpo para URLs.
 */
export function slugifyTag(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Agrega todas as tags existentes nos posts publicados, preservando o primeiro rótulo
 * encontrado e ordenando por quantidade decrescente e ordem alfabética pt-BR.
 */
export function collectTagSummaries<T extends PostEntryLike>(
  posts: readonly T[],
): TagSummary<T>[] {
  const sortedPosts = sortPostsByDateDesc(posts);
  const grouped = new Map<string, { label: string; posts: T[] }>();

  for (const post of sortedPosts) {
    const seenInPost = new Set<string>();
    for (const rawTag of post.data.tags) {
      const label = rawTag.trim();
      const slug = slugifyTag(label);
      if (!slug || seenInPost.has(slug)) {
        continue;
      }
      seenInPost.add(slug);

      const existing = grouped.get(slug);
      if (existing) {
        existing.posts.push(post);
      } else {
        grouped.set(slug, { label: label.toLowerCase(), posts: [post] });
      }
    }
  }

  return Array.from(grouped.entries())
    .map(([slug, entry]) => ({
      slug,
      label: entry.label,
      count: entry.posts.length,
      posts: entry.posts,
    }))
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.label.localeCompare(b.label, 'pt-BR');
    });
}

/**
 * Retorna o post anterior (mais antigo) e o próximo (mais recente) a partir de uma lista
 * já ordenada do mais recente para o mais antigo.
 */
export function getAdjacentPosts<T extends PostEntryLike>(
  orderedPosts: readonly T[],
  currentId: string,
): AdjacentPosts<T> {
  const index = orderedPosts.findIndex((post) => post.id === currentId);
  if (index === -1) {
    return { prev: undefined, next: undefined };
  }
  return {
    next: index > 0 ? orderedPosts[index - 1] : undefined,
    prev: index < orderedPosts.length - 1 ? orderedPosts[index + 1] : undefined,
  };
}

/**
 * Formata data em YYYY-MM-DD usando UTC para evitar desvio de -1 dia no fuso local (ex: UTC-3).
 */
export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const ptBrDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Formata data por extenso em português (ex.: "19 de dezembro de 2026") preservando o dia UTC.
 */
export function formatPtBrDate(date: Date): string {
  return ptBrDateFormatter.format(date);
}

/**
 * Estima o tempo de leitura em minutos com base em ~200 palavras por minuto.
 */
export function estimateReadingTimeMinutes(markdownBody: string | undefined): number {
  if (!markdownBody) {
    return 1;
  }

  const plainText = markdownBody
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?/, '').replace(/```$/, ''))
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]+/g, ' ')
    .trim();

  if (!plainText) {
    return 1;
  }

  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}
