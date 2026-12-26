import type { DetailTone } from '@/shared/components/detailsDialog';
import type {
  CultureSystem,
  ManagementPlanStatus,
  PlanOverallStatus,
  PlanRiskSeverity,
  WaterParameter,
} from '../types';

type ToneLabel = { label: string; tone: DetailTone };

const STATUS_CONFIG: Record<ManagementPlanStatus, ToneLabel> = {
  pending: { label: 'Na fila', tone: 'info' },
  generating: { label: 'Gerando', tone: 'info' },
  draft: { label: 'Aguardando revisão', tone: 'warning' },
  under_review: { label: 'Em revisão', tone: 'warning' },
  approved: { label: 'Em vigor', tone: 'success' },
  superseded: { label: 'Substituído', tone: 'neutral' },
  rejected: { label: 'Rejeitado', tone: 'danger' },
  failed: { label: 'Falhou', tone: 'danger' },
};

const UNKNOWN: ToneLabel = { label: 'Status desconhecido', tone: 'neutral' };

/** Um status novo da API cai no estilo neutro em vez de derrubar a tela. */
export function getStatusConfig(status: string): ToneLabel {
  return Object.hasOwn(STATUS_CONFIG, status)
    ? STATUS_CONFIG[status as ManagementPlanStatus]
    : UNKNOWN;
}

export const OVERALL_STATUS: Record<PlanOverallStatus, ToneLabel> = {
  adequate: { label: 'Adequado', tone: 'success' },
  attention: { label: 'Atenção', tone: 'warning' },
  critical: { label: 'Crítico', tone: 'danger' },
};

export const RISK_SEVERITY: Record<PlanRiskSeverity, ToneLabel & { order: number }> = {
  critical: { label: 'Crítico', tone: 'danger', order: 0 },
  high: { label: 'Alto', tone: 'danger', order: 1 },
  medium: { label: 'Médio', tone: 'warning', order: 2 },
  low: { label: 'Baixo', tone: 'neutral', order: 3 },
};

export const CULTURE_SYSTEM_LABELS: Record<CultureSystem, string> = {
  earthen_pond: 'Viveiro escavado',
  cage: 'Tanque-rede',
  ras: 'Recirculação (RAS)',
  biofloc: 'Bioflocos',
};

const WATER_PARAMETER_LABELS: Record<WaterParameter, string> = {
  temperature: 'Temperatura',
  dissolved_oxygen: 'Oxigênio dissolvido',
  ph: 'pH',
  total_ammonia: 'Amônia total',
  toxic_ammonia: 'Amônia tóxica',
  nitrite: 'Nitrito',
  alkalinity: 'Alcalinidade',
  transparency: 'Transparência',
  salinity: 'Salinidade',
};

export const waterParameterLabel = (parameter: WaterParameter): string =>
  WATER_PARAMETER_LABELS[parameter] ?? parameter;
