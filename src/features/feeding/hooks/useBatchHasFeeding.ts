'use client';

import { useQuery } from '@tanstack/react-query';
import { feedingService } from '../services/feedingService';

/** O lote já tem alguma alimentação? (a biometria exige pelo menos uma). `null` = carregando. */
export function useBatchHasFeeding(batchId: string | null | undefined): boolean | null {
  const id = batchId?.trim() || null;
  const query = useQuery({
    queryKey: ['feedings', 'byBatch', id, 'exists'],
    queryFn: () => feedingService.list({ batchId: id!, page: 1, limit: 1 }),
    enabled: Boolean(id),
    staleTime: 1000 * 30,
  });
  if (!id || !query.data) return null;
  return query.data.total > 0;
}
