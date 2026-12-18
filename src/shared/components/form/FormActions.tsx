'use client';

import { Gate } from '@/shared/access/Gate';
import { SpinnerIcon } from '@/shared/components/Table/ActionIcons';

export type FormActionsProps = {
  cancelLabel?: string;
  onCancel?: () => void;
  submitLabel: string;
  loadingLabel?: string;
  isLoading?: boolean;
  /** Pré-condição não atendida (o motivo aparece no próprio formulário). */
  disabled?: boolean;
  className?: string;
};

const defaultCancel = () => window.history.back();

export function FormActions({
  cancelLabel = 'Cancelar',
  onCancel = defaultCancel,
  submitLabel,
  loadingLabel = 'Salvando...',
  isLoading = false,
  disabled = false,
  className = '',
}: Readonly<FormActionsProps>) {
  return (
    <div className={`flex justify-end gap-3 pt-4 border-t border-gray-200 ${className}`.trim()}>
      <button
        type="button"
        onClick={onCancel}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        {cancelLabel}
      </button>
      {/* Vale também para o formulário aberto pela URL, sem passar pela lista. */}
      <Gate write>
        <button
          type="submit"
          disabled={isLoading || disabled}
          className="px-4 py-2 text-sm font-medium text-white bg-[#0EA5A4] rounded-lg hover:bg-[#0F766E] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading && <SpinnerIcon className="w-4 h-4 animate-spin" />}
          {isLoading ? loadingLabel : submitLabel}
        </button>
      </Gate>
    </div>
  );
}
