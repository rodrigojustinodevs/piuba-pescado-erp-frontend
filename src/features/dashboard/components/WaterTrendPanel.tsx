'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { rangeLabel, WATER_THRESHOLDS } from '@/features/waterQuality/utils/thresholds';
import { Panel, type PanelStatus } from '@/shared/components/pageTemplate';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/Tabs';
import { formatNumber } from '@/shared/utils/numberFormat';
import { DASHBOARD_WINDOW_DAYS, type DailyAverage, type TrendParam } from '../utils/aggregate';

const WaterTrendChart = dynamic(() => import('./WaterTrendChart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[280px] w-full" />,
});

const PARAMS: Array<{ id: TrendParam; label: string }> = [
  { id: 'temperature', label: 'Temperatura' },
  { id: 'dissolvedOxygen', label: 'Oxigênio' },
];

function describe(label: string, param: TrendParam, series: DailyAverage[]): string {
  const { unit } = WATER_THRESHOLDS[param];
  const points = series.map((point) =>
    point.value === null
      ? `${point.day}, sem leitura`
      : `${point.day}, ${formatNumber(point.value)} ${unit}`,
  );
  return `${label}, média diária. Faixa ideal ${rangeLabel(param)}. ${points.join('; ')}.`;
}

type WaterTrendPanelProps = Readonly<{
  trends: Record<TrendParam, DailyAverage[]>;
  status: PanelStatus;
  onRetry: () => void;
  className?: string;
}>;

/** Média diária da água contra a faixa ideal, um parâmetro por vez (escalas diferentes). */
export function WaterTrendPanel({ trends, status, onRetry, className }: WaterTrendPanelProps) {
  const [param, setParam] = useState<TrendParam>('temperature');
  return (
    <Tabs
      value={param}
      onValueChange={(value) => setParam(value as TrendParam)}
      className={className}
    >
      <Panel
        title="Água nos últimos dias"
        description={`Média diária de todos os viveiros, em ${WATER_THRESHOLDS[param].unit}`}
        action={
          status === 'ready' ? (
            <TabsList aria-label="Parâmetro do gráfico">
              {PARAMS.map(({ id, label }) => (
                <TabsTrigger key={id} value={id}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          ) : null
        }
        status={status}
        empty={`Nenhuma leitura nos últimos ${DASHBOARD_WINDOW_DAYS} dias.`}
        onRetry={onRetry}
        className="h-full"
      >
        {PARAMS.map(({ id, label }) => (
          <TabsContent key={id} value={id} className="mt-0">
            <div role="img" aria-label={describe(label, id, trends[id])}>
              <WaterTrendChart data={trends[id]} param={id} />
            </div>
          </TabsContent>
        ))}
      </Panel>
    </Tabs>
  );
}
