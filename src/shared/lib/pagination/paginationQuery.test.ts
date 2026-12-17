import { describe, expect, it } from 'vitest';
import { buildPaginationQueryString } from './paginationQuery';

const build = (query: string, limitParam?: string) =>
  buildPaginationQueryString(new URLSearchParams(query), { limitParam });

describe('buildPaginationQueryString', () => {
  it('converte o `limit` do browser para o que a API entende', () => {
    expect(build('limit=10')).toBe('page=1&per_page=10');
  });

  it('aceita qualquer das três grafias', () => {
    expect(build('perPage=100', 'per_page')).toBe('page=1&per_page=100');
    expect(build('limit=5', 'perPage')).toBe('page=1&perPage=5');
  });
});
