import { serverHttpClient } from '@/shared/lib/http';

/** Teto de itens por página na API. */
export const API_MAX_PER_PAGE = 100;

const LIMIT_PARAMS = ['perPage', 'per_page'];

type PaginatedPayload = {
  response?: unknown;
  pagination?: { total?: number; last_page?: number; per_page?: number };
};

type RequestPage = (endpoint: string) => Promise<unknown>;

const requestFromBackend: RequestPage = (endpoint) =>
  serverHttpClient.request<unknown>(endpoint, { method: 'GET' });

function mergeRows(pages: unknown[][]): unknown[] {
  const seen = new Set<unknown>();

  return pages.flat().filter((row) => {
    const id = (row as { id?: unknown } | null)?.id;
    if (id === undefined) return true;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

/**
 * Busca uma listagem na API. Pedidos acima do teto viram várias páginas, reunidas numa só resposta:
 * sem isso, quem pede 1000 itens recebe 100 e o restante some da tela sem aviso.
 */
export async function requestList<TApi>(
  path: string,
  queryString: string,
  requestPage: RequestPage = requestFromBackend,
): Promise<TApi> {
  const params = new URLSearchParams(queryString);
  const limitParam = LIMIT_PARAMS.find((name) => params.has(name));
  const limit = Number(limitParam ? params.get(limitParam) : 0);
  const page = Number(params.get('page') ?? 1);

  if (!limitParam || limit <= API_MAX_PER_PAGE || page !== 1) {
    return (await requestPage(queryString ? `${path}?${queryString}` : path)) as TApi;
  }

  const endpointFor = (pageNumber: number) => {
    params.set('page', String(pageNumber));
    params.set(limitParam, String(API_MAX_PER_PAGE));
    return `${path}?${params.toString()}`;
  };

  const first = (await requestPage(endpointFor(1))) as PaginatedPayload;
  const { last_page: lastPage = 1, per_page: perPage } = first.pagination ?? {};
  const pageCount = Math.min(lastPage, Math.ceil(limit / API_MAX_PER_PAGE));

  // Página menor que a pedida: a API ignorou o tamanho, e seguir daria dezenas de chamadas.
  if (pageCount <= 1 || perPage !== API_MAX_PER_PAGE || !Array.isArray(first.response)) {
    return first as TApi;
  }

  const others = (await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, index) => requestPage(endpointFor(index + 2))),
  )) as PaginatedPayload[];
  const pages = [first, ...others].map((payload) => (payload.response ?? []) as unknown[]);

  return {
    ...first,
    response: mergeRows(pages).slice(0, limit),
    pagination: {
      ...first.pagination,
      per_page: limit,
      last_page: Math.ceil((first.pagination?.total ?? 0) / limit),
    },
  } as TApi;
}
