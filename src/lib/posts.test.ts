import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  collectTagSummaries,
  estimateReadingTimeMinutes,
  filterPublishedPosts,
  formatIsoDate,
  formatPtBrDate,
  getAdjacentPosts,
  slugifyTag,
  sortPostsByDateDesc,
  type PostEntryLike,
} from './posts.ts';

const makePost = (overrides: {
  id: string;
  pubDate: string;
  tags?: string[];
  draft?: boolean;
  body?: string;
}): PostEntryLike => ({
  id: overrides.id,
  body: overrides.body ?? 'Texto de teste simples.',
  data: {
    title: `Título ${overrides.id}`,
    description: `Descrição ${overrides.id}`,
    pubDate: new Date(overrides.pubDate),
    tags: overrides.tags ?? [],
    draft: overrides.draft ?? false,
  },
});

describe('utilidades de posts', () => {
  it('ordena posts do mais recente para o mais antigo com desempate por id', () => {
    const posts = [
      makePost({ id: 'b-post', pubDate: '2026-12-10' }),
      makePost({ id: 'a-post', pubDate: '2026-12-10' }),
      makePost({ id: 'c-post', pubDate: '2026-12-19' }),
    ];

    const ordered = sortPostsByDateDesc(posts);
    assert.deepEqual(
      ordered.map((p) => p.id),
      ['c-post', 'a-post', 'b-post'],
    );
  });

  it('filtra rascunhos por padrão e os inclui quando solicitado', () => {
    const posts = [
      makePost({ id: 'publicado', pubDate: '2026-12-15', draft: false }),
      makePost({ id: 'rascunho', pubDate: '2026-12-19', draft: true }),
    ];

    assert.deepEqual(
      filterPublishedPosts(posts).map((p) => p.id),
      ['publicado'],
    );
    assert.deepEqual(
      filterPublishedPosts(posts, true).map((p) => p.id),
      ['rascunho', 'publicado'],
    );
  });

  it('normaliza tags com acentos e espaços para slugs limpos', () => {
    assert.equal(slugifyTag('Engenharia de Software'), 'engenharia-de-software');
    assert.equal(slugifyTag('  Código & Arquitetura  '), 'codigo-arquitetura');
    assert.equal(slugifyTag('TypeScript'), 'typescript');
  });

  it('agrega tags sem duplicar no mesmo post e ordena por contagem e nome', () => {
    const posts = [
      makePost({ id: 'p1', pubDate: '2026-12-19', tags: ['Arquitetura', 'arquitetura', 'Dev'] }),
      makePost({ id: 'p2', pubDate: '2026-12-15', tags: ['Dev', 'Markdown'] }),
    ];

    const tags = collectTagSummaries(posts);
    assert.deepEqual(
      tags.map((t) => ({ slug: t.slug, count: t.count })),
      [
        { slug: 'dev', count: 2 },
        { slug: 'arquitetura', count: 1 },
        { slug: 'markdown', count: 1 },
      ],
    );
  });

  it('calcula corretamente post anterior (mais antigo) e próximo (mais recente)', () => {
    const ordered = sortPostsByDateDesc([
      makePost({ id: 'antigo', pubDate: '2026-11-01' }),
      makePost({ id: 'meio', pubDate: '2026-12-01' }),
      makePost({ id: 'recente', pubDate: '2026-12-19' }),
    ]);

    const middle = getAdjacentPosts(ordered, 'meio');
    assert.equal(middle.prev?.id, 'antigo');
    assert.equal(middle.next?.id, 'recente');

    const newest = getAdjacentPosts(ordered, 'recente');
    assert.equal(newest.prev?.id, 'meio');
    assert.equal(newest.next, undefined);
  });

  it('formata datas preservando o dia UTC sem deslocamento de timezone', () => {
    const date = new Date('2026-12-19T00:00:00.000Z');
    assert.equal(formatIsoDate(date), '2026-12-19');
    assert.equal(formatPtBrDate(date), '19 de dezembro de 2026');
  });

  it('estima tempo de leitura com mínimo de 1 minuto', () => {
    assert.equal(estimateReadingTimeMinutes(''), 1);
    assert.equal(estimateReadingTimeMinutes(undefined), 1);

    const words450 = Array.from({ length: 450 }, () => 'palavra').join(' ');
    assert.equal(estimateReadingTimeMinutes(words450), 3);
  });
});
