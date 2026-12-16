/**
 * Bloqueio de login da API (`LoginAttemptLimiter`): 5 falhas em 60 s por e-mail + IP.
 * A API responde 401 (o mesmo status de senha errada) com a mensagem
 * "Too many login attempts. Try again in N seconds."; o BFF reconhece pelo texto
 * e devolve 429 com `Retry-After`, para o front tratar como bloqueio.
 */

export const LOGIN_LOCK_SECONDS = 60;

export const LOGIN_LOCKED_MESSAGE =
  'Muitas tentativas de login com este e-mail. Aguarde 1 minuto e tente de novo.';

const LOCK_PATTERN = /too many login attempts.*?(\d+)\s*seconds?/i;

/** Segundos restantes do bloqueio, ou `null` se a mensagem não é de bloqueio. */
export function parseLoginLockout(message: string | null | undefined): number | null {
  if (!message) return null;
  const match = LOCK_PATTERN.exec(message);
  if (match) return Math.max(1, Number(match[1]));
  return /too many login attempts/i.test(message) ? LOGIN_LOCK_SECONDS : null;
}

/** Erro do login bloqueado, com o tempo de espera para o contador do formulário. */
export class LoginLockedError extends Error {
  readonly retryAfterSeconds: number;

  constructor(retryAfterSeconds: number) {
    super(LOGIN_LOCKED_MESSAGE);
    this.name = 'LoginLockedError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}
