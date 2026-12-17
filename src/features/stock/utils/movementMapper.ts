import type { CreateMovementData } from '../types';

const API_TYPE: Record<string, 'entry' | 'exit' | 'adjustment' | 'transfer'> = {
  inbound: 'entry',
  entrada: 'entry',
  outbound: 'exit',
  saida: 'exit',
  adjustment: 'adjustment',
  ajuste: 'adjustment',
  transfer: 'transfer',
  transferencia: 'transfer',
};

/** A API separa transferência entre locais das demais movimentações. */
export function toApiMovement(stockId: string, data: Omit<CreateMovementData, 'stockId'>) {
  const type = API_TYPE[data.type] ?? data.type;
  const common = { supply_id: data.supplyId, quantity: data.quantity, reason: data.reason };

  if (type === 'transfer') {
    return {
      path: '/api/company/stocks/transfers',
      body: { ...common, source_stock_id: stockId, destination_stock_id: data.destStockId },
    };
  }
  return { path: '/api/company/stocks/movements', body: { ...common, stock_id: stockId, type } };
}
