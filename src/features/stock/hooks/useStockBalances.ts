'use client';

import { useQuery } from '@tanstack/react-query';
import { stockService } from '../services/stockService';

export function useStockBalances(stockId: string) {
  return useQuery({
    queryKey: ['stocks', 'balances', stockId],
    queryFn: () => stockService.getBalances(stockId),
  });
}
