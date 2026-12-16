'use client';

import { useQuery } from '@tanstack/react-query';
import { biometryService } from '../services/biometryService';

/**
 * Biometrias de um lote (a API ordena da mais recente para a mais antiga).
 * Usado para a ração recomendada (última biometria) e para avisar data repetida.
 */
export function useBatchBiometries(batchId: string | null | undefined) {
  const id = batchId?.trim() || null;
  const query = useQuery({
    queryKey: ['biometries', 'byBatch', id],
    queryFn: () => biometryService.list({ batchId: id!, page: 1, limit: 100 }),
    enabled: Boolean(id),
    staleTime: 1000 * 60,
  });
  const biometries = query.data?.biometries ?? [];
  return { ...query, biometries, latest: biometries[0] ?? null };
}
