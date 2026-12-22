import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toDateInputValue } from './MortalityForm';

describe('toDateInputValue', () => {
  beforeEach(() => vi.stubEnv('TZ', 'America/Fortaleza'));
  afterEach(() => vi.unstubAllEnvs());

  it('mantém o dia em fuso atrás de UTC', () => {
    expect(toDateInputValue('2026-12-22')).toBe('2026-12-22');
    expect(toDateInputValue('2026-12-22 00:00:00')).toBe('2026-12-22');
  });

  it('devolve vazio para valor ausente ou inválido', () => {
    expect(toDateInputValue(null)).toBe('');
    expect(toDateInputValue('sem data')).toBe('');
  });
});
