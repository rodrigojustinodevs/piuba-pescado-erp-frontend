import { describe, expect, it } from 'vitest';
import { movementFormSchema } from './schemas';

describe('movementFormSchema', () => {
  it('campo de quantidade vazio explica em português', () => {
    const result = movementFormSchema.safeParse({
      type: 'entrada',
      stockId: 's1',
      supplyId: 'i1',
      quantity: Number.NaN,
      reason: 'x',
    });
    expect(result.error?.issues[0].message).toBe('Informe a quantidade');
  });
});
