import { describe, expect, it } from 'vitest';
import { toApiMovement } from './movementMapper';

const base = { supplyId: 's1', quantity: 2, reason: 'x' };

describe('toApiMovement', () => {
  it('entrada vai para /stocks/movements com o tipo da API', () => {
    expect(toApiMovement('e1', { ...base, type: 'inbound' })).toEqual({
      path: '/api/company/stocks/movements',
      body: { stock_id: 'e1', supply_id: 's1', quantity: 2, reason: 'x', type: 'entry' },
    });
  });

  it('transferência vai para /stocks/transfers com origem e destino', () => {
    expect(toApiMovement('e1', { ...base, type: 'transfer', destStockId: 'e2' })).toEqual({
      path: '/api/company/stocks/transfers',
      body: {
        source_stock_id: 'e1',
        destination_stock_id: 'e2',
        supply_id: 's1',
        quantity: 2,
        reason: 'x',
      },
    });
  });
});
