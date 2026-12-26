'use client';

import { useAlerts, useUnreadAlertsCount } from '@/features/alert/hooks/useAlerts';
import type { Alert } from '@/features/alert/types';
import { categoryLabel, SEVERITY_LABELS, severityTone } from '@/features/alert/utils/labels';
import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import { Panel, PanelLink, type PanelStatus } from '@/shared/components/pageTemplate';
import { formatRelativeTimePtBR } from '@/shared/utils/dateFormat';

const MAX_ALERTS = 4;

/** Pendentes da primeira página, críticos na frente (a API não filtra nem ordena). */
function topPending(alerts: Alert[]): Alert[] {
  const rank = (alert: Alert) => (alert.severity === 'critical' ? 0 : 1);
  return alerts
    .filter((alert) => alert.status !== 'resolved')
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, MAX_ALERTS);
}

export function AlertsPanel({ className }: Readonly<{ className?: string }>) {
  const { data, isLoading, isError, refetch } = useAlerts(1);
  const { count } = useUnreadAlertsCount();
  const alerts = topPending(data?.alerts ?? []);

  let status: PanelStatus = alerts.length > 0 ? 'ready' : 'empty';
  if (isLoading) status = 'loading';
  if (isError) status = 'error';

  return (
    <Panel
      title="Alertas pendentes"
      description={count > alerts.length ? `${alerts.length} de ${count} pendentes` : undefined}
      action={<PanelLink href="/company/alerts">Ver alertas</PanelLink>}
      status={status}
      empty={
        count > 0
          ? 'Há alertas pendentes mais antigos. Abra a central para ver todos.'
          : 'Nenhum alerta pendente. Eles aparecem aqui quando uma leitura ou registro sai do esperado.'
      }
      onRetry={() => void refetch()}
      className={className}
    >
      <ul className="divide-y divide-border">
        {alerts.map((alert) => (
          <li key={alert.id} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-3">
              <DetailsStatusBadge
                tone={severityTone(alert.severity)}
                label={SEVERITY_LABELS[alert.severity] ?? alert.severity}
              />
              {alert.lastTriggeredAt ? (
                <span className="text-xs text-muted-foreground">
                  {formatRelativeTimePtBR(alert.lastTriggeredAt)}
                </span>
              ) : null}
            </div>
            <p className="mt-2 line-clamp-2 text-sm break-words">
              {alert.message || categoryLabel(alert.category)}
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
