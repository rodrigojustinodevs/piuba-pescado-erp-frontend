'use client';

import { useCallback } from 'react';
import type { DataTableAction } from '@/shared/components/Table';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { useToast } from '@/shared/contexts/ToastContext';
import type { GateRules } from './Gate';
import { hasPermission, isAtLeast } from './roles';
import { useEntitlements } from './useEntitlements';

const VIEW_LABEL = 'Ver detalhes';

/**
 * Aplica as regras de acesso às ações de linha das tabelas (`DataTableAction[]`):
 *  - papel/permissão insuficiente → a ação some;
 *  - bloqueio de plano → a ação fica, mas mostra o motivo em vez de executar.
 *
 * `guard(action, rules)` devolve `null` para ações escondidas; use `.filter(Boolean)`
 * ou `guardAll`.
 */
export function useActionGuard() {
  const { user } = useAuthContext();
  const { blockReason } = useEntitlements();
  const { showWarning } = useToast();
  const role = user?.role;

  const guard = useCallback(
    (action: DataTableAction, rules: GateRules): DataTableAction | null => {
      if (rules.role && !isAtLeast(role, rules.role)) return null;
      if (rules.permission && !hasPermission(role, rules.permission)) return null;
      const reason = rules.write || rules.feature ? blockReason(rules.feature ?? null) : null;
      if (!reason) return action;
      return { ...action, href: undefined, onClick: () => showWarning(reason) };
    },
    [role, blockReason, showWarning],
  );

  const guardAll = useCallback(
    (entries: Array<[DataTableAction, GateRules | null]>): DataTableAction[] =>
      entries.flatMap(([action, rules]) => {
        const result = rules ? guard(action, rules) : action;
        return result ? [result] : [];
      }),
    [guard],
  );

  /** Aplica regras por rótulo da ação (ex.: `{ Editar: {...}, Excluir: {...} }`); as demais passam. */
  const guardByLabel = useCallback(
    (actions: DataTableAction[], rules: Record<string, GateRules>): DataTableAction[] =>
      actions.flatMap((action) => {
        const rule = rules[action.label];
        const result = rule ? guard(action, rule) : action;
        return result ? [result] : [];
      }),
    [guard],
  );

  /** Menu em que só "Ver detalhes" é leitura: bloqueia as demais em somente leitura. */
  const guardWrites = useCallback(
    (actions: DataTableAction[]): DataTableAction[] =>
      actions.flatMap((action) => {
        const result = action.label === VIEW_LABEL ? action : guard(action, { write: true });
        return result ? [result] : [];
      }),
    [guard],
  );

  return { guard, guardAll, guardByLabel, guardWrites };
}
