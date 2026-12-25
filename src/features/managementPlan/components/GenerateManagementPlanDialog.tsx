'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useForm, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { ChevronDown, Loader2 } from 'lucide-react';
import { FeatureKey } from '@/shared/access/types';
import { useEntitlements } from '@/shared/access/useEntitlements';
import { NumberInput, Select, TextArea, TextInput } from '@/shared/components/form';
import { Button } from '@/shared/components/ui/Button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/shared/components/ui/Collapsible';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/Dialog';
import { useRetryCooldown } from '@/shared/hooks/useRetryCooldown';
import { classifyApiError, isHandledGlobally } from '@/shared/lib/http/apiError';
import { useGenerateManagementPlan } from '../hooks/useGenerateManagementPlan';
import {
  CULTURE_SYSTEMS,
  MAX_TARGET_WEIGHT_G,
  generateManagementPlanSchema,
  harvestDateBounds,
  type GenerateManagementPlanFormValues,
} from '../schemas';
import type { ManagementPlan } from '../types';
import { CULTURE_SYSTEM_LABELS } from '../utils/labels';
import { cooldownLabel } from '../utils/planFormat';
import { AiQuotaNote } from './AiQuotaNote';
import { PlanNotice } from './detail/blocks';
import { MissingSpeciesBanner } from './MissingSpeciesBanner';

interface GenerateManagementPlanDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSuccess?: (plan: ManagementPlan) => void;
  readonly batchId: string;
  readonly hasSpecies: boolean;
}

type GenerateInput = z.output<typeof generateManagementPlanSchema>;

const EMPTY_FORM: GenerateManagementPlanFormValues = {
  targetWeightG: '',
  targetHarvestDate: '',
  cultureSystem: '',
  notes: '',
};

const CULTURE_SYSTEM_OPTIONS = [
  { value: '', label: 'Usar o do tanque' },
  ...CULTURE_SYSTEMS.map((value) => ({ value, label: CULTURE_SYSTEM_LABELS[value] })),
];

/** Erros da API que pertencem a um campo deste formulário. */
function ownFieldErrors(error: unknown): Array<[Path<GenerateManagementPlanFormValues>, string]> {
  const result = classifyApiError(error);
  if (result.kind !== 'validation') return [];
  return Object.entries(result.fieldErrors).flatMap(([field, messages]) =>
    Object.hasOwn(EMPTY_FORM, field) && messages[0]
      ? [[field as Path<GenerateManagementPlanFormValues>, messages[0]]]
      : [],
  );
}

/** Mensagem que fica no diálogo: lote que não pode ser calculado ou limite da empresa. */
function dialogMessage(error: unknown): string | null {
  const { kind, ...result } = classifyApiError(error);
  const message = 'message' in result ? result.message : '';
  if (kind === 'domain' || kind === 'rateLimited') return message;
  if (kind === 'validation' && ownFieldErrors(error).length === 0) return message;
  return null;
}

export function GenerateManagementPlanDialog({
  open,
  onOpenChange,
  ...formProps
}: Readonly<GenerateManagementPlanDialogProps>) {
  // Fica fora do formulário para a espera do 429 sobreviver a fechar e reabrir o diálogo.
  const generate = useGenerateManagementPlan();

  function handleOpenChange(next: boolean) {
    if (generate.isPending) return;
    if (!next && classifyApiError(generate.error).kind !== 'rateLimited') generate.reset();
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Criar Plano de Manejo (IA)</DialogTitle>
          <DialogDescription>
            Calculamos crescimento, ração e densidade com os dados do lote, e a IA escreve o plano.
            A geração segue em segundo plano, e o plano precisa ser revisado antes de entrar em
            vigor.
          </DialogDescription>
        </DialogHeader>
        <GenerateManagementPlanForm
          {...formProps}
          generate={generate}
          onClose={() => onOpenChange(false)}
          onCancel={() => handleOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

type GenerateManagementPlanFormProps = Pick<
  GenerateManagementPlanDialogProps,
  'onSuccess' | 'batchId' | 'hasSpecies'
> & {
  readonly generate: ReturnType<typeof useGenerateManagementPlan>;
  readonly onClose: () => void;
  readonly onCancel: () => void;
};

/** Montado só com o diálogo aberto: cada abertura começa com o formulário vazio. */
function GenerateManagementPlanForm({
  generate,
  batchId,
  hasSpecies,
  onSuccess,
  onClose,
  onCancel,
}: GenerateManagementPlanFormProps) {
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [dateBounds] = useState(harvestDateBounds);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<GenerateManagementPlanFormValues, unknown, GenerateInput>({
    resolver: zodResolver(
      generateManagementPlanSchema as z.ZodType<GenerateInput, GenerateManagementPlanFormValues>,
    ),
    defaultValues: EMPTY_FORM,
  });

  // Cota esgotada ou empresa em somente leitura: explica antes de gastar a chamada.
  const { blockReason } = useEntitlements();
  const blocked = blockReason(FeatureKey.AI_MANAGEMENT_PLAN);
  const cooldown = useRetryCooldown(generate.error);
  const saving = generate.isPending;
  const message = dialogMessage(generate.error);

  function submit(input: GenerateInput) {
    generate.mutate(
      { batchId, input },
      {
        onSuccess: (plan) => {
          onClose();
          onSuccess?.(plan);
        },
        onError: (error) => {
          // Bloqueio por plano ou geração já em curso: o tratamento global assume.
          if (isHandledGlobally(error)) {
            onClose();
            return;
          }
          const fieldErrors = ownFieldErrors(error);
          if (fieldErrors.length === 0) return;
          // Os campos precisam estar visíveis para receber o foco.
          flushSync(() => setOptionsOpen(true));
          fieldErrors.forEach(([field, text], index) =>
            setError(field, { type: 'server', message: text }, { shouldFocus: index === 0 }),
          );
        },
      },
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit, () => flushSync(() => setOptionsOpen(true)))}
      className="min-w-0 space-y-4"
    >
      {hasSpecies ? null : <MissingSpeciesBanner />}

      <AiQuotaNote />
      {blocked ? <p className="text-sm text-amber-700">{blocked}</p> : null}

      <Collapsible open={optionsOpen} onOpenChange={setOptionsOpen}>
        <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md py-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Personalizar (opcional)
          <ChevronDown
            className="size-4 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </CollapsibleTrigger>
        {/* Sempre montado: fechar a seção não descarta o que foi digitado. Os campos não são
            desabilitados no envio porque um campo desabilitado não recebe o foco do erro. */}
        <CollapsibleContent forceMount className="space-y-4 pt-3 data-[state=closed]:hidden">
          <NumberInput
            label="Peso-alvo (g)"
            min={0}
            max={MAX_TARGET_WEIGHT_G}
            step="any"
            inputMode="decimal"
            autoComplete="off"
            helperText="Sem meta, usamos o peso de despesca da espécie."
            {...register('targetWeightG')}
            error={errors.targetWeightG?.message}
          />
          <TextInput
            label="Data-alvo da despesca"
            type="date"
            min={dateBounds.min}
            max={dateBounds.max}
            autoComplete="off"
            {...register('targetHarvestDate')}
            error={errors.targetHarvestDate?.message}
          />
          <Select
            label="Sistema de cultivo"
            options={CULTURE_SYSTEM_OPTIONS}
            {...register('cultureSystem')}
            error={errors.cultureSystem?.message}
          />
          <TextArea
            label="Observações"
            rows={3}
            autoComplete="off"
            helperText="Não inclua nomes nem contatos de pessoas. O texto é enviado à IA."
            {...register('notes')}
            error={errors.notes?.message}
          />
        </CollapsibleContent>
      </Collapsible>

      {message ? (
        <PlanNotice tone="danger" role="alert">
          <p>{message}</p>
        </PlanNotice>
      ) : null}

      <DialogFooter className="gap-2 sm:space-x-0">
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          Cancelar
        </Button>
        <Button type="submit" disabled={saving || Boolean(blocked) || !hasSpecies || cooldown > 0}>
          {saving ? (
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
          ) : null}
          {saving ? 'Enviando…' : cooldown > 0 ? cooldownLabel(cooldown) : 'Gerar Plano'}
        </Button>
      </DialogFooter>
    </form>
  );
}
