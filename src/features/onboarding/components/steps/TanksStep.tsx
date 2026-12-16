'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useTanks } from '@/features/tank';
import { Gate, useGate } from '@/shared/access/Gate';
import { useEntitlements } from '@/shared/access/useEntitlements';
import { FeatureKey } from '@/shared/access/types';
import { Button, buttonVariants } from '@/shared/components/ui/Button';
import { Progress } from '@/shared/components/ui/Progress';

const TANKS_CREATE_ROUTE = '/company/tanks?new=true';

/** Vaga de tanques do plano (`ponds.included`), com os números da API. */
function PondsQuota() {
  const { usage } = useEntitlements();
  const quota = usage(FeatureKey.PONDS);
  if (!quota) return null;
  const full = quota.remaining !== null && quota.remaining <= 0;
  return (
    <div className="space-y-1.5 rounded-md border border-border p-3">
      <div className="flex justify-between text-sm">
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

/** Navegação é link (Ctrl+clique funciona); bloqueado pelo plano vira botão desabilitado com motivo. */
function CreateTanksAction() {
  const rules = { permission: 'create-tank', feature: FeatureKey.PONDS } as const;
  const { enabled } = useGate(rules);
  if (enabled) {
    return (
      <Link href={TANKS_CREATE_ROUTE} className={buttonVariants()}>
        Cadastrar tanques
      </Link>
    );
  }
  return (
    <Gate {...rules}>
      <Button type="button">Cadastrar tanques</Button>
    </Gate>
  );
}

export function TanksStep() {
  const { data: tanksData } = useTanks({ limit: 1 });
  const total = tanksData?.total ?? 0;

  return (
    <div className="space-y-4">
      <PondsQuota />

      <CreateTanksAction />

      {total > 0 && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {total} {total === 1 ? 'tanque cadastrado' : 'tanques cadastrados'}.
          </span>
        </div>
      )}
    </div>
  );
}
