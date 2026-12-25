import { formatCalendarDatePtBR } from '@/shared/utils/dateFormat';
import type { ManagementPlanContent, ManagementPlanDraft } from '../../types';
import { fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanBulletGroup } from './blocks';

type PlanPhasesProps = {
  phases: ManagementPlanContent['phases'];
  /** Mesmas fases, na mesma ordem, com as datas do cálculo. */
  calculated: ManagementPlanDraft['phases'] | undefined;
};

export function PlanPhases({ phases, calculated }: Readonly<PlanPhasesProps>) {
  if (phases.length === 0) return null;
  return (
    <PlanBlock title="Fases">
      <ol className="space-y-3">
        {phases.map((phase, index) => {
          const dates = calculated?.[index];
          return (
            <li key={`${index}-${phase.name}`} className="rounded-lg border border-border p-4">
              <h4 className="wrap-break-word text-sm font-semibold">{phase.name}</h4>
              <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                {dates
                  ? `${formatCalendarDatePtBR(dates.startDate)} a ${formatCalendarDatePtBR(dates.endDate)} · `
                  : null}
                Dias {phase.startDay} a {phase.endDay} · Meta: {fmtValue(phase.targetWeightG, 'g')}
                {dates ? ` · Ganho: ${fmtValue(dates.dailyGainG, 'g/dia', 2)}` : null}
              </p>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <PlanBulletGroup label="Objetivos" items={phase.objectives} />
                <PlanBulletGroup label="Ações de manejo" items={phase.managementActions} />
              </div>
            </li>
          );
        })}
      </ol>
    </PlanBlock>
  );
}
