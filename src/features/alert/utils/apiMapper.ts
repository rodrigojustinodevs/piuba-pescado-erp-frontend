import type { Alert, AlertListResponse, ApiAlert } from '../types';

export function mapApiAlert(api: ApiAlert): Alert {
  const occurrences = Number(api.occurrences);
  return {
    id: String(api.id),
    alertType: api.alertType ?? '',
    message: api.message ?? '',
    status: api.status ?? 'pending',
    severity: api.severity ?? 'warning',
    category: api.category ?? null,
    tankId: api.tankId ?? null,
    batchId: api.batchId ?? null,
    occurrences: Number.isFinite(occurrences) && occurrences > 0 ? occurrences : 1,
    lastTriggeredAt: api.lastTriggeredAt ?? null,
    resolvedAt: api.resolvedAt ?? null,
    createdAt: api.createdAt ?? null,
  };
}

type ApiAlertList = {
  response?: ApiAlert[] | null;
  pagination?: { total?: number; current_page?: number; last_page?: number; per_page?: number };
};

export function mapApiAlertList(data: ApiAlertList): AlertListResponse {
  return {
    alerts: (data.response ?? []).map(mapApiAlert),
    total: data.pagination?.total ?? 0,
    page: data.pagination?.current_page ?? 1,
    perPage: data.pagination?.per_page ?? 25,
    lastPage: data.pagination?.last_page ?? 1,
  };
}
