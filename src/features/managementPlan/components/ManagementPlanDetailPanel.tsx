'use client';

import type { ReactNode } from 'react';
import { ListErrorState, ListLoadingState } from '@/shared/components/states/ListStates';
import { Button } from '@/shared/components/ui/Button';
import { useManagementPlan } from '../hooks/useManagementPlan';
import type { ManagementPlan } from '../types';
import { fmtServerDateTime } from '../utils/planFormat';
import { PlanNotice } from './detail/blocks';
import { PlanFeeding } from './detail/PlanFeeding';
import { PlanGrowth } from './detail/PlanGrowth';
import { PlanGuidance } from './detail/PlanGuidance';
import { PlanNotices } from './detail/PlanNotices';
import { PlanNumbers } from './detail/PlanNumbers';
import { PlanPhases } from './detail/PlanPhases';
import { PlanSituation } from './detail/PlanSituation';
import { ManagementPlanItemsTable } from './ManagementPlanItemsTable';
import { ManagementPlanReviewActions } from './ManagementPlanReviewActions';

type ManagementPlanDetailPanelProps = {
  /** Plano vindo da lista: só id e status. O conteúdo vem do detalhe. */
  plan: ManagementPlan;
  /** Plano em vigor do lote, que deixa de valer se este for aprovado. */
  activePlan?: ManagementPlan;
  /** Botão "Gerar outro", mostrado quando a geração falha. */
  regenerateAction?: ReactNode;
};

export function ManagementPlanDetailPanel({
  plan: listed,
  activePlan,
  regenerateAction,
}: Readonly<ManagementPlanDetailPanelProps>) {
  const {
    data: plan,
    isPlaceholderData,
    isFetching,
    refetch,
  } = useManagementPlan(listed.id, listed.status);

  if (!plan) {
    return isFetching ? (
      <ListLoadingState label="Carregando plano…" />
    ) : (
      <DetailError onRetry={() => void refetch()} />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {plan.aiModelVersion ? (
            <span className="wrap-break-word">
              Modelo: <span translate="no">{plan.aiModelVersion}</span>
            </span>
          ) : null}
          {plan.reviewedAt ? <span>Revisado em {fmtServerDateTime(plan.reviewedAt)}</span> : null}
        </div>
        {/* Com o status mudando, espera o detalhe novo antes de oferecer a revisão. */}
        {isPlaceholderData ? null : (
          <ManagementPlanReviewActions plan={plan} activePlan={activePlan} />
        )}
      </div>

      {plan.rejectionReason ? (
        <PlanNotice tone="danger" title="Motivo da rejeição">
          <p className="whitespace-pre-line">{plan.rejectionReason}</p>
        </PlanNotice>
      ) : null}

      {plan.status === 'failed' ? (
        <FailedPlan reason={plan.failureReason} action={regenerateAction} />
      ) : plan.isInProgress ? (
        <InProgressPlan plan={plan} />
      ) : (
        <WrittenPlan plan={plan} />
      )}
    </div>
  );
}

function DetailError({ onRetry }: Readonly<{ onRetry: () => void }>) {
  return (
    <div className="space-y-2 text-center">
      <ListErrorState
        title="Erro ao carregar o plano"
        message="Não foi possível carregar este plano de manejo."
      />
      <Button type="button" variant="outline" onClick={onRetry}>
        Tentar novamente
      </Button>
    </div>
  );
}

function FailedPlan({ reason, action }: Readonly<{ reason: string | null; action?: ReactNode }>) {
  return (
    <div className="space-y-4">
      <PlanNotice tone="danger" title="A geração falhou">
        <p>{reason ?? 'Não foi possível gerar este plano.'}</p>
      </PlanNotice>
      {action}
    </div>
  );
}

/** O cálculo do backend já existe; os textos da IA ainda não. */
function InProgressPlan({ plan }: Readonly<{ plan: ManagementPlan }>) {
  const draft = plan.calculatedDraft;
  return (
    <>
      <PlanNotice tone="info" role="status" title="A IA está escrevendo o plano">
        <p>
          Você pode sair desta tela: a geração continua e o plano aparece aqui quando ficar pronto.
          {draft ? ' Enquanto isso, veja os números já calculados.' : null}
        </p>
      </PlanNotice>
      <PlanNotices plan={plan} />
      {draft ? (
        <>
          <PlanNumbers draft={draft} />
          <PlanGrowth points={draft.weeklyProjection} />
          <PlanFeeding calculated={draft.feedingProgram} written={undefined} />
        </>
      ) : null}
    </>
  );
}

function WrittenPlan({ plan }: Readonly<{ plan: ManagementPlan }>) {
  const { content, calculatedDraft: draft } = plan;
  return (
    <>
      <PlanNotices plan={plan} />
      {content ? <PlanSituation content={content} waterAlerts={draft?.waterAlerts ?? []} /> : null}
      {draft ? <PlanNumbers draft={draft} /> : null}
      {draft ? <PlanGrowth points={draft.weeklyProjection} /> : null}
      {content ? <PlanPhases phases={content.phases} calculated={draft?.phases} /> : null}
      <PlanFeeding calculated={draft?.feedingProgram} written={content?.feedingProgram} />
      {content ? (
        <PlanGuidance content={content} />
      ) : (
        // Planos anteriores ao conteúdo completo só têm itens.
        <ManagementPlanItemsTable items={plan.items} />
      )}
    </>
  );
}
