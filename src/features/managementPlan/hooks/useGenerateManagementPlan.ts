'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared/contexts/ToastContext';
import { accessKeys } from '@/shared/access/handleApiError';
import { classifyApiError, isHandledGlobally } from '@/shared/lib/http/apiError';
import { managementPlanService } from '../services/managementPlanService';
import type { GenerateManagementPlanInput } from '../types';

type GenerateVariables = { batchId: string; input: GenerateManagementPlanInput };

/** Erros que o diálogo mostra junto do formulário: o texto diz o que corrigir. */
const SHOWN_IN_DIALOG = new Set(['validation', 'domain', 'rateLimited']);

export function useGenerateManagementPlan() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  const refreshList = () =>
    queryClient.invalidateQueries({ queryKey: ['managementPlans', 'list'] });

  return useMutation({
    mutationFn: ({ batchId, input }: GenerateVariables) =>
      managementPlanService.generate(batchId, input),
    onSuccess: (plan) => {
      void refreshList();
      void queryClient.invalidateQueries({ queryKey: accessKeys.all });
      // A API anterior à geração assíncrona devolve o plano já pronto.
      showSuccess(
        plan.isInProgress
          ? 'Plano em geração. Você pode sair desta tela.'
          : 'Plano de manejo gerado com sucesso!',
      );
    },
    onError: (error: Error) => {
      const { kind } = classifyApiError(error);
      // Já há um plano em geração neste lote: traz ele para a lista.
      if (kind === 'conflict') void refreshList();
      if (isHandledGlobally(error) || SHOWN_IN_DIALOG.has(kind)) return;
      showError(error.message || 'Falha ao gerar plano de manejo. Tente novamente.');
    },
  });
}
