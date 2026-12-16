export type AlertSeverity = 'warning' | 'critical';
export type AlertStatus = 'pending' | 'resolved';

export interface Alert {
  id: string;
  alertType: string;
  message: string;
  status: AlertStatus | string;
  severity: AlertSeverity | string;
  category: string | null;
  tankId: string | null;
  batchId: string | null;
  occurrences: number;
  lastTriggeredAt: string | null;
  resolvedAt: string | null;
  createdAt: string | null;
}

export interface ApiAlert {
  id: string;
  alertType?: string | null;
  message?: string | null;
  status?: string | null;
  severity?: string | null;
  category?: string | null;
  tankId?: string | null;
  batchId?: string | null;
  occurrences?: number | string | null;
  lastTriggeredAt?: string | null;
  resolvedAt?: string | null;
  createdAt?: string | null;
}

export interface AlertListResponse {
  alerts: Alert[];
  total: number;
  page: number;
  perPage: number;
  lastPage: number;
}
