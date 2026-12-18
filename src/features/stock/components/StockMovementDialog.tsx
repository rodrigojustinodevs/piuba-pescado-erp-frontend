'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useSupplies } from '@/features/supply';
import { useCompanySettings } from '@/shared/contexts/CompanySettingsContext';
import { FormActions, Select } from '@/shared/components/form';
import { Input } from '@/shared/components/ui';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/Dialog';
import { useStockBalances } from '../hooks/useStockBalances';
import { useRegisterStockMovement } from '../hooks/useRegisterStockMovement';
import { movementFormSchema, movementTypeOptions, type MovementFormData } from '../schemas';
import type { StockLocation, StockMovementType } from '../types';

const MOVEMENT_TYPE: Record<MovementFormData['type'], StockMovementType> = {
  entrada: 'inbound',
  saida: 'outbound',
  ajuste: 'adjustment',
  transferencia: 'transfer',
};

type StockMovementDialogProps = {
  /** Local de origem; `null` mantém o diálogo fechado. */
  stock: StockLocation | null;
  /** Destinos possíveis de uma transferência. */
  stocks: StockLocation[];
  onClose: () => void;
};

export function StockMovementDialog({
  stock,
  stocks,
  onClose,
}: Readonly<StockMovementDialogProps>) {
  return (
    <Dialog open={stock !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar movimentação</DialogTitle>
          <DialogDescription>{stock ? `${stock.name} (${stock.code})` : ''}</DialogDescription>
        </DialogHeader>
        {stock ? <MovementForm stock={stock} stocks={stocks} onClose={onClose} /> : null}
      </DialogContent>
    </Dialog>
  );
}

/** Montado só com o diálogo aberto: cada abertura começa vazia. */
function MovementForm({
  stock,
  stocks,
  onClose,
}: Readonly<{ stock: StockLocation; stocks: StockLocation[]; onClose: () => void }>) {
  const { data: supplies, isLoading: loadingSupplies } = useSupplies({ page: 1, limit: 500 });
  const movement = useRegisterStockMovement();
  const { formatNumber } = useCompanySettings();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<MovementFormData>({
    resolver: zodResolver(movementFormSchema),
    defaultValues: {
      type: 'entrada',
      stockId: stock.id,
      destStockId: '',
      supplyId: '',
      reason: '',
    },
  });
  const type = useWatch({ control, name: 'type' });
  const supplyId = useWatch({ control, name: 'supplyId' });
  const { data: balances } = useStockBalances(stock.id);
  const unit = supplies?.supplies.find((s) => s.id === supplyId)?.defaultUnit ?? '';
  // Sem saldo registrado para o insumo, o local tem zero dele.
  const current = balances?.find((b) => b.supplyId === supplyId)?.quantity ?? 0;
  const balanceHint =
    supplyId && balances
      ? `Saldo atual neste local: ${formatNumber(current)}${unit ? ` ${unit}` : ''}.`
      : undefined;
  const destinations = stocks.filter((other) => other.id !== stock.id);
  const supplyOptions = (supplies?.supplies ?? []).map((s) => ({ value: s.id, label: s.name }));

  function onSubmit({ type, destStockId, ...data }: MovementFormData) {
    movement.mutate(
      {
        ...data,
        type: MOVEMENT_TYPE[type],
        destStockId: type === 'transferencia' ? destStockId : undefined,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Select
        label="Tipo de movimentação"
        required
        disabled={movement.isPending}
        options={movementTypeOptions}
        {...register('type')}
        error={errors.type?.message}
      />
      {type === 'transferencia' ? (
        <Select
          label="Local de destino"
          required
          disabled={movement.isPending}
          placeholder="Selecione o destino…"
          options={destinations.map((other) => ({ value: other.id, label: other.name }))}
          helperText={
            destinations.length === 0 ? 'Cadastre outro local para transferir.' : undefined
          }
          {...register('destStockId')}
          error={errors.destStockId?.message}
        />
      ) : null}
      <Select
        label="Insumo"
        required
        disabled={movement.isPending || loadingSupplies}
        placeholder={loadingSupplies ? 'Carregando…' : 'Selecione o insumo…'}
        options={supplyOptions}
        helperText={
          !loadingSupplies && supplyOptions.length === 0
            ? 'Nenhum insumo encontrado. Cadastre um em Insumos.'
            : undefined
        }
        {...register('supplyId')}
        error={errors.supplyId?.message}
      />
      <Input
        label={type === 'ajuste' ? 'Novo saldo' : 'Quantidade'}
        requiredIndicator
        type="number"
        inputMode="decimal"
        min={0.01}
        step={0.01}
        autoComplete="off"
        disabled={movement.isPending}
        helperText={
          type === 'ajuste'
            ? [balanceHint, 'O saldo passa a ser o valor informado.'].filter(Boolean).join(' ')
            : balanceHint
        }
        {...register('quantity', { valueAsNumber: true })}
        error={errors.quantity?.message}
      />
      <Input
        label="Motivo"
        requiredIndicator
        type="text"
        autoComplete="off"
        disabled={movement.isPending}
        {...register('reason')}
        error={errors.reason?.message}
      />
      <FormActions
        submitLabel="Registrar movimentação"
        loadingLabel="Registrando…"
        isLoading={movement.isPending}
        onCancel={onClose}
      />
    </form>
  );
}
