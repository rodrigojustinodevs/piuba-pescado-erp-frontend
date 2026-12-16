import { mapApiAlertList } from '@/features/alert/utils/apiMapper';
import type { AlertListResponse } from '@/features/alert/types';
import { createListGetHandler } from '@/shared/lib/api/routeFactories';

/** GET /api/company/alerts — a API pagina de 25 em 25, sem filtro nem ordenação. */
export const GET = createListGetHandler<Parameters<typeof mapApiAlertList>[0], AlertListResponse>({
  backendPath: '/api/company/alerts',
  context: 'Alerts API Proxy',
  mapResponse: mapApiAlertList,
  buildQueryString: (searchParams) => {
    const page = Number(searchParams.get('page'));
    return `page=${Number.isInteger(page) && page > 0 ? page : 1}`;
  },
});
