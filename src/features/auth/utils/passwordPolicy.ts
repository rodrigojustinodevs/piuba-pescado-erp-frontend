/**
 * Espelho de `PasswordPolicy::violations` da API, só para antecipar o erro na tela.
 * A API continua validando (422 com a mensagem por regra).
 */
export type PasswordPolicy = {
  minLength: number;
  requireUppercase: boolean;
  requireNumber: boolean;
  requireSymbol: boolean;
};

/**
 * A redefinição pelo link é pública e não tem empresa no contexto: a API aplica a
 * política padrão (mínimo de 8). A política da empresa só vale com sessão ativa.
 */
export const DEFAULT_PASSWORD_POLICY: PasswordPolicy = {
  minLength: 8,
  requireUppercase: false,
  requireNumber: false,
  requireSymbol: false,
};

export type PasswordRuleCheck = { id: string; label: string; ok: boolean };

export function passwordRuleChecks(password: string, policy: PasswordPolicy): PasswordRuleCheck[] {
  const checks: PasswordRuleCheck[] = [
    {
      id: 'min_length',
      label: `Pelo menos ${policy.minLength} caracteres`,
      ok: [...password].length >= policy.minLength,
    },
  ];
  if (policy.requireUppercase) {
    checks.push({ id: 'uppercase', label: 'Uma letra maiúscula', ok: /\p{Lu}/u.test(password) });
  }
  if (policy.requireNumber) {
    checks.push({ id: 'number', label: 'Um número', ok: /\d/.test(password) });
  }
  if (policy.requireSymbol) {
    checks.push({ id: 'symbol', label: 'Um símbolo', ok: /[^\p{L}\d\s]/u.test(password) });
  }
  return checks;
}

export function meetsPolicy(password: string, policy: PasswordPolicy): boolean {
  return passwordRuleChecks(password, policy).every((c) => c.ok);
}
