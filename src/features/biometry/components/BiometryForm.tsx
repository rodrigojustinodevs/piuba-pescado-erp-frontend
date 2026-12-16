'use client';

import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { AlertCircle } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { createBiometrySchema, type CreateBiometryFormData } from '../schemas';
import { BatchSelectField, useBatches } from '@/features/batch';
import { FormActions } from '@/shared/components/form';
import { Input } from '@/shared/components/ui';
import { Alert, AlertDescription } from '@/shared/components/ui/Alert';
import { useBatchHasFeeding } from '@/features/feeding/hooks/useBatchHasFeeding';
import { useBatchBiometries } from '../hooks/useBatchBiometries';

/** `YYYY-MM-DD` de uma data da API (`YYYY-MM-DD` ou `YYYY-MM-DD HH:mm:ss`). */
const dayOf = (value: string | null | undefined) => (value ?? '').slice(0, 10);

type BiometryFormProps = {
  initialValues?: CreateBiometryFormData;
  onSubmit: (data: CreateBiometryFormData) => void;
  isSubmitting?: boolean;
  /** Em edição, peso médio não pode ser alterado. */
  isUpdate?: boolean;
  /** Na edição, a própria biometria não conta como data repetida. */
  currentId?: string;
  submitLabel: string;
  submittingLabel: string;
  /** Quando definido (ex.: dialog), substitui o Cancelar padrão (history.back). */
  onCancel?: () => void;
};

export function BiometryForm({
  initialValues,
  onSubmit,
  isSubmitting = false,
  isUpdate = false,
  currentId,
  submitLabel,
  submittingLabel,
  onCancel,
}: Readonly<BiometryFormProps>) {
  const lockAverageWeight = isUpdate;
  const { batches, isLoading: isLoadingBatches } = useBatches({
    page: 1,
    limit: 1000,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<CreateBiometryFormData>({
    resolver: zodResolver(createBiometrySchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: initialValues ?? {
      batchId: '',
      biometryDate: '',
      averageWeight: 0,
      sampleWeight: 0,
      sampleQuantity: 0,
    },
  });

  // Pré-condições da API, antecipadas: lote com pelo menos 1 alimentação e 1 biometria por data.
  const batchId = useWatch({ control, name: 'batchId' });
  const biometryDate = useWatch({ control, name: 'biometryDate' });
  const hasFeeding = useBatchHasFeeding(isUpdate ? null : batchId);
  const { biometries } = useBatchBiometries(batchId);
  const duplicateDate =
    Boolean(biometryDate) &&
    biometries.some((b) => b.id !== currentId && dayOf(b.biometryDate) === biometryDate);
  const noFeeding = !isUpdate && hasFeeding === false;
  const blocked = noFeeding || duplicateDate;

  useEffect(() => {
    if (initialValues) reset(initialValues);
  }, [initialValues, reset]);

  return (
    <form
      onSubmit={handleSubmit((data) => {
        if (!blocked) onSubmit(data);
      })}
      className="space-y-6"
    >
      <div className="mb-2">
        <h2 className="text-base font-semibold text-[#0F172A]">Informações da Biometria</h2>
        <p className="mt-1 text-sm text-slate-600">
          Registre a data, os pesos e a quantidade da amostra. O FCA, a densidade e a ração
          recomendada são calculados ao salvar.
        </p>
      </div>

      {noFeeding ? (
        <Alert>
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <AlertDescription>
            Este lote ainda não tem alimentação registrada. Registre uma alimentação antes da
            primeira biometria: o FCA depende da ração fornecida.
          </AlertDescription>
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BatchSelectField
          control={control}
          batches={batches}
          isLoadingBatches={isLoadingBatches}
          disabled={isSubmitting}
          error={errors.batchId?.message}
        />

        <Input
          label="Data da biometria"
          requiredIndicator
          type="date"
          disabled={isSubmitting}
          {...register('biometryDate')}
          error={
            errors.biometryDate?.message ??
            (duplicateDate ? 'Já existe uma biometria deste lote nesta data.' : undefined)
          }
        />

        <Input
          label="Peso médio"
          requiredIndicator
          type="number"
          step={0.01}
          min={0.01}
          disabled={isSubmitting || lockAverageWeight}
          {...register('averageWeight', { valueAsNumber: true })}
          error={errors.averageWeight?.message}
        />

        <Input
          label="Peso da amostra"
          requiredIndicator
          type="number"
          step={0.01}
          min={0.01}
          disabled={isSubmitting}
          {...register('sampleWeight', { valueAsNumber: true })}
          error={errors.sampleWeight?.message}
        />

        <Input
          label="Quantidade na amostra"
          requiredIndicator
          type="number"
          step={1}
          min={1}
          disabled={isSubmitting}
          {...register('sampleQuantity', { valueAsNumber: true })}
          error={errors.sampleQuantity?.message}
        />
      </div>

      <FormActions
        submitLabel={submitLabel}
        loadingLabel={submittingLabel}
        isLoading={isSubmitting}
        disabled={blocked}
        onCancel={onCancel}
      />
    </form>
  );
}
