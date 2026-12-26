'use client';

import dynamic from 'next/dynamic';
import { formatCalendarDatePtBR } from '@/shared/utils/dateFormat';
import type { ManagementPlanDraft } from '../../types';
import { fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanCell, PlanTable } from './blocks';

const PlanGrowthChart = dynamic(() => import('./PlanGrowthChart'), {
  ssr: false,
  loading: () => (
    <div
      className="h-124 rounded-lg bg-muted motion-safe:animate-pulse lg:h-62"
      aria-hidden="true"
    />
  ),
});

const HEADERS = ['Dia', 'Data', 'Peso (g)', 'Animais', 'Biomassa (kg)', 'Ração (kg/dia)'];

export function PlanGrowth({
  points,
}: Readonly<{ points: ManagementPlanDraft['weeklyProjection'] }>) {
  if (points.length === 0) return null;
  return (
    <PlanBlock title="Crescimento projetado">
      <PlanGrowthChart points={points} />
      <details className="text-sm">
        <summary className="w-fit cursor-pointer rounded font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Ver projeção semanal em tabela
        </summary>
        <div className="mt-2">
          <PlanTable caption="Projeção semanal" headers={HEADERS}>
            {points.map((point) => (
              <tr key={point.day}>
                <PlanCell>{point.day}</PlanCell>
                <PlanCell>{formatCalendarDatePtBR(point.date)}</PlanCell>
                <PlanCell>{fmtValue(point.weightG)}</PlanCell>
                <PlanCell>{fmtValue(point.alive, '', 0)}</PlanCell>
                <PlanCell>{fmtValue(point.biomassKg)}</PlanCell>
                <PlanCell>{fmtValue(point.dailyFeedKg)}</PlanCell>
              </tr>
            ))}
          </PlanTable>
        </div>
      </details>
    </PlanBlock>
  );
}
