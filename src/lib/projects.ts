export type ProjectStatus = 'ativo' | 'em andamento' | 'arquivado';

export interface ProjectDataLike {
  readonly name: string;
  readonly description: string;
  readonly year: number;
  readonly status: ProjectStatus;
  readonly stack: readonly string[];
  readonly repoUrl?: string | undefined;
  readonly demoUrl?: string | undefined;
  readonly order?: number | undefined;
}

export interface ProjectEntryLike {
  readonly id: string;
  readonly data: ProjectDataLike;
}

const STATUS_WEIGHT: Record<ProjectStatus, number> = {
  ativo: 0,
  'em andamento': 1,
  arquivado: 2,
};

/**
 * Ordena projetos com prioridade determinística:
 * 1) `order` explícito crescente (quando definido no JSON);
 * 2) `year` decrescente (mais recentes primeiro);
 * 3) status (`ativo` → `em andamento` → `arquivado`);
 * 4) `name` em ordem alfabética pt-BR.
 */
export function sortProjects<T extends ProjectEntryLike>(projects: readonly T[]): T[] {
  return [...projects].sort((a, b) => {
    const orderA = a.data.order ?? Number.POSITIVE_INFINITY;
    const orderB = b.data.order ?? Number.POSITIVE_INFINITY;
    if (orderA !== orderB) {
      return orderA - orderB;
    }

    if (b.data.year !== a.data.year) {
      return b.data.year - a.data.year;
    }

    const statusDiff = STATUS_WEIGHT[a.data.status] - STATUS_WEIGHT[b.data.status];
    if (statusDiff !== 0) {
      return statusDiff;
    }

    return a.data.name.localeCompare(b.data.name, 'pt-BR');
  });
}
