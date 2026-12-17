import { describe, expect, it } from 'vitest';
import { canOpenRoute } from './routeAccess';

describe('canOpenRoute', () => {
  it('operator não abre usuários nem financeiro', () => {
    expect(canOpenRoute('/dashboard/usuarios', 'operator')).toBe(false);
    expect(canOpenRoute('/company/financial-transactions', 'operator')).toBe(false);
    expect(canOpenRoute('/company/tanks/abc', 'operator')).toBe(true);
  });

  it('guest só abre o que se protege sozinho', () => {
    expect(canOpenRoute('/dashboard', 'guest')).toBe(false);
    expect(canOpenRoute('/dashboard/configuracoes', 'guest')).toBe(true);
  });

  it('administradores abrem as telas', () => {
    for (const role of ['company_admin', 'master_admin']) {
      expect(canOpenRoute('/dashboard/usuarios', role)).toBe(true);
      expect(canOpenRoute('/admin/companies', role)).toBe(role === 'master_admin');
    }
  });
});
