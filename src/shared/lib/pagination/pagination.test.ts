import { describe, expect, it, vi } from 'vitest';
import { paginateRows } from './paginateRows';
import { buildPaginationQueryString } from './paginationQuery';
import { requestList } from './requestList';

type Payload = { response: { id: number }[]; pagination: Record<string, number> };

/** API de teste: `total` itens, teto de 100 e, se `ignoresSize`, sempre 25 por página. */
function fakeApi(total: number, ignoresSize = false) {
  return vi.fn(async (endpoint: string) => {
    const params = new URL(endpoint, 'http://api').searchParams;
    const size = ignoresSize
      ? 25
      : Math.min(100, Number(params.get('perPage') ?? params.get('per_page') ?? 25));
    const page = Number(params.get('page') ?? 1);
    const ids = Array.from({ length: total }, (_, index) => index + 1);

    return {
      response: ids.slice((page - 1) * size, page * size).map((id) => ({ id })),
      pagination: {
        total,
        current_page: page,
        last_page: Math.max(1, Math.ceil(total / size)),
        per_page: size,
      },
    };
  });
}

describe('buildPaginationQueryString', () => {
  it.each(['limit', 'perPage', 'per_page'])('aceita %s e envia o nome que a API lê', (name) => {
    const params = new URLSearchParams({ page: '2', [name]: '40' });
    expect(buildPaginationQueryString(params)).toBe('page=2&perPage=40');
    expect(buildPaginationQueryString(params, { limitParam: 'per_page' })).toBe(
      'page=2&per_page=40',
    );
  });

  it('usa o padrão quando o tamanho falta ou é inválido', () => {
    expect(buildPaginationQueryString(new URLSearchParams())).toBe('page=1&perPage=25');
    expect(buildPaginationQueryString(new URLSearchParams({ limit: '-1' }))).toBe(
      'page=1&perPage=25',
    );
  });
});

describe('requestList', () => {
  it('faz uma só chamada até o teto da API', async () => {
    const api = fakeApi(250);
    await requestList('/tanks', 'page=2&perPage=25', api);
    expect(api.mock.calls).toEqual([['/tanks?page=2&perPage=25']]);
  });

  it('não altera rotas sem paginação', async () => {
    const api = fakeApi(1);
    await requestList('/settings', '', api);
    expect(api.mock.calls).toEqual([['/settings']]);
  });

  it('reúne todas as páginas, em ordem e com os filtros, acima do teto', async () => {
    const api = fakeApi(250);
    const result = await requestList<Payload>('/tanks', 'page=1&per_page=1000&companyId=c1', api);

    expect(result.response.map((row) => row.id)).toEqual(
      Array.from({ length: 250 }, (_, index) => index + 1),
    );
    expect(result.pagination).toMatchObject({ total: 250, per_page: 1000, last_page: 1 });
    expect(api).toHaveBeenCalledTimes(3);
    expect(api).toHaveBeenLastCalledWith('/tanks?page=3&per_page=100&companyId=c1');
  });

  it('respeita o limite pedido e informa o total real', async () => {
    const result = await requestList<Payload>('/tanks', 'page=1&perPage=150', fakeApi(400));
    expect(result.response).toHaveLength(150);
    expect(result.pagination.total).toBe(400);
  });

  it('não repete item que mudou de página entre as chamadas', async () => {
    const api = fakeApi(150);
    const shifted = async (endpoint: string) => {
      const payload = await api(endpoint);
      return endpoint.includes('page=2')
        ? { ...payload, response: [{ id: 100 }, ...payload.response] }
        : payload;
    };
    const result = await requestList<Payload>('/tanks', 'page=1&perPage=1000', shifted);
    expect(result.response).toHaveLength(150);
  });

  it('para na primeira página se a API ignora o tamanho', async () => {
    const api = fakeApi(250, true);
    const result = await requestList<Payload>('/tanks', 'page=1&perPage=1000', api);
    expect(api).toHaveBeenCalledTimes(1);
    expect(result.pagination.per_page).toBe(25);
  });
});

describe('paginateRows', () => {
  const list = Array.from({ length: 23 }, (_, index) => index + 1);

  it('percorre a lista sem pular nem repetir', () => {
    expect([1, 2, 3].flatMap((page) => paginateRows(list, page, 10).rows)).toEqual(list);
  });

  it('volta para a última página quando a lista encurta', () => {
    expect(paginateRows(list, 9, 10)).toEqual({ rows: [21, 22, 23], page: 3, total: 23 });
    expect(paginateRows([], 4, 10)).toEqual({ rows: [], page: 1, total: 0 });
  });
});
