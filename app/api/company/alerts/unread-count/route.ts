import { createListGetHandler } from '@/shared/lib/api/routeFactories';

/** GET /api/company/alerts/unread-count — alertas pendentes da empresa ativa. */
export const GET = createListGetHandler<
  { response?: { count?: number } | null },
  { count: number }
>({
  backendPath: '/api/company/alerts/unread-count',
  context: 'Alerts Unread Count API Proxy',
  buildQueryString: () => '',
  mapResponse: (data) => ({ count: Number(data.response?.count) || 0 }),
});
