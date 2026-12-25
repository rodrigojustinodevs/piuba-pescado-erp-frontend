'use client';

import { useState } from 'react';
import { ListLoadingState, ListErrorState } from '@/shared/components/states/ListStates';
import { useManagementPlans } from '../hooks/useManagementPlans';
import { useRefreshQuotaOnFailure } from '../hooks/useRefreshQuotaOnFailure';
import type { ManagementPlan } from '../types';
import { defaultOpenPlanId } from '../utils/planState';
import { GenerateManagementPlanButton } from './GenerateManagementPlanButton';
import { ManagementPlanList } from './ManagementPlanList';

type ManagementPlanSectionProps = {
  batchId: string;
  hasSpecies: boolean;
};

export function ManagementPlanSection({
  batchId,
  hasSpecies,
}: Readonly<ManagementPlanSectionProps>) {
  const { data, isLoading } = useManagementPlans({ batchId });
  const plans = data?.managementPlans;
  useRefreshQuotaOnFailure(plans);

  // `undefined` = o usuário ainda não escolheu; `null` = fechou todos.
  const [chosenId, setChosenId] = useState<string | null>();
  const openId = chosenId === undefined ? defaultOpenPlanId(plans ?? []) : chosenId;

  const generateProps = {
    batchId,
    hasSpecies,
    onSuccess: (plan: ManagementPlan) => setChosenId(plan.id),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-[#0F172A]">Plano de Manejo (IA)</h2>
          <p className="mt-1 text-sm text-slate-600">
            Crescimento, arraçoamento, qualidade da água, sanidade e despesca para este lote.
          </p>
        </div>
        <GenerateManagementPlanButton label="Gerar plano" {...generateProps} />
      </div>

      {plans ? (
        <ManagementPlanList
          plans={plans}
          openId={openId}
          onOpenChange={setChosenId}
          regenerateAction={<GenerateManagementPlanButton label="Gerar outro" {...generateProps} />}
        />
      ) : isLoading ? (
        <ListLoadingState label="Carregando planos…" />
      ) : (
        // Uma falha do polling não apaga a lista que já está na tela.
        <ListErrorState
          title="Erro ao carregar planos"
          message="Não foi possível carregar os planos de manejo deste lote. Tente novamente."
        />
      )}
    </div>
  );
}
