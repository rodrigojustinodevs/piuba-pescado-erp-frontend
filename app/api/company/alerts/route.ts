import { mapApiAlertList } from '@/features/alert/utils/apiMapper';
import type { AlertListResponse } from '@/features/alert/types';
import { createListGetHandler } from '@/shared/lib/api/routeFactories';
import { buildPaginationQueryString } from '@/shared/lib/pagination/paginationQuery';

/** GET /api/company/alerts — sem filtro nem ordenação na API. */
export const GET = createListGetHandler<Parameters<typeof mapApiAlertList>[0], AlertListResponse>({
  backendPath: '/api/company/alerts',
  context: 'Alerts API Proxy',
  mapResponse: mapApiAlertList,
  buildQueryString: buildPaginationQueryString,
});
