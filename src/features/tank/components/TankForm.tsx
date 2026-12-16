'use client';

import { useEffect } from 'react';
import { useForm, useWatch, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createTankSchema, type CreateTankFormData } from '../schemas';
import type { Tank } from '../types';
import { useCompanies } from '@/features/company';
import { useTankTypes } from '../hooks/useTankTypes';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { FormActions, TextInput, NumberInput, Select } from '@/shared/components/form';
import { useEntitlements } from '@/shared/access/useEntitlements';
import { FeatureKey } from '@/shared/access/types';
import { limitMessage } from '@/shared/access/messages';

interface TankFormProps {
  initialData?: Tank;
  onSubmit: (data: CreateTankFormData) => void;
  isLoading?: boolean;
  submitLabel?: string;
}

export function TankForm({
  initialData,
  onSubmit,
  isLoading = false,
  submitLabel = 'Salvar',
}: Readonly<TankFormProps>) {
  const { isMaster, user } = useAuthContext();
  const { data: companiesData } = useCompanies({ limit: 1000 });
  const companies = companiesData?.companies || [];
  const { data: tankTypesData, isLoading: isLoadingTypes } = useTankTypes();
  const tankTypes = tankTypesData?.tankTypes ?? [];

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm<CreateTankFormData>({
    resolver: zodResolver(createTankSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: initialData
      ? {
          companyId: initialData.company.id ?? '',
          tankTypeId: initialData.tankType.id,
          name: initialData.name,
          capacityLiters: initialData.capacityLiters,
          location: initialData.location || '',
          status: initialData.status === 'maintenance' ? 'active' : initialData.status,
        }
      : {
          companyId: '',
          tankTypeId: '',
          name: '',
          capacityLiters: 0,
          location: '',
          status: 'active' as const,
        },
  });

  // Tanque ativo ocupa vaga de `ponds.included`; criar ou reativar consome uma (inativo não).
  const status = useWatch({ control, name: 'status' });
  const { usage, snapshot, requiredPlanFor } = useEntitlements();
  const ponds = usage(FeatureKey.PONDS);
  const takesSlot = status === 'active' && initialData?.status !== 'active';
  const noSlotLeft = ponds !== null && ponds.remaining !== null && ponds.remaining <= 0;
  const statusHint =
    takesSlot && noSlotLeft
      ? limitMessage({
          feature: FeatureKey.PONDS,
          limit: ponds.limit,
          currentPlan: String(snapshot?.plan.code ?? ''),
          requiredPlan: requiredPlanFor(FeatureKey.PONDS),
        })
      : 'Tanque inativo não ocupa vaga do plano.';

  useEffect(() => {
    if (!isMaster() && user?.companyId && !initialData) {
      setValue('companyId', user.companyId, { shouldValidate: false });
    }
  }, [isMaster, user?.companyId, initialData, setValue]);

  return (
    <form
      onSubmit={handleSubmit((data) => {
        onSubmit(data);
      })}
      className="space-y-6"
    >
      {/* Informações Básicas */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Informações Básicas</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isMaster() ? (
            <Controller
              name="companyId"
              control={control}
              render={({ field }) => (
                <Select
                  label="Empresa"
                  required
                  placeholder="Selecione uma empresa"
                  options={companies.map((company) => ({
                    value: String(company.id),
                    label: company.name,
                  }))}
                  value={field.value || ''}
                  onChange={(e) => field.onChange(e.target.value)}
                  error={errors.companyId?.message}
                />
              )}
            />
          ) : (
            <input type="hidden" {...register('companyId')} />
          )}

          <TextInput
            label="Nome do Tanque"
            required
            {...register('name')}
            error={errors.name?.message}
          />

          <Controller
            name="tankTypeId"
            control={control}
            render={({ field }) => (
              <Select
                label="Tipo de Tanque"
                required
                disabled={isLoadingTypes}
                placeholder={isLoadingTypes ? 'Carregando tipos...' : 'Selecione um tipo'}
                options={tankTypes.map((type) => ({
                  value: String(type.id),
                  label: type.name,
                }))}
                value={field.value || ''}
                onChange={(e) => field.onChange(e.target.value)}
                error={errors.tankTypeId?.message}
              />
            )}
          />

          <NumberInput
            label="Capacidade (litros)"
            required
            step={0.01}
            min={0.01}
            error={errors.capacityLiters?.message}
            {...register('capacityLiters', { valueAsNumber: true })}
          />

          <div className="md:col-span-2">
            <TextInput
              label="Localização"
              placeholder="Ex: Setor A - Bloco 3"
              {...register('location')}
              error={errors.location?.message}
            />
          </div>

          <Select
            label="Status"
            required
            options={[
              { value: 'active', label: 'Ativo' },
              { value: 'inactive', label: 'Inativo' },
            ]}
            {...register('status')}
            error={errors.status?.message}
            helperText={errors.status ? undefined : statusHint}
          />
        </div>
      </div>

      <FormActions submitLabel={submitLabel} loadingLabel="Salvando..." isLoading={isLoading} />
    </form>
  );
}
