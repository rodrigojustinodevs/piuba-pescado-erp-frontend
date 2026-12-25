'use client';

import { useQuery } from '@tanstack/react-query';
import { managementPlanService } from '../services/managementPlanService';
import type { ManagementPlanStatus } from '../types';

/**
 * Detalhe do plano. O status faz parte da chave: quando o polling da lista mostra que ele
 * mudou, o detalhe recarrega sozinho. Enquanto isso, mantém na tela a versão anterior.
 */
export function useManagementPlan(
  id: string | undefined,
  status?: ManagementPlanStatus,
  enabled = true,
) {
  return useQuery({
    queryKey: ['managementPlans', 'detail', id, status],
    queryFn: () => {
      if (!id) throw new Error('ID é obrigatório');
      return managementPlanService.getById(id);
    },
    enabled: enabled && !!id,
    staleTime: 1000 * 60,
    placeholderData: (previous) => (previous?.id === id ? previous : undefined),
  });
}
