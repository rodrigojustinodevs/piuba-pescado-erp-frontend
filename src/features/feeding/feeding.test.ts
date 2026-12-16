import { describe, expect, it } from 'vitest';
import { rationDeviation } from './utils/rationDeviation';

describe('desvio da ração recomendada', () => {
  it('até 20% não avisa; acima avisa (para mais ou para menos)', () => {
    expect(rationDeviation(12, 10)?.exceeds).toBe(false);
    expect(rationDeviation(12.1, 10)?.exceeds).toBe(true);
    expect(rationDeviation(7.9, 10)?.exceeds).toBe(true);
  });

  it('sem recomendação ou sem quantidade não calcula', () => {
    expect(rationDeviation(10, null)).toBeNull();
    expect(rationDeviation(0, 10)).toBeNull();
  });
});
