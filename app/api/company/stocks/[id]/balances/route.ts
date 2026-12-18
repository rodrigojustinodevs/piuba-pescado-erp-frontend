import type { StockBalance } from '@/features/stock/types';
import { createDetailGetHandler } from '@/shared/lib/api/routeFactories';

export const GET = createDetailGetHandler<
  { response: StockBalance[] },
  StockBalance[],
  { id: string }
>({
  backendPathBuilder: (params) => `/api/company/stocks/${params.id}/balances`,
  context: 'Stock Balances API Proxy',
  mapResponse: (data) => data.response,
});
