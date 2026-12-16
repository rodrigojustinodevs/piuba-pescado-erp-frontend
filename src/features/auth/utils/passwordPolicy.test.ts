import { describe, expect, it } from 'vitest';
import { DEFAULT_PASSWORD_POLICY, meetsPolicy, passwordRuleChecks } from './passwordPolicy';

const strict = { minLength: 12, requireUppercase: true, requireNumber: true, requireSymbol: true };

describe('política de senha (espelho da API)', () => {
  it('padrão: só o mínimo de 8', () => {
    expect(passwordRuleChecks('abc', DEFAULT_PASSWORD_POLICY).map((c) => c.id)).toEqual([
      'min_length',
    ]);
    expect(meetsPolicy('abcdefgh', DEFAULT_PASSWORD_POLICY)).toBe(true);
    expect(meetsPolicy('abcdefg', DEFAULT_PASSWORD_POLICY)).toBe(false);
  });

  it('política da empresa: maiúscula, número e símbolo', () => {
    const checks = passwordRuleChecks('senhasimples', strict);
    expect(checks.filter((c) => !c.ok).map((c) => c.id)).toEqual(['uppercase', 'number', 'symbol']);
    expect(meetsPolicy('Senha-forte-12', strict)).toBe(true);
  });

  it('acentos contam como letra, não como símbolo', () => {
    expect(meetsPolicy('Ação1234567a', strict)).toBe(false);
    expect(meetsPolicy('Ação123456!a', strict)).toBe(true);
  });
});
