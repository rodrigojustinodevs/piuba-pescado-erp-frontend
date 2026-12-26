import type { ManagementPlan } from '../../types';
import { isReviewable } from '../../utils/planState';
import { PlanBullets, PlanNotice } from './blocks';

export const attentionNoticeId = (planId: string) => `plan-attention-${planId}`;

export function PlanNotices({ plan }: Readonly<{ plan: ManagementPlan }>) {
  const { content, calculatedDraft } = plan;
  // `technicalWarnings` já inclui os avisos do cálculo.
  const warnings =
    content?.technicalWarnings ?? calculatedDraft?.warnings.map((w) => w.message) ?? [];

  return (
    <div className="space-y-3">
      {content ? (
        <PlanNotice tone="info" title="Responsável técnico">
          <p>{content.disclaimer}</p>
        </PlanNotice>
      ) : null}
      {plan.requiresAttention ? (
        <PlanNotice tone="danger" id={attentionNoticeId(plan.id)}>
          <p>
            {isReviewable(plan)
              ? 'Este plano cita medicamento ou dosagem e não pode ser aprovado. Rejeite e gere outro.'
              : 'Este plano cita medicamento ou dosagem.'}
          </p>
        </PlanNotice>
      ) : null}
      {warnings.length > 0 ? (
        <PlanNotice tone="warning" title="Avisos técnicos">
          <PlanBullets items={warnings} />
        </PlanNotice>
      ) : null}
    </div>
  );
}
