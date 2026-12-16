/**
 * Limite das telas que carregam a lista inteira para buscar, filtrar e somar no navegador.
 * A rota intermediária divide o pedido em páginas de até 100 itens, que é o teto da API.
 */
export const FULL_LIST_LIMIT = 1000;

export type PaginatedRows<T> = {
  rows: T[];
  page: number;
  total: number;
};

/**
 * Pagina uma lista já carregada por inteiro. Não usar com uma página vinda da API: cortaria duas vezes.
 * Volta para a última página existente quando um filtro ou uma exclusão encurta a lista.
 */
export function paginateRows<T>(list: T[], page: number, limit: number): PaginatedRows<T> {
  const lastPage = Math.max(1, Math.ceil(list.length / limit));
  const safePage = Math.min(Math.max(1, page), lastPage);

  return {
    rows: list.slice((safePage - 1) * limit, safePage * limit),
    page: safePage,
    total: list.length,
  };
}
