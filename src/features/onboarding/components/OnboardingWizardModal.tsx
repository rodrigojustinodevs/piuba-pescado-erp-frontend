'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/Dialog';
import { Button } from '@/shared/components/ui/Button';
import { isHandledGlobally } from '@/shared/lib/http/apiError';
import { useOnboardingGate } from '../hooks/useOnboardingGate';
import { useDismissOnboarding } from '../hooks/useDismissOnboarding';
import { OnboardingStepper } from './OnboardingStepper';
import { ONBOARDING_STEPS } from './steps';

export function OnboardingWizardModal() {
  const gate = useOnboardingGate();
  const dismiss = useDismissOnboarding();
  const [closedForNow, setClosedForNow] = useState(false);

  if (!gate.shouldShow || closedForNow) return null;

  // Único passo hoje; ao adicionar mais, calcular o índice do primeiro passo pendente.
  const step = ONBOARDING_STEPS[0];
  const total = ONBOARDING_STEPS.length;
  const completed = gate.canFinishTanksStep ? 1 : 0;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) setClosedForNow(true);
      }}
    >
      <DialogContent className="bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{step.title}</DialogTitle>
          <DialogDescription>{step.description}</DialogDescription>
        </DialogHeader>

        <OnboardingStepper current={completed} total={total} />

        <div className="py-2">{step.render()}</div>

        {dismiss.isError && !isHandledGlobally(dismiss.error) ? (
          <p role="alert" className="text-sm text-destructive">
            {dismiss.error.message || 'Não foi possível concluir o onboarding. Tente de novo.'}
          </p>
        ) : null}

        <DialogFooter className="sm:items-center sm:justify-between">
          <p id="onboarding-finish-hint" className="text-xs text-muted-foreground">
            {gate.canFinishTanksStep
              ? 'Etapa concluída. Você já pode concluir o onboarding.'
              : 'Para concluir, cadastre pelo menos um tanque.'}
          </p>
          <Button
            disabled={!gate.canFinishTanksStep || dismiss.isPending}
            aria-describedby="onboarding-finish-hint"
            onClick={() => dismiss.mutate(undefined, { onSuccess: () => setClosedForNow(true) })}
          >
            {dismiss.isPending ? 'Concluindo…' : 'Concluir'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
