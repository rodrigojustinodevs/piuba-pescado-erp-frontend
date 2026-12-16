'use client';

import { useEntitlements } from '@/shared/access/useEntitlements';
import { FeatureKey } from '@/shared/access/types';
import { formatCalendarDatePtBR } from '@/shared/utils/dateFormat';

/** Cota de geração de plano com IA, antes de gerar (números da API). */
export function AiQuotaNote() {
  const { usage, snapshot } = useEntitlements();
  const quota = usage(FeatureKey.AI_MANAGEMENT_PLAN);
  if (!quota) return null;
  const entitlement = snapshot?.entitlements.find((e) => e.key === FeatureKey.AI_MANAGEMENT_PLAN);
  const left = quota.remaining ?? Math.max(0, quota.limit - quota.used);
  const reset = entitlement?.resetsAt
    ? ` A cota renova em ${formatCalendarDatePtBR(entitlement.resetsAt)}.`
    : entitlement?.resetPeriod === 'never'
      ? ' No seu plano a cota não renova.'
      : '';
  return (
    <p className={`text-sm ${left > 0 ? 'text-slate-600' : 'text-amber-700'}`} aria-live="polite">
      Cota de IA: {quota.used} de {quota.limit}{' '}
      {quota.limit === 1 ? 'geração usada' : 'gerações usadas'}.{' '}
      {left > 0 ? `${left === 1 ? 'Resta 1' : `Restam ${left}`}.` : 'Nenhuma geração disponível.'}
      {reset}
    </p>
  );
}
