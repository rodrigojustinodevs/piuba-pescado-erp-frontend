'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared/contexts/ToastContext';
import { biometryService } from '../services/biometryService';
import type { CreateBiometryData } from '../types';
import { biometryResultSummary } from '../utils/formatters';
import { isHandledGlobally } from '@/shared/lib/http/apiError';

type UseCreateBiometryOptions = {
  skipNavigateToList?: boolean;
};

/**
 * Hook para criar uma nova biometria
 */
export function useCreateBiometry(_options: UseCreateBiometryOptions = {}) {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (data: CreateBiometryData) => biometryService.create(data),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ['biometries', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['biometries', 'byBatch'] });
      // FCA, densidade e ração recomendada vêm calculados pela API.
      showSuccess(`Biometria registrada: ${biometryResultSummary(created)}.`);
    },
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Erro ao criar biometria. Tente novamente.');
    },
  });
}
