import { describe, expect, it, vi } from 'vitest';

const request = vi.hoisted(() => vi.fn());
vi.mock('@/shared/lib/http', () => ({ serverHttpClient: { request } }));
vi.mock('@/features/auth/guards/withAuthGuard', () => ({
  withAuthGuard:
    (handler: (auth: unknown, ...args: unknown[]) => unknown) =>
    (...args: unknown[]) =>
      handler({}, ...args),
}));

import { POST } from './route';

describe('POST management-plan/generate', () => {
  it('repassa as metas do usuário e responde 202', async () => {
    request.mockResolvedValue({ response: { id: 'p1', status: 'pending', isInProgress: true } });
    const body = JSON.stringify({ targetWeightG: 800, cultureSystem: 'ras' });

    const response = await POST(new Request('http://bff.test', { method: 'POST', body }), {
      params: Promise.resolve({ id: 'b1' }),
    });

    expect(request).toHaveBeenCalledWith('/api/company/batch/b1/management-plan/generate', {
      method: 'POST',
      body,
    });
    expect(response.status).toBe(202);
    expect(await response.json()).toMatchObject({ success: true, data: { isInProgress: true } });
  });
});
