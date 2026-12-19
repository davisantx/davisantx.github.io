import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sortProjects, type ProjectEntryLike, type ProjectStatus } from './projects.ts';

const makeProject = (overrides: {
  id: string;
  name?: string;
  year: number;
  status: ProjectStatus;
  order?: number;
}): ProjectEntryLike => ({
  id: overrides.id,
  data: {
    name: overrides.name ?? overrides.id,
    description: 'Descrição',
    year: overrides.year,
    status: overrides.status,
    stack: ['typescript'],
    order: overrides.order,
  },
});

describe('ordenação de projetos', () => {
  it('ordena por ano decrescente e prioridade de status', () => {
    const ordered = sortProjects([
      makeProject({ id: 'antigo', year: 2024, status: 'ativo' }),
      makeProject({ id: 'andamento', year: 2026, status: 'em andamento' }),
      makeProject({ id: 'arquivado', year: 2026, status: 'arquivado' }),
      makeProject({ id: 'ativo', year: 2026, status: 'ativo' }),
    ]);

    assert.deepEqual(
      ordered.map((p) => p.id),
      ['ativo', 'andamento', 'arquivado', 'antigo'],
    );
  });

  it('respeita o campo opcional order antes do ano', () => {
    const ordered = sortProjects([
      makeProject({ id: 'recente', year: 2026, status: 'ativo' }),
      makeProject({ id: 'fixado', year: 2023, status: 'arquivado', order: 1 }),
    ]);

    assert.deepEqual(
      ordered.map((p) => p.id),
      ['fixado', 'recente'],
    );
  });
});
