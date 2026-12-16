import { createJsonMutationHandler } from '@/shared/lib/api/routeFactories';

/** PATCH /api/company/alerts/resolve-all — resolve todos os pendentes. */
export const PATCH = createJsonMutationHandler<{ response?: { resolved?: number } | null }>({
  backendPath: '/api/company/alerts/resolve-all',
  method: 'PATCH',
  context: 'Alerts Resolve All API Proxy',
  mapBody: () => undefined,
  mapResponse: (data) => ({ resolved: Number(data.response?.resolved) || 0 }),
});
