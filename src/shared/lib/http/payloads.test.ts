import { afterEach, describe, expect, it, vi } from 'vitest';
import { feedingService } from '@/features/feeding/services/feedingService';
import { mortalityService } from '@/features/mortality/services/mortalityService';
import { canDeletePurchase, canEditPurchase } from '@/features/purchase/utils/statusRules';
import { purchaseService } from '@/features/purchase/services/purchaseService';
import { tankService } from '@/features/tank/services/tankService';

function captureFetch() {
  const fetchMock = vi.fn(
    async (_url: string, _init: RequestInit) =>
      new Response(JSON.stringify({ success: true, data: null }), { status: 200 }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return () => fetchMock.mock.calls[0][1];
}

afterEach(() => vi.unstubAllGlobals());

describe('payloads conforme o contrato da API', () => {
  it('edição de alimentação sem insumo não envia `supplyId`', async () => {
    const request = captureFetch();
    await feedingService.update({ id: 'f1', supplyId: '', feedType: 'x' } as never);
    expect(JSON.parse(request().body as string)).toEqual({ feedType: 'x' });
  });

  it('edição de tanque não envia empresa vazia', async () => {
    const request = captureFetch();
    await tankService.update({ id: 't1', companyId: '', name: 'Tanque' });
    expect(JSON.parse(request().body as string)).toEqual({ name: 'Tanque' });
  });

  it('fotos vão em multipart, sem Content-Type fixo', async () => {
    const request = captureFetch();
    await mortalityService.addPhotos('m1', [new File(['a'], 'a.png', { type: 'image/png' })]);
    const { body, headers } = request();
    expect((body as FormData).getAll('photos[]')).toHaveLength(1);
    expect(new Headers(headers).has('Content-Type')).toBe(false);
  });

  it('compra recebida é editável, mas não excluível', () => {
    expect([canEditPurchase('received'), canDeletePurchase('received')]).toEqual([true, false]);
    expect(canEditPurchase('cancelled')).toBe(false);
  });

  it.each([
    ['received', undefined],
    ['partially_received', undefined],
    ['approved', 'approved'],
  ])('edição de compra %s envia status %s', async (status, sent) => {
    const request = captureFetch();
    await purchaseService.update({ id: 'p1', status } as never);
    expect(JSON.parse(request().body as string).status).toBe(sent);
  });
});
