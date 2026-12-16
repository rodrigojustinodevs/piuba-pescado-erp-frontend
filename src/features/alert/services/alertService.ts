import { browserHttpClient } from '@/shared/lib/http/browserHttpClient';
import type { AlertListResponse } from '../types';

export const alertService = {
  list: (page = 1) => browserHttpClient.get<AlertListResponse>(`/api/company/alerts?page=${page}`),
  unreadCount: () => browserHttpClient.get<{ count: number }>('/api/company/alerts/unread-count'),
  resolve: (id: string) =>
    browserHttpClient.patch<{ ok: boolean }>(
      `/api/company/alerts/${encodeURIComponent(id)}/resolve`,
    ),
  resolveAll: () =>
    browserHttpClient.patch<{ resolved: number }>('/api/company/alerts/resolve-all'),
};
