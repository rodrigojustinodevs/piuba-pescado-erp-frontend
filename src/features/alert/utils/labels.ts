import type { DetailTone } from '@/shared/components/detailsDialog';

/** Severidade da API → tom semântico (sem cores próprias). */
export function severityTone(severity: string): DetailTone {
  return severity === 'critical' ? 'danger' : 'warning';
}

export const SEVERITY_LABELS: Record<string, string> = {
  critical: 'Crítico',
  warning: 'Atenção',
};

/** Categorias de `NotificationCategory` da API; código desconhecido aparece legível. */
const CATEGORY_LABELS: Record<string, string> = {
  water_quality: 'Qualidade da água',
  temperature: 'Temperatura',
  dissolved_oxygen: 'Oxigênio dissolvido',
  ph: 'pH',
  ammonia: 'Amônia',
  low_feed_stock: 'Estoque de ração',
  low_medicine_stock: 'Estoque de medicamentos',
  high_mortality: 'Mortalidade',
  biomass: 'Biomassa',
  feeding: 'Alimentação',
  operational: 'Operacional',
};

export function categoryLabel(category: string | null): string {
  if (!category) return '—';
  return CATEGORY_LABELS[category] ?? category.replaceAll('_', ' ');
}
