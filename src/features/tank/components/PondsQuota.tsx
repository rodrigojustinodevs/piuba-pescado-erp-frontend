'use client';

import { useEntitlements } from '@/shared/access/useEntitlements';
import { FeatureKey } from '@/shared/access/types';
import { Progress } from '@/shared/components/ui/Progress';
import { cn } from '@/shared/lib/utils';

/** Vaga de tanques do plano (`ponds.included`): números da API, sem cálculo próprio. */
export function PondsQuota({ className }: Readonly<{ className?: string }>) {
  const { usage } = useEntitlements();
  const quota = usage(FeatureKey.PONDS);
  if (!quota) return null;
  const full = quota.remaining !== null && quota.remaining <= 0;
  return (
    <div className={cn('space-y-1.5 rounded-md border border-border bg-card p-3', className)}>
      <div className="flex justify-between gap-2 text-sm">
        <span className="text-muted-foreground">Tanques ativos no plano</span>
        <span className="font-medium tabular-nums">
          {quota.used} de {quota.limit}
        </span>
      </div>
      <Progress
        value={Math.min(100, (quota.used / Math.max(1, quota.limit)) * 100)}
        aria-label="Tanques ativos em uso no plano"
      />
      <p className="text-xs text-muted-foreground">
        {full ? 'Limite atingido. ' : ''}Tanque inativo não ocupa vaga.
      </p>
    </div>
  );
}
