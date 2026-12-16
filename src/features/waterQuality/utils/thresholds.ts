import type { DetailTone } from '@/shared/components/detailsDialog';

/**
 * Faixas da API (`WaterQualityThresholds`). Fora da faixa, O₂ e amônia são críticos;
 * pH e temperatura são atenção. A API decide o nível e os alertas; aqui só colorimos.
 */
export type WaterParam = 'ph' | 'dissolvedOxygen' | 'temperature' | 'ammonia';

type Threshold = { min?: number; max?: number; critical: boolean; unit: string };

export const WATER_THRESHOLDS: Record<WaterParam, Threshold> = {
  ph: { min: 6.5, max: 8.5, critical: false, unit: '' },
  dissolvedOxygen: { min: 5, critical: true, unit: 'mg/L' },
  temperature: { min: 20, max: 32, critical: false, unit: '°C' },
  ammonia: { max: 0.1, critical: true, unit: 'mg/L' },
};

const fmt = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function rangeLabel(param: WaterParam): string {
  const { min, max, unit } = WATER_THRESHOLDS[param];
  const u = unit ? ` ${unit}` : '';
  if (min !== undefined && max !== undefined) return `${fmt.format(min)}–${fmt.format(max)}${u}`;
  if (min !== undefined) return `≥ ${fmt.format(min)}${u}`;
  return `≤ ${fmt.format(max ?? 0)}${u}`;
}

export type ParameterStatus = { tone: DetailTone; inRange: boolean; label: string } | null;

function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = typeof value === 'number' ? value : Number(String(value).replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

export function parameterStatus(param: WaterParam, value: unknown): ParameterStatus {
  const v = toNumber(value);
  if (v === null) return null;
  const { min, max, critical } = WATER_THRESHOLDS[param];
  const inRange = (min === undefined || v >= min) && (max === undefined || v <= max);
  if (inRange) return { tone: 'success', inRange, label: 'Na faixa' };
  return {
    tone: critical ? 'danger' : 'warning',
    inRange,
    label: critical ? 'Crítico' : 'Fora da faixa',
  };
}

/** Tipo de sensor → parâmetro da qualidade da água (quando houver). */
export function paramForSensor(sensorType: string | null | undefined): WaterParam | null {
  switch (sensorType) {
    case 'ph':
      return 'ph';
    case 'oxygen':
    case 'dissolved_oxygen':
      return 'dissolvedOxygen';
    case 'temperature':
      return 'temperature';
    case 'ammonia':
      return 'ammonia';
    default:
      return null;
  }
}
