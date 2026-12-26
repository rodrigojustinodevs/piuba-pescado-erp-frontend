'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Gate } from '@/shared/access/Gate';
import { FeatureKey } from '@/shared/access/types';
import { Button } from '@/shared/components/ui/Button';
import type { ManagementPlan } from '../types';
import { GenerateManagementPlanDialog } from './GenerateManagementPlanDialog';

type GenerateManagementPlanButtonProps = {
  label: string;
  batchId: string;
  hasSpecies: boolean;
  onSuccess?: (plan: ManagementPlan) => void;
};

/** Botão de gerar plano com o próprio diálogo, bloqueado por papel, cota e somente leitura. */
export function GenerateManagementPlanButton({
  label,
  batchId,
  hasSpecies,
  onSuccess,
}: Readonly<GenerateManagementPlanButtonProps>) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Gate permission="generate-management-plan" feature={FeatureKey.AI_MANAGEMENT_PLAN}>
        <Button type="button" variant="outline" onClick={() => setOpen(true)}>
          <Sparkles className="size-4" aria-hidden="true" />
          {label}
        </Button>
      </Gate>
      <GenerateManagementPlanDialog
        open={open}
        onOpenChange={setOpen}
        onSuccess={onSuccess}
        batchId={batchId}
        hasSpecies={hasSpecies}
      />
    </>
  );
}
