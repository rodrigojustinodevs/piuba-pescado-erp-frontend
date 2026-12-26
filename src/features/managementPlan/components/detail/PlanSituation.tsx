import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import type { ManagementPlanContent, ManagementPlanDraft } from '../../types';
import { OVERALL_STATUS, waterParameterLabel } from '../../utils/labels';
import { fmtRange, fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanText } from './blocks';

type PlanSituationProps = {
  content: ManagementPlanContent;
  waterAlerts: ManagementPlanDraft['waterAlerts'];
};

export function PlanSituation({ content, waterAlerts }: Readonly<PlanSituationProps>) {
  const { summary, diagnosis } = content;
  const overall = OVERALL_STATUS[diagnosis.overallStatus];

  return (
    <PlanBlock title="Situação">
      {overall ? <DetailsStatusBadge {...overall} /> : null}
      <p className="whitespace-pre-line wrap-break-word text-sm">{summary}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <PlanText label="Estrutura">{diagnosis.structure}</PlanText>
        <PlanText label="Povoamento">{diagnosis.stocking}</PlanText>
        <PlanText label="Qualidade da água">{diagnosis.waterQuality}</PlanText>
      </div>
      {waterAlerts.length > 0 ? (
        <div>
          <h4 className="mb-2 text-xs font-medium text-muted-foreground">
            Parâmetros da água fora do ideal
          </h4>
          <ul className="space-y-2">
            {waterAlerts.map((alert) => (
              <li
                key={alert.parameter}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums"
              >
                <DetailsStatusBadge {...OVERALL_STATUS[alert.level]} />
                <span className="font-medium">
                  {waterParameterLabel(alert.parameter)}: {fmtValue(alert.value, alert.unit, 2)}
                </span>
                <span className="text-muted-foreground">
                  Ideal: {fmtRange(alert.idealMin, alert.idealMax, alert.unit)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </PlanBlock>
  );
}
