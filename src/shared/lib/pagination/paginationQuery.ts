const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 25;

/** Nomes aceitos na chamada do navegador: usar um diferente do da rota não pode cair no padrão em silêncio. */
const LIMIT_ALIASES = ['perPage', 'per_page', 'limit'];

export interface PaginationOptions {
  pageParam?: string;
  /** Nome que a rota da API lê: `perPage` na maioria, `per_page` em algumas. `limit` é ignorado. */
  limitParam?: 'perPage' | 'per_page';
  searchParam?: string;
  defaultPage?: number;
  defaultLimit?: number;
}

function sanitizePositiveInt(value: string | null, fallback: number): number {
  const parsed = Number(value);
  if (Number.isInteger(parsed) && parsed > 0) {
    return parsed;
  }
  return fallback;
}

function readLimit(searchParams: URLSearchParams): string | null {
  const name = LIMIT_ALIASES.find((alias) => searchParams.has(alias));
  return name ? searchParams.get(name) : null;
}

export function buildPaginationQueryString(
  searchParams: URLSearchParams,
  options: PaginationOptions = {},
): string {
  const {
    pageParam = 'page',
    limitParam = 'perPage',
    searchParam = 'search',
    defaultPage = DEFAULT_PAGE,
    defaultLimit = DEFAULT_LIMIT,
  } = options;

  const page = sanitizePositiveInt(searchParams.get(pageParam), defaultPage);

  const limit = sanitizePositiveInt(readLimit(searchParams), defaultLimit);

  const search = searchParams.get(searchParam)?.trim();

  const params = new URLSearchParams();

  params.set(pageParam, String(page));
  params.set(limitParam, String(limit));

  if (search) {
    params.set(searchParam, search);
  }

  return params.toString();
}

/** Repassa chaves extras da request (ex.: `company_id` para admin escolher empresa). */
export function buildPaginationQueryStringWithPassthrough(
  searchParams: URLSearchParams,
  options: PaginationOptions & { passthrough?: string[] } = {},
): string {
  const { passthrough = [], ...paginationOpts } = options;
  const baseQs = buildPaginationQueryString(searchParams, paginationOpts);
  const out = new URLSearchParams(baseQs);
  for (const key of passthrough) {
    const v = searchParams.get(key)?.trim();
    if (v) out.set(key, v);
  }
  return out.toString();
}
