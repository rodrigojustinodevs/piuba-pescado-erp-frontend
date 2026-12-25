'use client';

import type { ReactNode } from 'react';
import type { ManagementPlan } from '../types';
import { fmtServerDateTime, versionLabel } from '../utils/planFormat';
import { ManagementPlanDetailPanel } from './ManagementPlanDetailPanel';
import { ManagementPlanStatusBadge } from './ManagementPlanStatusBadge';

type ManagementPlanListProps = {
  plans: ManagementPlan[];
  openId: string | null;
  onOpenChange: (id: string | null) => void;
  regenerateAction?: ReactNode;
};

export function ManagementPlanList({
  plans,
  openId,
  onOpenChange,
  regenerateAction,
}: Readonly<ManagementPlanListProps>) {
  if (plans.length === 0) {
    return (
      <p className="text-sm text-slate-500">Nenhum plano de manejo gerado para este lote ainda.</p>
    );
  }

  const activePlan = plans.find((plan) => plan.status === 'approved');

  return (
    <ul className="space-y-3">
      {plans.map((plan) => {
        const isOpen = openId === plan.id;
        const panelId = `management-plan-${plan.id}`;
        return (
          <li key={plan.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onClick={() => onOpenChange(isOpen ? null : plan.id)}
              className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 p-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-sm font-semibold text-[#0F172A]">{versionLabel(plan)}</span>
                <ManagementPlanStatusBadge status={plan.status} />
                <span className="text-sm tabular-nums text-slate-600">
                  {fmtServerDateTime(plan.createdAt)}
                </span>
              </span>
              <span className="text-sm font-medium text-teal-700">
                {isOpen ? 'Ocultar detalhes' : 'Ver detalhes'}
              </span>
            </button>
            {isOpen ? (
              <div id={panelId} className="border-t border-slate-200 p-4">
                <ManagementPlanDetailPanel
                  plan={plan}
                  activePlan={activePlan}
                  regenerateAction={regenerateAction}
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
