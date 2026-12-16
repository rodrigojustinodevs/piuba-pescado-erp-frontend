import { describe, expect, it } from 'vitest';
import { parameterStatus, rangeLabel } from './utils/thresholds';

describe('faixas da qualidade da água (API)', () => {
  it('pH 6,5–8,5: fora é atenção', () => {
    expect(parameterStatus('ph', 7)?.tone).toBe('success');
    expect(parameterStatus('ph', 6.4)?.tone).toBe('warning');
    expect(parameterStatus('ph', '8,6')?.tone).toBe('warning');
  });

  it('O₂ ≥ 5 e amônia ≤ 0,1: fora é crítico', () => {
    expect(parameterStatus('dissolvedOxygen', 5)?.tone).toBe('success');
    expect(parameterStatus('dissolvedOxygen', 4.9)?.tone).toBe('danger');
    expect(parameterStatus('ammonia', 0.1)?.tone).toBe('success');
    expect(parameterStatus('ammonia', 0.11)?.tone).toBe('danger');
  });

  it('temperatura 20–32 °C', () => {
    expect(parameterStatus('temperature', 32)?.tone).toBe('success');
    expect(parameterStatus('temperature', 33)?.tone).toBe('warning');
  });

  it('sem leitura não colore', () => {
    expect(parameterStatus('ph', null)).toBeNull();
    expect(parameterStatus('ph', '')).toBeNull();
  });

  it('rótulo da faixa', () => {
    expect(rangeLabel('ph')).toBe('6,5–8,5');
    expect(rangeLabel('dissolvedOxygen')).toBe('≥ 5 mg/L');
    expect(rangeLabel('ammonia')).toBe('≤ 0,1 mg/L');
  });
});
