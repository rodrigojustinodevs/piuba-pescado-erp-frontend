import { describe, expect, it } from 'vitest';
import type { ApiSale } from '../types';
import { mapApiSale } from './apiMapper';

describe('mapApiSale', () => {
  it('deriva peso, preço médio e lote a partir dos itens', () => {
    const sale = mapApiSale({
      id: 'v1',
      totalRevenue: 50,
      saleDate: '2026-12-16',
      status: 'pending',
      items: [
        { batch: { id: 'b1', name: 'Lote 1' }, totalWeight: 1, pricePerKg: 20 },
        { batchId: 'b1', totalWeight: 3, pricePerKg: 10 },
      ],
    } as unknown as ApiSale);

    expect(sale).toMatchObject({
      totalWeight: 4,
      pricePerKg: 12.5,
      batchId: 'b1',
      batchName: 'Lote 1',
    });
  });
});
