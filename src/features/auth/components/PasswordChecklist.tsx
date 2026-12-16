'use client';

import { Check, Circle } from 'lucide-react';
import { passwordRuleChecks, type PasswordPolicy } from '../utils/passwordPolicy';

/** Regras da senha marcadas conforme o usuário digita. */
export function PasswordChecklist({
  password,
  policy,
  id,
}: Readonly<{ password: string; policy: PasswordPolicy; id?: string }>) {
  const checks = passwordRuleChecks(password, policy);
  return (
    <ul
      id={id}
      className="mt-2 space-y-1 text-xs"
      aria-label="Requisitos da senha"
      aria-live="polite"
    >
      {checks.map((check) => (
        <li
          key={check.id}
          className={
            check.ok
              ? 'flex items-center gap-1.5 text-green-700'
              : 'flex items-center gap-1.5 text-gray-500'
          }
        >
          {check.ok ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <Circle className="size-3.5" aria-hidden="true" />
          )}
          <span>
            {check.label}
            <span className="sr-only">{check.ok ? ' (atendido)' : ' (pendente)'}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
