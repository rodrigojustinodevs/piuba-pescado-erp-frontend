export function formatNumber(value: number): string {
  return Number.isFinite(value) ? String(value) : '—';
}

export function formatSampleWeight(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '—';
  return formatNumber(value);
}

export function formatSampleQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '—';
  return String(Math.trunc(value));
}

const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

/** Indicador calculado pela API; `null` vira travessão. */
export function formatIndicator(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? '—'
    : decimal.format(value);
}

/** Resumo do que a API calculou na criação, para o aviso de sucesso. */
export function biometryResultSummary(b: {
  fcr: number;
  densityAtTime: number | null;
  recommendedRation: number | null;
}): string {
  return [
    `FCA ${formatIndicator(b.fcr)}`,
    `densidade ${formatIndicator(b.densityAtTime)}`,
    `ração recomendada ${formatIndicator(b.recommendedRation)} por dia`,
  ].join(' · ');
}
