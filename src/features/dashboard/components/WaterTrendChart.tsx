'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from 'recharts';
import { WATER_THRESHOLDS } from '@/features/waterQuality/utils/thresholds';
import { ChartContainer } from '@/shared/components/ui/Chart';
import { formatNumber } from '@/shared/utils/numberFormat';
import type { DailyAverage, TrendParam } from '../utils/aggregate';

const config = { value: { label: 'Média do dia', color: 'var(--chart-1)' } };
const tick = { fill: 'var(--muted-foreground)', fontSize: 12 };

function TrendTooltip({ active, payload, label, unit }: TooltipContentProps & { unit: string }) {
  const value = payload?.[0]?.value;
  if (!active || typeof value !== 'number') return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-popover-foreground shadow-md">
      <p className="text-sm font-semibold tabular-nums">
        {formatNumber(value)}&nbsp;{unit}
      </p>
      <p className="text-xs text-muted-foreground">Média de {label}</p>
    </div>
  );
}

type WaterTrendChartProps = Readonly<{ data: DailyAverage[]; param: TrendParam }>;

export default function WaterTrendChart({ data, param }: WaterTrendChartProps) {
  const { min, max, unit } = WATER_THRESHOLDS[param];
  const limits = [
    { name: 'Mínimo', value: min },
    { name: 'Máximo', value: max },
  ].filter((limit): limit is { name: string; value: number } => limit.value !== undefined);

  // A escala sempre inclui os limites ideais: mostra a folga até eles.
  const values = data.flatMap((point) => (point.value === null ? [] : [point.value]));
  const scale = [...values, ...limits.map((limit) => limit.value)];
  const bottom = Math.floor(Math.min(...scale)) - 1;
  const step = Math.ceil((Math.ceil(Math.max(...scale)) + 1 - bottom) / 4);
  const ticks = [0, 1, 2, 3, 4].map((i) => bottom + i * step);

  return (
    <ChartContainer config={config} className="aspect-auto h-[280px] w-full">
      <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tick={tick} />
        <YAxis
          domain={[ticks[0], ticks[4]]}
          ticks={ticks}
          width={32}
          tickLine={false}
          axisLine={false}
          tick={tick}
        />
        {limits.map((limit) => (
          <ReferenceLine
            key={limit.name}
            y={limit.value}
            stroke="var(--muted-foreground)"
            strokeWidth={1.5}
            strokeDasharray="6 4"
            label={{
              value: `${limit.name} ideal ${formatNumber(limit.value)} ${unit}`,
              position: 'insideBottomRight',
              fill: 'var(--muted-foreground)',
              fontSize: 12,
            }}
          />
        ))}
        <Tooltip
          cursor={{ stroke: 'var(--border)' }}
          content={(props) => <TrendTooltip {...props} unit={unit} />}
        />
        <Line
          type="linear"
          dataKey="value"
          stroke="var(--chart-1)"
          strokeWidth={2}
          dot={{
            r: 4,
            fill: 'var(--chart-1)',
            fillOpacity: 1,
            stroke: 'var(--card)',
            strokeWidth: 2,
          }}
          activeDot={{ r: 6, stroke: 'var(--card)', strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
