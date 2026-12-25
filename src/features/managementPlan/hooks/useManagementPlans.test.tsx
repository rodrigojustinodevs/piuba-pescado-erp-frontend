import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, cleanup, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { accessKeys } from '@/shared/access/handleApiError';
import { managementPlanService } from '../services/managementPlanService';
import { apiPlanFixture } from '../testing/planFixtures';
import type { ManagementPlan, ManagementPlanStatus } from '../types';
import { mapApiManagementPlan } from '../utils/apiMapper';
import { managementPlansPollInterval } from '../utils/polling';
import { useManagementPlans } from './useManagementPlans';
import { useRefreshQuotaOnFailure } from './useRefreshQuotaOnFailure';

function plan(status: ManagementPlanStatus): ManagementPlan {
  const isInProgress = status === 'pending' || status === 'generating';
  return mapApiManagementPlan({ ...apiPlanFixture, status, isInProgress });
}
const list = (status: ManagementPlanStatus) => ({
  managementPlans: [plan(status)],
  total: 1,
  page: 1,
  limit: 10,
});

describe('polling da lista', () => {
  let client: QueryClient;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );

  beforeEach(() => {
    vi.useFakeTimers();
    client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  });
  afterEach(() => {
    cleanup();
    client.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it.each(['draft', 'failed'] as const)('busca até virar %s e para', async (final) => {
    const fetchList = vi
      .spyOn(managementPlanService, 'list')
      .mockResolvedValueOnce(list('pending'))
      .mockResolvedValue(list(final));
    const { result } = renderHook(() => useManagementPlans({ batchId: 'b1' }), { wrapper });

    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(fetchList).toHaveBeenCalledTimes(1);
    await act(() => vi.advanceTimersByTimeAsync(6_000));
    expect(fetchList).toHaveBeenCalledTimes(2);
    expect(result.current.data?.managementPlans[0]?.status).toBe(final);
    await act(() => vi.advanceTimersByTimeAsync(60_000));
    expect(fetchList).toHaveBeenCalledTimes(2);
  });

  it('espaça as consultas até 30 s', () => {
    expect(managementPlansPollInterval(undefined, 0)).toBe(false);
    expect(managementPlansPollInterval(list('generating'), 1)).toBe(5_500);
    expect(managementPlansPollInterval(list('generating'), 500)).toBe(30_000);
  });

  it('cota: recarrega só na passagem para failed, e de novo após 10 s', async () => {
    const invalidate = vi.spyOn(client, 'invalidateQueries');
    const { rerender } = renderHook(({ plans }) => useRefreshQuotaOnFailure(plans), {
      wrapper,
      initialProps: { plans: [plan('failed')] },
    });
    expect(invalidate).not.toHaveBeenCalled();

    rerender({ plans: [plan('generating')] });
    rerender({ plans: [plan('failed')] });
    expect(invalidate).toHaveBeenCalledTimes(1);
    rerender({ plans: [plan('failed')] });
    await vi.advanceTimersByTimeAsync(10_000);
    expect(invalidate).toHaveBeenCalledTimes(2);
    expect(invalidate).toHaveBeenLastCalledWith({ queryKey: accessKeys.all });
  });
});
