'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared/contexts/ToastContext';
import type { CreateMovementData } from '../types';
import { stockService } from '../services/stockService';
import { isHandledGlobally } from '@/shared/lib/http/apiError';

export function useRegisterStockMovement() {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (data: CreateMovementData) => stockService.registerMovement(data),
    onSuccess: () => {
      // lista e saldos
      queryClient.invalidateQueries({ queryKey: ['stocks'] });
      showSuccess('Movimentação registrada com sucesso!');
    },
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Erro ao registrar movimentação. Tente novamente.');
    },
  });
}
