'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { accessKeys } from '@/shared/access/handleApiError';
import type { ManagementPlan, ManagementPlanStatus } from '../types';

const QUOTA_REFUND_DELAY_MS = 10_000;

/** Geração que falha devolve a cota: atualiza o saldo quando um plano passa a `failed`. */
export function useRefreshQuotaOnFailure(plans: readonly ManagementPlan[] | undefined) {
  const queryClient = useQueryClient();
  const previousStatuses = useRef(new Map<string, ManagementPlanStatus>());

  useEffect(() => {
    if (!plans) return;
    const previous = previousStatuses.current;
    const justFailed = plans.some((plan) => {
      const before = previous.get(plan.id);
      return plan.status === 'failed' && before !== undefined && before !== 'failed';
    });
    previousStatuses.current = new Map(plans.map((plan) => [plan.id, plan.status]));
    if (!justFailed) return;

    const refresh = () => void queryClient.invalidateQueries({ queryKey: accessKeys.all });
    refresh();
    // A devolução chega por evento, segundos depois. Sem cleanup de propósito: o saldo
    // também aparece em outras telas, e o usuário pode já ter saído desta.
    setTimeout(refresh, QUOTA_REFUND_DELAY_MS);
  }, [plans, queryClient]);
}
