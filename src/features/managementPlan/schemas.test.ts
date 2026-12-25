import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generateManagementPlanSchema, reviewManagementPlanSchema } from './schemas';

const empty = { targetWeightG: '', targetHarvestDate: '', cultureSystem: '', notes: '  ' };
const accepts = (over: Partial<typeof empty>) =>
  generateManagementPlanSchema.safeParse({ ...empty, ...over }).success;

describe('generateManagementPlanSchema', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // 22h em São Paulo, já dia 19 em UTC: vale o dia local.
    vi.setSystemTime(new Date('2026-12-19T01:00:00Z'));
  });
  afterEach(() => vi.useRealTimers());

  it('campo vazio não vai no corpo', () => {
    expect(JSON.stringify(generateManagementPlanSchema.parse(empty))).toBe('{}');
  });

  it('converte e apara os valores preenchidos', () => {
    expect(
      generateManagementPlanSchema.parse({
        targetWeightG: '800.5',
        targetHarvestDate: '2027-04-17',
        cultureSystem: 'ras',
        notes: ' meta de exportação ',
      }),
    ).toEqual({
      targetWeightG: 800.5,
      targetHarvestDate: '2027-04-17',
      cultureSystem: 'ras',
      notes: 'meta de exportação',
    });
  });

  it('peso: maior que 0 e até 50000', () => {
    expect(accepts({ targetWeightG: '0' })).toBe(false);
    expect(accepts({ targetWeightG: '50000' })).toBe(true);
    expect(accepts({ targetWeightG: '50001' })).toBe(false);
  });

  it('data: depois de hoje e antes de 2 anos', () => {
    expect(accepts({ targetHarvestDate: '2026-12-18' })).toBe(false);
    expect(accepts({ targetHarvestDate: '2026-12-19' })).toBe(true);
    expect(accepts({ targetHarvestDate: '2028-12-17' })).toBe(true);
    expect(accepts({ targetHarvestDate: '2028-12-18' })).toBe(false);
  });

  it('observação até 2000 caracteres', () => {
    expect(accepts({ notes: 'a'.repeat(2000) })).toBe(true);
    expect(accepts({ notes: 'a'.repeat(2001) })).toBe(false);
  });
});

describe('reviewManagementPlanSchema', () => {
  it('motivo da rejeição: obrigatório e até 1000 caracteres', () => {
    const reject = (rejectionReason: string) =>
      reviewManagementPlanSchema.safeParse({ decision: 'rejected', rejectionReason }).success;
    expect(reject(' ')).toBe(false);
    expect(reject('a'.repeat(1000))).toBe(true);
    expect(reject('a'.repeat(1001))).toBe(false);
  });
});
