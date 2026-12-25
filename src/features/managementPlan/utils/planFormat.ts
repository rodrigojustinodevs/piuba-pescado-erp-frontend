import { EMPTY_VALUE } from '@/features/reportExport/format';
import { formatDateTimeShortPtBR, normalizeServerTimestamp } from '@/shared/utils/dateFormat';
import { formatNumber } from '@/shared/utils/numberFormat';
import type { ManagementPlan } from '../types';

/** Número com até `digits` casas e unidade. Nulo é "sem dado para calcular": `—`, nunca 0. */
export function fmtValue(value: number | null | undefined, unit = '', digits = 1): string {
  if (value === null || value === undefined) return EMPTY_VALUE;
  const text = formatNumber(value, { maximumFractionDigits: digits });
  if (!unit) return text;
  return unit === '%' ? `${text}%` : `${text}\u00A0${unit}`;
}

/** Faixa ideal de um parâmetro, que pode ter só um dos limites. */
export function fmtRange(min: number | null, max: number | null, unit = ''): string {
  if (min !== null && max !== null) {
    return min === max
      ? fmtValue(min, unit, 2)
      : `${fmtValue(min, '', 2)} a ${fmtValue(max, unit, 2)}`;
  }
  if (min !== null) return `mín. ${fmtValue(min, unit, 2)}`;
  if (max !== null) return `máx. ${fmtValue(max, unit, 2)}`;
  return EMPTY_VALUE;
}

/** Carimbos do servidor chegam em UTC e sem fuso. */
export function fmtServerDateTime(value: string | null): string {
  const iso = normalizeServerTimestamp(value);
  return iso ? formatDateTimeShortPtBR(iso) : EMPTY_VALUE;
}

/** A API anterior não numera as versões. */
export const versionLabel = (plan: Pick<ManagementPlan, 'version'>): string =>
  plan.version === null ? 'Plano' : `Versão ${plan.version}`;

const ONE_HOUR_S = 3_600;

/** Espera do 429: contagem só quando é curta; o limite diário pode levar muitas horas. */
export function cooldownLabel(seconds: number): string {
  if (seconds >= ONE_HOUR_S) return 'Disponível amanhã';
  if (seconds >= 60) return `Tente em ${Math.ceil(seconds / 60)}\u00A0min`;
  return `Tente em ${seconds}\u00A0s`;
}
