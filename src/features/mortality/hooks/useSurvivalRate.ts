'use client';

import { useQuery } from '@tanstack/react-query';
import { browserHttpClient } from '@/shared/lib/http/browserHttpClient';

export type SurvivalRate = {
  batchId: string;
  initialQuantity: number;
  totalMortalities: number;
  currentSurvivors: number;
  survivalRate: number;
};

/** Sobreviventes do lote segundo a API: a mortalidade não pode passar disso. */
export function useSurvivalRate(batchId: string | null | undefined) {
  const id = batchId?.trim() || null;
  return useQuery({
    queryKey: ['mortalities', 'survival', id],
    queryFn: () =>
      browserHttpClient.get<SurvivalRate>(
        `/api/company/batches/${encodeURIComponent(id!)}/survival-rate`,
      ),
    enabled: Boolean(id),
    staleTime: 1000 * 30,
  });
}
