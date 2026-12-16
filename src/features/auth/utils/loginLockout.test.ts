import { describe, expect, it } from 'vitest';
import { LOGIN_LOCK_SECONDS, parseLoginLockout } from './loginLockout';

describe('parseLoginLockout', () => {
  it('lê os segundos da mensagem da API', () => {
    expect(parseLoginLockout('Too many login attempts. Try again in 42 seconds.')).toBe(42);
  });

  it('bloqueio sem segundos cai no padrão de 60 s', () => {
    expect(parseLoginLockout('Too many login attempts.')).toBe(LOGIN_LOCK_SECONDS);
  });

  it('credencial inválida não é bloqueio', () => {
    expect(parseLoginLockout('Invalid credentials.')).toBeNull();
    expect(parseLoginLockout(undefined)).toBeNull();
  });
});
