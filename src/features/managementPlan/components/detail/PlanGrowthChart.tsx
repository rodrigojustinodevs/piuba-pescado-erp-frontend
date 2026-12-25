'use client';

import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartContainer } from '@/shared/components/ui/Chart';
import type { ManagementPlanDraft } from '../../types';
import { fmtValue } from '../../utils/planFormat';

type Point = ManagementPlanDraft['weeklyProjection'][number];

const SERIES = [
  { key: 'weightG', label: 'Peso médio', unit: 'g', color: '#0EA5A4' },
  { key: 'biomassKg', label: 'Biomassa', unit: 'kg', color: '#2563EB' },
] as const satisfies ReadonlyArray<{
  key: keyof Point;
  label: string;
  unit: string;
  color: string;
}>;

/** Um gráfico por medida: peso (g) e biomassa (kg) num só exigiriam dois eixos Y. */
export default function PlanGrowthChart({ points }: Readonly<{ points: Point[] }>) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {SERIES.map(({ key, label, unit, color }) => (
        <figure key={key} className="min-w-0">
          <figcaption className="mb-2 text-xs font-medium text-muted-foreground">
            {label} ({unit})
          </figcaption>
          <ChartContainer
            config={{}}
            className="aspect-auto h-56 w-full"
            role="img"
            aria-label={`${label} projetado por dia do plano`}
          >
            <LineChart data={points} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="day"
                type="number"
                domain={['dataMin', 'dataMax']}
                tickFormatter={(day) => `${day}d`}
              />
              <YAxis tickFormatter={(value) => fmtValue(value as number, '', 0)} width={52} />
              <Tooltip
                formatter={(value) => [fmtValue(value as number, unit), label]}
                labelFormatter={(day) => `Dia ${day}`}
              />
              <Line
                dataKey={key}
                name={label}
                stroke={color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </figure>
      ))}
    </div>
  );
}
