'use client';

import Link from 'next/link';
import { Container, Fish, Plus, RefreshCw, Thermometer, Wind } from 'lucide-react';
import { rangeLabel } from '@/features/waterQuality/utils/thresholds';
import { Gate } from '@/shared/access/Gate';
import { usePermission, useRole } from '@/shared/access/useRole';
import {
  Metric,
  MetricStrip,
  PageTemplate,
  type PanelStatus,
} from '@/shared/components/pageTemplate';
import { Button } from '@/shared/components/ui/Button';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { cn } from '@/shared/lib/utils';
import { formatNumber } from '@/shared/utils/numberFormat';
import { useDashboardData } from '../hooks/useDashboardData';
import { DASHBOARD_WINDOW_DAYS } from '../utils/aggregate';
import { AlertsPanel } from './AlertsPanel';
import { FeedPanel } from './FeedPanel';
import { LatestReadingsPanel } from './LatestReadingsPanel';
import { PondsPanel } from './PondsPanel';
import { RoutinePanel } from './RoutinePanel';
import { WaterTrendPanel } from './WaterTrendPanel';

/** Valor e nota do indicador; falha do módulo não vira zero. */
function metric(status: PanelStatus, value: number | null, note: string, unit?: string) {
  if (status === 'loading') return { value: '', isLoading: true };
  if (status === 'error') return { value: '—', note: 'Não foi possível carregar' };
  if (value === null) return { value: '—', note: `Sem leituras em ${DASHBOARD_WINDOW_DAYS} dias` };
  return {
    value: formatNumber(value, { minimumFractionDigits: unit ? 1 : 0, maximumFractionDigits: 1 }),
    unit,
    note,
  };
}

export function DashboardView() {
  const { user } = useAuthContext();
  const { role } = useRole();
  const canViewAlerts = usePermission('view-alert');
  const { data, status, isOffline, isRefreshing, refetch } = useDashboardData();

  if (isOffline) {
    return (
      <div role="alert" className="mx-auto max-w-md space-y-3 py-16 text-center">
        <h1 className="text-xl font-semibold">Não foi possível carregar o dashboard</h1>
        <p className="text-sm text-muted-foreground">Verifique sua conexão e tente novamente.</p>
        <Button onClick={refetch}>Tentar novamente</Button>
      </div>
    );
  }

  const company = user?.companies?.find((c) => c.id === user.companyId)?.name;
  const period = `Últimos ${DASHBOARD_WINDOW_DAYS} dias`;

  return (
    <PageTemplate
      title="Visão geral"
      description={company ? `${company} · ${period}` : period}
      actions={
        <>
          <Button variant="outline" onClick={refetch} disabled={isRefreshing}>
            <RefreshCw
              className={cn(isRefreshing && 'motion-safe:animate-spin')}
              aria-hidden="true"
            />
            {isRefreshing ? 'Atualizando…' : 'Atualizar'}
          </Button>
          <Gate permission="create-feeding" write>
            <Button asChild>
              <Link href="/company/feedings/create">
                <Plus aria-hidden="true" />
                Registrar alimentação
              </Link>
            </Button>
          </Gate>
        </>
      }
    >
      {role === 'operator' ? (
        <RoutinePanel routine={data.routine} status={status.routine} onRetry={refetch} />
      ) : null}

      <MetricStrip label="Indicadores">
        <Metric
          label="Viveiros ativos"
          icon={Container}
          {...metric(status.tanks, data.activeTanks, `de ${data.tankTotal} cadastrados`)}
        />
        <Metric
          label="Lotes ativos"
          icon={Fish}
          {...metric(status.batches, data.activeBatches, `de ${data.batchTotal} cadastrados`)}
        />
        <Metric
          label="Temperatura média"
          icon={Thermometer}
          {...metric(
            status.averages,
            data.averages.avgTemperature,
            `Ideal: ${rangeLabel('temperature')}`,
            '°C',
          )}
        />
        <Metric
          label="Oxigênio médio"
          icon={Wind}
          {...metric(
            status.averages,
            data.averages.avgOxygen,
            `Ideal: ${rangeLabel('dissolvedOxygen')}`,
            'mg/L',
          )}
        />
      </MetricStrip>

      <div className="grid gap-4 lg:gap-6 xl:grid-cols-3">
        <PondsPanel
          ponds={data.ponds}
          status={status.ponds}
          onRetry={refetch}
          className={canViewAlerts ? 'xl:col-span-2' : 'xl:col-span-3'}
        />
        {canViewAlerts ? <AlertsPanel /> : null}
        <WaterTrendPanel
          trends={data.trends}
          status={status.trends}
          onRetry={refetch}
          className="min-w-0 xl:col-span-2"
        />
        <FeedPanel
          items={data.feedByBatch}
          total={data.feedTotal}
          status={status.feed}
          onRetry={refetch}
        />
      </div>

      <LatestReadingsPanel
        readings={data.latestReadings}
        status={status.latestReadings}
        onRetry={refetch}
      />

      {data.truncated ? (
        <p className="text-xs text-muted-foreground">
          Indicadores calculados sobre os registros mais recentes de cada módulo.
        </p>
      ) : null}
    </PageTemplate>
  );
}
