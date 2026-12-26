import { describe, expect, it } from 'vitest';
import { stockingBiomassKg } from './biomass';

describe('stockingBiomassKg', () => {
  it('converte o peso médio de gramas para quilos', () => {
    expect(stockingBiomassKg({ quantity: 8000, averageWeight: 30 })).toBe(240);
  });
});
