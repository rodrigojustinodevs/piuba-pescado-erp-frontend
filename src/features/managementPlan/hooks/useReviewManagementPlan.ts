'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared/contexts/ToastContext';
import { managementPlanService } from '../services/managementPlanService';
import type { ReviewManagementPlanData } from '../types';
import { isHandledGlobally } from '@/shared/lib/http/apiError';

export function useReviewManagementPlan() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (data: ReviewManagementPlanData) => managementPlanService.review(data),
    onSuccess: (_plan, variables) => {
      // Tudo, e não só este plano: aprovar um muda o que estava em vigor para `superseded`.
      void queryClient.invalidateQueries({ queryKey: ['managementPlans'] });
      showSuccess(
        variables.decision === 'approved' ? 'Plano aprovado com sucesso!' : 'Plano rejeitado.',
      );
    },
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Erro ao revisar plano de manejo. Tente novamente.');
    },
  });
}
