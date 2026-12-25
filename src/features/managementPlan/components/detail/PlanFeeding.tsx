import { EMPTY_VALUE } from '@/features/reportExport/format';
import type { ManagementPlanContent, ManagementPlanDraft } from '../../types';
import { fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanCell, PlanTable } from './blocks';

type CalculatedRow = ManagementPlanDraft['feedingProgram'][number];

type PlanFeedingProps = {
  /** Período e kg/dia vêm do cálculo; a observação, da IA. As linhas se correspondem por índice. */
  calculated: ManagementPlanDraft['feedingProgram'] | undefined;
  written: ManagementPlanContent['feedingProgram'] | undefined;
};

const HEADERS = [
  'Faixa de peso (g)',
  'Período',
  '% da biomassa',
  'Tratos/dia',
  'Pellet (mm)',
  'Proteína',
  'Ração (kg/dia)',
];

function dailyFeed(row: CalculatedRow | undefined): string {
  if (!row) return EMPTY_VALUE;
  const start = fmtValue(row.dailyFeedKgStart);
  const end = fmtValue(row.dailyFeedKgEnd);
  return start === end ? start : `${start} a ${end}`;
}

export function PlanFeeding({ calculated, written }: Readonly<PlanFeedingProps>) {
  const rows = calculated ?? written ?? [];
  if (rows.length === 0) return null;

  return (
    <PlanBlock title="Arraçoamento">
      <PlanTable
        caption="Programa de arraçoamento"
        headers={written ? [...HEADERS, 'Observação'] : HEADERS}
      >
        {rows.map((row, index) => {
          const numbers = calculated?.[index];
          return (
            <tr key={`${index}-${row.weightRangeG}`}>
              <PlanCell>{row.weightRangeG}</PlanCell>
              <PlanCell>
                {numbers ? `Dias ${numbers.startDay} a ${numbers.endDay}` : EMPTY_VALUE}
              </PlanCell>
              <PlanCell>{fmtValue(row.feedRatePctBiomass, '%', 2)}</PlanCell>
              <PlanCell>{fmtValue(row.mealsPerDay)}</PlanCell>
              <PlanCell>{row.pelletSizeMm ?? EMPTY_VALUE}</PlanCell>
              <PlanCell>{fmtValue(row.crudeProteinPct, '%')}</PlanCell>
              <PlanCell>{dailyFeed(numbers)}</PlanCell>
              {written ? <PlanCell wide>{written[index]?.notes || EMPTY_VALUE}</PlanCell> : null}
            </tr>
          );
        })}
      </PlanTable>
    </PlanBlock>
  );
}
